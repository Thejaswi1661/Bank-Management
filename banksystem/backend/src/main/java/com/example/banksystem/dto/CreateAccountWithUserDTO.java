package com.example.banksystem.dto;

import lombok.Data;

@Data
public class CreateAccountWithUserDTO {
    private String accountHolderName;
    private String accountNumber;
    private Double balance;
    private String username;
    private String password;
}
