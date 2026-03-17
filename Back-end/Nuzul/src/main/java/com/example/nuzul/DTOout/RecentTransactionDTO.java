package com.example.nuzul.DTOout;

import com.example.nuzul.Model.Payment.PaymentStatus;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
public class RecentTransactionDTO {

    private Long transactionId;
    private LocalDateTime date;
    private String description;
    private String category;
    private BigDecimal amount;
    private String status;

    public RecentTransactionDTO(Long transactionId,
                                LocalDateTime date,
                                String description,
                                String category,
                                BigDecimal amount,
                                PaymentStatus status) {

        this.transactionId = transactionId;
        this.date = date;
        this.description = description;
        this.category = category;
        this.amount = amount;
        this.status = status.name();
    }
}