package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.HotelRegisterDTO;
import com.example.nuzul.DTOin.HotelUpdateDTO;
import com.example.nuzul.Service.HotelService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/hotel")
@RequiredArgsConstructor
public class HotelController {

    private final HotelService hotelService;

    @PostMapping("/register/{userId}")
    public ResponseEntity<?> register(@RequestBody HotelRegisterDTO hotelDTO,
                                      @PathVariable Long userId) {

        hotelService.register(hotelDTO, userId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse("Hotel registered successfully"));
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getHotel(@PathVariable Long id ) {
        return ResponseEntity.status(HttpStatus.OK).body(hotelService.getHotelById(id));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateHotel(@PathVariable Long id, @Valid @RequestBody HotelUpdateDTO hotelDTO) {
        hotelService.updateHotel(id, hotelDTO);
        return ResponseEntity.ok(new ApiResponse("Hotel details updated successfully"));
    }
}
