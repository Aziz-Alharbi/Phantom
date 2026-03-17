package com.example.nuzul.DTOin;

import com.example.nuzul.Model.Room;
import com.example.nuzul.Model.RoomType;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import com.example.nuzul.Model.RoomType;


import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class RoomDTO {

    @NotNull(message="Hotel cannot be null")
    private Long hotelId;

    private Long roomTypeId;
    @NotEmpty(message = "Room number cannot be null")
    private String roomNumber;   // 305


    @NotNull(message = "Floor cannot be null")
    private Integer floor;
    @NotNull(message = "Capacity cannot be null")
    private Integer capacity;
    @NotNull(message = "Price per night cannot be null")
    private BigDecimal pricePerNight;
    // optional
    private String imageUrl;




}
