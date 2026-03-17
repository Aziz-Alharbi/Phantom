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

//    @NotNull(message = "Guest name cannot be null")
//    private Long hotelId;

    @NotNull(message = "Room is required")
    private Long roomId;

    @NotNull(message = "Guest is required")
    private Long guestId;

    //    @NotNull(message = "Number of guests cannot be null")
    private Integer numberOfGuests;

    @NotNull(message = "Check-in date is required")
    private LocalDate checkInDate;

    @NotNull(message = "Check-out date is required")
    private LocalDate checkOutDate;

    private Booking.BookingStatus status;
    private Booking.BookingSource source;
    private Booking.PaymentStatus paymentStatus;

    private BigDecimal totalAmount;
    private Double discount;
    private String notes;
}
