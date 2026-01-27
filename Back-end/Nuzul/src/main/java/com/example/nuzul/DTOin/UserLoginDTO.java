package com.example.nuzul.DTOin;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class UserLoginDTO {

    @NotEmpty(message = "Email cannot be null")
    @Email(message = "Email is not valid")
    private String email;

    @NotEmpty(message = "Password cannot be null")
    private String password;



}

