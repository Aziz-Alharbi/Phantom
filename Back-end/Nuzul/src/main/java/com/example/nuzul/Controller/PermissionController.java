package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.Model.Permission;
import com.example.nuzul.Service.PermissionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/permission")
@RequiredArgsConstructor
public class PermissionController {

    private final PermissionService permissionService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getPermission(@PathVariable Integer id ) {
        return ResponseEntity.status(HttpStatus.OK).body(permissionService.getPermission(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(permissionService.getAll());
    }


    @PostMapping("/add")
    public ResponseEntity<?> addPermission(@Valid @RequestBody Permission permission ) {
        permissionService.add(permission);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Permission has been created successfully !"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updatePermission(@Valid @RequestBody Permission oldPermission , @PathVariable Integer id ) {
        permissionService.updatePermission(oldPermission, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Permission has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deletePermission(@PathVariable Integer id ) {
        permissionService.deletePermission(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Permission has been deleted successfully !"));
    }



}
