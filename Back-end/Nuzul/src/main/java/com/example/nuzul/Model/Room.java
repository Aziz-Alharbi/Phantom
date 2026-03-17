package com.example.nuzul.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity

public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "hotel_id", nullable = false)
    private Hotel hotel;


    @OneToMany(mappedBy = "room")
    private List<Booking> bookings;

    @OneToMany(mappedBy = "room")
    private List<HouseKeepingTask> housekeepingTasks;

    @OneToMany(mappedBy = "room")
    private List<Tasks> tasks;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "room_type_id", nullable = false)
    private RoomType roomType;

    private String roomNumber;   // 305

    private RoomStatus status;   // AVAILABLE, OCCUPIED ...
    private Integer floor;
    private Integer capacity;
    private BigDecimal pricePerNight;
    // optional
    private String imageUrl;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;



    public enum RoomStatus {
        AVAILABLE, OCCUPIED, RESERVED, MAINTENANCE, SOON
    }

}
