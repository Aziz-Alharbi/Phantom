package com.example.nuzul.DTOin;

import com.example.nuzul.Model.User;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StaffUpdateDTO {
    private String firstName;
    private String lastName;
    private String employeeId;
    private String password;
    private Long roleId;
    private User.Status status;
}
