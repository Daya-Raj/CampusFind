package com.campusFind.service;

import com.campusFind.dto.AuthResponse;
import com.campusFind.dto.LoginRequest;
import com.campusFind.dto.RegisterRequest;

public interface UserService {

    String registerUser(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}