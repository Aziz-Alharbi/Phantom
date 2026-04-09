package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.RoomDTO;
import com.example.nuzul.Model.Booking;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.Room;
import com.example.nuzul.Model.RoomType;
import com.example.nuzul.Repository.BookingRepository;
import com.example.nuzul.Repository.HotelRepository;
import com.example.nuzul.Repository.RoomRepository;
import com.example.nuzul.Repository.RoomTypeRepository;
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
public class RoomServiceTest {

    @Mock
    private RoomRepository roomRepository;
    @Mock
    private BookingRepository bookingRepository;
    @Mock
    private HotelRepository hotelRepository;
    @Mock
    private RoomTypeRepository roomTypeRepository;

    @InjectMocks
    private RoomService roomService;

    private Hotel hotel;
    private RoomType roomType;
    private Room room;
    private RoomDTO roomDTO;

    @BeforeEach
    void setUp() {
        hotel = new Hotel();
        hotel.setId(1L);

        roomType = new RoomType();
        roomType.setId(1L);

        room = new Room();
        room.setId(1L);
        room.setRoomNumber("101");
        room.setHotel(hotel);
        room.setStatus(Room.RoomStatus.AVAILABLE);

        roomDTO = new RoomDTO();
        roomDTO.setHotelId(1L);
        roomDTO.setRoomTypeId(1L);
        roomDTO.setRoomNumber("101");
        roomDTO.setFloor(1);
        roomDTO.setCapacity(2);
        roomDTO.setPricePerNight(BigDecimal.valueOf(150));
    }

    @Test
    void addRoom_Success() {
        when(hotelRepository.findById(1L)).thenReturn(Optional.of(hotel));
        when(roomTypeRepository.findById(1L)).thenReturn(Optional.of(roomType));

        roomService.add(roomDTO);

        verify(roomRepository, times(1)).save(any(Room.class));
    }

    @Test
    void getAvailableRooms_ReturnsAvailable() {
        LocalDate start = LocalDate.now();
        LocalDate end = start.plusDays(2);
        
        when(roomRepository.findAllByHotelId(1L)).thenReturn(List.of(room));
        when(bookingRepository.findBookingsOverlapping(start, end)).thenReturn(Collections.emptyList());

        List<Room> result = roomService.getAvailableRooms(1L, start, end);

        assertEquals(1, result.size());
        assertEquals("101", result.get(0).getRoomNumber());
    }

    @Test
    void getAvailableRooms_FiltersOccupied() {
        LocalDate start = LocalDate.now();
        LocalDate end = start.plusDays(2);
        
        Booking booking = new Booking();
        booking.setRoom(room);
        booking.setStatus(Booking.BookingStatus.CONFIRMED);

        when(roomRepository.findAllByHotelId(1L)).thenReturn(List.of(room));
        when(bookingRepository.findBookingsOverlapping(start, end)).thenReturn(List.of(booking));

        List<Room> result = roomService.getAvailableRooms(1L, start, end);

        assertTrue(result.isEmpty());
    }

    @Test
    void deleteRoom_Success() {
        when(roomRepository.findRoomById(1L)).thenReturn(room);

        roomService.deleteRoom(1L);

        verify(roomRepository, times(1)).delete(room);
    }
}
