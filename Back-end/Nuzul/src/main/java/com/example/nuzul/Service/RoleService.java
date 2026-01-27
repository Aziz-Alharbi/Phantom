package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.Model.Role;
import com.example.nuzul.Model.RolePermission;
import com.example.nuzul.Repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RoleService {

    private final RoleRepository roleRepository;

    public List<Role> getAll (){
        return roleRepository.findAll();
    }

    public Role getRole (Integer id){
        Role rolePermission = roleRepository.findRoleById(id);

        if (rolePermission == null){
            throw new ApiException("Role not found !");
        }

        return rolePermission;

    }


    public void add(Role role) {
        Role newRole = new Role();
        // set DTO values
        newRole.setName(role.getName());
        newRole.setDescription(role.getDescription());

        roleRepository.save(newRole);
    }

    public void updateRole(Role newRole, Integer id){

        Role role = roleRepository.findRoleById(id);

        if (role == null){
            throw new ApiException("Role not found !");
        }

        role.setName(newRole.getName());
        role.setDescription(newRole.getDescription());

        roleRepository.save(role);
    }

    public void deleteRole(Integer id){

        Role role = roleRepository.findRoleById(id);

        if (role == null){
            throw new ApiException("Role not found !");
        }

        roleRepository.delete(role);
    }
}