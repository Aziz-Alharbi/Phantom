package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.BookingDTO;
import com.example.nuzul.Service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/booking")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getBooking(@PathVariable Integer id ) {
        return ResponseEntity.status(HttpStatus.OK).body(bookingService.getBooking(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(bookingService.getAll());
    }


    @PostMapping("/add")
    public ResponseEntity<?> addBooking(@Valid @RequestBody BookingDTO bookingDTO ) {
        bookingService.add(bookingDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Booking has been created successfully !"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateBooking(@Valid @RequestBody BookingDTO bookingDTO, @PathVariable Integer id ) {
        bookingService.updateBooking(bookingDTO, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Booking has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteBooking(@PathVariable Integer id ) {
        bookingService.deleteBooking(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Booking has been deleted successfully !"));
    }


    @GetMapping("/get/revenue")
    public ResponseEntity<?> getTotalValues( ) {

        return ResponseEntity.status(HttpStatus.OK).body(bookingService.getRevenues());
    }



}
