package com.example.nuzul.DTOin;

import com.example.nuzul.Model.RoomTypePricing;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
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

public class RoomTypePricingDTO {

    @NotEmpty(message = "Room type cannot be null")
    private RoomTypePricing.RoomType roomType;          // STANDARD, DELUXE, SUITE...

    @NotNull(message = "Base price per night cannot be null")
    private BigDecimal basePricePerNight;


    @NotNull(message = "Peak multiplier cannot be null")
    private BigDecimal peakMultiplier;  // مثال 1.2

    @NotNull(message = "Demand discount percent cannot be null")
    private Integer lowDemandDiscountPercent; // مثال 15


}
