package com.zerotrust.vault.dto.auth;

import java.util.UUID;

public record RegisterResponse(
        UUID userId,
        String email
) {
}