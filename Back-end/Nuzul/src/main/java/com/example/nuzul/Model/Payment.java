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
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne(optional = true)
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;


    @JsonIgnore
    @ManyToOne(optional = true)
    @JoinColumn(name = "booking_id")
    private Booking booking;


    @JsonIgnore
    @ManyToOne(optional = true)
    @JoinColumn(name = "subscription_id")
    private Subscription subscription;   // hotel owner payment

    private String stripeCustomerEmail;
    private String stripeEventId;
    private BigDecimal amount;
    private String currency;       // "SAR", "GBP"

    @Enumerated(EnumType.STRING)
    private PaymentMethod method;  // CARD / CASH / BANK_TRANSFER / WALLET

    @Enumerated(EnumType.STRING)
    private PaymentStatus status;  // PENDING / PAID / FAILED / REFUNDED / PARTIALLY_REFUNDED

    // Stripe fields
    private String stripeSessionId;        // cs_test_...
    private String stripePaymentIntentId;  // pi_... (optional)

    private String transactionRef; // can store Stripe charge/payment id or internal ref
    private String notes;

    private LocalDateTime createdAt;
    private LocalDateTime paidAt;

    public enum PaymentMethod {
        CARD, CASH, BANK_TRANSFER, WALLET
    }

    public enum PaymentStatus {
        PENDING, PAID, FAILED, REFUNDED, PARTIALLY_REFUNDED
    }

    @PrePersist
    public void prePersist(){
        this.createdAt = LocalDateTime.now();
    }
}
