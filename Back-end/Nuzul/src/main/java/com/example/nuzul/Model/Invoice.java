package com.example.nuzul.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity

public class Invoice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "guest_id")
    private Guest guest;

    // one of them هل نربط ب الحجز؟
    private Long bookingId;


    private BigDecimal totalAmount;
    private BigDecimal paidAmount;
    private BigDecimal remainingAmount;

    private InvoiceStatus status;   // OPEN / PAID / PARTIALLY_PAID / CANCELLED

    private LocalDateTime issuedAt;
    private LocalDateTime dueAt;
    private LocalDateTime closedAt;

    public enum InvoiceStatus {
        OPEN, PARTIALLY_PAID, PAID, CANCELLED
    }

}
