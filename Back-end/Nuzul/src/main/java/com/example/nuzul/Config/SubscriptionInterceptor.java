package com.example.nuzul.Config;
 
 import com.example.nuzul.Service.SubscriptionService;
 import jakarta.servlet.http.HttpServletRequest;
 import jakarta.servlet.http.HttpServletResponse;
 import lombok.RequiredArgsConstructor;
 import org.springframework.stereotype.Component;
 import org.springframework.web.servlet.HandlerInterceptor;
 
 @Component
 @RequiredArgsConstructor
 public class SubscriptionInterceptor implements HandlerInterceptor {
 
     private final SubscriptionService subscriptionService;
 
     @Override
     public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
         String path = request.getRequestURI();
 
         // Exclude check for specific paths
         if (path.startsWith("/api/v1/subscriptions") || 
             path.startsWith("/api/v1/payments") || 
             path.startsWith("/api/v1/users") || 
             path.startsWith("/api/v1/stripe") ||
             path.startsWith("/error")) {
             return true;
         }
 
         String hotelIdHeader = request.getHeader("X-Hotel-Id");
         if (hotelIdHeader != null) {
             try {
                 Long hotelId = Long.valueOf(hotelIdHeader);
                 if (subscriptionService.isSubscriptionExpired(hotelId)) {
                     response.setStatus(402); // Payment Required
                     response.getWriter().write("Subscription Expired. Please pay to continue.");
                     return false;
                 }
             } catch (NumberFormatException e) {
                 // Ignore invalid hotel ID format
             }
         }
 
         return true;
     }
 }
