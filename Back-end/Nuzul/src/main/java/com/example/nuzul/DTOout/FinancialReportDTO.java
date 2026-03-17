package com.example.nuzul.DTOout;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class FinancialReportDTO {
    //totalRevenue -
    //totalBookings -
    //avgBookingValue -
    //occupancyRate -
    //roomTypePerformance
    //recentTransactions


    private Double totalRevenue;
    private Long totalBookings;
    private Double avgBookingValue;
    private Double occupancyRate;

    private List<RoomTypePerformanceDTO> roomTypePerformance;
    private List<RecentTransactionDTO> recentTransactions;
}

