package com.zerotrust.vault.service;

import com.zerotrust.vault.dto.auth.AuthResponse;
import com.zerotrust.vault.dto.auth.LoginRequest;
import com.zerotrust.vault.dto.auth.RegisterRequest;
import com.zerotrust.vault.dto.auth.RegisterResponse;
import com.zerotrust.vault.entity.RefreshToken;
import com.zerotrust.vault.entity.User;
import com.zerotrust.vault.repository.RefreshTokenRepository;
import com.zerotrust.vault.repository.UserRepository;
import com.zerotrust.vault.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.OffsetDateTime;
import java.util.Base64;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtService jwtService;

    public RegisterResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.email())) {
            throw new RuntimeException("Email already exists");
        }

        byte[] saltBytes = new byte[32];

        new SecureRandom().nextBytes(saltBytes);

        String salt = Base64.getEncoder()
                .encodeToString(saltBytes);

        var user = com.zerotrust.vault.entity.User.builder()
                .email(request.email())
                .passwordHash(
                        passwordEncoder.encode(
                                request.password()))
                .salt(salt)
                .build();

        var saved = userRepository.save(user);

        return new RegisterResponse(
                saved.getId(),
                saved.getEmail()
        );
    }

    private String hashToken(String token) {

        try {

            MessageDigest digest =
                    MessageDigest.getInstance("SHA-256");

            byte[] hash =
                    digest.digest(token.getBytes());

            return Base64.getEncoder()
                    .encodeToString(hash);

        } catch (Exception e) {

            throw new RuntimeException(e);
        }
    }

    public AuthResponse login(
            LoginRequest request) {

        User user =
                userRepository.findByEmail(
                                request.email())
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Invalid credentials"));

        if (!passwordEncoder.matches(
                request.password(),
                user.getPasswordHash())) {

            throw new RuntimeException(
                    "Invalid credentials");
        }

        String accessToken =
                jwtService.generateAccessToken(
                        user.getId(),
                        user.getEmail());

        String refreshToken =
                UUID.randomUUID().toString();

        RefreshToken entity =
                RefreshToken.builder()
                        .user(user)
                        .tokenHash(
                                hashToken(refreshToken))
                        .expiresAt(
                                OffsetDateTime.now()
                                        .plusDays(7))
                        .build();

        refreshTokenRepository.save(entity);

        return new AuthResponse(
                accessToken,
                refreshToken);
    }

    public AuthResponse refresh(
            String refreshToken) {

        String hash =
                hashToken(refreshToken);

        RefreshToken token =
                refreshTokenRepository
                        .findByTokenHash(hash)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Invalid refresh token"));

        if (token.getRevoked()) {
            throw new RuntimeException(
                    "Refresh token revoked");
        }

        String accessToken =
                jwtService.generateAccessToken(
                        token.getUser().getId(),
                        token.getUser().getEmail());

        return new AuthResponse(
                accessToken,
                refreshToken);
    }
}