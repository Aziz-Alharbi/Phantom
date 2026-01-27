package com.example.nuzul.Model;

import jakarta.persistence.*;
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

@Entity
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;

    // Relations (IDs)
    private Long hotelId;
    private Long roomId;
    private Long guestId;


    private String roomNumber;   // 305

    // Guest snapshot (from form)
    private String guestName;
    private String guestEmail;
    private String guestPhone;


    private Integer numberOfGuests;

    private LocalDate checkInDate;
    private LocalDate checkOutDate;

    private BookingStatus status;
    private BookingSource source;
    private PaymentStatus paymentStatus;

    private Double totalAmount;
    private Double discount;

    private String notes;

    private LocalDateTime createdAt;

    public enum BookingStatus {
        PENDING,
        CONFIRMED,
        CHECKED_IN,
        CHECKED_OUT,
        CANCELLED,
        NO_SHOW
    }

    public enum BookingSource {
        WALK_IN, PHONE, ONLINE
    }

    public enum PaymentStatus {
        UNPAID, PAID, PARTIALLY_PAID, REFUNDED
    }

}
