package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.MaintenanceDTO;
import com.example.nuzul.Service.MaintenanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/maintenance")
@RequiredArgsConstructor
public class MaintenanceController {

    private final MaintenanceService maintenanceService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getMaintenance(@PathVariable Integer id ) {
        return ResponseEntity.status(HttpStatus.OK).body(maintenanceService.getMaintenance(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(maintenanceService.getAll());
    }


    @PostMapping("/add")
    public ResponseEntity<?> addMaintenance(@Valid @RequestBody MaintenanceDTO maintenanceDTO ) {
        maintenanceService.add(maintenanceDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Maintenance created successfully"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateMaintenance(@Valid @RequestBody MaintenanceDTO maintenanceDTO, @PathVariable Integer id ) {
        maintenanceService.updateMaintenance(maintenanceDTO, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Maintenance has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteMaintenance(@PathVariable Integer id ) {
        maintenanceService.deleteMaintenance(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Maintenance has been deleted successfully !"));
    }
}
