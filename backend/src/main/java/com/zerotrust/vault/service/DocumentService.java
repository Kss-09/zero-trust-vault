package com.zerotrust.vault.service;

import com.zerotrust.vault.dto.document.DocumentMetadataResponse;
import com.zerotrust.vault.dto.document.DocumentResponse;
import com.zerotrust.vault.dto.document.UploadResponse;
import com.zerotrust.vault.entity.Document;
import com.zerotrust.vault.entity.User;
import com.zerotrust.vault.exception.DocumentNotFoundException;
import com.zerotrust.vault.exception.custom.ResourceNotFoundException;
import com.zerotrust.vault.repository.DocumentRepository;
import com.zerotrust.vault.repository.UserRepository;
import com.zerotrust.vault.security.CurrentUserUtil;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.io.InputStream;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DocumentService {

    private final UserRepository userRepository;
    private final DocumentRepository documentRepository;
    private final MinioService minioService;
    private final AuditLogService auditLogService;
    private final AuthService authService;
    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    @Transactional
    public UploadResponse uploadDocument(
            MultipartFile file,
            String encryptedAesKey,
            String keyIv,
            String iv,
            String checksum,
            String fileName,
            String mimeType,
            HttpServletRequest request)
            throws Exception {

        User user =
                userRepository.findById(
                                CurrentUserUtil.getUserId())
                        .orElseThrow(() ->
                                new ResourceNotFoundException("User not found"));

        String objectKey =
                minioService.generateObjectKey(
                        user.getId(),
                        fileName);

        minioService.uploadFile(
                objectKey,
                file.getInputStream(),
                file.getSize(),
                mimeType);

        Document document =
                Document.builder()
                        .user(user)
                        .fileName(fileName)
                        .s3Key(objectKey)
                        .encryptedAesKey(encryptedAesKey)
                        .keyIv(keyIv)
                        .iv(iv)
                        .checksum(checksum)
                        .mimeType(mimeType)
                        .fileSizeBytes(file.getSize())
                        .build();

        Document saved =
                documentRepository.save(document);

        user.setStorageUsedBytes(
                user.getStorageUsedBytes()
                        + file.getSize());

        auditLogService.log(
                user,
                saved,
                "UPLOAD",
                request);
        log.info("File '{}' uploaded successfully", document.getId());

        return new UploadResponse(
                saved.getId(),
                saved.getFileName(),
                saved.getFileSizeBytes(),
                saved.getCreatedAt()
        );
    }

    public Page<DocumentResponse> listDocuments(
            int page,
            int size) {

        UUID userId =
                CurrentUserUtil.getUserId();

        return documentRepository
                .findByUserIdAndIsDeletedFalse(
                        userId,
                        PageRequest.of(
                                page,
                                size,
                                Sort.by(
                                        Sort.Direction.DESC,
                                        "createdAt")))
                .map(doc ->
                        new DocumentResponse(
                                doc.getId(),
                                doc.getFileName(),
                                doc.getFileSizeBytes(),
                                doc.getMimeType(),
                                doc.getCreatedAt()));
    }

    public DocumentMetadataResponse getMetadata(
            UUID documentId,
            HttpServletRequest request) {

        UUID userId =
                CurrentUserUtil.getUserId();

        Document document =
                documentRepository
                        .findByIdAndUserIdAndIsDeletedFalse(
                                documentId,
                                userId)
                        .orElseThrow(
                                () -> new DocumentNotFoundException(
                                        "Document not found"));

        auditLogService.log(
                document.getUser(),
                document,
                "DOWNLOAD_METADATA",
                request);

        return new DocumentMetadataResponse(
                document.getEncryptedAesKey(),
                document.getKeyIv(),
                document.getIv(),
                document.getChecksum(),
                document.getFileName(),
                document.getMimeType());
    }

    public InputStream download(
            UUID documentId,
            HttpServletRequest request)
            throws Exception {
        log.info("Downloading document {}", documentId);

        UUID userId =
                CurrentUserUtil.getUserId();

        Document document =
                documentRepository
                        .findByIdAndUserIdAndIsDeletedFalse(
                                documentId,
                                userId)
                        .orElseThrow(
                                () -> new DocumentNotFoundException(
                                        "Document not found"));

        auditLogService.log(
                document.getUser(),
                document,
                "DOWNLOAD",
                request);

        return minioService.downloadFile(
                document.getS3Key());
    }

    @Transactional
    public void deleteDocument(
            UUID documentId,
            HttpServletRequest request)
            throws Exception {
        log.info("Deleting document {}", documentId);

        UUID userId =
                CurrentUserUtil.getUserId();

        Document document =
                documentRepository
                        .findByIdAndUserIdAndIsDeletedFalse(
                                documentId,
                                userId)
                        .orElseThrow(
                                () -> new DocumentNotFoundException(
                                        "Document not found"));

        document.setIsDeleted(true);

        documentRepository.save(document);

        minioService.deleteFile(
                document.getS3Key());

        User user =
                document.getUser();

        user.setStorageUsedBytes(
                Math.max(
                        0,
                        user.getStorageUsedBytes()
                                - document.getFileSizeBytes()));

        auditLogService.log(
                user,
                document,
                "DELETE",
                request);
    }
}