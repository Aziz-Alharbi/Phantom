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
public class Guest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long hotelId;

    // identity/contact
    private String fullName;
    private String email;
    private String phone;

    // stats (محسوبة/تتحدث من bookings)
    private Integer totalStays;      // عدد الحجوزات المكتملة مثلاً
    private BigDecimal totalSpent;   // مجموع المدفوع

    private GuestStatus status;      // ACTIVE / BLACKLISTED / INACTIVE

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public enum GuestStatus {
        ACTIVE, INACTIVE, BLACKLISTED
    }


}
