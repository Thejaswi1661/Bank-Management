package com.example.banksystem.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class WithdrawRequestDTO {
    private String accountNumber;
    private Double amount;
}
