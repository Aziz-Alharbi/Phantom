package com.example.nuzul.DTOin;

import com.example.nuzul.Model.Offer;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class OfferDTO {


    private String title;
    private String description;

    private Offer.DiscountType discountType;     // PERCENTAGE / FIXED
    private BigDecimal discountValue;      // 15 أو 50

    private List<Offer.RoomType> applicableRoomTypes;

    private LocalDate startDate;
    private LocalDate endDate;

    private Offer.OfferStatus status;            // ACTIVE / INACTIVE


}
