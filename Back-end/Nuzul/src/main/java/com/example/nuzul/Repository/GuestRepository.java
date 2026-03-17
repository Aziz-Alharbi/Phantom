package com.example.nuzul.Repository;

import com.example.nuzul.Model.Guest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GuestRepository extends JpaRepository<Guest, Long> {


    Guest findGuestById(Long id);

    List<Guest> findAllByStatus(Guest.GuestStatus guestStatus);

    List<Guest> findByFullNameContainingIgnoreCaseOrEmailOrPhone(String fullName, String email, String phone);

    boolean existsByEmail(String email);

}
