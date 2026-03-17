package com.example.nuzul.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Guest {





    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // تجنب circular reference في JSON (الأفضل تستخدم DTOs)
//    @JsonIgnore
    @OneToMany(mappedBy = "guest")
    private List<Booking> bookings;

//    @JsonIgnore
    @OneToMany(mappedBy = "guest")
    private List<Invoice> invoices;

    // خله إذا الضيف تابع لفندق واحد في نظامك
    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;

    // identity/contact




    @Column(nullable = false)
    private String fullName;

    private String email;
    private String phone;

    // الأفضل ما تنحفظ بالداتابيس (محسوبة من bookings/Invoices)
    @Transient
    private Integer totalStays;

    @Transient
    private BigDecimal totalSpent;

    @Enumerated(EnumType.STRING)
    private GuestStatus status = GuestStatus.ACTIVE;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public enum GuestStatus {
        ACTIVE, INACTIVE, BLACKLISTED
    }

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        if (this.status == null) this.status = GuestStatus.ACTIVE;
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    // توافق مع استعلامات/بحث قديمة تتوقع name
    public String getName() {
        return fullName;
    }

    public void setName(String name) {
        this.fullName = name;
    }
}
