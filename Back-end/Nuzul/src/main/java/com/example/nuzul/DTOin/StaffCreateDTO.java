package com.example.nuzul.DTOin;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StaffCreateDTO {
    private String firstName;
    private String lastName;
    private String employeeId;
    private String password;
    private Long roleId;
}
