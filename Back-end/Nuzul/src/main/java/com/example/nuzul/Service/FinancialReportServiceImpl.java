package com.example.nuzul.Service;

import com.example.nuzul.DTOout.FinancialReportDTO;
import com.example.nuzul.DTOout.RecentTransactionDTO;
import com.example.nuzul.DTOout.RoomTypePerformanceDTO;
import com.example.nuzul.DTOout.RoomTypePerformanceRawDTO;
import com.example.nuzul.Repository.BookingRepository;
import com.example.nuzul.Repository.PaymentRepository;
import com.example.nuzul.Repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FinancialReportServiceImpl implements FinancialReportService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;

    @Override
    public FinancialReportDTO getFinancialReport(Long hotelId, LocalDateTime startDate, LocalDateTime endDate) {

        Double revenue = paymentRepository.getTotalRevenue(hotelId, startDate, endDate);
        Double totalRevenue = revenue == null ? 0.0 : revenue;
        Double finalTotalRevenue = totalRevenue;
        if (totalRevenue == null) {
            totalRevenue = 0.0;
        }

        Long totalBookings = bookingRepository.getTotalConfirmedBookings(hotelId, startDate, endDate);
        if (totalBookings == null) {
            totalBookings = 0L;
        }

        Double avgBookingValue = totalBookings == 0 ? 0.0 : totalRevenue / totalBookings;

        Double occupancyRate = calculateOccupancyRate(hotelId, startDate, endDate);

        List<RoomTypePerformanceRawDTO> rawData =
                bookingRepository.getRoomTypePerformanceRaw(hotelId, startDate, endDate);

        List<RoomTypePerformanceDTO> roomTypePerformance = rawData.stream()
                .map(r -> new RoomTypePerformanceDTO(
                        r.getRoomTypeName().getCode(),
                        r.getRevenue(),
                        r.getBookings(),
                        r.getAvgRate(),
                        finalTotalRevenue == 0 ? 0.0 : (r.getRevenue() / finalTotalRevenue) * 100
                ))
                .toList();

        List<RecentTransactionDTO> recentTransactions =
                paymentRepository.getRecentTransactions(hotelId, startDate, endDate);

        return new FinancialReportDTO(
                totalRevenue,
                totalBookings,
                avgBookingValue,
                occupancyRate,
                roomTypePerformance,
                recentTransactions
        );
    }

    private Double calculateOccupancyRate(Long hotelId, LocalDateTime startDate, LocalDateTime endDate) {
        java.time.LocalDate start = startDate.toLocalDate();
        java.time.LocalDate endExclusive = endDate.toLocalDate().plusDays(1);

        Long occupiedRoomNights = bookingRepository.getOccupiedRoomNights(hotelId, start, endExclusive);
        Long totalRooms = roomRepository.countRoomsByHotel(hotelId);

        long nightsInPeriod = java.time.temporal.ChronoUnit.DAYS.between(start, endExclusive);
        long totalAvailableRoomNights = totalRooms * nightsInPeriod;

        if (totalAvailableRoomNights == 0) {
            return 0.0;
        }

        return (occupiedRoomNights * 100.0) / totalAvailableRoomNights;
    }
}