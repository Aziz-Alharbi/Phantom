# Backend API Implementation Guide - نزول

هذا الدليل يشرح كيفية تنفيذ جميع endpoints التي يتوقعها الفرونت اند.

## متطلبات قاعدة البيانات

### الجداول المطلوبة:

```sql
-- Users/Owners
CREATE TABLE users (
  id VARCHAR(36) PRIMARY KEY,
  firstName VARCHAR(100),
  lastName VARCHAR(100),
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20),
  password_hash VARCHAR(255),
  role ENUM('OWNER', 'RECEPTIONIST', 'HOUSEKEEPING'),
  status ENUM('active', 'inactive') DEFAULT 'active',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Hotels
CREATE TABLE hotels (
  id VARCHAR(36) PRIMARY KEY,
  ownerId VARCHAR(36) NOT NULL,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(500),
  city VARCHAR(100),
  country VARCHAR(100),
  postalCode VARCHAR(20),
  currency VARCHAR(3) DEFAULT 'USD',
  timezone VARCHAR(50),
  estimatedRooms INT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ownerId) REFERENCES users(id)
);

-- Rooms
CREATE TABLE rooms (
  id VARCHAR(36) PRIMARY KEY,
  hotelId VARCHAR(36) NOT NULL,
  number VARCHAR(20) NOT NULL,
  type VARCHAR(50), -- standard, deluxe, suite, penthouse
  floor INT,
  capacity INT,
  amenities JSON,
  status ENUM('available', 'occupied', 'maintenance', 'blocked') DEFAULT 'available',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hotelId) REFERENCES hotels(id)
);

-- Guests
CREATE TABLE guests (
  id VARCHAR(36) PRIMARY KEY,
  hotelId VARCHAR(36) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  nationalId VARCHAR(50),
  address VARCHAR(500),
  status ENUM('active', 'inactive') DEFAULT 'active',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hotelId) REFERENCES hotels(id)
);

-- Bookings
CREATE TABLE bookings (
  id VARCHAR(36) PRIMARY KEY,
  hotelId VARCHAR(36) NOT NULL,
  guestId VARCHAR(36) NOT NULL,
  roomId VARCHAR(36) NOT NULL,
  checkInDate DATE NOT NULL,
  checkOutDate DATE NOT NULL,
  totalPrice DECIMAL(10, 2),
  status ENUM('pending', 'confirmed', 'checked_in', 'checked_out', 'cancelled', 'no_show') DEFAULT 'pending',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hotelId) REFERENCES hotels(id),
  FOREIGN KEY (guestId) REFERENCES guests(id),
  FOREIGN KEY (roomId) REFERENCES rooms(id)
);

-- Contracts
CREATE TABLE contracts (
  id VARCHAR(36) PRIMARY KEY,
  hotelId VARCHAR(36) NOT NULL,
  vendorName VARCHAR(255) NOT NULL,
  contractType VARCHAR(100),
  description TEXT,
  startDate DATE,
  endDate DATE,
  value DECIMAL(10, 2),
  status ENUM('active', 'expired', 'pending', 'terminated') DEFAULT 'pending',
  notes TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hotelId) REFERENCES hotels(id)
);

-- Maintenance Requests
CREATE TABLE maintenance_requests (
  id VARCHAR(36) PRIMARY KEY,
  hotelId VARCHAR(36) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  location VARCHAR(255),
  priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
  status ENUM('pending', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
  assignedTo VARCHAR(36),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completedAt TIMESTAMP,
  FOREIGN KEY (hotelId) REFERENCES hotels(id)
);

-- Cameras
CREATE TABLE cameras (
  id VARCHAR(36) PRIMARY KEY,
  hotelId VARCHAR(36) NOT NULL,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  status ENUM('online', 'offline', 'recording', 'paused') DEFAULT 'online',
  lastSeen TIMESTAMP,
  resolution VARCHAR(20),
  notes TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hotelId) REFERENCES hotels(id)
);

-- Pricing
CREATE TABLE pricing (
  id VARCHAR(36) PRIMARY KEY,
  hotelId VARCHAR(36) NOT NULL,
  roomType VARCHAR(100),
  basePrice DECIMAL(10, 2),
  currentPrice DECIMAL(10, 2),
  seasonalRates JSON,
  peakMultiplier DECIMAL(3, 2) DEFAULT 1.2,
  lowDemandDiscount DECIMAL(3, 2) DEFAULT 0.1,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hotelId) REFERENCES hotels(id)
);

-- Financial Records
CREATE TABLE financial_records (
  id VARCHAR(36) PRIMARY KEY,
  hotelId VARCHAR(36) NOT NULL,
  date DATE,
  description VARCHAR(500),
  category VARCHAR(100),
  amount DECIMAL(10, 2),
  status ENUM('pending', 'completed', 'cancelled') DEFAULT 'completed',
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hotelId) REFERENCES hotels(id)
);

-- Special Offers
CREATE TABLE offers (
  id VARCHAR(36) PRIMARY KEY,
  hotelId VARCHAR(36) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  discountType ENUM('percentage', 'fixed') DEFAULT 'percentage',
  discountValue DECIMAL(5, 2),
  applicableRoomTypes JSON,
  startDate DATE,
  endDate DATE,
  active BOOLEAN DEFAULT true,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hotelId) REFERENCES hotels(id)
);

-- Subscriptions
CREATE TABLE subscriptions (
  id VARCHAR(36) PRIMARY KEY,
  hotelId VARCHAR(36) NOT NULL,
  planId VARCHAR(100),
  planName VARCHAR(100),
  status ENUM('trial', 'active', 'expired', 'cancelled') DEFAULT 'trial',
  startDate DATE,
  endDate DATE,
  price DECIMAL(10, 2),
  features JSON,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hotelId) REFERENCES hotels(id)
);
```

