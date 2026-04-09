package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.StaffCreateDTO;
import com.example.nuzul.DTOin.StaffUpdateDTO;
import com.example.nuzul.DTOin.UserLoginDTO;
import com.example.nuzul.DTOin.UserRegisterDTO;
import com.example.nuzul.DTOin.UserUpdateDTO;
import com.example.nuzul.DTOout.AuthResponse;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.User;
import com.example.nuzul.Repository.HotelRepository;
import com.example.nuzul.Repository.RoleRepository;
import com.example.nuzul.Repository.UserRepository;
import com.example.nuzul.Security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.nuzul.Model.Role;

import java.time.LocalDateTime;
import java.util.stream.Collectors;
import java.util.List;
import java.util.ArrayList;


@RequiredArgsConstructor
@Service

public class UserService {

    private final UserRepository userRepository;
    private final HotelRepository hotelRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;


    public AuthResponse register(UserRegisterDTO userDTO) {

        if (userDTO.getEmail() == null || userDTO.getEmail().isBlank()) {
            throw new ApiException("Email is required");
        }

        User existing = userRepository.findByEmail(userDTO.getEmail());
        if (existing != null) {
            throw new ApiException("Email already exists");
        }

        Role ownerRole = roleRepository.findByName("OWNER");
        if (ownerRole == null) {
            throw new ApiException("OWNER role not found. Run seeder first.");
        }

        User user = new User();
        user.setPhone(userDTO.getPhone());
        user.setFirstName(userDTO.getFirstName());
        user.setLastName(userDTO.getLastName());
        user.setEmail(userDTO.getEmail());

        // Use PasswordEncoder
        user.setPassword(passwordEncoder.encode(userDTO.getPassword()));

        user.setRole(ownerRole);
        user.setStatus(User.Status.ACTIVE);
        user.setCreatedAt(LocalDateTime.now());

        userRepository.save(user);

        String token = jwtUtil.generateToken(user);

        // بعد التسجيل ما فيه فندق غالباً
        return new AuthResponse(token, user.getId(), user.getRole().getName(), null, null, new ArrayList<>(), user.getIsAdmin());
    }


    public AuthResponse login(UserLoginDTO userDTO) {

        // يدعم دخول بـ email (فرونتك الحالي) أو employeeId (مستقبلاً)
        User user = null;

        if (userDTO.getEmail() != null && !userDTO.getEmail().isBlank()) {
            // Authenticate using Spring Security
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(userDTO.getEmail(), userDTO.getPassword())
            );
            user = (User) authentication.getPrincipal();
        }

        if (user == null) throw new ApiException("Invalid credentials");

        String roleName = user.getRole().getName();
        if (!"OWNER".equals(roleName) && !"ADMIN".equals(roleName)) {
            if (userDTO.getEmployeeId() == null || !userDTO.getEmployeeId().equals(user.getEmployeeId())) {
                 throw new ApiException("Invalid credentials");
            }
        }

        user.setLastLoginAt(LocalDateTime.now());
        userRepository.save(user);

        String token = jwtUtil.generateToken(user);

        Long hotelId = null;
        String currencyCode = null;

        if ("OWNER".equals(roleName)) {
            Hotel hotel = hotelRepository.findByOwner_Id(user.getId());
            if (hotel != null) {
                hotelId = hotel.getId();
                currencyCode = hotel.getCurrency();
            }
        } else if (user.getHotel() != null) {
            hotelId = user.getHotel().getId();
            currencyCode = user.getHotel().getCurrency();
        }

        // If user is ADMIN and provides a hotelId, use it
        if (Boolean.TRUE.equals(user.getIsAdmin()) && userDTO.getHotelId() != null) {
            hotelId = userDTO.getHotelId();
            Hotel selectedHotel = hotelRepository.findById(hotelId)
                    .orElseThrow(() -> new ApiException("Hotel not found"));
            currencyCode = selectedHotel.getCurrency();
        }

