package com.klu.backend.controller;

import com.klu.backend.dto.UserDTO;
import com.klu.backend.entity.User;
import com.klu.backend.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @PostMapping
    public UserDTO create(@RequestBody User user) {
        return service.save(user);
    }

    @GetMapping
    public List<UserDTO> getAll() {
        return service.getAll();
    }
}