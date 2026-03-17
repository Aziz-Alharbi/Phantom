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
public class HouseKeepingTask {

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
    @JoinColumn(name = "user_id")
    private User assignedTo; // الموظف المسؤول


    private TaskType taskType;     // CLEANING / INSPECTION
    private Priority priority;     // HIGH / NORMAL / LOW
    private TaskStatus status;     // PENDING / STARTED / CLEANING / DONE / UNABLE

    // notes (نفس الحقل)
    private String notes;

    private LocalDateTime createdAt;
    private LocalDateTime startedAt;
    private LocalDateTime finishedAt;

    public enum TaskType {
        CLEANING, INSPECTION
    }

    public enum Priority {
        HIGH, NORMAL, LOW
    }

    public enum TaskStatus {
        PENDING, STARTED, CLEANING, DONE, UNABLE
    }

}