        // Populate permissions based on role
        List<String> permissions = new ArrayList<>();
        if ("OWNER".equalsIgnoreCase(roleName) || "ADMIN".equalsIgnoreCase(roleName)) {
            permissions.add("*");
        } else if (user.getRole() != null && user.getRole().getNavigations() != null) {
            permissions = user.getRole().getNavigations().stream()
                    .map(nav -> nav.getCode())
                    .collect(Collectors.toList());
        }

        return new AuthResponse(token, user.getId(), roleName, hotelId, currencyCode, permissions, user.getIsAdmin());
    }

    public Long createStaff(StaffCreateDTO dto, Long ownerId) {

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ApiException("Owner not found"));

        if (!owner.getRole().getName().equals("OWNER") && !Boolean.TRUE.equals(owner.getIsAdmin())) {
            throw new ApiException("Only OWNER or ADMIN can create staff");
        }

        Hotel hotel = hotelRepository.findByOwner_Id(ownerId);
        if (hotel == null) throw new ApiException("Hotel not found for this owner");

        if (dto.getEmail() == null || dto.getEmail().isBlank()) {
            throw new ApiException("Email is required");
        }

        if (dto.getEmployeeId() == null || dto.getEmployeeId().isBlank()) {
            throw new ApiException("Employee ID is required");
        }

        User exists = userRepository.findByEmail(dto.getEmail());
        if (exists != null) throw new ApiException("Email already in use");

        User existsEmp = userRepository.findByEmployeeIdAndHotel_Id(dto.getEmployeeId(), hotel.getId());
        if (existsEmp != null) throw new ApiException("Employee ID already in use");

        Role role = roleRepository.findById(dto.getRoleId())
                .orElseThrow(() -> new ApiException("Role not found"));

        if (role.getIsGlobal()) {
            throw new ApiException("Global role cannot be assigned to staff");
        }

        if (!role.getHotel().getId().equals(hotel.getId())) {
            throw new ApiException("Role does not belong to this hotel");
        }

        User staff = new User();
        staff.setFirstName(dto.getFirstName());
        staff.setLastName(dto.getLastName());
        staff.setEmail(dto.getEmail());
        staff.setEmployeeId(dto.getEmployeeId());
        staff.setPassword(passwordEncoder.encode(dto.getPassword() != null ? dto.getPassword() : "123"));
        staff.setRole(role);
        staff.setHotel(hotel);
        staff.setStatus(User.Status.ACTIVE);
        staff.setCreatedAt(LocalDateTime.now());

        userRepository.save(staff);
        return staff.getId();
    }

    public List<User> getStaffByHotelId(Long hotelId) {
        return userRepository.findByHotel_IdAndRole_NameNot(hotelId, "OWNER");
    }

    public List<User> getAllStaff(Long ownerId) {

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ApiException("Owner not found"));

        if (!"OWNER".equals(owner.getRole().getName()) && !Boolean.TRUE.equals(owner.getIsAdmin())) {
            throw new ApiException("Only OWNER or ADMIN can view staff");
        }

        Hotel hotel = hotelRepository.findByOwner_Id(ownerId);
        if (hotel == null) throw new ApiException("Hotel not found");

        return userRepository.findByHotel_IdAndRole_NameNot(
                hotel.getId(), "OWNER"
        );
    }


    public Long updateStaff(Long staffId, StaffUpdateDTO dto, Long ownerId) {

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ApiException("Owner not found"));

        if (!owner.getRole().getName().equals("OWNER") && !Boolean.TRUE.equals(owner.getIsAdmin())) {
            throw new ApiException("Only OWNER or ADMIN can update staff");
        }

        Hotel hotel = hotelRepository.findByOwner_Id(ownerId);
        if (hotel == null) throw new ApiException("Hotel not found for this owner");

        User staff = userRepository.findById(staffId)
                .orElseThrow(() -> new ApiException("Staff not found"));

        // لازم الموظف يكون تابع لنفس الفندق
        if (staff.getHotel() == null || !staff.getHotel().getId().equals(hotel.getId())) {
            throw new ApiException("Staff does not belong to this hotel");
        }

        // تحديث الاسم
        if (dto.getFirstName() != null && !dto.getFirstName().isBlank()) {
            staff.setFirstName(dto.getFirstName());
        }

        if (dto.getLastName() != null && !dto.getLastName().isBlank()) {
            staff.setLastName(dto.getLastName());
        }

        if (dto.getEmployeeId() != null && !dto.getEmployeeId().isBlank()) {
            User empExists = userRepository.findByEmployeeIdAndHotel_Id(dto.getEmployeeId(), hotel.getId());
            if (empExists != null && !empExists.getId().equals(staffId)) {
                throw new ApiException("Employee ID already in use");
            }
            staff.setEmployeeId(dto.getEmployeeId());
        }

        if (dto.getEmail() != null && !dto.getEmail().isBlank()) {
            User emailExists = userRepository.findByEmail(dto.getEmail());
            if (emailExists != null && !emailExists.getId().equals(staffId)) {
                throw new ApiException("Email already in use");
            }
            staff.setEmail(dto.getEmail());
        }

        // تحديث كلمة المرور (مؤقت لين تسوي hash)
        if (dto.getPassword() != null && !dto.getPassword().isBlank()) {
            staff.setPassword(dto.getPassword());
        }

        // تحديث الدور
        if (dto.getRoleId() != null) {
            Role role = roleRepository.findById(dto.getRoleId())
                    .orElseThrow(() -> new ApiException("Role not found"));

            if (Boolean.TRUE.equals(role.getIsGlobal())) {
                throw new ApiException("Global role cannot be assigned to staff");
            }

            if (role.getHotel() == null || !role.getHotel().getId().equals(hotel.getId())) {
                throw new ApiException("Role does not belong to this hotel");
            }

            staff.setRole(role);
        }

        // تحديث الحالة (اختياري)
        if (dto.getStatus() != null) {
            staff.setStatus(dto.getStatus());
        }

        userRepository.save(staff);
        return staff.getId();
    }

    public void deleteStaff(Long staffId, Long ownerId) {

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ApiException("Owner not found"));

        if (!owner.getRole().getName().equals("OWNER") && !Boolean.TRUE.equals(owner.getIsAdmin())) {
            throw new ApiException("Only OWNER or ADMIN can delete staff");
        }

        Hotel hotel = hotelRepository.findByOwner_Id(ownerId);
        if (hotel == null) {
            throw new ApiException("Hotel not found for this owner");
        }

        User staff = userRepository.findById(staffId)
                .orElseThrow(() -> new ApiException("Staff not found"));

        // تأكد إن الموظف تابع لنفس الفندق
        if (staff.getHotel() == null || !staff.getHotel().getId().equals(hotel.getId())) {
            throw new ApiException("Staff does not belong to this hotel");
        }

        // منع حذف OWNER
        if (staff.getRole().getIsGlobal()) {
            throw new ApiException("Cannot delete global role user");
        }

        userRepository.delete(staff);
    }


    public User getUserById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ApiException("User not found"));
    }

    public Long updateUser(Long userId, UserUpdateDTO dto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException("User not found"));

        if (dto.getFirstName() != null && !dto.getFirstName().isBlank()) {
            user.setFirstName(dto.getFirstName());
        }
        if (dto.getLastName() != null && !dto.getLastName().isBlank()) {
            user.setLastName(dto.getLastName());
        }
        if (dto.getEmail() != null && !dto.getEmail().isBlank()) {
            User existing = userRepository.findByEmail(dto.getEmail());
            if (existing != null && !existing.getId().equals(userId)) {
                throw new ApiException("Email already in use");
            }
            user.setEmail(dto.getEmail());
        }
        if (dto.getPhone() != null && !dto.getPhone().isBlank()) {
            user.setPhone(dto.getPhone());
        }
        if (dto.getPassword() != null && !dto.getPassword().isBlank()) {
            user.setPassword(dto.getPassword());
        }

        userRepository.save(user);
        return user.getId();
    }
}
