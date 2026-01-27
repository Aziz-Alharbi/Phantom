package com.example.nuzul.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

@Entity
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firstName;
    private String lastName;
    private String email;
    private String password;

    @Enumerated(EnumType.STRING)
    private Role role;

    private String employeeId;
    private Long hotelId;
    private String phone;

  //  @Enumerated(EnumType.STRING)
    private Status status;

    private LocalDateTime createdAt;
    private LocalDateTime lastLoginAt;


    public enum Role {
        OWNER, MANAGER, RECEPTIONIST, HOUSEKEEPER
    }

    public enum Status {
        ACTIVE, INACTIVE
    }

}

