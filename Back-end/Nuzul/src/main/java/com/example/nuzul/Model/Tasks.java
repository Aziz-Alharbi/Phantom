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

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "assigned_to")
    private User assignedTo; // الموظف المكلّف بالمهمة



    private String title;
    private String description;

    @Enumerated(EnumType.STRING)
    private Category category;    // PLUMBING, ELECTRICAL...
    @Enumerated(EnumType.STRING)
    private Priority priority;    // LOW / MEDIUM / HIGH
    @Enumerated(EnumType.STRING)
    private Status status;        // PENDING / IN_PROGRESS / COMPLETED / CANCELLED
    

    private String location;      // مثل: Room 205, Lobby...
    private String reportedBy;    // اسم الموظف

    // attachments لاحقًا
    private String attachmentUrl;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime closedAt;

    public enum Category {
        PLUMBING, ELECTRICAL, HVAC, CARPENTRY, CLEANING, APPLIANCE, STRUCTURAL, FURNITURE, OTHER
    }

    public enum Priority {
        LOW, MEDIUM, HIGH, URGENT
    }

    public enum Status {
        PENDING, IN_PROGRESS, COMPLETED, CANCELLED
    }

}
