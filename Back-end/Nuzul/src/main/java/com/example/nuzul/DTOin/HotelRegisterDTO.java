package com.example.nuzul.DTOin;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class HotelRegisterDTO {

    private String name;
    private String country;
    private String city;
    private String timeZone;
    private String currency;
    private Integer totalRooms;
}

