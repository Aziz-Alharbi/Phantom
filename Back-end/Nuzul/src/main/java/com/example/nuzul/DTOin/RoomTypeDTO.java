package com.example.nuzul.DTOin;

import com.example.nuzul.Model.RoomType;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class RoomTypeDTO {

    private Long id;
    private Long hotelId;
    private String code;
    private String description;

    private BigDecimal basePricePerNight;
//    private BigDecimal peakMultiplier;
//    private Integer lowDemandDiscountPercent;
}
