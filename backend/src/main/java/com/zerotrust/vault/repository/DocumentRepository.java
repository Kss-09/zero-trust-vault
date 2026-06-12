package com.zerotrust.vault.repository;

import com.zerotrust.vault.entity.Document;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface DocumentRepository
        extends JpaRepository<Document, UUID> {

    Page<Document> findByUserIdAndIsDeletedFalse(
            UUID userId,
            Pageable pageable);

    Optional<Document> findByIdAndUserIdAndIsDeletedFalse(
            UUID documentId,
            UUID userId);
}