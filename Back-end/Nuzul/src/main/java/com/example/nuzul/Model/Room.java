package com.example.nuzul.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity

public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long hotelId;

    private String roomNumber;   // 305
    private RoomType type;       // SINGLE, DOUBLE
    private RoomStatus status;   // AVAILABLE, OCCUPIED ...
    private Integer floor;
    private Integer capacity;
    private Double pricePerNight;
    // optional
    private String imageUrl;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public enum RoomType {
        SINGLE, DOUBLE, SUITE, DELUXE
    }

    public enum RoomStatus {
        AVAILABLE, OCCUPIED, RESERVED, MAINTENANCE, SOON
    }

}
