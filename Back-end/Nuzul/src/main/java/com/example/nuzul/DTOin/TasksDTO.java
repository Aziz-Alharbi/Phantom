package com.example.nuzul.DTOin;

import com.example.nuzul.Model.Tasks;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor

public class TasksDTO {

    @NotNull(message="Hotel cannot be null")
    private Long hotelId;

    @NotEmpty(message = "Title cannot be null")
    private String title;

    @NotEmpty(message = "Description cannot be null")
    private String description;

    @NotNull(message = "Category cannot be null")
    private Tasks.Category category;    // PLUMBING, ELECTRICAL...

    @NotEmpty(message = "Location cannot be null")
    private String location;      // مثل: Room 205, Lobby...

    @NotNull(message = "Priority cannot be null")
    private Tasks.Priority priority;    // LOW / MEDIUM / HIGH

 //   @NotNull(message = "Status cannot be null")
    private Tasks.Status status;

//    @NotNull(message = "Assigned staff cannot be null")
    private Long assignedTo;

    private Long contractId;

//    @NotEmpty(message = "Reported person cannot be null")
    private String reportedBy;    // اسم الموظف

    // attachments لاحقًا
//    @NotEmpty(message = "Contact person cannot be null")
//    private String attachmentUrl;



}
