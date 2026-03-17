package com.example.nuzul.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

@Entity

public class Hotel {




    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @OneToOne
    @JoinColumn(name = "owner_id", nullable = false)
    private User owner;


    private String country;
    private String city;
//    private String address;

    private String timeZone;
    private String currency;

    private Integer totalRooms;

    @Enumerated(EnumType.STRING)
    private HotelStatus status;   // ACTIVE / SUSPENDED


    @OneToMany(mappedBy = "hotel")
    private List<Room> rooms;

    @OneToMany(mappedBy = "hotel")
    private List<Camera> cameras;

    @OneToMany(mappedBy = "hotel")
    private List<Contract> contracts;

    @OneToMany(mappedBy = "hotel")
    private List<RoomType> roomTypes;

    @OneToMany(mappedBy = "hotel")
    private List<Subscription> subscriptions;

    @OneToMany(mappedBy = "hotel")
    private List<HouseKeepingTask> housekeepingTasks;

    @OneToMany(mappedBy = "hotel")
    private List<Tasks> tasks;

    @OneToMany(mappedBy = "hotel")
    private List<Invoice> invoices;

    //@JsonIgnore
    @OneToMany(mappedBy = "hotel")
    private List<Guest> guests;



    private LocalDateTime createdAt;

    public enum HotelStatus {
        ACTIVE, SUSPENDED
    }

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }


}
