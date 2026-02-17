package com.example.banksystem.controller;

import com.example.banksystem.dto.CreateAccountWithUserDTO;
import com.example.banksystem.model.Account;
import com.example.banksystem.model.User;
import com.example.banksystem.service.AccountService;
import com.example.banksystem.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/accounts")
@CrossOrigin(origins = "http://localhost:3000")
public class AccountController {

    @Autowired
    private AccountService accountService;

    @Autowired
    private UserService userService;

    @GetMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<List<Account>> getAllAccounts() {
        return ResponseEntity.ok(accountService.getAllAccounts());
    }

    @GetMapping("/my-account")
    @PreAuthorize("hasAuthority('USER')")
    public ResponseEntity<Account> getMyAccount(Authentication authentication) {
        // Get the logged-in username
        String username = authentication.getName();
        
        // Find user by username to get their accountId
        Optional<User> userOpt = userService.findByUsername(username);
        
        if (userOpt.isEmpty() || userOpt.get().getAccountId() == null) {
            return ResponseEntity.notFound().build();
        }
        
        String accountId = userOpt.get().getAccountId();
        return accountService.getAccountById(accountId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Account> getAccountById(@PathVariable String id, Authentication authentication) {
        // Users can only view their own account, admins can view any
        if (!authentication.getAuthorities().contains(new SimpleGrantedAuthority("ADMIN"))) {
            // Add logic to check if user owns this account
        }
        return accountService.getAccountById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Account> createAccount(@RequestBody Account account) {
        return ResponseEntity.ok(accountService.createAccount(account));
    }

    @PostMapping("/create-with-user")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<?> createAccountWithUser(@RequestBody CreateAccountWithUserDTO dto) {
        try {
            // Validate account number length
            if (dto.getAccountNumber() == null || 
                dto.getAccountNumber().length() < 8 || 
                dto.getAccountNumber().length() > 16) {
                return ResponseEntity.badRequest().body("Account number must be between 8 and 16 characters");
            }
            
            // Check if username already exists
            if (userService.findByUsername(dto.getUsername()).isPresent()) {
                return ResponseEntity.badRequest().body("Username already exists");
            }

            // Create account
            Account account = new Account();
            account.setAccountHolderName(dto.getAccountHolderName());
            account.setAccountNumber(dto.getAccountNumber());
            account.setBalance(dto.getBalance());
            Account savedAccount = accountService.createAccount(account);

            // Create user linked to account
            userService.createUser(
                dto.getUsername(),
                dto.getPassword(),
                "USER",
                savedAccount.getId()
            );

            return ResponseEntity.ok(savedAccount);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error creating account: " + e.getMessage());
        }
    }

    @PutMapping("/{id}/deposit")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    public ResponseEntity<Account> deposit(@PathVariable String id, @RequestBody Map<String, Double> request) {
        Double amount = request.get("amount");
        return accountService.deposit(id, amount)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/withdraw")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'USER')")
    public ResponseEntity<Account> withdraw(@PathVariable String id, @RequestBody Map<String, Double> request) {
        Double amount = request.get("amount");
        try {
            return accountService.withdraw(id, amount)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Void> deleteAccount(@PathVariable String id) {
        accountService.deleteAccount(id);
        return ResponseEntity.noContent().build();
    }
}
