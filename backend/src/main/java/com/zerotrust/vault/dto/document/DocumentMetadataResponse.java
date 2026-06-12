package com.zerotrust.vault.dto.document;

public record DocumentMetadataResponse(
        String encryptedAesKey,
        String keyIv,
        String iv,
        String checksum,
        String fileName,
        String mimeType
) {
}