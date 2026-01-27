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

public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long hotelId;

    // One of them should be set
    private Long bookingId;        // guest payment
    private Long subscriptionId;   // hotel owner payment

    private BigDecimal amount;
    private String currency;       // "SAR", "GBP"

    private PaymentMethod method;  // CARD / CASH / BANK_TRANSFER / WALLET
    private PaymentStatus status;  // PENDING / PAID / FAILED / REFUNDED / PARTIALLY_REFUNDED

    private String transactionRef; // from payment gateway or internal ref
    private String notes;

    private LocalDateTime createdAt;
    private LocalDateTime paidAt;

    public enum PaymentMethod {
        CARD, CASH, BANK_TRANSFER, WALLET
    }

    public enum PaymentStatus {
        PENDING, PAID, FAILED, REFUNDED, PARTIALLY_REFUNDED
    }

}
