package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.HotelRegisterDTO;
import com.example.nuzul.DTOin.HotelUpdateDTO;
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
    private final SubscriptionService subscriptionService;

    public Long register(HotelRegisterDTO dto, Long userId) {


        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getRole().getName().equals("OWNER") && !Boolean.TRUE.equals(user.getIsAdmin())) {
            throw new ApiException("Only OWNER or ADMIN can create a hotel");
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
 
        // Create a trial subscription for the hotel
        subscriptionService.createTrialSubscription(hotel);
 
        return hotel.getId(); // نرجع hotelId للفرونت
    }

    public Hotel getHotelById(Long hotelId) {
        Hotel hotel = hotelRepository.findHotelById(hotelId);

        if (hotel == null){
            throw new ApiException("Hotel not found !");
        }
        return hotel;
    }


    public Long updateHotel(Long hotelId, HotelUpdateDTO dto) {
        Hotel hotel = hotelRepository.findById(hotelId)
                .orElseThrow(() -> new ApiException("Hotel not found"));

        if (dto.getName() != null && !dto.getName().isBlank()) {
            hotel.setName(dto.getName());
        }
        if (dto.getCountry() != null && !dto.getCountry().isBlank()) {
            hotel.setCountry(dto.getCountry());
        }
        if (dto.getCity() != null && !dto.getCity().isBlank()) {
            hotel.setCity(dto.getCity());
        }
        if (dto.getCurrency() != null && !dto.getCurrency().isBlank()) {
            hotel.setCurrency(dto.getCurrency());
        }
        if (dto.getTimeZone() != null && !dto.getTimeZone().isBlank()) {
            hotel.setTimeZone(dto.getTimeZone());
        }
        if (dto.getTotalRooms() != null) {
            hotel.setTotalRooms(dto.getTotalRooms());
        }

        hotelRepository.save(hotel);
        return hotel.getId();
    }
}

