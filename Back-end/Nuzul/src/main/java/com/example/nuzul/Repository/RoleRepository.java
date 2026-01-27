package com.example.nuzul.Repository;

import com.example.nuzul.Model.Role;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RoleRepository extends JpaRepository<Role, Integer> {


    Role findRoleById(Integer id);
}
