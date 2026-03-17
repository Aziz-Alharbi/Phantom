package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.RoomTypeDTO;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.RoomType;
import com.example.nuzul.Repository.HotelRepository;
import com.example.nuzul.Repository.RoomTypeRepository;
import lombok.RequiredArgsConstructor;

import java.util.List;

@org.springframework.stereotype.Service
@RequiredArgsConstructor
public class RoomTypeService {

    private final RoomTypeRepository roomTypeRepository;
    private final HotelRepository hotelRepository;


    public List<RoomType> getAll (){
        return roomTypeRepository.findAll();
    }

    public RoomType getRoomType (Long id){
        RoomType roomType = roomTypeRepository.findRoomTypeById(id);

        if (roomType == null){
            throw new ApiException("Room type  not found !");
        }

        return roomType;

    }

    public void addRoomType(RoomTypeDTO roomTypeDTO) {
        Hotel hotel = hotelRepository.findById(roomTypeDTO.getHotelId())
                .orElseThrow(() -> new RuntimeException("Hotel not found"));

        RoomType roomType = new RoomType();
        // set DTO values

        roomType.setHotel(hotel);
        roomType.setCode(roomTypeDTO.getCode());
        roomType.setBasePricePerNight(roomTypeDTO.getBasePricePerNight());
//        roomType.setPeakMultiplier(roomTypeDTO.getPeakMultiplier());
//        roomType.setLowDemandDiscountPercent(roomTypeDTO.getLowDemandDiscountPercent());
        roomType.setDescription(roomTypeDTO.getDescription());

       // System.out.println();
        roomTypeRepository.save(roomType);
    }

    public void updateRoomType(RoomTypeDTO roomTypeDTO, Long id){

        RoomType roomType = roomTypeRepository.findRoomTypeById(id);

        if (roomType == null){
            throw new ApiException("Room type not found !");
        }

        roomType.setBasePricePerNight(roomTypeDTO.getBasePricePerNight());
//        roomType.setPeakMultiplier(roomTypeDTO.getPeakMultiplier());
//        roomType.setLowDemandDiscountPercent(roomTypeDTO.getLowDemandDiscountPercent());
        roomType.setCode(roomTypeDTO.getCode());
        roomType.setDescription(roomTypeDTO.getDescription());

        roomTypeRepository.save(roomType);
    }

    public void deleteRoomType(Long id){

        RoomType roomType = roomTypeRepository.findRoomTypeById(id);

        if (roomType == null){
            throw new ApiException("Room type pricing not found !");
        }

        roomTypeRepository.delete(roomType);
    }


}