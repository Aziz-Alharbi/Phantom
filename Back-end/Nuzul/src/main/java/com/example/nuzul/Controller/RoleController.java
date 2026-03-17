package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.RoleCreateDTO;
import com.example.nuzul.Service.RoleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/role")
@RequiredArgsConstructor
public class RoleController {

    private final RoleService roleService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getRole(@PathVariable Long id ) {
        return ResponseEntity.status(HttpStatus.OK).body(roleService.getRole(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(roleService.getAll());
    }


    @PostMapping("/add")
    public ResponseEntity<?> addRole(@Valid @RequestBody RoleCreateDTO dto, @RequestParam Long ownerId) {
        roleService.addRole(dto, ownerId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse("Role has been created successfully !"));
    }


    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateRole(@PathVariable Long id ,@Valid @RequestBody RoleCreateDTO role ,  @RequestParam Long ownerId) {
        roleService.update(id, role, ownerId);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Role has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteRole(@PathVariable Long id,  @RequestParam Long ownerId ) {
        roleService.deleteRole(id, ownerId);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Role has been deleted successfully !"));
    }


}
