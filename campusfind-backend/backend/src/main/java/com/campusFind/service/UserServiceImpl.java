package com.campusFind.service;

import com.campusFind.dto.RegisterRequest;
import com.campusFind.entity.User;
import com.campusFind.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.campusFind.dto.AuthResponse;
import com.campusFind.dto.LoginRequest;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    @Override
    public String registerUser(RegisterRequest request) {

        if (!request.getEmail().endsWith("@vitapstudent.ac.in")) {
            return "Only VIT student email is allowed.";
        }

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            return "Passwords do not match.";
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email is already registered.";
        }

        String studentId = extractStudentId(request.getEmail());

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .studentId(studentId)
                .role("USER")
                .createdAt(LocalDateTime.now())
                .build();

        userRepository.save(user);

        return "Registration Successful!";
    }
    @Override
    public AuthResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        String token = jwtService.generateToken(request.getEmail());

        return AuthResponse.builder()
                .token(token)
                .message("Login Successful")
                .build();
    }

    private String extractStudentId(String email) {

        String studentId = email.substring(0, email.indexOf("@"));

        if (studentId.contains(".")) {
            studentId = studentId.substring(studentId.lastIndexOf(".") + 1);
        }

        return studentId.toUpperCase();
    }
}