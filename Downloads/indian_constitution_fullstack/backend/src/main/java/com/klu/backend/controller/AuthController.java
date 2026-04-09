package com.klu.backend.controller;

import com.klu.backend.security.JWTUtil;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final JWTUtil jwtUtil;

    public AuthController(JWTUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public String login(@RequestBody Map<String, String> user) {

        if ("admin".equals(user.get("username"))) {
            return jwtUtil.generateToken(user.get("username"));
        }

        throw new RuntimeException("Invalid Credentials");
    }
}