package com.example.nuzul.Repository;

import com.example.nuzul.DTOout.RecentTransactionDTO;
import com.example.nuzul.Model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {


    Payment findByStripePaymentIntentId(String id);

    @org.springframework.data.jpa.repository.Lock(jakarta.persistence.LockModeType.PESSIMISTIC_WRITE)
    Payment findByStripeSessionId(String id);

    List<Payment> findByBookingId(Long id);

    @Query("""
       SELECT COALESCE(SUM(p.amount), 0)
       FROM Payment p
       WHERE p.status = com.example.nuzul.Model.Payment.PaymentStatus.PAID
       AND p.booking IS NOT NULL
       AND p.booking.room.hotel.id = :hotelId
       AND p.booking.checkInDate >= :startDate
       AND p.booking.checkOutDate <= :endDate
       """)
    Double sumRevenueByHotelAndDate(@Param("hotelId") Long hotelId,
                                    @Param("startDate") LocalDate startDate,
                                    @Param("endDate") LocalDate endDate);




    @Query("""
            SELECT COALESCE(SUM(p.amount), 0)
            FROM Payment p
            WHERE p.status = com.example.nuzul.Model.Payment.PaymentStatus.PAID
              AND p.booking IS NOT NULL
              AND p.booking.room.hotel.id = :hotelId
              AND p.createdAt BETWEEN :startDate AND :endDate
            """)
    Double getTotalRevenue(Long hotelId, LocalDateTime startDate, LocalDateTime endDate);

    @Query("""
            SELECT new com.example.nuzul.DTOout.RecentTransactionDTO(
                p.id,
                p.createdAt,
                'Room Booking',
                'Booking',
                p.amount,
                p.status
            )
            FROM Payment p
            WHERE p.status = com.example.nuzul.Model.Payment.PaymentStatus.PAID
              AND p.booking IS NOT NULL
              AND p.booking.room.hotel.id = :hotelId
              AND p.createdAt BETWEEN :startDate AND :endDate
            ORDER BY p.createdAt DESC
            """)
    List<RecentTransactionDTO> getRecentTransactions(Long hotelId, LocalDateTime startDate, LocalDateTime endDate);
}
