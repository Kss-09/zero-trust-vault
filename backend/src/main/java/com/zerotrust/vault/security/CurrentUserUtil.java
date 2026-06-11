package com.zerotrust.vault.security;

import org.springframework.security.core.context.SecurityContextHolder;

import java.util.UUID;

public class CurrentUserUtil {

    private CurrentUserUtil() {
    }

    public static UUID getUserId() {

        Object principal =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication()
                        .getPrincipal();

        return UUID.fromString(
                principal.toString());
    }
}