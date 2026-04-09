package com.example.nuzul.Controller;
 
 import com.example.nuzul.Model.Subscription;
import com.example.nuzul.Model.SubscriptionDTO;
 import com.example.nuzul.Service.SubscriptionService;
 import lombok.RequiredArgsConstructor;
 import org.springframework.http.ResponseEntity;
 import org.springframework.web.bind.annotation.*;
 
 @RestController
 @RequestMapping("/api/v1/subscriptions")
 @RequiredArgsConstructor
 public class SubscriptionController {
 
     private final SubscriptionService subscriptionService;
 
     @GetMapping("/current/{hotelId}")
    public ResponseEntity<SubscriptionDTO> getCurrentSubscription(@PathVariable Long hotelId) {
        Subscription sub = subscriptionService.getSubscriptionByHotelId(hotelId);
        if (sub == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(SubscriptionDTO.fromEntity(sub));
    }
 }
