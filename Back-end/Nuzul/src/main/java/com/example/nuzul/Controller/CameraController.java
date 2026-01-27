package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.CameraDTO;
import com.example.nuzul.Service.CameraService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/camera")
@RequiredArgsConstructor
public class CameraController {

    private final CameraService cameraService;


    @GetMapping("/get/{id}")
    public ResponseEntity<?> getCamera(@PathVariable Integer id ) {
        return ResponseEntity.status(HttpStatus.OK).body(cameraService.getCamera(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(cameraService.getAll());
    }

    @PostMapping("/add")
    public ResponseEntity<?> addCamera(@Valid @RequestBody CameraDTO cameraDTO ) {
        cameraService.add(cameraDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Camera added successfully"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateCamera(@Valid @RequestBody CameraDTO cameraDTO , @PathVariable Integer id ) {
        cameraService.updateCamera(cameraDTO, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Camera has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteCamera(@PathVariable Integer id ) {
        cameraService.deleteCamera(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Camera has been deleted successfully !"));
    }

}
