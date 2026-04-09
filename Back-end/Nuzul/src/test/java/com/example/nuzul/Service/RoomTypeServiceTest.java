package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.RoomTypeDTO;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.RoomType;
import com.example.nuzul.Repository.HotelRepository;
import com.example.nuzul.Repository.RoomTypeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class RoomTypeServiceTest {

    @Mock
    private RoomTypeRepository roomTypeRepository;

    @Mock
    private HotelRepository hotelRepository;

    @InjectMocks
    private RoomTypeService roomTypeService;

    private Hotel hotel;
    private RoomType roomType;
    private RoomTypeDTO roomTypeDTO;

    @BeforeEach
    void setUp() {
        hotel = new Hotel();
        hotel.setId(1L);

        roomType = new RoomType();
        roomType.setId(1L);
        roomType.setHotel(hotel);
        roomType.setCode("SINGLE");
        roomType.setBasePricePerNight(BigDecimal.valueOf(100));

        roomTypeDTO = new RoomTypeDTO();
        roomTypeDTO.setHotelId(1L);
        roomTypeDTO.setCode("SINGLE");
        roomTypeDTO.setBasePricePerNight(BigDecimal.valueOf(100));
        roomTypeDTO.setDescription("Single Room Description");
    }

    @Test
    void addRoomType_Success() {
        when(hotelRepository.findById(1L)).thenReturn(Optional.of(hotel));
        
        roomTypeService.addRoomType(roomTypeDTO);

        verify(hotelRepository, times(1)).findById(1L);
        verify(roomTypeRepository, times(1)).save(any(RoomType.class));
    }

    @Test
    void addRoomType_HotelNotFound() {
        when(hotelRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(RuntimeException.class, () -> roomTypeService.addRoomType(roomTypeDTO));
        verify(roomTypeRepository, never()).save(any());
    }

    @Test
    void updateRoomType_Success() {
        when(roomTypeRepository.findRoomTypeById(1L)).thenReturn(roomType);

        roomTypeService.updateRoomType(roomTypeDTO, 1L);

        verify(roomTypeRepository, times(1)).save(roomType);
        assertEquals("SINGLE", roomType.getCode());
    }

    @Test
    void updateRoomType_NotFound() {
        when(roomTypeRepository.findRoomTypeById(1L)).thenReturn(null);

        assertThrows(ApiException.class, () -> roomTypeService.updateRoomType(roomTypeDTO, 1L));
    }

    @Test
    void deleteRoomType_Success() {
        when(roomTypeRepository.findRoomTypeById(1L)).thenReturn(roomType);

        roomTypeService.deleteRoomType(1L);

        verify(roomTypeRepository, times(1)).delete(roomType);
    }
}
