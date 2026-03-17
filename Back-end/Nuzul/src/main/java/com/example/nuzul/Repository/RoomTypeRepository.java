package com.example.nuzul.Repository;

import com.example.nuzul.Model.RoomType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RoomTypeRepository extends JpaRepository<RoomType, Long> {


    RoomType findRoomTypeById(Long id);
}
