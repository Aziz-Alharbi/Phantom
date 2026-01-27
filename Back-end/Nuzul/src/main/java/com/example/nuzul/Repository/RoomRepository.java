package com.example.nuzul.Repository;

import com.example.nuzul.Model.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Integer> {


    Room findRoomById(Long id);

    List<Room> findAllByStatus(Room.RoomStatus status);

    List<Room> findAllByType(Room.RoomType type);
}
