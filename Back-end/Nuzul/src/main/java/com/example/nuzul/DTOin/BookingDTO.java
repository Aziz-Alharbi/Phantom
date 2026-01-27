package com.example.nuzul.DTOin;

import com.example.nuzul.Model.Booking;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor


public class BookingDTO {

    @NotNull(message = "Guest name cannot be null")
    private Long roomId;   // 305

    // Guest snapshot (from form)
    @NotEmpty(message = "Guest name cannot be null")
    private String guestName;
    @NotEmpty(message = "Guest email cannot be null")
    private String guestEmail;
    @NotEmpty(message = "Guest phone cannot be null")
    private String guestPhone;

    @NotNull(message = "Number of guests cannot be null")
    private Integer numberOfGuests;

    @NotNull(message = "Check in date cannot be null")
    private LocalDate checkInDate;

    @NotNull(message = "Check out date cannot be null")
    private LocalDate checkOutDate;

    @NotNull(message = "Booking source cannot be null")
    private Booking.BookingSource source;

    @NotNull(message = "Payment status cannot be null")
    private Booking.PaymentStatus paymentStatus;

    private Double discount;

    private String notes;




}
