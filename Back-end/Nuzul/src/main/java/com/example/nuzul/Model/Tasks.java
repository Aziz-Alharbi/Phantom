package com.example.nuzul.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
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

public class Tasks {



    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "room_id")
    private Room room;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "contract_id")
    private Contract contract; // إذا كانت الصيانة مرتبطة بعقد معيّن



    private String title;
    private String description;

    private Category category;    // PLUMBING, ELECTRICAL...
    private Priority priority;    // LOW / MEDIUM / HIGH
    private Status status;        // PENDING / IN_PROGRESS / COMPLETED / CANCELLED
    

    private String location;      // مثل: Room 205, Lobby...
    private String reportedBy;    // اسم الموظف

    // attachments لاحقًا
    private String attachmentUrl;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime closedAt;

    public enum Category {
        PLUMBING, ELECTRICAL, HVAC, APPLIANCE, FURNITURE, OTHER
    }

    public enum Priority {
        LOW, MEDIUM, HIGH
    }

    public enum Status {
        PENDING, IN_PROGRESS, COMPLETED, CANCELLED
    }

}
