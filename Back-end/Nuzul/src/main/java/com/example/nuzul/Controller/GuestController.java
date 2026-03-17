package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.BookingDTO;
import com.example.nuzul.DTOin.GuestDTO;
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
    public ResponseEntity<?> getGuest(@PathVariable Long id ) {
        return ResponseEntity.status(HttpStatus.OK).body(guestService.getGuest(id));
    }

    @PostMapping("/add")
    public ResponseEntity<?> addGuest(@RequestBody GuestDTO guestDTO) {
            guestService.addGuest(guestDTO);
            return ResponseEntity.status(200).body(new ApiResponse("Guest added successfully"));
    }


    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(guestService.getAll());
    }


    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateGuest(@Valid @RequestBody Guest newGuest, @PathVariable Long id ) {
        guestService.updateGuest(newGuest, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Guest has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteGuest(@PathVariable Long id){
        guestService.deleteGuest(id);
        return ResponseEntity.status(HttpStatus.OK)
                .body(new ApiResponse("Guest deleted successfully"));
    }


}
