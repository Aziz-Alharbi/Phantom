package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.UserLoginDTO;
import com.example.nuzul.DTOin.UserRegisterDTO;
import com.example.nuzul.Model.User;
import com.example.nuzul.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.Nullable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public void register(UserRegisterDTO userDTO) {
        User user = new User();
        // set DTO values
        user.setPhone(userDTO.getPhone());
        user.setFirstName(userDTO.getFirstName());
        user.setLastName(userDTO.getLastName());
        user.setEmail(userDTO.getEmail());
        user.setPassword((userDTO.getPassword()));
        // set default values
        user.setRole(User.Role.OWNER);

        userRepository.save(user);
    }

    public void login(UserLoginDTO userDTO) {
        User user = userRepository.findByEmail(userDTO.getEmail());

        if (user == null) {
            throw new ApiException("User not found !");
        }

        if (!user.getPassword().equals(userDTO.getPassword())) {
            throw new ApiException("Invalid password");
        }
    }



}
