package com.example.nuzul.DTOin;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class CameraDTO {

    private Long hotelId;

    @NotEmpty(message = "Contact person cannot be null")
    private String name;        // Lobby - Main Entrance

    @NotEmpty(message = "Contact person cannot be null")
    private String location;    // Lobby, Parking, Floor 3

    @NotEmpty(message = "Contact person cannot be null")
    private String streamUrl;   // live stream URL (placeholder الآن)


}
