package com.zerotrust.vault.controller;

import com.zerotrust.vault.security.CurrentUserUtil;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @GetMapping("/me")
    public Map<String, Object> me() {

        return Map.of(
                "userId",
                CurrentUserUtil.getUserId(),
                "email",
                CurrentUserUtil.getEmail()
        );
    }
}