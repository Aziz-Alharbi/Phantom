package com.example.nuzul.Repository;

import com.example.nuzul.Model.Guest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GuestRepository extends JpaRepository<Guest, Integer> {


    Guest findGuestById(Integer id);
}
