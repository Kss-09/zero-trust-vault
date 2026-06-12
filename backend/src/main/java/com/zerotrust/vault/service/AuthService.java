package com.zerotrust.vault.service;

import com.zerotrust.vault.dto.auth.*;
import com.zerotrust.vault.entity.RefreshToken;
import com.zerotrust.vault.entity.User;
import com.zerotrust.vault.repository.RefreshTokenRepository;
import com.zerotrust.vault.repository.UserRepository;
import com.zerotrust.vault.security.CurrentUserUtil;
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
    private final MfaService mfaService;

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

        if(Boolean.TRUE.equals(
                user.getMfaEnabled())) {

            return new AuthResponse(
                    null,
                    null,
                    true
            );
        }

        return new AuthResponse(
                accessToken,
                refreshToken,
                false
        );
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
                refreshToken,
                false);
    }

    public SaltResponse getSalt(String email){
        return userRepository
                .findByEmail(email)
                .map(user -> new SaltResponse(
                        user.getSalt()))
                .orElseGet(() ->
                        new SaltResponse("FAKE_SALT_FOR_UNKNOWN_USER"));
    }

    public void logout(
            String refreshToken) {

        String hash =
                hashToken(refreshToken);

        refreshTokenRepository
                .findByTokenHash(hash)
                .ifPresent(token -> {

                    token.setRevoked(true);

                    refreshTokenRepository
                            .save(token);
                });
    }

    public MfaSetupResponse setupMfa() {

        User user =
                userRepository.findById(
                                CurrentUserUtil.getUserId())
                        .orElseThrow();

        String secret =
                mfaService.generateSecret();

        user.setTotpSecret(secret);

        userRepository.save(user);

        String qrUrl =
                "otpauth://totp/ZeroTrustVault:"
                        + user.getEmail()
                        + "?secret="
                        + secret
                        + "&issuer=ZeroTrustVault";

        return new MfaSetupResponse(
                secret,
                qrUrl
        );
    }

    public void verifyMfa(
            Integer code) {

        User user =
                userRepository.findById(
                                CurrentUserUtil.getUserId())
                        .orElseThrow();

        boolean valid =
                mfaService.verify(
                        user.getTotpSecret(),
                        code);

        if (!valid) {
            throw new RuntimeException(
                    "Invalid MFA code");
        }

        user.setMfaEnabled(true);

        userRepository.save(user);
    }

    public AuthResponse completeMfaLogin(
            MfaLoginRequest request) {

        User user =
                userRepository.findByEmail(
                                request.email())
                        .orElseThrow();

        boolean valid =
                mfaService.verify(
                        user.getTotpSecret(),
                        request.code());

        if(!valid) {

            throw new RuntimeException(
                    "Invalid MFA code");
        }

        String accessToken =
                jwtService.generateAccessToken(
                        user.getId(),
                        user.getEmail());

        String refreshToken =
                UUID.randomUUID()
                        .toString();

        return new AuthResponse(
                accessToken,
                refreshToken,
                false
        );
    }
}