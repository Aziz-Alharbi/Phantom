package com.example.nuzul.Repository;

import com.example.nuzul.Model.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {


    User findByEmail(@NotEmpty(message = "Email cannot be null") @Email(message = "Email is not valid") String email);
}
