package com.example.nuzul;

import com.example.nuzul.Controller.StripeWebhookController;
import com.example.nuzul.Model.Payment;
import com.example.nuzul.Repository.*;
import com.example.nuzul.Service.EmailService;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.time.Instant;
import java.util.HexFormat;
import static java.nio.charset.StandardCharsets.UTF_8;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class StripeNotificationTest {
    private final PaymentRepository payments = mock(PaymentRepository.class);
    private final StripeWebhookController controller = new StripeWebhookController(
            payments, mock(SubscriptionRepository.class), mock(BookingRepository.class), mock(EmailService.class));

    private int notifyCheckout(String status, boolean valid) throws Exception {
        String secret = "test-only";
        ReflectionTestUtils.setField(controller, "webhookSecret", secret);
        String payload = """
                {"object":"event","type":"checkout.session.completed","data":{"object":{
                "object":"checkout.session","id":"test-session","payment_status":"%s"}}}
                """.formatted(status);
        long timestamp = Instant.now().getEpochSecond();
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(secret.getBytes(UTF_8), "HmacSHA256"));
        String signature = HexFormat.of().formatHex(mac.doFinal((timestamp + "." + payload).getBytes(UTF_8)));
        return controller.handleWebhook(payload, "t=" + timestamp + ",v1=" + (valid ? signature : "invalid"))
                .getStatusCode().value();
    }

    @Test void rejectsIncorrectSignature() throws Exception {
        assertEquals(400, notifyCheckout("paid", false));
        verifyNoInteractions(payments);
    }

    @Test void unpaidCheckoutDoesNotConfirmBooking() throws Exception {
        assertEquals(200, notifyCheckout("unpaid", true));
        verifyNoInteractions(payments);
    }

    @Test void processesPaidSessionOnce() throws Exception {
        Payment payment = new Payment();
        payment.setStatus(Payment.PaymentStatus.PENDING);
        when(payments.findByStripeSessionId("test-session")).thenReturn(payment);
        assertEquals(200, notifyCheckout("paid", true));
        assertEquals(Payment.PaymentStatus.PAID, payment.getStatus());
        assertEquals(200, notifyCheckout("paid", true));
        verify(payments, times(1)).save(payment);
    }
}
