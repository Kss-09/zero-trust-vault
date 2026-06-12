package com.zerotrust.vault.security;

import org.springframework.security.core.context.SecurityContextHolder;

import java.util.UUID;

public class CurrentUserUtil {

    private CurrentUserUtil() {
    }

    public static UUID getUserId() {

        JwtUserPrincipal principal =
                (JwtUserPrincipal)
                        SecurityContextHolder
                                .getContext()
                                .getAuthentication()
                                .getPrincipal();

        return principal.userId();
    }

    public static String getEmail() {

        JwtUserPrincipal principal =
                (JwtUserPrincipal)
                        SecurityContextHolder
                                .getContext()
                                .getAuthentication()
                                .getPrincipal();

        return principal.email();
    }
}