package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.BookingDTO;
import com.example.nuzul.DTOin.RoomDTO;
import com.example.nuzul.Model.Booking;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.Room;
import com.example.nuzul.Model.RoomType;
import com.example.nuzul.Repository.BookingRepository;
import com.example.nuzul.Repository.HotelRepository;
import com.example.nuzul.Repository.RoomRepository;
import com.example.nuzul.Repository.RoomTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;
    private final BookingRepository bookingRepository;
    private final HotelRepository hotelRepository;
    private final RoomTypeRepository roomTypeRepository;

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
        Hotel hotel = hotelRepository.findById(roomDTO.getHotelId())
                .orElseThrow(() -> new RuntimeException("Hotel not found"));

        RoomType roomType = roomTypeRepository.findById(roomDTO.getRoomTypeId())
                .orElseThrow(() -> new RuntimeException("Room type not found"));

        Room room = new Room();
        // set DTO values
        room.setRoomNumber(roomDTO.getRoomNumber());
        room.setHotel(hotel);
        room.setRoomType(roomType);
        room.setFloor(roomDTO.getFloor());
        room.setCapacity(roomDTO.getCapacity());
        room.setPricePerNight((roomDTO.getPricePerNight()));
        room.setImageUrl((roomDTO.getImageUrl()));
        room.setStatus(Room.RoomStatus.AVAILABLE);
        room.setCreatedAt(LocalDateTime.now());
        room.setUpdatedAt(LocalDateTime.now());
        roomRepository.save(room);
    }

    public void updateRoom(RoomDTO roomDTO, Long id){

        RoomType roomType = roomTypeRepository.findById(roomDTO.getRoomTypeId())
                .orElseThrow(() -> new RuntimeException("Room type not found"));

        Room room = roomRepository.findRoomById(id);

        if (room == null){
            throw new ApiException("Room not found !");
        }

        room.setRoomNumber(roomDTO.getRoomNumber());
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


    public long getAvailableNum()   { return roomRepository.countByStatus(Room.RoomStatus.AVAILABLE); }
    public long getOccupiedNum()    { return roomRepository.countByStatus(Room.RoomStatus.OCCUPIED); }
    public long getMaintenanceNum() { return roomRepository.countByStatus(Room.RoomStatus.MAINTENANCE); }
    public long getReservedNum()    { return roomRepository.countByStatus(Room.RoomStatus.RESERVED); }
    public long getTotalNum()       { return roomRepository.count(); }


    public double getOccupancyPercent(LocalDate startDate, LocalDate endDate) {
        long days = ChronoUnit.DAYS.between(startDate, endDate) + 1;
        if (days <= 0) return 0.0;

        long totalRooms = roomRepository.count();
        if (totalRooms == 0) return 0.0;

        List<Booking> bookings = bookingRepository.findBookingsOverlapping(startDate, endDate);

        long occupiedRoomNights = 0;
        for (Booking b : bookings) {
            LocalDate checkIn = b.getCheckInDate().isBefore(startDate) ? startDate : b.getCheckInDate();
            LocalDate checkOut = b.getCheckOutDate().isAfter(endDate) ? endDate : b.getCheckOutDate();

            long nights = ChronoUnit.DAYS.between(checkIn, checkOut); // checkOut غير محسوب (صح غالبًا)
            if (nights > 0) occupiedRoomNights += nights;
        }

        long totalRoomNights = totalRooms * days;
        return Math.round(((occupiedRoomNights * 100.0) / totalRoomNights) * 100.0) / 100.0;
              //  (occupiedRoomNights * 100.0) / totalRoomNights;
    }


    public List<Room> getRoomsByStatus(Room.RoomStatus status){
        return roomRepository.findAllByStatus(status);
    }


//    public Double getAveRoomPricePerNight(){
//
//            return roomRepository.findAll()
//                    .stream()
//                    .mapToDouble(Room::getPricePerNight)
//                    .average()
//                    .orElse(0.0);
//    }






















}