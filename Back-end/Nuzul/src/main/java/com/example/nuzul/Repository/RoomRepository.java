package com.example.nuzul.Repository;

import com.example.nuzul.Model.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {


    Room findRoomById(Long id);

    List<Room> findAllByStatus(Room.RoomStatus status);

    List<Room> findAllByHotelId(Long hotelId);


    long countByStatus(Room.RoomStatus roomStatus);

    @Query("""
            SELECT COUNT(r)
            FROM Room r
            WHERE r.hotel.id = :hotelId
            """)
    Long countRoomsByHotel(Long hotelId);
}
