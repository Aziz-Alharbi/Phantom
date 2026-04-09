package com.example.nuzul.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity

public class Contract {



    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    private String vendorName;
    private ContractType contractType;   // LAUNDRY, CATERING...

    private String description;

    private LocalDate startDate;
    private LocalDate endDate;

    private Double totalValue;

    // contact info
    private String contactPerson;
    private String contactPhone;
    private String contactEmail;

   // private String paymentTerms;          // Net 15, Net 30, Due on receipt

    private ContractStatus status;        // ACTIVE / EXPIRING / EXPIRED
    private String notes;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "hotel_id")
    private Hotel hotel;


    public enum ContractType {
        LAUNDRY, CATERING, MAINTENANCE, SECURITY, IT, OTHER
    }

    public enum ContractStatus {
        ACTIVE, EXPIRING, EXPIRED, TERMINATED
    }

}
