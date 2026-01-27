package com.example.nuzul.DTOin;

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

public class HotelRegisterDTO {


    @NotEmpty(message = "Hotel name cannot be null")
    private String name;
    @NotEmpty(message = "Country cannot be null")
    private String country;
    @NotEmpty(message = "City cannot be null")
    private String city;


    //TODO - does not match the front-end
//    @NotEmpty(message = "Name cannot be null")
//    private String address;




    @NotEmpty(message = "Timezone cannot be null")
    private String timeZone;
    @NotEmpty(message = "Currency cannot be null")
    private String currency;
    @NotEmpty(message = "Total number of rooms cannot be null")
    private Integer totalRooms;


}
