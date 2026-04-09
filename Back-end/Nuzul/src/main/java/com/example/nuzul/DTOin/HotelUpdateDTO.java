package com.example.nuzul.DTOin;

import lombok.Data;

@Data
public class HotelUpdateDTO {
    private String name;
    private String country;
    private String city;
    private String currency;
    private String timeZone;
    private Integer totalRooms;
}
