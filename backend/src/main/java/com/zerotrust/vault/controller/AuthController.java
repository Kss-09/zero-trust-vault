package com.zerotrust.vault.controller;

import com.zerotrust.vault.dto.auth.*;
import com.zerotrust.vault.dto.common.ApiResponse;
import com.zerotrust.vault.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.tags.Tag;

@Tag(name = "Authentication")
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    @Operation(summary = "User registration")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<RegisterResponse> register(
            @Valid
            @RequestBody RegisterRequest request) {

        return ApiResponse.success("User registered", authService.register(request));
    }

    @PostMapping("/login")
    @Operation(summary = "User login")
    public ApiResponse<AuthResponse> login(
            @Valid
            @RequestBody LoginRequest request) {

        return ApiResponse.success("Login successful", authService.login(request));
    }

    @PostMapping("/refresh")
    @Operation(summary = "Refresh access token")
    public ApiResponse<AuthResponse> refresh(
            @Valid
            @RequestBody RefreshRequest request) {

        return ApiResponse.success("Token refreshed", authService.refresh(
                request.refreshToken()));
    }

    @GetMapping("/salt")
    public ApiResponse<SaltResponse> getSalt(@RequestParam String email){
        return ApiResponse.success("Salt fetched", authService.getSalt(email));
    }

    @PostMapping("/logout")
    @Operation(summary = "Logout user")
    public ApiResponse<Void> logout(
            @RequestBody LogoutRequest request) {

        authService.logout(
                request.refreshToken());

        return ApiResponse.success("Logout successful", null);
    }

    @GetMapping("/mfa/setup")
    @Operation(summary = "Setup MFA")
    public ApiResponse<MfaSetupResponse> setupMfa() {

        return ApiResponse.success("MFA setup generated", authService.setupMfa());
    }

    @PostMapping("/mfa/verify")
    @Operation(summary = "Setup MFA")
    public ApiResponse<Void> verifyMfa(
            @RequestBody
            MfaVerifyRequest request) {

        authService.verifyMfa(
                request.code());

        return ApiResponse.success("MFA verified", null);
    }

    @PostMapping("/mfa/login")
    @Operation(summary = "Complete MFA login")
    public ApiResponse<AuthResponse> completeMfaLogin(
            @RequestBody
            MfaLoginRequest request) {

        return ApiResponse.success("Login successful", authService
                .completeMfaLogin(
                        request));
    }
}