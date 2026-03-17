package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.HotelRegisterDTO;
import com.example.nuzul.Model.Booking;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.User;
import com.example.nuzul.Repository.HotelRepository;
import com.example.nuzul.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class HotelService {

    private final HotelRepository hotelRepository;
    private final UserRepository userRepository;

    public Long register(HotelRegisterDTO dto, Long userId) {


        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getRole().getName().equals("OWNER")) {
            throw new ApiException("Only OWNER can create a hotel");
        }

        Hotel hotel = new Hotel();

        hotel.setName(dto.getName());
        hotel.setCountry(dto.getCountry());
        hotel.setCity(dto.getCity());
        hotel.setCurrency(dto.getCurrency());
        hotel.setTimeZone(dto.getTimeZone());
        hotel.setTotalRooms(dto.getTotalRooms());

        hotel.setOwner(user); // ربط الفندق بالمستخدم (Owner)
        hotel.setStatus(Hotel.HotelStatus.ACTIVE);
        hotel.setCreatedAt(LocalDateTime.now());

        hotelRepository.save(hotel);

        return hotel.getId(); // نرجع hotelId للفرونت
    }

    public Hotel getHotelById(Long hotelId) {
        Hotel hotel = hotelRepository.findHotelById(hotelId);

        if (hotel == null){
            throw new ApiException("Hotel not found !");
        }
        return hotel;
    }



}

