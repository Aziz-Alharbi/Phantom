package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.Model.Guest;
import com.example.nuzul.Repository.GuestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class GuestService {

    private final GuestRepository guestRepository;


    public List<Guest> getAll (){
        return guestRepository.findAll();
    }

    public Guest getGuest (Integer id){
        Guest guest = guestRepository.findGuestById(id);

        if (guest == null){
            throw new ApiException("Guest not found !");
        }

        return guest;
    }

//    public void add(Guest newGuest) {
//        Guest guest = new Guest();
//        // set DTO values
//        guest.set(newGuest.get());
//
//        guestRepository.save(guest);
//    }

    public void updateGuest(Guest newGuest, Integer id){

        Guest guest = guestRepository.findGuestById(id);

        if (guest == null){
            throw new ApiException("Guest not found !");
        }

        guest.setFullName(newGuest.getFullName());
        guest.setEmail(newGuest.getEmail());
        guest.setPhone(newGuest.getPhone());
        guest.setStatus(newGuest.getStatus());

        guestRepository.save(guest);
    }

//    public void deleteGuest(Integer id){
//
//        Guest guest = guestRepository.findGuestById(id);
//
//        if (guest == null){
//            throw new ApiException("Guest not found !");
//        }
//
//        guestRepository.delete(guest);
//    }

}