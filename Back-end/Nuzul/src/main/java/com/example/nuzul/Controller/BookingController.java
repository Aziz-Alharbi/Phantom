package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.BookingDTO;
import com.example.nuzul.Model.Booking;
import com.example.nuzul.Service.BookingService;
import com.example.nuzul.Service.PaymentService;
import com.stripe.exception.StripeException;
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
    private final PaymentService paymentService;
    private final com.example.nuzul.Service.EmailService emailService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getBooking(@PathVariable Long id ) {
        return ResponseEntity.status(HttpStatus.OK).body(bookingService.getBooking(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(bookingService.getAll());
    }


    @PostMapping("/add")
    public ResponseEntity<?> addBooking(@Valid @RequestBody BookingDTO bookingDTO ) {
        bookingService.addBooking(bookingDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Booking has been created successfully !"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateBooking(@Valid @RequestBody BookingDTO bookingDTO, @PathVariable Long id ) {
        bookingService.updateBooking(bookingDTO, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Booking has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteBooking(@PathVariable Long id ) {
        bookingService.deleteBooking(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Booking has been deleted successfully !"));
    }

    @GetMapping("/get/revenue")
    public ResponseEntity<?> getTotalValues( ) {
        return ResponseEntity.status(HttpStatus.OK).body(bookingService.getTotalRevenues());
    }

    @GetMapping("/get/total-bookings")
    public ResponseEntity<?> getBookingsNum() {
        return ResponseEntity.status(HttpStatus.OK).body(bookingService.getTotalBookings());
    }

    @GetMapping("/get/last-bookings")
    public ResponseEntity<?> getLastBookings() {
        return ResponseEntity.status(HttpStatus.OK).body(bookingService.getLastBookings());
    }


    @PostMapping("/create-payment")
    public ResponseEntity<?> createBookingPayment(@RequestBody BookingDTO dto) throws StripeException {

        Booking booking = bookingService.addBooking(dto);

        if (booking.getSource() == Booking.BookingSource.PHONE) {
            return ResponseEntity.ok(null);
        }

        String checkoutUrl = paymentService.createRoomCheckoutSession(booking);
        emailService.sendPaymentLink(booking.getGuestEmail(), booking.getGuestName(), checkoutUrl);

        return ResponseEntity.ok(java.util.Map.of("message", "Payment link sent to email successfully."));
    }

    @PostMapping("/pay/{bookingId}")
    public ResponseEntity<?> payExistingBooking(@PathVariable Long bookingId) throws StripeException {
        String checkoutUrl = paymentService.createCheckoutSessionForExistingBooking(bookingId);
        Booking booking = bookingService.getBooking(bookingId);
        emailService.sendPaymentLink(booking.getGuestEmail(), booking.getGuestName(), checkoutUrl);
        return ResponseEntity.ok(java.util.Map.of("message", "Payment link sent to email successfully."));
    }


    @PutMapping("/check-in/{bookingId}")
    public ResponseEntity<?> checkInBooking(@PathVariable Long bookingId) {
        bookingService.checkInBooking(bookingId);
        return ResponseEntity.ok(new ApiResponse("Check-in completed successfully"));
    }

    @PutMapping("/check-out/{bookingId}")
    public ResponseEntity<?> checkOutBooking(@PathVariable Long bookingId) {
        bookingService.checkOutBooking(bookingId);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Check-out has been completed successfully !"));
    }
}
