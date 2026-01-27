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
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity

public class Offer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long hotelId;

    private String title;
    private String description;

    private DiscountType discountType;     // PERCENTAGE / FIXED
    private BigDecimal discountValue;      // 15 أو 50

    private List<RoomType> applicableRoomTypes;

    private LocalDate startDate;
    private LocalDate endDate;

    private OfferStatus status;            // ACTIVE / INACTIVE

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public enum DiscountType {
        PERCENTAGE, FIXED
    }

    public enum OfferStatus {
        ACTIVE, INACTIVE
    }

    public enum RoomType {
        STANDARD, DELUXE, SUITE, PENTHOUSE
    }

}
