package com.zerotrust.vault.service;

import com.warrenstrange.googleauth.*;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class MfaService {
    private static final Logger log = LoggerFactory.getLogger(MfaService.class);
    private final GoogleAuthenticator
            googleAuthenticator =
            new GoogleAuthenticator();

    public String generateSecret() {

        GoogleAuthenticatorKey key =
                googleAuthenticator.createCredentials();

        log.info("Generated new MFA secret.");

        return key.getKey();
    }

    public boolean verify(
            String secret,
            int code) {

        boolean valid = googleAuthenticator.authorize(
                secret,
                code);

        if (valid) {
            log.info("MFA verification successful.");
        } else {
            log.warn("MFA verification failed.");
        }

        return valid;
    }
}