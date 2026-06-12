package com.zerotrust.vault.service;

import com.zerotrust.vault.entity.AuditLog;
import com.zerotrust.vault.entity.Document;
import com.zerotrust.vault.entity.User;
import com.zerotrust.vault.repository.AuditLogRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    public void log(
            User user,
            Document document,
            String action,
            HttpServletRequest request) {

        String ipAddress =
                request.getHeader("X-Forwarded-For");

        if (ipAddress == null || ipAddress.isBlank()) {
            ipAddress = request.getRemoteAddr();
        }

        AuditLog auditLog =
                AuditLog.builder()
                        .user(user)
                        .document(document)
                        .action(action)
                        .ipAddress(ipAddress)
                        .userAgent(
                                request.getHeader("User-Agent"))
                        .metadata("{}")
                        .build();

        auditLogRepository.save(auditLog);
    }
}