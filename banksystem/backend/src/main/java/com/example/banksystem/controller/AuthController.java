package com.example.banksystem.controller;

import com.example.banksystem.dto.AuthResponse;
import com.example.banksystem.dto.LoginRequest;
import com.example.banksystem.model.User;
import com.example.banksystem.security.JwtUtil;
import com.example.banksystem.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashSet;
import java.util.Optional;
import java.util.Set;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        Optional<User> userOpt = userService.findByUsername(loginRequest.getUsername());

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(401).body("Invalid username or password");
        }

        User user = userOpt.get();
        if (!userService.validatePassword(user, loginRequest.getPassword())) {
            return ResponseEntity.status(401).body("Invalid username or password");
        }

        
        Set<String> roles = new HashSet<>();
        roles.add(user.getRole());

        String token = jwtUtil.generateToken(user.getUsername(), roles);

        AuthResponse response = new AuthResponse(
                token,
                user.getUsername(),
                user.getRole(),
                user.getAccountId()
        );

        return ResponseEntity.ok(response);
    }

    
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody LoginRequest request) {
        if (userService.findByUsername(request.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("Username already exists");
        }

        userService.createUser(request.getUsername(), request.getPassword(), "USER", null);
        return ResponseEntity.ok("User registered successfully");
    }
}
