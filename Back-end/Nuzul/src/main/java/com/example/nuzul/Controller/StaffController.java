package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.StaffCreateDTO;
import com.example.nuzul.DTOin.StaffUpdateDTO;
import com.example.nuzul.Service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/v1/staff")
public class StaffController {

    private final UserService userService;

    public StaffController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAllStaff(@RequestParam Long ownerId) {
        return ResponseEntity.ok(userService.getAllStaff(ownerId));
    }

    @GetMapping("/hotel/{hotelId}")
    public ResponseEntity<?> getByHotel(@PathVariable Long hotelId) {
        return ResponseEntity.ok(userService.getStaffByHotelId(hotelId));
    }

    @PostMapping("/create")
    public ResponseEntity<?> createStaff(
            @RequestBody StaffCreateDTO dto,
            @RequestParam Long ownerId
    ) {
        userService.createStaff(dto, ownerId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse("Staff has been created successfully !"));
    }

    @PutMapping("/update/{staffId}")
    public ResponseEntity<?> updateStaff(@PathVariable Long staffId, @RequestParam Long ownerId, @RequestBody StaffUpdateDTO dto) {

            userService.updateStaff(staffId, dto, ownerId);
            return ResponseEntity.ok(new ApiResponse("Staff has been created successfully !"));

    }

    @DeleteMapping("/delete/{staffId}")
    public ResponseEntity<ApiResponse> deleteStaff(@PathVariable Long staffId, @RequestParam Long ownerId) {
            userService.deleteStaff(staffId, ownerId);
            return ResponseEntity.ok(new ApiResponse("Staff deleted successfully"));

    }
}
