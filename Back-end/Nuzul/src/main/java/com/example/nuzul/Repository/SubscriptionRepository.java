package com.example.nuzul.Repository;

import com.example.nuzul.Model.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {

    Subscription findSubscriptionById(Long subscriptionId);
    
    @Query("SELECT s FROM Subscription s WHERE s.hotel.id = :hotelId ORDER BY s.id DESC LIMIT 1")
    Optional<Subscription> findLatestByHotelId(@Param("hotelId") Long hotelId);
}
