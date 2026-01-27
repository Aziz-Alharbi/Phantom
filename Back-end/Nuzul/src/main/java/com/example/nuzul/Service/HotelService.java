package com.example.nuzul.Service;

import com.example.nuzul.DTOin.HotelRegisterDTO;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class HotelService {

    private final HotelRepository hotelRepository;

    public void register(HotelRegisterDTO hotelDTO) {
        Hotel hotel = new Hotel();
        // set DTO values
        hotel.setName(hotelDTO.getName());
        hotel.setCountry(hotelDTO.getCountry());
        hotel.setCity(hotelDTO.getCity());
        hotel.setCurrency(hotelDTO.getCurrency());
        hotel.setTimeZone((hotelDTO.getTimeZone()));
        hotel.setTotalRooms((hotelDTO.getTotalRooms()));

        hotelRepository.save(hotel);
    }

}

