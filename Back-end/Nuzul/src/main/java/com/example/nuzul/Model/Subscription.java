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
    private Long hotelId;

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
