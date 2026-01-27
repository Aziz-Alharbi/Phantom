package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.OfferDTO;
import com.example.nuzul.Service.OfferService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/offer")
@RequiredArgsConstructor
public class OfferController {

    private final OfferService offerService;


    @GetMapping("/get/{id}")
    public ResponseEntity<?> getOffer(@PathVariable Integer id ) {
        return ResponseEntity.status(HttpStatus.OK).body(offerService.getOffer(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(offerService.getAll());
    }


    @PostMapping("/add")
    public ResponseEntity<?> addOffer(@Valid @RequestBody OfferDTO offerDTO ) {
        offerService.add(offerDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Offer has been created successfully"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateOffer(@Valid @RequestBody OfferDTO offerDTO, @PathVariable Integer id ) {
        offerService.updateOffer(offerDTO, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Offer has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteOffer(@PathVariable Integer id ) {
        offerService.deleteOffer(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Offer has been deleted successfully !"));
    }

}
