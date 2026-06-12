package com.zerotrust.vault.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.OffsetDateTime;
import java.util.UUID;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User {

    @Id
    private UUID id;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Column(name = "mfa_secret")
    private String mfaSecret;

    @Column(name = "mfa_enabled")
    private Boolean mfaEnabled;

    @Column(name = "totp_secret")
    private String totpSecret;

    @Column(nullable = false)
    private String salt;

    @Column(name = "storage_used_bytes")
    private Long storageUsedBytes;

    @Column(name = "created_at")
    private OffsetDateTime createdAt;

    @Column(name = "updated_at")
    private OffsetDateTime updatedAt;

    @PrePersist
    public void prePersist() {
        if (id == null) {
            id = UUID.randomUUID();
        }

        createdAt = OffsetDateTime.now();
        updatedAt = OffsetDateTime.now();

        if (storageUsedBytes == null) {
            storageUsedBytes = 0L;
        }

        if (mfaEnabled == null) {
            mfaEnabled = false;
        }
    }

    @PreUpdate
    public void preUpdate() {
        updatedAt = OffsetDateTime.now();
    }
}


