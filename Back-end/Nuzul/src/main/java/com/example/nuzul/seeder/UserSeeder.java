package com.example.nuzul.seeder;

import com.example.nuzul.Model.Role;
import com.example.nuzul.Model.User;
import com.example.nuzul.Repository.RoleRepository;
import com.example.nuzul.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.annotation.Order;

import java.time.LocalDateTime;

@Component
@Order(20)
@RequiredArgsConstructor
public class UserSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Value("${NUZUL_ADMIN_EMAIL:}")
    private String adminEmail;

    @Value("${NUZUL_ADMIN_PASSWORD:}")
    private String adminPassword;

    @Override
    public void run(String... args) {
        if (adminEmail.isBlank() && adminPassword.isBlank()) return;
        if (adminEmail.isBlank() || adminPassword.isBlank() || adminPassword.length() < 12) {
            throw new IllegalStateException("Provide an admin email and a password of at least 12 characters");
        }
        createAdminIfNotExists();
    }

    private void createAdminIfNotExists() {
        if (userRepository.findByEmail(adminEmail) == null) {
            Role adminRole = roleRepository.findByName("ADMIN");
            if (adminRole == null) {
                // If ADMIN role doesn't exist yet, we can't create the admin user.
                // It should be created by RoleSeeder first.
                return;
            }

            User admin = new User();
            admin.setFirstName("System");
            admin.setLastName("Admin");
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole(adminRole);
            admin.setIsAdmin(true);
            admin.setStatus(User.Status.ACTIVE);
            admin.setCreatedAt(LocalDateTime.now());
            
            userRepository.save(admin);
        }
    }
}
