package com.example.nuzul.DTOin;

import com.example.nuzul.Model.Maintenance;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class MaintenanceDTO {


    @NotEmpty(message = "Title cannot be null")
    private String title;

    @NotEmpty(message = "Description cannot be null")
    private String description;

    @NotNull(message = "Category cannot be null")
    private Maintenance.Category category;    // PLUMBING, ELECTRICAL...

    @NotNull(message = "Priority cannot be null")
    private Maintenance.Priority priority;    // LOW / MEDIUM / HIGH

    // assignment (بالبداية فاضي مثل housekeeping)

    @NotNull(message = "Assigned staff cannot be null")
    private Long assignedStaffId;

    @NotEmpty(message = "Location cannot be null")
    private String location;      // مثل: Room 205, Lobby...

//    @NotEmpty(message = "Reported person cannot be null")
    private String reportedBy;    // اسم الموظف

    // attachments لاحقًا
//    @NotEmpty(message = "Contact person cannot be null")
    private String attachmentUrl;



}
