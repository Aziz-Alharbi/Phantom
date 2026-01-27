package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.Model.Permission;
import com.example.nuzul.Model.RolePermission;
import com.example.nuzul.Repository.PermissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PermissionService {

    private final PermissionRepository PermissionRepository;


    public List<Permission> getAll (){
        return PermissionRepository.findAll();
    }

    public Permission getPermission (Integer id){
        Permission permission = PermissionRepository.findPermissionById(id);

        if (permission == null){
            throw new ApiException("Permission permission not found !");
        }

        return permission;
    }


    public void add(Permission newPermission) {
        Permission permission = new Permission();
        // set DTO values
        permission.setDescription(newPermission.getDescription());
        permission.setCode(newPermission.getCode());

        PermissionRepository.save(permission);
    }



    public void updatePermission(Permission newPermission, Integer id){

        Permission permission = PermissionRepository.findPermissionById(id);

        if (permission == null){
            throw new ApiException("Permission not found !");
        }

        permission.setDescription(newPermission.getDescription());
        permission.setCode(newPermission.getCode());

        PermissionRepository.save(permission);
    }

    public void deletePermission(Integer id){

        Permission permission = PermissionRepository.findPermissionById(id);

        if (permission == null){
            throw new ApiException("Permission permission not found !");
        }

        PermissionRepository.delete(permission);
    }

}