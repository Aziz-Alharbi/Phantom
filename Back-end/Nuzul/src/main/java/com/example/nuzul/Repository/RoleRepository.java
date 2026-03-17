package com.example.nuzul.Repository;

import com.example.nuzul.Model.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RoleRepository extends JpaRepository<Role, Long> {


    Role findRoleById(Long id);

    Role findByName(String owner);
}
