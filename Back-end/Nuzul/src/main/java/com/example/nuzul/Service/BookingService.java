package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.BookingDTO;
import com.example.nuzul.Model.Booking;
import com.example.nuzul.Model.Room;
import com.example.nuzul.Repository.BookingRepository;
import com.example.nuzul.Repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;


    public List<Booking> getAll (){
        return bookingRepository.findAll();
    }

    public Booking getBooking (Integer id){
        Booking booking = bookingRepository.findBookingById(id);

        if (booking == null){
            throw new ApiException("Booking not found !");
        }

        return booking;

    }

    public void add(BookingDTO bookingDTO) {
        Booking booking = new Booking();
        // set DTO values
        booking.setRoomId(bookingDTO.getRoomId());
        booking.setGuestName(bookingDTO.getGuestName());
        booking.setGuestEmail(bookingDTO.getGuestEmail());
        booking.setGuestPhone(bookingDTO.getGuestPhone());
        booking.setCheckInDate(bookingDTO.getCheckInDate());
        booking.setCheckOutDate(bookingDTO.getCheckOutDate());
        booking.setPaymentStatus((bookingDTO.getPaymentStatus()));
        booking.setSource((bookingDTO.getSource()));
        booking.setDiscount((bookingDTO.getDiscount()));
        booking.setNotes((bookingDTO.getNotes()));
        booking.setCreatedAt(LocalDateTime.now());
        booking.setTotalAmount(applyDiscount(bookingDTO));

        bookingRepository.save(booking);
    }

    public void updateBooking(BookingDTO bookingDTO, Integer id){

        Booking booking = bookingRepository.findBookingById(id);

        if (booking == null){
            throw new ApiException("Booking not found !");
        }

        booking.setGuestName(bookingDTO.getGuestName());
        booking.setGuestEmail(bookingDTO.getGuestEmail());
        booking.setGuestPhone(bookingDTO.getGuestPhone());
        booking.setCheckInDate(bookingDTO.getCheckInDate());
        booking.setCheckOutDate(bookingDTO.getCheckOutDate());
        booking.setDiscount(bookingDTO.getDiscount());
        booking.setNotes(bookingDTO.getNotes());
        booking.setSource(bookingDTO.getSource());
        booking.setPaymentStatus(bookingDTO.getPaymentStatus());
        booking.setNumberOfGuests(bookingDTO.getNumberOfGuests());



        bookingRepository.save(booking);
    }

    public void deleteBooking(Integer id){

        Booking booking = bookingRepository.findBookingById(id);

        if (booking == null){
            throw new ApiException("Booking not found !");
        }

        bookingRepository.delete(booking);
    }

    public Double applyDiscount(BookingDTO bookingDTO){

        Room room = roomRepository.findRoomById(bookingDTO.getRoomId());

        if (room == null){
            throw new ApiException("Room not found !");
        }

        long days = ChronoUnit.DAYS.between(
                bookingDTO.getCheckInDate(),
                bookingDTO.getCheckOutDate()
        );


        //Apply discount:
        //If discount is percentage:
        //finalTotal = total - (total × discount / 100)


        //If discount is fixed amount:
        //finalTotal = total - discount
        //Always ensure:
        //finalTotal >= 0


        Double total = room.getPricePerNight() * days ;

        Double finalTotal  = total - (total * (bookingDTO.getDiscount()/100));

        return finalTotal;

    }

    public Double getRevenues(){

        List<Booking> booking = bookingRepository.findAll();

        Double sum = 0.0;

        for (Booking b : booking){

            sum = sum + b.getTotalAmount();

        }


        return sum;
    }

    public List<Booking> getBookingsByStatus(Booking.BookingStatus status){
        return bookingRepository.findAllByStatus(status);
    }

    public List<Booking> getBookingsByCheckIn(LocalDate checkIn){
        return bookingRepository.findAllByCheckInDate(checkIn);
    }

    public List<Booking> getBookingsByCheckOut(LocalDate checkOut){
        return bookingRepository.findAllByCheckOutDate(checkOut);

    }



}



























