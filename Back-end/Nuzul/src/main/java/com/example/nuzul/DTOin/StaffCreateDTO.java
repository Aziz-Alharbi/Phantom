package com.example.nuzul.DTOin;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StaffCreateDTO {
    private String firstName;
    private String lastName;
    @jakarta.validation.constraints.Email(message = "Email is not valid")
    @jakarta.validation.constraints.NotEmpty(message = "Email cannot be empty")
    private String email;
    @jakarta.validation.constraints.NotEmpty(message = "Employee ID cannot be empty")
    private String employeeId;
    @jakarta.validation.constraints.Size(min = 8, message = "Password must be at least 8 characters")
    private String password;
    private Long roleId;
}
