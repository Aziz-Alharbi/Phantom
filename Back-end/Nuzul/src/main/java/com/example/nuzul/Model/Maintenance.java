package com.example.nuzul.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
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

public class Maintenance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long hotelId;
    private Long roomId;          // غالبًا مرتبط بغرفة

    private String title;
    private String description;

    private Category category;    // PLUMBING, ELECTRICAL...
    private Priority priority;    // LOW / MEDIUM / HIGH
    private Status status;        // PENDING / IN_PROGRESS / COMPLETED / CANCELLED

    // assignment (بالبداية فاضي مثل housekeeping)
    private Long assignedStaffId;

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
