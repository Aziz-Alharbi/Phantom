package com.example.nuzul.Repository;

import com.example.nuzul.Model.RoomTypePricing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RoomTypePricingRepository extends JpaRepository<RoomTypePricing, Integer> {


    RoomTypePricing findRoomTypePricingById(Integer id);
}
