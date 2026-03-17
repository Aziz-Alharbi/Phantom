package com.example.nuzul.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne(optional = false)
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;

    @JsonIgnore
    @ManyToOne(optional = false)
    @JoinColumn(name = "room_id")
    private Room room;



    @JsonIgnore
    @ManyToOne(optional = false)
    @JoinColumn(name = "guest_id")
    private Guest guest;

    private Integer numberOfGuests;

    private LocalDate checkInDate;
    private LocalDate checkOutDate;


    // ✅ expose ids + display fields without exposing relations

    public Long getHotelId() {
        return hotel != null ? hotel.getId() : null;
    }

    public Long getRoomId() {
        return room != null ? room.getId() : null;
    }

    public String getRoomNumber() {
        // عدّل اسم الحقل حسب Room عندك (roomNumber أو number)
        return room != null ? room.getRoomNumber() : null;
    }

    public Long getGuestId() {
        return guest != null ? guest.getId() : null;
    }

    public String getGuestName() {
        // عدّل اسم الحقل حسب Guest عندك (fullName أو name)
        return guest != null ? guest.getFullName() : null;
    }

    public String getGuestEmail() {
        // عدّل اسم الحقل حسب Guest عندك (fullName أو name)
        return guest != null ? guest.getEmail() : null;
    }

    public String getGuestPhone() {
        // عدّل اسم الحقل حسب Guest عندك (fullName أو name)
        return guest != null ? guest.getPhone() : null;
    }




    @Enumerated(EnumType.STRING)
    private BookingStatus status;

    @Enumerated(EnumType.STRING)
    private BookingSource source;

    @Enumerated(EnumType.STRING)
    private PaymentStatus paymentStatus;




    private BigDecimal totalAmount;
    private Double discount;
    private String notes;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    public enum BookingStatus {
        PENDING, CONFIRMED, CHECKED_IN, CHECKED_OUT, CANCELLED, NO_SHOW
    }

    public enum BookingSource {
        WALK_IN, PHONE, ONLINE
    }

    public enum PaymentStatus {
        UNPAID, PAID, PARTIALLY_PAID, REFUNDED
    }

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();

        if (this.status == null) {
            this.status = BookingStatus.PENDING;
        }

        if (this.paymentStatus == null) {
            this.paymentStatus = PaymentStatus.UNPAID;
        }
    }

}
