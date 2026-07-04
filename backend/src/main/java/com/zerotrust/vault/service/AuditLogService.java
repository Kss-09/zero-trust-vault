package com.zerotrust.vault.service;

import com.zerotrust.vault.entity.AuditLog;
import com.zerotrust.vault.entity.Document;
import com.zerotrust.vault.entity.User;
import com.zerotrust.vault.repository.AuditLogRepository;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
@RequiredArgsConstructor
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;
    private static final Logger log =
            LoggerFactory.getLogger(AuditLogService.class);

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
                        .userAgent(request.getHeader("User-Agent"))
                        .metadata("{}")
                        .build();

        try {

            auditLogRepository.save(auditLog);

            log.info(
                    "Audit event '{}' recorded for user {}",
                    action,
                    user.getEmail());

        } catch (Exception ex) {

            log.error(
                    "Failed to record audit event '{}'",
                    action,
                    ex);

            throw ex;
        }
    }
}