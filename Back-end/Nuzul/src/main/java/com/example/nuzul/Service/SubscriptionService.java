package com.example.nuzul.Service;
 
 import com.example.nuzul.Model.Hotel;
 import com.example.nuzul.Model.Subscription;
 import com.example.nuzul.Repository.SubscriptionRepository;
 import lombok.RequiredArgsConstructor;
 import org.springframework.stereotype.Service;
 
 import java.math.BigDecimal;
 import java.time.LocalDate;
 import java.time.temporal.ChronoUnit;
 import org.springframework.transaction.annotation.Transactional;
 
 @Service
 @RequiredArgsConstructor
 @Transactional
 public class SubscriptionService {
 
     private final SubscriptionRepository subscriptionRepository;
 
     public Subscription getSubscriptionByHotelId(Long hotelId) {
         // This assumes a hotel has one current subscription. 
         // For simplicity, we find the latest one or filter by status.
        return subscriptionRepository.findLatestByHotelId(hotelId)
                .orElse(null);
     }
 
     public Subscription createTrialSubscription(Hotel hotel) {
         Subscription sub = new Subscription();
         sub.setHotel(hotel);
         sub.setPlan(Subscription.Plan.STARTER);
         sub.setStatus(Subscription.SubscriptionStatus.TRIAL);
         sub.setBillingCycle(Subscription.BillingCycle.MONTHLY);
         sub.setPrice(new BigDecimal("249"));
         sub.setStartDate(LocalDate.now());
         sub.setEndDate(LocalDate.now().plusDays(14));
         sub.setTrialDaysRemaining(14);
         return subscriptionRepository.save(sub);
     }

     private Subscription updateTrialDays(Subscription sub) {
         if (sub.getStatus() == Subscription.SubscriptionStatus.TRIAL) {
             if (sub.getEndDate() == null) {
                 if (sub.getStartDate() != null) {
                     sub.setEndDate(sub.getStartDate().plusDays(14));
                 } else {
                     sub.setEndDate(LocalDate.now().plusDays(14));
                     sub.setStartDate(LocalDate.now());
                 }
             }
             long days = ChronoUnit.DAYS.between(LocalDate.now(), sub.getEndDate());
             sub.setTrialDaysRemaining(Math.max(0, (int) days));
             if (days <= 0) {
                 sub.setStatus(Subscription.SubscriptionStatus.EXPIRED);
             }
             subscriptionRepository.save(sub);
         }
         return sub;
     }

     public boolean isSubscriptionExpired(Long hotelId) {
        Subscription sub = getSubscriptionByHotelId(hotelId);
        return sub != null && (sub.getStatus() == Subscription.SubscriptionStatus.EXPIRED || 
                              sub.getStatus() == Subscription.SubscriptionStatus.CANCELLED);
    }
 
    public Subscription findById(Long id) {
         return subscriptionRepository.findById(id).orElse(null);
     }
 }
