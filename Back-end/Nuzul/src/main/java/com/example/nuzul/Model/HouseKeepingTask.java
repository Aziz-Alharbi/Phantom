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
public class HouseKeepingTask {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long hotelId;
    private Long roomId;

    // optional link (إذا جاية من checkout/booking)
    private Long bookingId;

    private TaskType taskType;     // CLEANING / INSPECTION
    private Priority priority;     // HIGH / NORMAL / LOW
    private TaskStatus status;     // PENDING / STARTED / CLEANING / DONE / UNABLE

    // assignment (بالبداية فاضي)
    private Long assignedStaffId;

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
