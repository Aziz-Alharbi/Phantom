package com.example.nuzul.DTOout;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RoomTypePerformanceDTO {

    private String roomTypeCode;
    private Double revenue;
    private Long bookings;
    private Double avgRate;
    private Double revenueShare;
}