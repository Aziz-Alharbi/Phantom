package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.BookingDTO;
import com.example.nuzul.Model.*;
import com.example.nuzul.Repository.*;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final HotelRepository hotelRepository;
    private final GuestRepository guestRepository;
    private final PaymentRepository paymentRepository;


    public List<Booking> getAll (){
        return bookingRepository.findAll();
    }

    public Booking getBooking (Long id){
        Booking booking = bookingRepository.findBookingById(id);

        if (booking == null){
            throw new ApiException("Booking not found !");
        }

        return booking;

    }

    @Transactional
    public Booking addBooking(BookingDTO bookingDTO) {

        Room room = roomRepository.findById(bookingDTO.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found"));

        Guest guest = guestRepository.findById(bookingDTO.getGuestId())
                .orElseThrow(() -> new RuntimeException("Guest not found"));

        if (!bookingDTO.getCheckInDate().isBefore(bookingDTO.getCheckOutDate())) {
            throw new RuntimeException("Check-in date must be before check-out date");
        }

        List<Booking> overlaps = bookingRepository.findRoomBookingsOverlapping(
                bookingDTO.getRoomId(),
                bookingDTO.getCheckInDate(),
                bookingDTO.getCheckOutDate()
        );

        if (!overlaps.isEmpty()) {
            throw new RuntimeException("Room already booked for these dates");
        }



        Hotel hotel = room.getHotel();

        // تأكيد أن الضيف تابع لنفس الفندق
        if (guest.getHotel() != null &&
                !guest.getHotel().getId().equals(hotel.getId())) {
            throw new RuntimeException("Guest does not belong to this hotel");
        }

        // ربط الضيف بالفندق إذا ما كان مربوط
        if (guest.getHotel() == null) {
            guest.setHotel(hotel);
        }


        Booking booking = new Booking();

        booking.setHotel(hotel);
        booking.setRoom(room);
        booking.setGuest(guest);

        booking.setNumberOfGuests(bookingDTO.getNumberOfGuests());
        booking.setCheckInDate(bookingDTO.getCheckInDate());
        booking.setCheckOutDate(bookingDTO.getCheckOutDate());

        booking.setStatus(
                bookingDTO.getStatus() != null
                        ? bookingDTO.getStatus()
                        : Booking.BookingStatus.PENDING
        );

        booking.setSource(bookingDTO.getSource());

        if (bookingDTO.getSource() == Booking.BookingSource.PHONE) {
        //    booking.setStatus(Booking.BookingStatus.CONFIRMED);
            booking.setStatus(Booking.BookingStatus.PENDING);
            booking.setPaymentStatus(Booking.PaymentStatus.UNPAID);
        } else {
            booking.setStatus(Booking.BookingStatus.PENDING);
            booking.setPaymentStatus(Booking.PaymentStatus.UNPAID);
        }

        booking.setPaymentStatus(
                bookingDTO.getPaymentStatus() != null
                        ? bookingDTO.getPaymentStatus()
                        : Booking.PaymentStatus.UNPAID
        );


        //booking.setTotalAmount(bookingDTO.getTotalAmount());
        long nights = ChronoUnit.DAYS.between(
                bookingDTO.getCheckInDate(),
                bookingDTO.getCheckOutDate()
        );

        BigDecimal totalAmount = room.getPricePerNight().multiply(BigDecimal.valueOf(nights));
        booking.setTotalAmount(totalAmount);

        booking.setDiscount(bookingDTO.getDiscount());
        booking.setNotes(bookingDTO.getNotes());

        // غيّر الحالة إلى محجوزة
        room.setStatus(Room.RoomStatus.RESERVED);
        room.setUpdatedAt(LocalDateTime.now());
        roomRepository.save(room);
        return bookingRepository.save(booking);
    }



    public void updateBooking(BookingDTO bookingDTO, Long id){

        Booking booking = bookingRepository.findBookingById(id);

        if (booking == null){
            throw new ApiException("Booking not found !");
        }

        booking.setNumberOfGuests(bookingDTO.getNumberOfGuests());
        booking.setCheckInDate(bookingDTO.getCheckInDate());
        booking.setCheckOutDate(bookingDTO.getCheckOutDate());
        booking.setStatus(bookingDTO.getStatus());
        booking.setSource(bookingDTO.getSource());
        booking.setPaymentStatus(bookingDTO.getPaymentStatus());
        booking.setTotalAmount(bookingDTO.getTotalAmount());
        booking.setDiscount(bookingDTO.getDiscount());
        booking.setNotes(bookingDTO.getNotes());
        booking.setCreatedAt(LocalDateTime.now());



        bookingRepository.save(booking);
    }

    @Transactional
    public void deleteBooking(Long id) {

        Booking booking = bookingRepository.findBookingById(id);

        if (booking == null) {
            throw new ApiException("Booking not found !");
        }


        List<Payment> payments = paymentRepository.findByBookingId(id);
        for (Payment payment : payments) {
            payment.setBooking(null);
        }
        paymentRepository.saveAll(payments);


        Room room = booking.getRoom();


        // احذف الحجز
        bookingRepository.delete(booking);

        // هل باقي حجوزات على نفس الغرفة؟
        boolean hasOtherBookings = bookingRepository.existsByRoom_Id(room.getId());



        if (!hasOtherBookings) {
            room.setStatus(Room.RoomStatus.AVAILABLE);
            room.setUpdatedAt(LocalDateTime.now());
            roomRepository.save(room);
        }
    }


    public BigDecimal applyDiscount(BookingDTO bookingDTO){

        Room room = roomRepository.findRoomById(bookingDTO.getRoomId());

        if (room == null){
            throw new ApiException("Room not found !");
        }

        long days = ChronoUnit.DAYS.between(
                bookingDTO.getCheckInDate(),
                bookingDTO.getCheckOutDate()
        );

        BigDecimal total = room.getPricePerNight().multiply(BigDecimal.valueOf(days));

        BigDecimal discountPercent = BigDecimal.valueOf(bookingDTO.getDiscount()) .divide(BigDecimal.valueOf(100));

        BigDecimal discountAmount = total.multiply(discountPercent);

        BigDecimal finalTotal = total.subtract(discountAmount);

        return finalTotal;


    }

    public BigDecimal getTotalRevenues(){
        List<Booking> bookings = bookingRepository.findAll();

        BigDecimal sum = BigDecimal.ZERO;

        for (Booking b : bookings) {
            if (b.getTotalAmount() != null) {
                sum = sum.add(b.getTotalAmount());
            }
        }


        return sum;
    }

    public BigDecimal getTotalRevenues(LocalDate startDate, LocalDate endDate) {

        List<Booking> bookings =
                bookingRepository.findBookingsOverlapping(startDate, endDate);

        BigDecimal sum = BigDecimal.ZERO;

        for (Booking b : bookings) {
            if (b.getTotalAmount() != null) {
                sum = sum.add(b.getTotalAmount());
            }
        }

        return sum;
    }


//    public BigDecimal getRevenuesByType(RoomType type, LocalDate startDate, LocalDate endDate) {
//
//        List<Booking> bookings = bookingRepository.findBookingsOverlapping(startDate, endDate);
//
//        BigDecimal sum = BigDecimal.ZERO;
//
//        for (Booking b : bookings) {
//
//            if (b.getTotalAmount() == null) continue;
//
//            Room room = b.getRoom(); // بدل getRoomId()
//
//            if (room.getType() == type) {
//                sum = sum.add(b.getTotalAmount());
//            }
//        }
//
//        return sum;
//    }

    public List<Booking> getBookingsByStatus(Booking.BookingStatus status){
        return bookingRepository.findAllByStatus(status);
    }

    public List<Booking> getBookingsByCheckIn(LocalDate checkIn){
        return bookingRepository.findAllByCheckInDate(checkIn);
    }

    public List<Booking> getBookingsByCheckOut(LocalDate checkOut){
        return bookingRepository.findAllByCheckOutDate(checkOut);

    }


    public long getBookingNum(LocalDate startDate, LocalDate endDate) {
        return bookingRepository.countBookingsOverlapping(startDate, endDate);
    }

    public long getTotalBookings() {
        return bookingRepository.count();
    }

    public BigDecimal getAveBookingPrice(LocalDate startDate, LocalDate endDate) {

        List<Booking> bookings =
                bookingRepository.findBookingsOverlapping(startDate, endDate);

        if (bookings.isEmpty()) {
            return BigDecimal.ZERO;
        }

        BigDecimal sum = BigDecimal.ZERO;

        for (Booking b : bookings) {
            if (b.getTotalAmount() != null) {
                sum = sum.add(b.getTotalAmount());
            }
        }

        return sum.divide(
                BigDecimal.valueOf(bookings.size()),
                2,
                RoundingMode.HALF_UP
        );
    }


    public List<Booking> getLastBookings() {
        return bookingRepository.findTop10ByOrderByCreatedAtDesc();
        // إذا ما عندك createdAt خلّها idDesc عادي
    }


    public List<Booking> searchBookingByNameOrRoomNumberOrBookingId(String guestName, Long id) {
        return bookingRepository.findByGuestNameContainingIgnoreCaseOrOrId(guestName, id );
    }

    @Transactional
    public void checkInBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        Room room = booking.getRoom();

        if (room == null) {
            throw new RuntimeException("Room not found for this booking");
        }

        if (room.getStatus() != Room.RoomStatus.RESERVED) {
            throw new RuntimeException("Room is not reserved");
        }

        booking.setStatus(Booking.BookingStatus.CHECKED_IN);
        room.setStatus(Room.RoomStatus.OCCUPIED);
        room.setUpdatedAt(LocalDateTime.now());

        roomRepository.save(room);
        bookingRepository.save(booking);
    }

    @Transactional
    public void checkOutBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        Room room = booking.getRoom();

        if (room == null) {
            throw new RuntimeException("Room not found for this booking");
        }

        if (booking.getStatus() != Booking.BookingStatus.CHECKED_IN) {
            throw new RuntimeException("Booking is not checked-in");
        }

        booking.setStatus(Booking.BookingStatus.CHECKED_OUT);
        room.setStatus(Room.RoomStatus.AVAILABLE);
        room.setUpdatedAt(LocalDateTime.now());

        roomRepository.save(room);
        bookingRepository.save(booking);
    }
}



























