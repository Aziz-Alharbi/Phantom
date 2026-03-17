package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.RoomTypeDTO;
import com.example.nuzul.Service.RoomTypeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/room_type")
@RequiredArgsConstructor
public class RoomTypeController {

    private final RoomTypeService roomTypeService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getRoomTypePricing(@PathVariable Long id ) {
        return ResponseEntity.status(HttpStatus.OK).body(roomTypeService.getRoomType(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(roomTypeService.getAll());
    }

    @PostMapping("/set")
    public ResponseEntity<?> addRoomType(@Valid @RequestBody RoomTypeDTO roomTypeDTO) {
        roomTypeService.addRoomType(roomTypeDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Room type is set successfully"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateRoomType(@Valid @RequestBody RoomTypeDTO roomTypeDTO, @PathVariable Long id ) {
        roomTypeService.updateRoomType(roomTypeDTO, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Room type has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteRoomType(@PathVariable Long id ) {
        roomTypeService.deleteRoomType(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Delete room type has been deleted successfully !"));
    }

}
