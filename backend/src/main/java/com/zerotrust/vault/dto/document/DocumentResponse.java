package com.zerotrust.vault.dto.document;

import java.time.OffsetDateTime;
import java.util.UUID;

public record DocumentResponse(
        UUID id,
        String fileName,
        Long fileSizeBytes,
        String mimeType,
        OffsetDateTime createdAt
) {
}