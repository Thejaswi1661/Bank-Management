package com.example.banksystem.controller;

import com.example.banksystem.dto.BankAccountRequestDTO;
import com.example.banksystem.dto.BankAccountResponseDTO;
import com.example.banksystem.dto.DepositRequestDTO;
import com.example.banksystem.dto.WithdrawRequestDTO;
import com.example.banksystem.service.BankAccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


    @RestController
    @RequestMapping("/api/bank-accounts") // Changed from /api/accounts
    @CrossOrigin(origins = "http://localhost:3000")
    public class BankAccountController {

        @Autowired
        private BankAccountService service;

        @PostMapping
        public BankAccountResponseDTO createAccount(
                @RequestBody BankAccountRequestDTO dto) {
            return service.createAccount(dto);
        }

        @GetMapping("/{accountNumber}")
        public BankAccountResponseDTO getAccount(
                @PathVariable String accountNumber) {
            return service.getAccount(accountNumber);
        }

        @PostMapping("/deposit")
        public String deposit(@RequestBody DepositRequestDTO dto) {
            service.deposit(dto);
            return "Deposit successful";
        }

        @PostMapping("/withdraw")
        public String withdraw(@RequestBody WithdrawRequestDTO dto) {
            service.withdraw(dto);
            return "Withdrawal successful";
        }

        @DeleteMapping("/{accountNumber}")
        public String deleteAccount(@PathVariable String accountNumber) {
            service.deleteAccount(accountNumber);
            return "Account deleted";
        }
    }

