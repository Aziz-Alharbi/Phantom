package com.example.nuzul.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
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

    private Long hotelId;

    // one of them
    private Long bookingId;
    private Long subscriptionId;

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
