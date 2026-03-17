package com.example.nuzul.Repository;

import com.example.nuzul.Model.Hotel;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface HotelRepository extends JpaRepository<Hotel, Long> {

    @Query("select h.id from Hotel h where h.owner.id = :ownerId")
    Long findHotelIdByOwnerId(@Param("ownerId") Long ownerId);
    Hotel findHotelById(Long id);

    Hotel findByOwner_Id(Long ownerId);

}