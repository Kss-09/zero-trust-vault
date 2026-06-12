package com.zerotrust.vault.dto.document;

import java.time.OffsetDateTime;
import java.util.UUID;

public record UploadResponse(
        UUID id,
        String fileName,
        Long fileSize,
        OffsetDateTime uploadedAt
) {
}