## API Endpoints المطلوبة

### Authentication - `/api/auth`

#### POST `/api/auth/register`
**Body:**
```json
{
  "firstName": "string",
  "lastName": "string",
  "email": "string (optional)",
  "phone": "string (optional)",
  "password": "string"
}
```

**Response (201):**
```json
{
  "message": "User registered successfully",
  "userId": "string"
}
```

#### POST `/api/auth/verify-otp`
**Body:**
```json
{
  "email": "string or phone",
  "otp": "string (6 digits)"
}
```

**Response (200):**
```json
{
  "message": "OTP verified",
  "verified": true
}
```

#### POST `/api/auth/resend-otp`
**Body:**
```json
{
  "email": "string or phone"
}
```

**Response (200):**
```json
{
  "message": "OTP resent"
}
```

#### POST `/api/auth/complete-registration`
**Body:**
```json
{
  "hotelName": "string",
  "address": "string",
  "currency": "string",
  "timezone": "string",
  "estimatedRooms": "number"
}
```

**Response (200):**
```json
{
  "token": "JWT_TOKEN",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "role": "OWNER"
  }
}
```

#### POST `/api/auth/login`
**Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response (200):**
```json
{
  "token": "JWT_TOKEN",
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "role": "owner"
  }
}
```

#### POST `/api/auth/login-staff`
**Body:**
```json
{
  "employeeId": "string",
  "password": "string"
}
```

**Response (200):**
```json
{
  "token": "JWT_TOKEN",
  "user": {
    "id": "string",
    "name": "string",
    "role": "receptionist" | "housekeeping"
  }
}
```

### Bookings - `/api/bookings`

#### GET `/api/bookings`
**Query Parameters:**
- `status` (optional)
- `guestId` (optional)
- `roomId` (optional)

**Response (200):**
```json
[
  {
    "id": "string",
    "guestId": "string",
    "roomId": "string",
    "checkInDate": "string (YYYY-MM-DD)",
    "checkOutDate": "string (YYYY-MM-DD)",
    "totalPrice": "number",
    "status": "string"
  }
]
```

#### GET `/api/bookings/:id`
**Response (200):** Single booking object

#### POST `/api/bookings`
**Body:**
```json
{
  "guestId": "string",
  "roomId": "string",
  "checkInDate": "string (YYYY-MM-DD)",
  "checkOutDate": "string (YYYY-MM-DD)",
  "totalPrice": "number"
}
```

**Response (201):** Created booking object

#### PUT `/api/bookings/:id`
**Body:** Partial booking object
**Response (200):** Updated booking object

#### DELETE `/api/bookings/:id`
**Response (200):**
```json
{
  "success": true
}
```

#### PATCH `/api/bookings/:id/status`
**Body:**
```json
{
  "status": "pending" | "confirmed" | "checked_in" | "checked_out" | "cancelled" | "no_show"
}
```

**Response (200):** Updated booking object

### Guests - `/api/guests`
Same CRUD pattern as bookings

### Rooms - `/api/rooms`
Same CRUD pattern as bookings

### Contracts - `/api/contracts`
Same CRUD pattern as bookings

### Maintenance - `/api/maintenance`
Same CRUD pattern as bookings

### Cameras - `/api/cameras`
Same CRUD pattern as bookings

### Pricing - `/api/pricing`
Same CRUD pattern as bookings

### Financial - `/api/financial`
Same CRUD pattern as bookings

### Offers - `/api/offers`
Same CRUD pattern as bookings

### Subscriptions - `/api/subscriptions`
Same CRUD pattern as bookings

### Users - `/api/users`
Same CRUD pattern as bookings

## مثال Express.js Implementation

```javascript
const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'nuzul',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Middleware for authentication
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  
  try {
    const decoded = jwt.verify(token, 'your-secret-key');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Auth Routes
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const connection = await pool.getConnection();
  
  try {
    const [rows] = await connection.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // Compare password (use bcrypt in production)
    const user = rows[0];
    if (user.password_hash !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: user.id, role: user.role },
      'your-secret-key',
      { expiresIn: '24h' }
    );
    
    res.json({
      token,
      user: {
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        role: user.role
      }
    });
  } finally {
    connection.release();
  }
});

// Bookings Routes
app.get('/api/bookings', authenticate, async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    const [rows] = await connection.query(
      'SELECT * FROM bookings WHERE hotelId = ?',
      [req.user.hotelId]
    );
    
    res.json(rows);
  } finally {
    connection.release();
  }
});

app.post('/api/bookings', authenticate, async (req, res) => {
  const connection = await pool.getConnection();
  const { guestId, roomId, checkInDate, checkOutDate, totalPrice } = req.body;
  
  try {
    const [result] = await connection.query(
      'INSERT INTO bookings (id, hotelId, guestId, roomId, checkInDate, checkOutDate, totalPrice) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [require('uuid').v4(), req.user.hotelId, guestId, roomId, checkInDate, checkOutDate, totalPrice]
    );
    
    res.status(201).json({ message: 'Booking created' });
  } finally {
    connection.release();
  }
});

// Similar endpoints for other resources...

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

## نقاط مهمة

1. **Token Management**: جميع الطلبات (ما عدا auth) تتطلب Bearer token
2. **CORS**: تأكد من تفعيل CORS للـ localhost:5173
3. **Validation**: تحقق من صحة البيانات على جانب الخادم
4. **Error Handling**: أرسل رسائل خطأ واضحة مع الكود المناسب
5. **Database**: استخدم transactions للعمليات المهمة
6. **Security**: استخدم bcrypt لتشفير كلمات المرور وJWT للـ tokens

