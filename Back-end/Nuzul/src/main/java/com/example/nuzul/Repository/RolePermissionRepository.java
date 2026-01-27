package com.example.nuzul.Repository;

import com.example.nuzul.Model.RolePermission;
import jakarta.validation.constraints.NotEmpty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RolePermissionRepository extends JpaRepository<RolePermission, Integer> {


    RolePermission findRolePermissionById(Integer id);
}
