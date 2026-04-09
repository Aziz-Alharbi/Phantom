package com.example.nuzul.Service;

import com.example.nuzul.DTOin.BookingDTO;
import com.example.nuzul.Model.*;
import com.example.nuzul.Repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class BookingServiceTest {

    @Mock
    private BookingRepository bookingRepository;
    @Mock
    private RoomRepository roomRepository;
    @Mock
    private HotelRepository hotelRepository;
    @Mock
    private GuestRepository guestRepository;
    @Mock
    private PaymentRepository paymentRepository;

    @InjectMocks
    private BookingService bookingService;

    private Hotel hotel;
    private Room room;
    private Guest guest;
    private Booking booking;
    private BookingDTO bookingDTO;

    @BeforeEach
    void setUp() {
        hotel = new Hotel();
        hotel.setId(1L);

        room = new Room();
        room.setId(1L);
        room.setHotel(hotel);
        room.setPricePerNight(BigDecimal.valueOf(100));
        room.setStatus(Room.RoomStatus.AVAILABLE);

        guest = new Guest();
        guest.setId(1L);
        guest.setHotel(hotel);

        booking = new Booking();
        booking.setId(1L);
        booking.setRoom(room);
        booking.setGuest(guest);
        booking.setStatus(Booking.BookingStatus.PENDING);

        bookingDTO = new BookingDTO();
        bookingDTO.setRoomId(1L);
        bookingDTO.setGuestId(1L);
        bookingDTO.setCheckInDate(LocalDate.now().plusDays(1));
        bookingDTO.setCheckOutDate(LocalDate.now().plusDays(3));
        bookingDTO.setNumberOfGuests(1);
    }

    @Test
    void addBooking_Success() {
        when(roomRepository.findById(1L)).thenReturn(Optional.of(room));
        when(guestRepository.findById(1L)).thenReturn(Optional.of(guest));
        when(bookingRepository.findRoomBookingsOverlapping(any(), any(), any())).thenReturn(Collections.emptyList());
        when(bookingRepository.save(any(Booking.class))).thenReturn(booking);

        Booking result = bookingService.addBooking(bookingDTO);

        assertNotNull(result);
        verify(roomRepository).save(room);
        assertEquals(Room.RoomStatus.RESERVED, room.getStatus());
        verify(bookingRepository).save(any(Booking.class));
    }

    @Test
    void addBooking_OverlapThrowsException() {
        when(roomRepository.findById(1L)).thenReturn(Optional.of(room));
        when(guestRepository.findById(1L)).thenReturn(Optional.of(guest));
        when(bookingRepository.findRoomBookingsOverlapping(any(), any(), any())).thenReturn(List.of(new Booking()));

        assertThrows(RuntimeException.class, () -> bookingService.addBooking(bookingDTO));
    }

    @Test
    void checkInBooking_Success() {
        room.setStatus(Room.RoomStatus.RESERVED);
        when(bookingRepository.findById(1L)).thenReturn(Optional.of(booking));

        bookingService.checkInBooking(1L);

        assertEquals(Booking.BookingStatus.CHECKED_IN, booking.getStatus());
        assertEquals(Room.RoomStatus.OCCUPIED, room.getStatus());
        verify(roomRepository).save(room);
        verify(bookingRepository).save(booking);
    }

    @Test
    void checkOutBooking_Success() {
        booking.setStatus(Booking.BookingStatus.CHECKED_IN);
        room.setStatus(Room.RoomStatus.OCCUPIED);
        when(bookingRepository.findById(1L)).thenReturn(Optional.of(booking));

        bookingService.checkOutBooking(1L);

        assertEquals(Booking.BookingStatus.CHECKED_OUT, booking.getStatus());
        assertEquals(Room.RoomStatus.AVAILABLE, room.getStatus());
        verify(roomRepository).save(room);
        verify(bookingRepository).save(booking);
    }
}
