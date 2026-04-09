package com.example.nuzul.seeder;

import com.example.nuzul.Model.Role;
import com.example.nuzul.Model.User;
import com.example.nuzul.Repository.RoleRepository;
import com.example.nuzul.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class UserSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        createAdminIfNotExists();
    }

    private void createAdminIfNotExists() {
        String adminEmail = "admin@nuzul.com";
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
            admin.setPassword(passwordEncoder.encode("admin")); // Default password
            admin.setRole(adminRole);
            admin.setIsAdmin(true);
            admin.setStatus(User.Status.ACTIVE);
            admin.setCreatedAt(LocalDateTime.now());
            
            userRepository.save(admin);
            System.out.println("Default Admin account created: " + adminEmail);
        }
    }
}
