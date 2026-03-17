package com.example.nuzul.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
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
public class Camera {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;        // Lobby - Main Entrance
    private String location;    // Lobby, Parking, Floor 3
    private String streamUrl;   // live stream URL (placeholder الآن)

    private CameraStatus status; // ONLINE / OFFLINE / DISABLED

    private LocalDateTime lastOnlineAt;
    private LocalDateTime createdAt;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;


    public enum CameraStatus {
        ONLINE, OFFLINE, DISABLED
    }

}
