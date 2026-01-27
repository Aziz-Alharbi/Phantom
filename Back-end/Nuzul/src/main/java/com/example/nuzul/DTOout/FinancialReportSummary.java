package com.example.nuzul.DTOout;

import java.math.BigDecimal;
import java.util.List;

public class FinancialReportSummary {

    private BigDecimal totalRevenue;
    private Integer totalBookings;
    private BigDecimal averageBookingValue;
    private Double occupancyRate;

    private List<RevenuePoint> revenueTrend;
    private List<RevenueByRoomType> revenueByRoomType;

    public static class RevenuePoint {
        private String date;
        private BigDecimal amount;
    }

    public static class RevenueByRoomType {
        private String roomType;
        private BigDecimal revenue;
        private Integer bookings;
        private Double sharePercentage;
    }
}