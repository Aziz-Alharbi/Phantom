package com.example.nuzul.Service;

import com.example.nuzul.Model.Booking;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.Payment;
import com.example.nuzul.Model.Payment.PaymentMethod;
import com.example.nuzul.Model.Payment.PaymentStatus;
import com.example.nuzul.Model.Subscription;
import com.example.nuzul.Repository.BookingRepository;
import com.example.nuzul.Repository.HotelRepository;
import com.example.nuzul.Repository.PaymentRepository;
import com.example.nuzul.Repository.SubscriptionRepository;
import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PaymentService {

    @Value("${stripe.secret-key}")
    private String stripeSecretKey;

    @Value("${stripe.success-url}")
    private String successUrl;

    @Value("${stripe.cancel-url}")
    private String cancelUrl;

    @Value("${stripe.price.starter}")
    private String starterPriceId;

    @Value("${stripe.price.professional}")
    private String professionalPriceId;

    @Value("${stripe.guest.success-url:http://localhost:8080/api/v1/payments/success}")
    private String guestSuccessUrl;

    @Value("${stripe.guest.cancel-url:http://localhost:8080/api/v1/payments/cancel}")
    private String guestCancelUrl;

    private final PaymentRepository paymentRepository;
    private final HotelRepository hotelRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final BookingRepository bookingRepository;


    @PostConstruct
    public void init() {
        Stripe.apiKey = stripeSecretKey;
    }

    // ملاحظة: أضفت subscriptionId + hotelId عشان نخزنها مع الدفع
    public String createCheckoutSession(String planId, Long hotelId, Long subscriptionId) throws StripeException {

        Hotel hotel = hotelRepository.findHotelById(hotelId);
        Subscription subscription = subscriptionRepository.findSubscriptionById(subscriptionId);
        String priceId = getPriceId(planId);

        SessionCreateParams params =
                SessionCreateParams.builder()
                        .setMode(SessionCreateParams.Mode.SUBSCRIPTION)
                        .setSuccessUrl(successUrl)
                        .setCancelUrl(cancelUrl)
                        .addLineItem(
                                SessionCreateParams.LineItem.builder()
                                        .setPrice(priceId)
                                        .setQuantity(1L)
                                        .build()
                        )
                        .build();

        Session session = Session.create(params);

        // ✅ هنا رقم (1): نسوي Payment ونخزنه PENDING
        Payment payment = new Payment();
        payment.setHotel(hotel);
        payment.setSubscription(subscription);
        payment.setStatus(PaymentStatus.PENDING);
        payment.setMethod(PaymentMethod.CARD);
        payment.setCurrency("GBP");                 // عدّلها لو عندك عملات مختلفة
        payment.setAmount(BigDecimal.ZERO);         // اختياري (Stripe السعر عنده). تقدر تحطه من خطتك لو تبغى
        payment.setStripeSessionId(session.getId()); // cs_test_...
        payment.setCreatedAt(LocalDateTime.now());

        paymentRepository.save(payment);

        return session.getUrl();
    }

    public Long getSubscriptionIdForHotel(Long hotelId) {
        return subscriptionRepository.findAll().stream()
                .filter(s -> s.getHotel() != null && s.getHotel().getId().equals(hotelId))
                .findFirst()
                .map(Subscription::getId)
                .orElseThrow(() -> new RuntimeException("No subscription found for hotel: " + hotelId));
    }
 
    private String getPriceId(String planId) {
        Map<String, String> map = Map.of(
                "starter", starterPriceId,
                "professional", professionalPriceId
        );

        String priceId = map.get(planId);
        if (priceId == null) throw new RuntimeException("Invalid planId: " + planId);
        if (priceId.contains("XXXX") || priceId.isBlank()) {
            throw new IllegalStateException("Configure the Stripe price for the selected plan");
        }
        return priceId;
    }

    public String createRoomCheckoutSession(Booking booking) throws StripeException {

        Stripe.apiKey = stripeSecretKey;

        long amount = booking.getTotalAmount()
                .multiply(BigDecimal.valueOf(100))
                .longValue();

        SessionCreateParams params =
                SessionCreateParams.builder()
                        .setMode(SessionCreateParams.Mode.PAYMENT)
                        .setSuccessUrl(guestSuccessUrl)
                        .setCancelUrl(guestCancelUrl)
                        .putMetadata("bookingId", booking.getId().toString())
                        .addLineItem(
                                SessionCreateParams.LineItem.builder()
                                        .setQuantity(1L)
                                        .setPriceData(
                                                SessionCreateParams.LineItem.PriceData.builder()
                                                        .setCurrency("GBP")
                                                        .setUnitAmount(amount)
                                                        .setProductData(
                                                                SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                                                        .setName("Room Booking")
                                                                        .build()
                                                        )
                                                        .build()
                                        )
                                        .build()
                        )
                        .build();

        Session session = Session.create(params);

        Payment payment = new Payment();

        payment.setBooking(booking);
        payment.setHotel(booking.getHotel());
        payment.setAmount(booking.getTotalAmount());
        payment.setCurrency("GBP");
        payment.setMethod(Payment.PaymentMethod.CARD);
        payment.setStatus(Payment.PaymentStatus.PENDING);
        payment.setStripeSessionId(session.getId());

        paymentRepository.save(payment);

        return session.getUrl();
    }

    public String createCheckoutSessionForExistingBooking(Long bookingId) throws StripeException {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (booking.getSource() != Booking.BookingSource.PHONE) {
            throw new RuntimeException("Only phone bookings can be paid later from Pay button");
        }

        if (booking.getPaymentStatus() == Booking.PaymentStatus.PAID) {
            throw new RuntimeException("Booking already paid");
        }

        long amount = booking.getTotalAmount()
                .multiply(BigDecimal.valueOf(100))
                .longValue();

        SessionCreateParams params =
                SessionCreateParams.builder()
                        .setMode(SessionCreateParams.Mode.PAYMENT)
                        .setSuccessUrl(guestSuccessUrl)
                        .setCancelUrl(guestCancelUrl)
                        .putMetadata("bookingId", booking.getId().toString())
                        .addLineItem(
                                SessionCreateParams.LineItem.builder()
                                        .setQuantity(1L)
                                        .setPriceData(
                                                SessionCreateParams.LineItem.PriceData.builder()
                                                        .setCurrency("GBP")
                                                        .setUnitAmount(amount)
                                                        .setProductData(
                                                                SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                                                        .setName("Room Booking")
                                                                        .build()
                                                        )
                                                        .build()
                                        )
                                        .build()
                        )
                        .build();

        Session session = Session.create(params);

        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setHotel(booking.getHotel());
        payment.setAmount(booking.getTotalAmount());
        payment.setCurrency("GBP");
        payment.setMethod(Payment.PaymentMethod.CARD);
        payment.setStatus(Payment.PaymentStatus.PENDING);
        payment.setStripeSessionId(session.getId());

        paymentRepository.save(payment);

        return session.getUrl();
    }



}
