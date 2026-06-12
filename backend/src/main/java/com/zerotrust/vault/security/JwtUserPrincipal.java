package com.zerotrust.vault.security;

import java.util.UUID;

public record JwtUserPrincipal(
    UUID userId,
    String email
){

}
