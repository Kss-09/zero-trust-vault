package com.zerotrust.vault.dto.auth;

public record MfaSetupResponse(
        String secret,
        String qrUrl
) {
}