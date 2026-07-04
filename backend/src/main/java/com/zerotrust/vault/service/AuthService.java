package com.zerotrust.vault.service;

import com.zerotrust.vault.dto.auth.*;
import com.zerotrust.vault.entity.RefreshToken;
import com.zerotrust.vault.entity.User;
import com.zerotrust.vault.exception.ResourceAlreadyExistsException;
import com.zerotrust.vault.exception.custom.BadRequestException;
import com.zerotrust.vault.exception.custom.ResourceNotFoundException;
import com.zerotrust.vault.exception.custom.UnauthorizedException;
import com.zerotrust.vault.repository.RefreshTokenRepository;
import com.zerotrust.vault.repository.UserRepository;
import com.zerotrust.vault.security.CurrentUserUtil;
import com.zerotrust.vault.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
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
    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    public RegisterResponse register(RegisterRequest request) {

        log.info("Registration attempt for {}", request.email());
        if (userRepository.existsByEmail(request.email())) {
            throw new ResourceAlreadyExistsException("Email already exists");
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
        log.info("User registered successfully: {}", saved.getEmail());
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
        log.info("Login attempt for {}", request.email());
        User user =
                userRepository.findByEmail(
                                request.email())
                        .orElseThrow(
                                () -> new UnauthorizedException(
                                        "Invalid credentials"));

        if (!passwordEncoder.matches(
                request.password(),
                user.getPasswordHash())) {
            log.warn("Invalid login attempt for {}", request.email());
            throw new UnauthorizedException(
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
            log.info("MFA required for {}", user.getEmail());
            return new AuthResponse(
                    null,
                    null,
                    true
            );
        }
        log.info("User {} logged in successfully", user.getEmail());
        return new AuthResponse(
                accessToken,
                refreshToken,
                false
        );
    }

    public AuthResponse refresh(
            String refreshToken) {
        log.info("Refresh token request received");
        String hash =
                hashToken(refreshToken);

        RefreshToken token =
                refreshTokenRepository
                        .findByTokenHash(hash)
                        .orElseThrow(
                                () -> new UnauthorizedException(
                                        "Invalid refresh token"));

        if (token.getRevoked()) {
            log.warn("Revoked refresh token used");
            throw new UnauthorizedException(
                    "Refresh token revoked");
        }

        String accessToken =
                jwtService.generateAccessToken(
                        token.getUser().getId(),
                        token.getUser().getEmail());

        log.info("Access token refreshed for {}", token.getUser().getEmail());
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
                    log.info("User {} logged out", token.getUser().getEmail());
                    refreshTokenRepository
                            .save(token);
                });
    }

    public MfaSetupResponse setupMfa() {

        User user =
                userRepository.findById(
                                CurrentUserUtil.getUserId())
                        .orElseThrow(() ->
                                new ResourceNotFoundException("User not found"));
        log.info("MFA setup initiated for {}",
                user.getEmail());

        String secret =
                mfaService.generateSecret();

        user.setTotpSecret(secret);

        userRepository.save(user);
        log.info("MFA secret generated for {}", user.getEmail());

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
                        .orElseThrow(() ->
                                new ResourceNotFoundException("User not found"));

        boolean valid =
                mfaService.verify(
                        user.getTotpSecret(),
                        code);

        if (!valid) {
            log.warn("Invalid MFA verification for {}", user.getEmail());
            throw new BadRequestException(
                    "Invalid MFA code");
        }

        user.setMfaEnabled(true);

        userRepository.save(user);
        log.info("MFA enabled for {}", user.getEmail());
    }

    public AuthResponse completeMfaLogin(
            MfaLoginRequest request) {
        log.info("MFA login attempt for {}", request.email());

        User user =
                userRepository.findByEmail(
                                request.email())
                        .orElseThrow(() ->
                                new ResourceNotFoundException("User not found"));

        boolean valid =
                mfaService.verify(
                        user.getTotpSecret(),
                        request.code());

        if(!valid) {
            log.warn("Invalid MFA login for {}", request.email());

            throw new BadRequestException(
                    "Invalid MFA code");
        }

        String accessToken =
                jwtService.generateAccessToken(
                        user.getId(),
                        user.getEmail());

        String refreshToken =
                UUID.randomUUID()
                        .toString();
        log.info("User {} logged in using MFA", user.getEmail());

        return new AuthResponse(
                accessToken,
                refreshToken,
                false
        );
    }
}