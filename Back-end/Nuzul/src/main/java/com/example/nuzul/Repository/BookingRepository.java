package com.example.nuzul.Repository;

import com.example.nuzul.DTOout.RoomTypePerformanceRawDTO;
import com.example.nuzul.Model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {


    Booking findBookingById(Long id);

    List<Booking> findAllByStatus(Booking.BookingStatus status);

    List<Booking> findAllByCheckInDate(LocalDate checkIn);

    List<Booking> findAllByCheckOutDate(LocalDate checkOut);

    List<Booking> findTop10ByOrderByIdDesc();


//    List<Booking> findBookingsOverlapping(LocalDate startDate, LocalDate endDate);

    @Query("""
select b from Booking b
where b.room.id = :roomId
  and b.checkInDate < :endDate
  and b.checkOutDate > :startDate
""")
    List<Booking> findRoomBookingsOverlapping(
            @Param("roomId") Long roomId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );

    @Query("""
select b from Booking b
where b.checkInDate < :endDate
  and b.checkOutDate > :startDate
""")
    List<Booking> findBookingsOverlapping(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );

    List<Booking> findByGuestNameContainingIgnoreCaseOrOrId(String guestName, Long id);

    boolean existsByRoom_Id(Long id);

    List<Booking> findTop10ByOrderByCreatedAtDesc();

    @Query("""
select count(b) from Booking b
where b.checkInDate < :endDate
  and b.checkOutDate > :startDate
""")
    long countBookingsOverlapping(
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );


    @Query("""
       SELECT COUNT(b)
       FROM Booking b
       WHERE b.status = com.example.nuzul.Model.Booking.BookingStatus.CONFIRMED
       AND b.room.hotel.id = :hotelId
       AND b.checkInDate >= :startDate
       AND b.checkOutDate <= :endDate
       """)
    Long countConfirmedBookings(@Param("hotelId") Long hotelId,
                                @Param("startDate") LocalDate startDate,
                                @Param("endDate") LocalDate endDate);







    @Query("""
            SELECT COUNT(b)
            FROM Booking b
            WHERE b.status = com.example.nuzul.Model.Booking.BookingStatus.CONFIRMED
              AND b.room.hotel.id = :hotelId
              AND b.createdAt BETWEEN :startDate AND :endDate
            """)
    Long getTotalConfirmedBookings(Long hotelId, LocalDateTime startDate, LocalDateTime endDate);


    @Query("""
SELECT new com.example.nuzul.DTOout.RoomTypePerformanceRawDTO(
    r.roomType,
    COALESCE(SUM(p.amount), 0),
    COUNT(DISTINCT b.id),
    COALESCE(AVG(b.totalAmount), 0)
)
FROM Booking b
JOIN b.room r
LEFT JOIN Payment p
    ON p.booking.id = b.id
    AND p.status = com.example.nuzul.Model.Payment.PaymentStatus.PAID
WHERE b.status = com.example.nuzul.Model.Booking.BookingStatus.CONFIRMED
AND r.hotel.id = :hotelId
AND b.createdAt BETWEEN :startDate AND :endDate
GROUP BY r.roomType
""")
    List<RoomTypePerformanceRawDTO> getRoomTypePerformanceRaw(
            @Param("hotelId") Long hotelId,
            @Param("startDate") LocalDateTime startDate,
            @Param("endDate") LocalDateTime endDate);


    @Query("""
    SELECT COALESCE(SUM(
        FUNCTION('DATEDIFF',
            LEAST(b.checkOutDate, :endDate),
            GREATEST(b.checkInDate, :startDate)
        )
    ),0)
    FROM Booking b
    WHERE b.status = com.example.nuzul.Model.Booking.BookingStatus.CONFIRMED
    AND b.room.hotel.id = :hotelId
    AND b.checkInDate < :endDate
    AND b.checkOutDate > :startDate
    """)
    Long getOccupiedRoomNights(@Param("hotelId") Long hotelId, @Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);

    // boolean existsByRoomId(Long id);

}
