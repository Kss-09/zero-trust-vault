package com.zerotrust.vault.dto.auth;

public record MfaVerifyRequest(
        Integer code
) {
}