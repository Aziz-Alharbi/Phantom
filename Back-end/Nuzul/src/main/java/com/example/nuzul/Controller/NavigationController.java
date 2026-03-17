package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.Model.Navigation;
import com.example.nuzul.Service.NavigationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/navigation")
@RequiredArgsConstructor
public class NavigationController {

    private final NavigationService navigationService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getNavigation(@PathVariable Long id ) {
        return ResponseEntity.status(HttpStatus.OK).body(navigationService.getNavigation(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(navigationService.getAll());
    }


    @PostMapping("/add")
    public ResponseEntity<?> addNavigation(@Valid @RequestBody Navigation navigation) {
        navigationService.addNavigation(navigation);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Navigation has been created successfully !"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateNavigation(@Valid @RequestBody Navigation oldNavigation, @PathVariable Long id ) {
        navigationService.updateNavigation(oldNavigation, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Navigation has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteNavigation(@PathVariable Long id ) {
        navigationService.deleteNavigation(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Navigation has been deleted successfully !"));
    }




    }
