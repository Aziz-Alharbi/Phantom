package com.example.nuzul.Service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.SimpleMailMessage;
import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    public void sendBookingConfirmation(String to, String guestName, String roomNumber,
                                        LocalDate checkIn, LocalDate checkOut) {

        try {
            System.out.println("Sending email to = " + to);

            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(to);
            message.setSubject("Booking Confirmation");
            message.setText(
                    "Hello " + guestName + ",\n\n" +
                            "Your booking has been confirmed.\n\n" +
                            "Room: " + roomNumber + "\n" +
                            "Check-in: " + checkIn + "\n" +
                            "Check-out: " + checkOut + "\n\n" +
                            "Thank you for choosing our hotel."
            );

            mailSender.send(message);

            System.out.println("Email sent successfully to = " + to);

        } catch (Exception e) {
            System.out.println("Email sending failed");
            e.printStackTrace();
        }
    }


    public void sendOtpEmail(String to, String otp) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(to);
            message.setSubject("Your Verification Code");
            message.setText(
                    "Your OTP code is: " + otp +
                            "\n\nThis code will expire in 5 minutes."
            );

            mailSender.send(message);
            System.out.println("OTP email sent successfully");

        } catch (Exception e) {
            System.out.println("OTP email sending failed");
            e.printStackTrace();
        }
    }
    public void sendTaskAssignmentEmail(String to, String assigneeName, String taskTitle, String taskDescription, String location) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(to);
            message.setSubject("New Task Assigned: " + taskTitle);
            message.setText(
                "Hello " + assigneeName + ",\n\n" +
                "You have been assigned a new task:\n\n" +
                "Title: " + taskTitle + "\n" +
                "Location: " + location + "\n" +
                "Description: " + taskDescription + "\n\n" +
                "Please check the system for more details."
            );

            mailSender.send(message);
            System.out.println("Task assignment email sent successfully to " + to);

        } catch (Exception e) {
            System.out.println("Task assignment email sending failed");
            e.printStackTrace();
        }
    }

    public void sendPaymentLink(String to, String guestName, String checkoutUrl) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(to);
            message.setSubject("Payment Link for Your Booking");
            message.setText(
                "Hello " + guestName + ",\n\n" +
                "Please complete your payment for your room booking using the following link:\n" +
                checkoutUrl + "\n\n" +
                "Thank you."
            );

            mailSender.send(message);
            System.out.println("Payment link email sent successfully to " + to);
        } catch (Exception e) {
            System.out.println("Payment link email sending failed");
            e.printStackTrace();
        }
    }

}