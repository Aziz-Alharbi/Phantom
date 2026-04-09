package com.example.nuzul.Model;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class SubscriptionDTO {
    private Long id;
    private Long hotelId;
    private String plan;
    private String status;
    private String billingCycle;
    private BigDecimal price;
    private LocalDate startDate;
    private LocalDate endDate;
    private Integer trialDaysRemaining;

    public static SubscriptionDTO fromEntity(Subscription sub) {
        if (sub == null) return null;
        SubscriptionDTO dto = new SubscriptionDTO();
        dto.setId(sub.getId());
        dto.setHotelId(sub.getHotel() != null ? sub.getHotel().getId() : null);
        dto.setPlan(sub.getPlan() != null ? sub.getPlan().name() : null);
        dto.setStatus(sub.getStatus() != null ? sub.getStatus().name() : null);
        dto.setBillingCycle(sub.getBillingCycle() != null ? sub.getBillingCycle().name() : null);
        dto.setPrice(sub.getPrice());
        dto.setStartDate(sub.getStartDate());
        dto.setEndDate(sub.getEndDate());
        dto.setTrialDaysRemaining(sub.getTrialDaysRemaining());
        return dto;
    }
}
