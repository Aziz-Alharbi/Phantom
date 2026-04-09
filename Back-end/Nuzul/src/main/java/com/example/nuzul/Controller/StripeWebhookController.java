package com.example.nuzul.Controller;

import com.example.nuzul.Model.Booking;
import com.example.nuzul.Model.Payment;
import com.example.nuzul.Model.Payment.PaymentStatus;
import com.example.nuzul.Repository.BookingRepository;
import com.example.nuzul.Repository.PaymentRepository;
import com.example.nuzul.Service.EmailService;
import com.stripe.exception.EventDataObjectDeserializationException;
import com.stripe.exception.SignatureVerificationException;
import com.stripe.model.Event;
import com.stripe.model.PaymentIntent;
import com.stripe.model.StripeObject;
import com.stripe.model.checkout.Session;
import com.stripe.net.Webhook;
import com.stripe.model.EventDataObjectDeserializer;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.nuzul.Repository.SubscriptionRepository;
import com.example.nuzul.Model.Subscription;


import java.time.LocalDate;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/v1/stripe")
@RequiredArgsConstructor
public class StripeWebhookController {

    @Value("${stripe.webhook-secret}")
    private String webhookSecret;

    private final PaymentRepository paymentRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final BookingRepository bookingRepository;
    private final EmailService emailService;


    @PostMapping("/webhook")
    public ResponseEntity<String> handleWebhook(
            @RequestBody String payload,
            @RequestHeader("Stripe-Signature") String sigHeader
    ) throws EventDataObjectDeserializationException {
        Event event;

        try {
            event = Webhook.constructEvent(payload, sigHeader, webhookSecret);
        } catch (SignatureVerificationException e) {
            return ResponseEntity.status(400).body("Invalid signature");
        } catch (Exception e) {
            return ResponseEntity.status(400).body("Webhook error");
        }

        // Safely deserialize Stripe object
        EventDataObjectDeserializer deserializer = event.getDataObjectDeserializer();


        StripeObject stripeObject = event.getDataObjectDeserializer().deserializeUnsafe();


        System.out.println("Event type = " + event.getType());
      //  System.out.println("Object present = " + obj.isPresent());

        switch (event.getType()) {

            case "checkout.session.completed" -> {
                System.out.println("Entered checkout.session.completed");
               // Session session = (Session) obj.get();
                Session session = (Session) stripeObject;


                System.out.println("WEBHOOK session id = " + session.getId());
                System.out.println("WEBHOOK metadata bookingId = " + session.getMetadata().get("bookingId"));

                // Update Payment by stripeSessionId
                Payment payment = paymentRepository.findByStripeSessionId(session.getId());

                System.out.println("Payment found = " + payment);

                if (payment != null) {
                    payment.setStatus(PaymentStatus.PAID);
                    payment.setPaidAt(LocalDateTime.now());

                    // sometimes available (more common in one-time payments)
                    if (session.getPaymentIntent() != null) {
                        payment.setStripePaymentIntentId(session.getPaymentIntent());
                        payment.setTransactionRef(session.getPaymentIntent());
                    }

                    paymentRepository.save(payment);
                    System.out.println("Payment updated ");

                    if (payment.getSubscription() != null) {
                        Subscription sub = subscriptionRepository.findById(payment.getSubscription().getId()).orElse(null);

                        if (sub != null) {
                            sub.setStatus(Subscription.SubscriptionStatus.ACTIVE); // عدّلها حسب موديلك
                            sub.setStartDate(LocalDate.now());
                            sub.setEndDate(LocalDate.now().plusMonths(1));
                            subscriptionRepository.save(sub);
                        }
                    }
                }

                // Update Booking using metadata directly to guarantee booking gets updated even if Payment query fails
                String bookingIdStr = session.getMetadata() != null ? session.getMetadata().get("bookingId") : null;
                Booking booking = null;
                
                if (bookingIdStr != null) {
                    booking = bookingRepository.findById(Long.parseLong(bookingIdStr)).orElse(null);
                } else if (payment != null && payment.getBooking() != null) {
                    booking = payment.getBooking();
                }

                if (booking != null) {
                    booking.setStatus(Booking.BookingStatus.CONFIRMED);
                    booking.setPaymentStatus(Booking.PaymentStatus.PAID);
                    bookingRepository.save(booking);
                    System.out.println("Booking updated");
                    System.out.println("guest email = " + booking.getGuestEmail());
                    System.out.println("guest name = " + booking.getGuestName());
                    emailService.sendBookingConfirmation(
                            booking.getGuestEmail(),
                            booking.getGuestName(),
                            booking.getRoomNumber(),
                            booking.getCheckInDate(),
                            booking.getCheckOutDate()
                    );
                } else {
                    System.out.println("WEBHOOK ERROR: Booking could not be found for session " + session.getId());
                }
            }

            case "payment_intent.payment_failed" -> {
                PaymentIntent intent = (PaymentIntent) stripeObject;

                // If you stored stripePaymentIntentId
                Payment payment = paymentRepository.findByStripePaymentIntentId(intent.getId());
                if (payment != null) {
                    payment.setStatus(PaymentStatus.FAILED);
                    paymentRepository.save(payment);
                }

            }

            default -> {
                // ignore other events
            }
        }

        return ResponseEntity.ok("OK");
    }


    @GetMapping("/test-email")
    public String testEmail() {
        emailService.sendBookingConfirmation(
                "alharby4-0119@hotmail.com",
                "Aziz",
                "101",
                LocalDate.now(),
                LocalDate.now().plusDays(2)
        );
        return "done";
    }
}
