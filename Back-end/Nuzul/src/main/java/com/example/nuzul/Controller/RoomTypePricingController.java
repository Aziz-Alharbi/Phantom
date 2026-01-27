package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.RoomTypePricingDTO;
import com.example.nuzul.Service.RoomTypePricingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/pricing")
@RequiredArgsConstructor
public class RoomTypePricingController {

    private final RoomTypePricingService roomTypePricingService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getRoomTypePricing(@PathVariable Integer id ) {
        return ResponseEntity.status(HttpStatus.OK).body(roomTypePricingService.getRoomTypePricing(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(roomTypePricingService.getAll());
    }

    @PostMapping("/set")
    public ResponseEntity<?> setPricing(@Valid @RequestBody RoomTypePricingDTO roomTypePricingDTO ) {
        roomTypePricingService.add(roomTypePricingDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Pricing is set successfully"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateRoomTypePricing(@Valid @RequestBody RoomTypePricingDTO roomTypePricingDTO, @PathVariable Integer id ) {
        roomTypePricingService.updateRoomTypePricing(roomTypePricingDTO, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Room type pricing has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteRoomTypePricing(@PathVariable Integer id ) {
        roomTypePricingService.deleteRoomTypePricing(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Delete room type pricing has been deleted successfully !"));
    }

}
