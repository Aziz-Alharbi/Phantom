package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.BookingDTO;
import com.example.nuzul.DTOin.RoomDTO;
import com.example.nuzul.Model.Booking;
import com.example.nuzul.Model.Room;
import com.example.nuzul.Repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;

    public List<Room> getAll (){
        return roomRepository.findAll();
    }

    public Room getRoom (Long id){
        Room room = roomRepository.findRoomById(id);

        if (room == null){
            throw new ApiException("Room not found !");
        }

        return room;

    }

    public void add(RoomDTO roomDTO) {
        Room room = new Room();
        // set DTO values
        room.setRoomNumber(roomDTO.getRoomNumber());
        room.setType(roomDTO.getType());
        room.setFloor(roomDTO.getFloor());
        room.setCapacity(roomDTO.getCapacity());
        room.setPricePerNight((roomDTO.getPricePerNight()));
        room.setImageUrl((roomDTO.getImageUrl()));

        roomRepository.save(room);
    }


    public void updateRoom(RoomDTO roomDTO, Long id){

        Room room = roomRepository.findRoomById(id);

        if (room == null){
            throw new ApiException("Room not found !");
        }

        room.setRoomNumber(roomDTO.getRoomNumber());
        room.setType(roomDTO.getType());
        room.setFloor(roomDTO.getFloor());
        room.setCapacity(roomDTO.getCapacity());
        room.setPricePerNight((roomDTO.getPricePerNight()));
        room.setImageUrl((roomDTO.getImageUrl()));

        roomRepository.save(room);
    }

    public void deleteRoom(Long id){

        Room room = roomRepository.findRoomById(id);

        if (room == null){
            throw new ApiException("Room not found !");
        }

        roomRepository.delete(room);
    }

    public Integer getAvailableNum(){
        return roomRepository.findAllByStatus(Room.RoomStatus.AVAILABLE).size();
    }
    public Integer getOccupiedNum(){
        return roomRepository.findAllByStatus(Room.RoomStatus.OCCUPIED).size();
    }
    public Integer getMaintenanceNum(){
        return roomRepository.findAllByStatus(Room.RoomStatus.MAINTENANCE).size();
    }
    public Integer getReservedNum(){
        return roomRepository.findAllByStatus(Room.RoomStatus.RESERVED).size();
    }
    public Integer getTotalNum(){
        return roomRepository.findAll().size();
    }

    public Integer getOccupancyPercent(){
        Integer totalAvailableRooms = roomRepository.findAllByStatus(Room.RoomStatus.OCCUPIED).size();
        Integer totalRooms = roomRepository.findAll().size();

        return (totalRooms - totalAvailableRooms) / 100;
    }

    public List<Room> getRoomsByStatus(Room.RoomStatus status){
        return roomRepository.findAllByStatus(status);
    }

    public List<Room> getRoomsByType(Room.RoomType type){
        return roomRepository.findAllByType(type);
    }


}