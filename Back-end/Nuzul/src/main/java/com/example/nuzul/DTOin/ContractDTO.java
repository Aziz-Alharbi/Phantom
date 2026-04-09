package com.example.nuzul.DTOin;

import com.example.nuzul.Model.Contract;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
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

public class ContractDTO {

    @NotNull(message = "Hotel cannot be null")
    private Long hotelId;

    @NotEmpty(message = "Vendor name cannot be null")
    private String vendorName;

    @NotNull(message = "Contract type cannot be null")
    private Contract.ContractType contractType;   // LAUNDRY, CATERING...

    @NotEmpty(message = "Description cannot be null")
    private String description;

    @NotNull(message = "Start date cannot be null")
    private LocalDate startDate;

    @NotNull(message = "End date cannot be null")
    private LocalDate endDate;

    @NotNull(message = "Total value cannot be null")
    private Double totalValue;

    // contact info
    @NotEmpty(message = "Contact person cannot be null")
    private String contactPerson;

    @NotEmpty(message = "Contact phone cannot be null")
    private String contactPhone;

    @NotEmpty(message = "Contact email cannot be null")
    private String contactEmail;

  //  @NotEmpty(message = "Payment terms cannot be null")
  //  private String paymentTerms;          // Net 15, Net 30, Due on receipt

    private Contract.ContractStatus status;        // ACTIVE / EXPIRING / EXPIRED

    private String notes;


}
