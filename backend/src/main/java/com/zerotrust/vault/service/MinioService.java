package com.zerotrust.vault.service;

import io.minio.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.io.InputStream;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MinioService {

    private final MinioClient minioClient;
    private static final Logger log = LoggerFactory.getLogger(AuthService.class);

    private static final String BUCKET = "vault-files";

    public String generateObjectKey(
            UUID userId,
            String fileName) {

        return String.format(
                "users/%s/%s/%s",
                userId,
                UUID.randomUUID(),
                fileName
        );
    }

    public void uploadFile(
            String objectKey,
            InputStream inputStream,
            long size,
            String contentType) throws Exception {


        minioClient.putObject(
                PutObjectArgs.builder()
                        .bucket(BUCKET)
                        .object(objectKey)
                        .stream(inputStream, size, -1)
                        .contentType(contentType)
                        .build()
        );
        log.info("Uploading object {} to MinIO", objectKey);
    }

    public InputStream downloadFile(
            String objectKey) throws Exception {
        log.info("Downloading object {} from MinIO", objectKey);

        return minioClient.getObject(
                GetObjectArgs.builder()
                        .bucket(BUCKET)
                        .object(objectKey)
                        .build()
        );
    }

    public void deleteFile(
            String objectKey) throws Exception {
        log.info("Deleting object {} from MinIO", objectKey);

        minioClient.removeObject(
                RemoveObjectArgs.builder()
                        .bucket(BUCKET)
                        .object(objectKey)
                        .build()
        );
    }
}