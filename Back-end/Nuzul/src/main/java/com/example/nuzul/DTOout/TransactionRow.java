package com.example.nuzul.DTOout;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class TransactionRow {

    private Long transactionId;
    private LocalDateTime date;

    private Long bookingId;
    private String guestName;
    private String roomType;

    private String paymentMethod;
    private BigDecimal amount;
    private String status;

}