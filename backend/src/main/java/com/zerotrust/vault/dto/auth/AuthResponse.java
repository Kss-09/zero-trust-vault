// src/main/java/com/zerotrust/vault/dto/auth/AuthResponse.java
package com.zerotrust.vault.dto.auth;

public record AuthResponse(
        String accessToken,
        String refreshToken,
        boolean mfaRequired
) {
}