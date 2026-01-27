package com.example.nuzul.DTOin;

import com.example.nuzul.Model.Room;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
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
public class RoomDTO {

    @NotEmpty(message = "Room number cannot be null")
    private String roomNumber;   // 305
    @NotNull(message = "Type cannot be null")
    private Room.RoomType type;       // SINGLE, DOUBLE
    @NotNull(message = "Floor cannot be null")
    private Integer floor;
    @NotNull(message = "Capacity cannot be null")
    private Integer capacity;
    @NotNull(message = "Price per night cannot be null")
    private Double pricePerNight;
    // optional
    private String imageUrl;




}
