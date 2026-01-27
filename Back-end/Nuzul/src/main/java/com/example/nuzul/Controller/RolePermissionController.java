package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.Model.RolePermission;
import com.example.nuzul.Service.RolePermissionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/rolePermission")
@RequiredArgsConstructor
public class RolePermissionController {

    private final RolePermissionService rolePermissionService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getRolePermission(@PathVariable Integer id ) {
        return ResponseEntity.status(HttpStatus.OK).body(rolePermissionService.getRolePermission(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(rolePermissionService.getAll());
    }


    @PostMapping("/add")
    public ResponseEntity<?> addRolePermission(@Valid @RequestBody RolePermission rolePermission ) {
        rolePermissionService.add(rolePermission);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("RolePermission has been created successfully !"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateRolePermission(@Valid @RequestBody RolePermission rolePermission , @PathVariable Integer id ) {
        rolePermissionService.updateRolePermission(rolePermission, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("RolePermission has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteRolePermission(@PathVariable Integer id ) {
        rolePermissionService.deleteRolePermission(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("RolePermission has been deleted successfully !"));
    }



}
