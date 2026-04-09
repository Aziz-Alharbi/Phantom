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
            
            Long hotelId;
            if (body.get("hotelId") != null) {
                hotelId = Long.valueOf(body.get("hotelId"));
            } else {
                // For now, if missing, we error or find a default (since security is off)
                throw new RuntimeException("hotelId is required");
            }

            Long subscriptionId;
            if (body.get("subscriptionId") != null) {
                subscriptionId = Long.valueOf(body.get("subscriptionId"));
            } else {
                // Fetch the current subscription for the hotel
                subscriptionId = paymentService.getSubscriptionIdForHotel(hotelId);
            }
 
            String url = paymentService.createCheckoutSession(planId, hotelId, subscriptionId);
            return ResponseEntity.ok(Map.of("url", url));
        } catch (StripeException e) {
            return ResponseEntity.status(500).body(Map.of("message", "Stripe error"));
        } catch (Exception e) {
            return ResponseEntity.status(400).body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/success")
    public ResponseEntity<String> paymentSuccess() {
        String html = "<html><body style='display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;background-color:#f9fafb;'> <div style='text-align:center;padding:2rem;background:white;border-radius:8px;box-shadow:0 4px 6px rgba(0,0,0,0.1);'> <h2 style='color:#10b981;margin-bottom:1rem;'>Payment Successful!</h2> <p style='color:#4b5563;'>Your payment has been processed and your booking is confirmed.</p> <p style='color:#9ca3af;margin-top:1rem;font-size:0.875rem;'>You may now close this window safely.</p> </div> </body></html>";
        return ResponseEntity.ok().header("Content-Type", "text/html").body(html);
    }

    @GetMapping("/cancel")
    public ResponseEntity<String> paymentCancel() {
        String html = "<html><body style='display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;background-color:#f9fafb;'> <div style='text-align:center;padding:2rem;background:white;border-radius:8px;box-shadow:0 4px 6px rgba(0,0,0,0.1);'> <h2 style='color:#ef4444;margin-bottom:1rem;'>Payment Cancelled</h2> <p style='color:#4b5563;'>The payment process was cancelled.</p> <p style='color:#9ca3af;margin-top:1rem;font-size:0.875rem;'>You may close this window and try again later if needed.</p> </div> </body></html>";
        return ResponseEntity.ok().header("Content-Type", "text/html").body(html);
    }
}
