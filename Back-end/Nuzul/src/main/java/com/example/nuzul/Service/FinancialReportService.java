package com.example.nuzul.Service;

import com.example.nuzul.DTOout.FinancialReportDTO;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public interface FinancialReportService {

    FinancialReportDTO getFinancialReport(Long hotelId,
                                          LocalDateTime startDate,
                                          LocalDateTime endDate);
}