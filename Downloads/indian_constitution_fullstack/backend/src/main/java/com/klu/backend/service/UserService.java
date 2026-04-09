package com.klu.backend.service;

import com.klu.backend.dto.UserDTO;
import com.klu.backend.entity.User;
import com.klu.backend.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository repo;
    private final ModelMapper mapper;

    public UserService(UserRepository repo, ModelMapper mapper) {
        this.repo = repo;
        this.mapper = mapper;
    }

    public UserDTO save(User user) {
        return mapper.map(repo.save(user), UserDTO.class);
    }

    public List<UserDTO> getAll() {
        return repo.findAll()
                .stream()
                .map(u -> mapper.map(u, UserDTO.class))
                .toList();
    }
}