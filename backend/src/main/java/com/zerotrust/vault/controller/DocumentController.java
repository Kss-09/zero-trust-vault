package com.zerotrust.vault.controller;

import com.zerotrust.vault.dto.document.DocumentMetadataResponse;
import com.zerotrust.vault.dto.document.DocumentResponse;
import com.zerotrust.vault.dto.document.UploadResponse;
import com.zerotrust.vault.service.DocumentService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.InputStream;
import java.util.UUID;

@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;

    @GetMapping("/health/minio")
    public String health(){
        return "MinIo connected";
    }

    @GetMapping("/{id}/metadata")
    public DocumentMetadataResponse metadata(

            @PathVariable UUID id,
            HttpServletRequest request) {

        return documentService.getMetadata(
                id,
                request);
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<byte[]> download(
            @PathVariable UUID id,
            HttpServletRequest request)
            throws Exception {

        InputStream stream =
                documentService.download(
                        id,
                        request);

        byte[] bytes =
                stream.readAllBytes();

        return ResponseEntity.ok()
                .body(bytes);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(

            @PathVariable UUID id,
            HttpServletRequest request)
            throws Exception {

        documentService.deleteDocument(
                id,
                request);

        return ResponseEntity.noContent()
                .build();
    }

    @GetMapping
    public Page<DocumentResponse> listDocuments(

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size) {

        return documentService.listDocuments(
                page,
                size);
    }

    @PostMapping("/upload")
    public UploadResponse upload(
            @RequestParam MultipartFile file,
            @RequestParam String encryptedAesKey,
            @RequestParam String keyIv,
            @RequestParam String iv,
            @RequestParam String checksum,
            @RequestParam String fileName,
            @RequestParam String mimeType,
            HttpServletRequest request)
            throws Exception {
        System.out.println("Upload endpoint reached");
        try {
            return documentService.uploadDocument(
                    file,
                    encryptedAesKey,
                    keyIv,
                    iv,
                    checksum,
                    fileName,
                    mimeType,
                    request);

        } catch (Exception e) {
            e.printStackTrace();
            throw e;
        }
    }
}