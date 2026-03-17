package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.StaffCreateDTO;
import com.example.nuzul.DTOin.UserLoginDTO;
import com.example.nuzul.DTOin.UserRegisterDTO;
import com.example.nuzul.Service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    // TODO
//    @GetMapping("/get")
//    public ResponseEntity<?> getAllUsers() {
//        return ResponseEntity.status(HttpStatus.OK).body(userService.getAllUsers());
//    }

//    @PostMapping("/register")
//    public ResponseEntity<?> register(@Valid @RequestBody UserRegisterDTO userDTO ) {
//        userService.register(userDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("User registered successfully"));
//    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody UserRegisterDTO userDTO) {
        return ResponseEntity.status(HttpStatus.CREATED).body(userService.register(userDTO));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody UserLoginDTO userDTO) {

//        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("User logged in successfully"));
        return ResponseEntity.ok(userService.login(userDTO));
    }

}
