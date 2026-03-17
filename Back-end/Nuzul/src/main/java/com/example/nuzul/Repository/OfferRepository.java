package com.example.nuzul.Repository;

import com.example.nuzul.Model.Booking;
import com.example.nuzul.Model.Offer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Collection;
import java.util.List;

@Repository
public interface OfferRepository extends JpaRepository<Offer, Long> {


    Offer findOfferById(Long id);

    Collection<Object> findAllByStatus(Offer.OfferStatus offerStatus);

    List<Offer> findAllByStartDate(LocalDate startDate);

    List<Offer> findAllByEndDate(LocalDate endDate);
}
