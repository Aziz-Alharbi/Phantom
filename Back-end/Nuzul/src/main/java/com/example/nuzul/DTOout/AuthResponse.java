package com.example.nuzul.DTOout;

import com.example.nuzul.Model.User;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponse {

    private String token;
    private Long userId;
    private String role;
    private Long hotelId; // null إذا ما عنده فندق
}
