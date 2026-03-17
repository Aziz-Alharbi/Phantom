package com.example.nuzul.DTOin;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Setter
@Getter
public class FinancialReportRequest {

    private Long hotelId;

    private LocalDate startDate;
    private LocalDate endDate;

    private TimeRange timeRange; // LAST_7_DAYS, LAST_30_DAYS

    private String roomType; // optional

    public enum TimeRange {
        LAST_7_DAYS, LAST_30_DAYS, CUSTOM
    }

}