package com.example.nuzul.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity

public class Subscription {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;


    private Plan plan;              // STARTER / PROFESSIONAL / ENTERPRISE
    private SubscriptionStatus status; // TRIAL / ACTIVE / EXPIRED / CANCELLED

    private BillingCycle billingCycle; // MONTHLY / YEARLY
    private BigDecimal price;           // 249 / 499 / custom

    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDate nextBillingDate;

    private Integer trialDaysRemaining;

    public enum Plan {
        STARTER, PROFESSIONAL, ENTERPRISE
    }

    public enum SubscriptionStatus {
        TRIAL, ACTIVE, EXPIRED, CANCELLED
    }

    public enum BillingCycle {
        MONTHLY, YEARLY
    }

}
