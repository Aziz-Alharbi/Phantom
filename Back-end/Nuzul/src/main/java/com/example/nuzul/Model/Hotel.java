package com.example.nuzul.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

@Entity

public class Hotel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private Long userId;

//    private String email;
//    private String phone;

    private String country;
    private String city;
//    private String address;

    private String timeZone;
    private String currency;

    private Integer totalRooms;

    private HotelStatus status;   // ACTIVE / SUSPENDED

    private LocalDateTime createdAt;

    public enum HotelStatus {
        ACTIVE, SUSPENDED
    }

}
