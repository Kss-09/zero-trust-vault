package com.zerotrust.vault.service;

import io.minio.*;
import io.minio.errors.ErrorResponseException;
import io.minio.messages.Item;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MinioService {

    private final MinioClient minioClient;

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
    }

    public InputStream downloadFile(
            String objectKey) throws Exception {

        return minioClient.getObject(
                GetObjectArgs.builder()
                        .bucket(BUCKET)
                        .object(objectKey)
                        .build()
        );
    }

    public void deleteFile(
            String objectKey) throws Exception {

        minioClient.removeObject(
                RemoveObjectArgs.builder()
                        .bucket(BUCKET)
                        .object(objectKey)
                        .build()
        );
    }
}