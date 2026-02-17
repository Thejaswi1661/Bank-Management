package com.example.banksystem.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BankAccountResponseDTO {
    private String accountNumber;
    private String customerName;
    private Double balance;
    private String status;
}
