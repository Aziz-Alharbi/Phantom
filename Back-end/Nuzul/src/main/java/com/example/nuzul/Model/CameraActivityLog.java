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
public class CameraActivityLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long cameraId;
    private Long hotelId;

    private ActivityType type;   // MOTION / ONLINE / OFFLINE
    private String message;      // Motion detected at entrance

    private String snapshotUrl;  // صورة الحدث (اختياري)

    private LocalDateTime occurredAt;

    public enum ActivityType {
        MOTION_DETECTED,
        CAMERA_ONLINE,
        CAMERA_OFFLINE
    }

}
