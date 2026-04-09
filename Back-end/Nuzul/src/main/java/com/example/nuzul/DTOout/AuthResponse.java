package com.example.nuzul.DTOout;

import com.example.nuzul.Model.User;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
public class AuthResponse {

    private String token;
    private Long userId;
    private String role;
    private Long hotelId; // null إذا ما عنده فندق
    private String currency;
    private List<String> permissions;
    private Boolean isAdmin;
}
