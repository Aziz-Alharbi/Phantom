package com.example.nuzul.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.HashSet;
import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity

public class Role {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;


    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "role_navigation",
            joinColumns = @JoinColumn(name = "role_id"),
            inverseJoinColumns = @JoinColumn(name = "navigation_id")
    )
    private Set<Navigation> navigations = new HashSet<>();

    private Boolean isGlobal;   // true = OWNER


    private String name;        // MANAGER, RECEPTIONIST
    private String description;

}
