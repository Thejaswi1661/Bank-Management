package com.example.banksystem.service;

import com.example.banksystem.dto.*;
import com.example.banksystem.model.BankAccount;
import com.example.banksystem.repository.BankAccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class BankAccountService {

    @Autowired
    private BankAccountRepository repository;

    public BankAccountResponseDTO createAccount(BankAccountRequestDTO dto) {

        BankAccount account = new BankAccount();
        account.setAccountNumber(UUID.randomUUID().toString());
        account.setCustomerName(dto.getCustomerName());
        account.setBalance(dto.getInitialBalance());
        account.setStatus("ACTIVE");

        BankAccount savedAccount = repository.save(account);
        return mapToResponse(savedAccount);
    }

    public BankAccountResponseDTO getAccount(String accountNumber) {

        BankAccount account = repository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        return mapToResponse(account);
    }

    public void deposit(DepositRequestDTO dto) {

        BankAccount account = repository.findByAccountNumber(dto.getAccountNumber())
                .orElseThrow(() -> new RuntimeException("Account not found"));

        account.setBalance(account.getBalance() + dto.getAmount());
        repository.save(account);
    }

    public void withdraw(WithdrawRequestDTO dto) {

        BankAccount account = repository.findByAccountNumber(dto.getAccountNumber())
                .orElseThrow(() -> new RuntimeException("Account not found"));

        if (account.getBalance() < dto.getAmount()) {
            throw new RuntimeException("Insufficient balance");
        }

        account.setBalance(account.getBalance() - dto.getAmount());
        repository.save(account);
    }

    public void deleteAccount(String accountNumber) {

        BankAccount account = repository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        repository.delete(account);
    }

    /* ---------- Helper method ---------- */

    private BankAccountResponseDTO mapToResponse(BankAccount account) {

        BankAccountResponseDTO dto = new BankAccountResponseDTO();
        dto.setAccountNumber(account.getAccountNumber());
        dto.setCustomerName(account.getCustomerName());
        dto.setBalance(account.getBalance());
        dto.setStatus(account.getStatus());

        return dto;
    }
}
