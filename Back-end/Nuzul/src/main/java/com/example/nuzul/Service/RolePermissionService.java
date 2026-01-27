package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;

import com.example.nuzul.Model.RolePermission;
import com.example.nuzul.Repository.RolePermissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RolePermissionService {

    private final RolePermissionRepository rolePermissionRepository;

    public List<RolePermission> getAll (){
        return rolePermissionRepository.findAll();
    }

    public RolePermission getRolePermission (Integer id){
        RolePermission rolePermission = rolePermissionRepository.findRolePermissionById(id);

        if (rolePermission == null){
            throw new ApiException("Role permission not found !");
        }

        return rolePermission;

    }

    public void add(RolePermission rolePermission) {
        RolePermission newRolePermission = new RolePermission();
        // set DTO values
        newRolePermission.setRoleId(rolePermission.getRoleId());
        newRolePermission.setPermissionId(rolePermission.getPermissionId());

        rolePermissionRepository.save(newRolePermission);
    }


    public void updateRolePermission(RolePermission rolePermission, Integer id){

        RolePermission oldRolePermission = rolePermissionRepository.findRolePermissionById(id);

        if (oldRolePermission == null){
            throw new ApiException("Role permission not found !");
        }

        oldRolePermission.setRoleId(rolePermission.getRoleId());
        oldRolePermission.setPermissionId(rolePermission.getPermissionId());

        rolePermissionRepository.save(rolePermission);
    }

    public void deleteRolePermission(Integer id){

        RolePermission rolePermission = rolePermissionRepository.findRolePermissionById(id);

        if (rolePermission == null){
            throw new ApiException("Role permission not found !");
        }

        rolePermissionRepository.delete(rolePermission);
    }

}