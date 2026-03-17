package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.StaffCreateDTO;
import com.example.nuzul.DTOin.StaffUpdateDTO;
import com.example.nuzul.DTOin.UserLoginDTO;
import com.example.nuzul.DTOin.UserRegisterDTO;
import com.example.nuzul.DTOout.AuthResponse;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.User;
import com.example.nuzul.Repository.HotelRepository;
import com.example.nuzul.Repository.RoleRepository;
import com.example.nuzul.Repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.example.nuzul.Model.Role;

import java.time.LocalDateTime;
import java.util.List;


@RequiredArgsConstructor
@Service

public class UserService {

    private final UserRepository userRepository;
    private final HotelRepository hotelRepository;
    private final RoleRepository roleRepository;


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

        // بدون Security حالياً: نخزنها كما هي مؤقتًا
   //     user.setPasswordHash(userDTO.getPassword());
          user.setPassword(userDTO.getPassword());

        user.setRole(ownerRole);
        user.setStatus(User.Status.ACTIVE);
        user.setCreatedAt(LocalDateTime.now());

        userRepository.save(user);

        String token = "DUMMY_TOKEN_" + user.getId();

        // بعد التسجيل ما فيه فندق غالباً
        return new AuthResponse(token, user.getId(), user.getRole().getName(), null);
    }


    public AuthResponse login(UserLoginDTO userDTO) {

        // يدعم دخول بـ email (فرونتك الحالي) أو employeeId (مستقبلاً)
        User user = null;

        if (userDTO.getEmail() != null && !userDTO.getEmail().isBlank()) {
            user = userRepository.findByEmail(userDTO.getEmail());
        }

        if (user == null && userDTO.getEmployeeId() != null && !userDTO.getEmployeeId().isBlank()) {
            user = userRepository.findByEmployeeId(userDTO.getEmployeeId());
        }

        if (user == null) throw new ApiException("Invalid credentials");

        // بدون Security حالياً: مقارنة نص بنص
//        if (!user.getPasswordHash().equals(userDTO.getPassword())) {
//            throw new ApiException("Invalid credentials");
//        }

        user.setLastLoginAt(LocalDateTime.now());
        userRepository.save(user);

        String token = "DUMMY_TOKEN_" + user.getId();

        // إذا مالك: نجيب فندقه (قد ترجع null)
        Long hotelId = hotelRepository.findHotelIdByOwnerId(user.getId());

        return new AuthResponse(token, user.getId(), user.getRole().getName(), hotelId);
    }

    public Long createStaff(StaffCreateDTO dto, Long ownerId) {

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ApiException("Owner not found"));

        if (!owner.getRole().getName().equals("OWNER")) {
            throw new ApiException("Only OWNER can create staff");
        }

        Hotel hotel = hotelRepository.findByOwner_Id(ownerId);
        if (hotel == null) throw new ApiException("Hotel not found for this owner");

        if (dto.getEmployeeId() == null || dto.getEmployeeId().isBlank()) {
            throw new ApiException("employeeId is required");
        }

        User exists = userRepository.findByEmployeeIdAndHotel_Id(dto.getEmployeeId(), hotel.getId());
        if (exists != null) throw new ApiException("employeeId already exists in this hotel");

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
        staff.setEmployeeId(dto.getEmployeeId());
        staff.setPassword(dto.getPassword()); // مؤقت لين تسوي security/hash
        staff.setRole(role);
        staff.setHotel(hotel);
        staff.setStatus(User.Status.ACTIVE);
        staff.setCreatedAt(LocalDateTime.now());

        userRepository.save(staff);
        return staff.getId();
    }

    public List<User> getAllStaff(Long ownerId) {

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ApiException("Owner not found"));

        if (!"OWNER".equals(owner.getRole().getName())) {
            throw new ApiException("Only OWNER can view staff");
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

        if (!owner.getRole().getName().equals("OWNER")) {
            throw new ApiException("Only OWNER can update staff");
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

        if (!owner.getRole().getName().equals("OWNER")) {
            throw new ApiException("Only OWNER can delete staff");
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



}
