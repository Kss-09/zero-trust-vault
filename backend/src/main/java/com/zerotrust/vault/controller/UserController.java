package com.zerotrust.vault.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @GetMapping("/me")
    public String me() {

        return "Authenticated User";
    }
}