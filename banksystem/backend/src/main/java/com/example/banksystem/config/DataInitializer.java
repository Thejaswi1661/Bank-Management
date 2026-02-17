package com.example.banksystem.config;

import com.example.banksystem.model.Account;
import com.example.banksystem.model.User;
import com.example.banksystem.repository.AccountRepository;
import com.example.banksystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Check if admin already exists
        if (userRepository.findByUsername("admin").isEmpty()) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ADMIN");
            admin.setAccountId(null);
            userRepository.save(admin);
            System.out.println(" Admin user created: username=admin, password=admin123");
        }

        // Check if test user already exists
        if (userRepository.findByUsername("user1").isEmpty()) {
            // Create a test account
            Account testAccount = new Account();
            testAccount.setAccountHolderName("John Doe");
            testAccount.setAccountNumber("ACC001");
            testAccount.setBalance(1000.0);
            testAccount = accountRepository.save(testAccount);

            // Create user linked to the account
            User user = new User();
            user.setUsername("user1");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRole("USER");
            user.setAccountId(testAccount.getId());
            userRepository.save(user);
            System.out.println(" Test user created: username=user1, password=user123");
            System.out.println(" Test account created: " + testAccount.getAccountNumber());
        }
    }
}
