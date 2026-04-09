package com.klu.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.klu.backend.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
}