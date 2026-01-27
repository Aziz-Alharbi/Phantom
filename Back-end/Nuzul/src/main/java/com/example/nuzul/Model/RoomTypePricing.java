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

public class RoomTypePricing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;
    private Long hotelId;

    private RoomType roomType;          // STANDARD, DELUXE, SUITE...
    private BigDecimal basePricePerNight;

    private BigDecimal peakMultiplier;  // مثال 1.2
    private Integer lowDemandDiscountPercent; // مثال 15

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public enum RoomType {
        STANDARD, DELUXE, SUITE, PENTHOUSE
    }

}
