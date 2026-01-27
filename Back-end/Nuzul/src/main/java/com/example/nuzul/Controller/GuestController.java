package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.BookingDTO;
import com.example.nuzul.Model.Guest;
import com.example.nuzul.Service.BookingService;
import com.example.nuzul.Service.GuestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/guest")
@RequiredArgsConstructor
public class GuestController {

    private final GuestService guestService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getGuest(@PathVariable Integer id ) {
        return ResponseEntity.status(HttpStatus.OK).body(guestService.getGuest(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(guestService.getAll());
    }


    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateGuest(@Valid @RequestBody Guest newGuest, @PathVariable Integer id ) {
        guestService.updateGuest(newGuest, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Guest has been updated successfully !"));
    }



}
