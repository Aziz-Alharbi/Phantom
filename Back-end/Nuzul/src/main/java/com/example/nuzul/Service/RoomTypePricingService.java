package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.RoomTypePricingDTO;
import com.example.nuzul.Model.RoomTypePricing;
import com.example.nuzul.Repository.RoomTypePricingRepository;
import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@org.springframework.stereotype.Service
@RequiredArgsConstructor
public class RoomTypePricingService {

    private final RoomTypePricingRepository roomTypePricingRepository;


    public List<RoomTypePricing> getAll (){
        return roomTypePricingRepository.findAll();
    }

    public RoomTypePricing getRoomTypePricing (Integer id){
        RoomTypePricing roomTypePricing = roomTypePricingRepository.findRoomTypePricingById(id);

        if (roomTypePricing == null){
            throw new ApiException("Room type pricing not found !");
        }

        return roomTypePricing;

    }
    public void add(RoomTypePricingDTO roomTypePricingDTO) {
        RoomTypePricing roomTypePricing = new RoomTypePricing();
        // set DTO values

        roomTypePricing.setRoomType(roomTypePricingDTO.getRoomType());
        roomTypePricing.setBasePricePerNight(roomTypePricingDTO.getBasePricePerNight());
        roomTypePricing.setPeakMultiplier(roomTypePricingDTO.getPeakMultiplier());
        roomTypePricing.setLowDemandDiscountPercent(roomTypePricingDTO.getLowDemandDiscountPercent());

        roomTypePricingRepository.save(roomTypePricing);
    }

    public void updateRoomTypePricing(RoomTypePricingDTO roomTypePricingDTO, Integer id){

        RoomTypePricing roomTypePricing = roomTypePricingRepository.findRoomTypePricingById(id);

        if (roomTypePricing == null){
            throw new ApiException("Room type pricing not found !");
        }

        roomTypePricing.setRoomType(roomTypePricingDTO.getRoomType());
        roomTypePricing.setBasePricePerNight(roomTypePricingDTO.getBasePricePerNight());
        roomTypePricing.setPeakMultiplier(roomTypePricingDTO.getPeakMultiplier());
        roomTypePricing.setLowDemandDiscountPercent(roomTypePricingDTO.getLowDemandDiscountPercent());

        roomTypePricingRepository.save(roomTypePricing);
    }

    public void deleteRoomTypePricing(Integer id){

        RoomTypePricing roomTypePricing = roomTypePricingRepository.findRoomTypePricingById(id);

        if (roomTypePricing == null){
            throw new ApiException("Room type pricing not found !");
        }

        roomTypePricingRepository.delete(roomTypePricing);
    }

}