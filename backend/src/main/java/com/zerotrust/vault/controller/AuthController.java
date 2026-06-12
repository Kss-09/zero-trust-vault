package com.zerotrust.vault.controller;

import com.zerotrust.vault.dto.auth.*;
import com.zerotrust.vault.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public RegisterResponse register(
            @Valid
            @RequestBody RegisterRequest request) {

        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(
            @Valid
            @RequestBody LoginRequest request) {

        return authService.login(request);
    }

    @PostMapping("/refresh")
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
    public ResponseEntity<Void> logout(
            @RequestBody LogoutRequest request) {

        authService.logout(
                request.refreshToken());

        return ResponseEntity.ok()
                .build();
    }

    @GetMapping("/mfa/setup")
    public MfaSetupResponse setupMfa() {

        return authService.setupMfa();
    }

    @PostMapping("/mfa/verify")
    public ResponseEntity<Void> verifyMfa(
            @RequestBody
            MfaVerifyRequest request) {

        authService.verifyMfa(
                request.code());

        return ResponseEntity.ok()
                .build();
    }

    @PostMapping("/mfa/login")
    public AuthResponse completeMfaLogin(
            @RequestBody
            MfaLoginRequest request) {

        return authService
                .completeMfaLogin(
                        request);
    }
}