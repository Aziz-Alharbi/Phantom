package com.example.nuzul.Repository;

import com.example.nuzul.Model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Integer> {


    Booking findBookingById(Integer id);

    List<Booking> findAllByStatus(Booking.BookingStatus status);

    List<Booking> findAllByCheckInDate(LocalDate checkIn);

    List<Booking> findAllByCheckOutDate(LocalDate checkOut);
}
