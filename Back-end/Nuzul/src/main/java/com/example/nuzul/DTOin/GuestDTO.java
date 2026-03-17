package com.example.nuzul.DTOin;

import com.example.nuzul.Model.Booking;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class GuestDTO {
    private Long hotelId;

    @NotEmpty(message = "Guest name cannot be null")
    private String fullName;

    private String email;
    private String phone;
}
