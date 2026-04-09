package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.ContractDTO;
import com.example.nuzul.Service.ContractService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/contract")
@RequiredArgsConstructor
public class ContractController {

    private final ContractService contractService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getContract(@PathVariable Long id ) {
        return ResponseEntity.status(HttpStatus.OK).body(contractService.getContract(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(contractService.getAll());
    }

    @GetMapping("/hotel/{hotelId}")
    public ResponseEntity<?> getByHotel(@PathVariable Long hotelId) {
        return ResponseEntity.status(HttpStatus.OK).body(contractService.getByHotelId(hotelId));
    }

    @PostMapping("/add")
    public ResponseEntity<?> addContract(@Valid @RequestBody ContractDTO contractDTO ) {
        contractService.add(contractDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Contract added successfully"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateContract(@Valid @RequestBody ContractDTO contractDTO  , @PathVariable Long id ) {
        contractService.updateContract(contractDTO, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Contract has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteContract(@PathVariable Long id ) {
        contractService.deleteContract(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Contract has been deleted successfully !"));
    }

}
