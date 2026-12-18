package com.example.nuzul.seeder;

import com.example.nuzul.Model.Role;
import com.example.nuzul.Repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@org.springframework.core.annotation.Order(10)
public class RoleSeeder implements CommandLineRunner {

    private final RoleRepository roleRepository;

    public RoleSeeder(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }

    @Override
    public void run(String... args) {
//        createRoleIfNotExists("OWNER", "Hotel Owner");
//        createRoleIfNotExists("MANAGER", "Hotel Manager");
//        createRoleIfNotExists("RECEPTIONIST", "Front Desk");
//        createRoleIfNotExists("HOUSEKEEPER", "Housekeeping");
        createRoleIfNotExists("ADMIN", "System Administrator", true);
        createRoleIfNotExists("OWNER", "System Owner", true);
    }


    private void createRoleIfNotExists(String name, String desc, boolean isGlobal) {
        if (roleRepository.findByName(name) == null) {
            Role role = new Role();
            role.setName(name);
            role.setDescription(desc);
            role.setIsGlobal(isGlobal);
            roleRepository.save(role);
        }
    }
}

