package com.example.nuzul.DTOout;

import com.example.nuzul.Model.RoomType;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class RoomTypePerformanceRawDTO {

    private RoomType roomTypeName;
    private Double revenue;
    private Long bookings;
    private Double avgRate;

    public RoomTypePerformanceRawDTO(RoomType roomTypeName, Number revenue, Long bookings, Number avgRate) {
        this.roomTypeName = roomTypeName;
        this.revenue = revenue == null ? 0.0 : revenue.doubleValue();
        this.bookings = bookings;
        this.avgRate = avgRate == null ? 0.0 : avgRate.doubleValue();
    }
}