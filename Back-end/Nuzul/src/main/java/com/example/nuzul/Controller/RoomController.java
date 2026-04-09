package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.BookingDTO;
import com.example.nuzul.DTOin.RoomDTO;
import com.example.nuzul.Model.Room;
import com.example.nuzul.Service.RoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/v1/room")
@RequiredArgsConstructor
public class RoomController {

    private final RoomService roomService;


    @GetMapping("/get/{id}")
    public ResponseEntity<?> getRoom(@PathVariable Long id ) {
        return ResponseEntity.status(HttpStatus.OK).body(roomService.getRoom(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(roomService.getAll());
    }


    @PostMapping("/add")
    public ResponseEntity<?> addRoom(@Valid @RequestBody RoomDTO roomDTO ) {
        roomService.add(roomDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Room created successfully"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateRoom(@Valid @RequestBody RoomDTO roomDTO, @PathVariable Long id ) {
        roomService.updateRoom(roomDTO, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Room has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteRoom(@PathVariable Long id ) {
        roomService.deleteRoom(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Room has been deleted successfully !"));
    }


    @GetMapping("/get/available")
    public ResponseEntity<?> getAvailableNum() {
        return ResponseEntity.status(HttpStatus.OK).body(roomService.getAvailableNum());
    }

    @GetMapping("/get/occupied")
    public ResponseEntity<?> getOccupiedNum() {
        return ResponseEntity.status(HttpStatus.OK).body(roomService.getOccupiedNum());
    }

    @GetMapping("/get/maintenance")
    public ResponseEntity<?> getMaintenanceNum() {
        return ResponseEntity.status(HttpStatus.OK).body(roomService.getMaintenanceNum());
    }

    @GetMapping("/get/reserved")
    public ResponseEntity<?> getReservedNum() {
        return ResponseEntity.status(HttpStatus.OK).body(roomService.getReservedNum());
    }

    @GetMapping("/get/total")
    public ResponseEntity<?> getTotalNum() {
        return ResponseEntity.status(HttpStatus.OK).body(roomService.getTotalNum());
    }

    //public double getOccupancyPercent(LocalDate startDate, LocalDate endDate)


    @GetMapping("/get/occupancy-percent")
    public ResponseEntity<?> getOccupancyPercent(@RequestParam LocalDate startDate,@RequestParam LocalDate endDate) {
        return ResponseEntity.status(HttpStatus.OK).body(roomService.getOccupancyPercent(startDate, endDate));
    }

    @GetMapping("/available")
    public ResponseEntity<?> getAvailableRooms(
            @RequestHeader("X-Hotel-Id") Long hotelId,
            @RequestParam(required = false) LocalDate startDate,
            @RequestParam(required = false) LocalDate endDate) {
        return ResponseEntity.status(HttpStatus.OK).body(roomService.getAvailableRooms(hotelId, startDate, endDate));
    }


}
