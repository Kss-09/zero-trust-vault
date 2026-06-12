package com.zerotrust.vault.service;

import com.warrenstrange.googleauth.*;
import org.springframework.stereotype.Service;

@Service
public class MfaService {

    private final GoogleAuthenticator
            googleAuthenticator =
            new GoogleAuthenticator();

    public String generateSecret() {

        GoogleAuthenticatorKey key =
                googleAuthenticator
                        .createCredentials();

        return key.getKey();
    }

    public boolean verify(
            String secret,
            int code) {

        return googleAuthenticator
                .authorize(
                        secret,
                        code);
    }
}