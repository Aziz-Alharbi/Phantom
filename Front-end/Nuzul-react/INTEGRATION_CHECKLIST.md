# Frontend-Backend Integration Checklist

## Pre-Integration Setup

- [ ] Backend server is running on the correct port (default: 3000)
- [ ] `.env.local` file is created with correct `VITE_API_URL`
- [ ] CORS is enabled on backend
- [ ] All required database tables are created
- [ ] Backend uses JWT for authentication

## API Endpoints Verification

### Authentication
- [ ] POST `/api/auth/login` - Owner login
- [ ] POST `/api/auth/login-staff` - Staff login
- [ ] POST `/api/auth/register` - Register new user
- [ ] POST `/api/auth/verify-otp` - Verify OTP
- [ ] POST `/api/auth/resend-otp` - Resend OTP
- [ ] POST `/api/auth/complete-registration` - Complete registration

### CRUD Operations
- [ ] GET `/api/bookings` - List bookings
- [ ] GET `/api/bookings/:id` - Get booking by ID
- [ ] POST `/api/bookings` - Create booking
- [ ] PUT `/api/bookings/:id` - Update booking
- [ ] DELETE `/api/bookings/:id` - Delete booking
- [ ] PATCH `/api/bookings/:id/status` - Update booking status

- [ ] GET `/api/guests` - List guests
- [ ] POST `/api/guests` - Create guest
- [ ] PUT `/api/guests/:id` - Update guest
- [ ] DELETE `/api/guests/:id` - Delete guest

- [ ] GET `/api/rooms` - List rooms
- [ ] POST `/api/rooms` - Create room
- [ ] PUT `/api/rooms/:id` - Update room
- [ ] DELETE `/api/rooms/:id` - Delete room

- [ ] GET `/api/contracts` - List contracts
- [ ] POST `/api/contracts` - Create contract
- [ ] PUT `/api/contracts/:id` - Update contract
- [ ] DELETE `/api/contracts/:id` - Delete contract

- [ ] GET `/api/maintenance` - List maintenance requests
- [ ] POST `/api/maintenance` - Create request
- [ ] PUT `/api/maintenance/:id` - Update request
- [ ] DELETE `/api/maintenance/:id` - Delete request

- [ ] GET `/api/cameras` - List cameras
- [ ] POST `/api/cameras` - Create camera
- [ ] PUT `/api/cameras/:id` - Update camera
- [ ] DELETE `/api/cameras/:id` - Delete camera

- [ ] GET `/api/pricing` - List pricing
- [ ] POST `/api/pricing` - Create pricing
- [ ] PUT `/api/pricing/:id` - Update pricing
- [ ] DELETE `/api/pricing/:id` - Delete pricing

- [ ] GET `/api/financial` - List financial records
- [ ] POST `/api/financial` - Create record
- [ ] PUT `/api/financial/:id` - Update record
- [ ] DELETE `/api/financial/:id` - Delete record

- [ ] GET `/api/offers` - List offers
- [ ] POST `/api/offers` - Create offer
- [ ] PUT `/api/offers/:id` - Update offer
- [ ] DELETE `/api/offers/:id` - Delete offer

- [ ] GET `/api/subscriptions` - List subscriptions
- [ ] POST `/api/subscriptions` - Create subscription
- [ ] PUT `/api/subscriptions/:id` - Update subscription
- [ ] DELETE `/api/subscriptions/:id` - Delete subscription

- [ ] GET `/api/users` - List users
- [ ] POST `/api/users` - Create user
- [ ] PUT `/api/users/:id` - Update user
- [ ] DELETE `/api/users/:id` - Delete user

## Data Format Verification

### Response Format
- [ ] All responses return JSON
- [ ] Error responses include proper HTTP status codes
- [ ] Success responses include data or success message
- [ ] Authentication endpoints return token and user info

### Request Format
- [ ] Content-Type is application/json
- [ ] Authorization header uses Bearer token
- [ ] Request bodies match expected payload structure

## Frontend Testing

### Login/Registration
- [ ] Login works with valid credentials
- [ ] Login fails gracefully with invalid credentials
- [ ] Signup flow completes successfully
- [ ] OTP verification works
- [ ] Token is stored in localStorage

### Data Display
- [ ] Bookings page loads data
- [ ] Guests page loads data
- [ ] Rooms page loads data
- [ ] Contracts page loads data
- [ ] Maintenance page loads data
- [ ] Cameras page loads data
- [ ] Pricing page loads data
- [ ] Financial page loads data
- [ ] Offers page loads data
- [ ] Subscriptions page loads data

### Data Operations
- [ ] Creating new record shows success message
- [ ] Updating record works correctly
- [ ] Deleting record removes it from list
- [ ] Error messages display correctly

### Authentication
- [ ] Token is sent with every API request
- [ ] Expired token triggers re-login
- [ ] Logout clears token and redirects to login

## Browser DevTools Verification

### Network Tab
- [ ] API requests go to correct URL
- [ ] Response status codes are correct
- [ ] Response body contains expected data
- [ ] Request headers include Authorization token

### Console
- [ ] No CORS errors
- [ ] No 401 Unauthorized errors (after login)
- [ ] No 404 errors for existing endpoints
- [ ] No console errors during normal operation

## Performance & Security

- [ ] API calls don't hang (set timeouts)
- [ ] Sensitive data (tokens) not logged
- [ ] Password never sent without HTTPS in production
- [ ] All inputs are validated on backend
- [ ] SQL injection prevention is implemented
- [ ] XSS protection is enabled

## Documentation

- [ ] API_INTEGRATION.md reviewed
- [ ] BACKEND_IMPLEMENTATION.md reviewed
- [ ] ENV_CONFIG.md reviewed
- [ ] README_AR.md reviewed
- [ ] Team knows where to find docs

## Deployment

- [ ] Environment variables set in production
- [ ] CORS configured for production domain
- [ ] HTTPS enabled
- [ ] Database backups scheduled
- [ ] Error logging configured
- [ ] Performance monitoring enabled

## Optional Enhancements

- [ ] Implement request caching
- [ ] Add request retry logic
- [ ] Implement real-time updates (WebSocket)
- [ ] Add offline mode support
- [ ] Implement data pagination
- [ ] Add search/filter optimization
- [ ] Implement analytics tracking

---

**Last Updated:** 2026-02-01
**Checked By:** _________________
**Date:** _________________
