package com.example.nuzul.Controller;

import com.example.nuzul.Service.PaymentService;
import com.stripe.exception.StripeException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/checkout")
    public ResponseEntity<?> createCheckout(@RequestBody Map<String, String> body) {
        try {
            String planId = body.get("planId");
//            String url = paymentService.createCheckoutSession(planId);
            Long hotelId = Long.valueOf(body.get("hotelId"));
            Long subscriptionId = Long.valueOf(body.get("subscriptionId"));

            String url = paymentService.createCheckoutSession(planId, hotelId, subscriptionId);
            return ResponseEntity.ok(Map.of("url", url));
        } catch (StripeException e) {
            return ResponseEntity.status(500).body(Map.of("message", "Stripe error"));
        } catch (Exception e) {
            return ResponseEntity.status(400).body(Map.of("message", e.getMessage()));
        }
    }
}
