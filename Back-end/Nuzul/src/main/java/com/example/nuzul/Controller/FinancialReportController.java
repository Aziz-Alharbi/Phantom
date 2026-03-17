package com.example.nuzul.Controller;

import com.example.nuzul.DTOout.FinancialReportDTO;
import com.example.nuzul.Service.FinancialReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/v1/financialReport")
@RequiredArgsConstructor
public class FinancialReportController {

    private final FinancialReportService financialReportService;


    @GetMapping("/get/{hotelId}")
    public ResponseEntity<FinancialReportDTO> getFinancialReport(
            @PathVariable Long hotelId,
            @RequestParam LocalDateTime startDate,
            @RequestParam LocalDateTime endDate
    ) {
        return ResponseEntity.ok(
                financialReportService.getFinancialReport(hotelId, startDate, endDate)
        );
    }
}
