package com.example.nuzul.DTOout;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Setter
@Getter
public class FinancialReportSummary {

    private BigDecimal totalRevenue;
    private Long totalBookings;
    private BigDecimal averageBookingValue;
    private Double occupancyRate;

    private List<RevenuePoint> revenueTrend;
    private List<RevenueByRoomType> revenueByRoomType;

    @Setter
    @Getter
    public static class RevenuePoint {
        private String date;
        private BigDecimal amount;
    }

    @Setter
    @Getter
    public static class RevenueByRoomType {
        private String roomType;
        private BigDecimal revenue;
        private Integer bookings;
        private Double sharePercentage;
    }
}