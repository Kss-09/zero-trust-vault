package com.zerotrust.vault.controller;

import com.zerotrust.vault.dto.auth.*;
import com.zerotrust.vault.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.tags.Tag;

@Tag(name = "Authentication")
@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    @Operation(summary = "User registration")
    @ResponseStatus(HttpStatus.CREATED)
    public RegisterResponse register(
            @Valid
            @RequestBody RegisterRequest request) {

        return authService.register(request);
    }

    @PostMapping("/login")
    @Operation(summary = "User login")
    public AuthResponse login(
            @Valid
            @RequestBody LoginRequest request) {

        return authService.login(request);
    }

    @PostMapping("/refresh")
    @Operation(summary = "Refresh access token")
    public AuthResponse refresh(
            @Valid
            @RequestBody RefreshRequest request) {

        return authService.refresh(
                request.refreshToken());
    }

    @GetMapping("/salt")
    public SaltResponse getSalt(@RequestParam String email){
        return authService.getSalt(email);
    }

    @PostMapping("/logout")
    @Operation(summary = "Logout user")
    public ResponseEntity<Void> logout(
            @RequestBody LogoutRequest request) {

        authService.logout(
                request.refreshToken());

        return ResponseEntity.ok()
                .build();
    }

    @GetMapping("/mfa/setup")
    @Operation(summary = "Setup MFA")
    public MfaSetupResponse setupMfa() {

        return authService.setupMfa();
    }

    @PostMapping("/mfa/verify")
    @Operation(summary = "Setup MFA")
    public ResponseEntity<Void> verifyMfa(
            @RequestBody
            MfaVerifyRequest request) {

        authService.verifyMfa(
                request.code());

        return ResponseEntity.ok()
                .build();
    }

    @PostMapping("/mfa/login")
    @Operation(summary = "Complete MFA login")
    public AuthResponse completeMfaLogin(
            @RequestBody
            MfaLoginRequest request) {

        return authService
                .completeMfaLogin(
                        request);
    }
}