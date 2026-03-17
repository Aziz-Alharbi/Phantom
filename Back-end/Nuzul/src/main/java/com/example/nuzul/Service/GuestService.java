package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.GuestDTO;
import com.example.nuzul.Model.Guest;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.Room;
import com.example.nuzul.Repository.GuestRepository;
import com.example.nuzul.Repository.HotelRepository;
import com.example.nuzul.Repository.RoomRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class GuestService {

    private final GuestRepository guestRepository;
    private final RoomRepository roomRepository;
    private final HotelRepository hotelRepository;


    public List<Guest> getAll (){
        return guestRepository.findAll();
    }

    public Guest getGuest (Long id){
        Guest guest = guestRepository.findGuestById(id);

        if (guest == null){
            throw new ApiException("Guest not found !");
        }

        return guest;
    }

    public void addGuest(GuestDTO guestDTO) {

        if (guestRepository.existsByEmail(guestDTO.getEmail())) {
            throw new RuntimeException("Guest already exists");
        }

        Hotel hotel = hotelRepository.findById(guestDTO.getHotelId())
                .orElseThrow(() -> new RuntimeException("Hotel not found"));

        Guest guest = new Guest();
        guest.setHotel(hotel);
        guest.setFullName(guestDTO.getFullName());
        guest.setEmail(guestDTO.getEmail());
        guest.setPhone(guestDTO.getPhone());
        guest.setStatus(Guest.GuestStatus.ACTIVE);

        guestRepository.save(guest);
    }


    @Transactional
    public void updateGuest(Guest newGuest, Long id){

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

    public void deleteGuest(Long id){
        
        Guest guest = guestRepository.findGuestById(id);

        if (guest == null){
            throw new ApiException("Guest not found !");
        }

        guestRepository.delete(guest);
    }

    public Integer getActiveGuests(){
        return guestRepository.findAllByStatus(Guest.GuestStatus.ACTIVE).size();
    }

    public List<Guest> searchGuestsByNameOrEmailOrPhone(String fullName, String email, String phone) {
            return guestRepository.findByFullNameContainingIgnoreCaseOrEmailOrPhone(fullName, email, phone );
    }

        // 🔹 If searching with one keyword (not full name)
//        return tutorRepository.findBySpecialityAndFirstNameContainingIgnoreCaseOrSpecialityAndLastNameContainingIgnoreCase(
//                subject, name, subject, name);
//    }

















}