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

public class UserRegisterDTO {

    @NotEmpty(message = "First name cannot be null")
    private String firstName;

    @NotEmpty(message = "Last name cannot be null")
    private String lastName;

    @NotEmpty(message = "Email cannot be null")
    @Email(message = "Email is not valid")
    private String email;

    @NotEmpty(message = "Password cannot be null")
    private String password;

    @NotEmpty(message = "Phone cannot be null")
//    @Pattern(regexp = "^(\\+44\\d{8})$")
    private String phone;


}

