package com.zerotrust.vault.dto.auth;

public record MfaLoginRequest(
        String email,
        Integer code
) {
}
