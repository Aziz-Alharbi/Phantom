package com.example.nuzul.Repository;

import com.example.nuzul.Model.Permission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PermissionRepository extends JpaRepository<Permission, Integer> {


    Permission findPermissionById(Integer id);
}
