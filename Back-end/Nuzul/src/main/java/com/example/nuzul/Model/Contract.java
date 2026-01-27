package com.example.nuzul.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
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
    private Long hotelId;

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

    private String paymentTerms;          // Net 15, Net 30, Due on receipt

    private ContractStatus status;        // ACTIVE / EXPIRING / EXPIRED

    public enum ContractType {
        LAUNDRY, CATERING, MAINTENANCE, SECURITY, IT, OTHER
    }

    public enum ContractStatus {
        ACTIVE, EXPIRING, EXPIRED
    }

}
