# ربط الفرونت اند مع الباك اند - دليل التكوين

## المتطلبات

1. **الخادم الخلفي (Backend)** يجب أن يكون مشغلاً على البورت 3000 أو عنوان آخر
2. **وحدات npm** مثبتة في المشروع الفرونت اند

## خطوات الربط

### 1. تكوين متغيرات البيئة

تم إنشاء ملف `.env.local` في المشروع بالفعل:
```env
VITE_API_URL=http://localhost:3000
```

إذا كان الخادم على عنوان آخر، عدّل هذه القيمة.

### 2. API Client الحالي

الملف `src/api/client.ts` يحتوي على إعداد axios مع:
- **Base URL**: `http://localhost:3000/api` (أو ما يتم تحديده)
- **Headers**: `Content-Type: application/json`
- **Interceptors**: يضيف Bearer token من localStorage تلقائياً

### 3. قائمة الخدمات والـ Endpoints

جميع الخدمات التالية تتوقع endpoints على الخادم:

#### Bookings
- `GET /api/bookings` - الحصول على جميع الحجوزات
- `GET /api/bookings/:id` - الحصول على حجز محدد
- `POST /api/bookings` - إنشاء حجز جديد
- `PUT /api/bookings/:id` - تحديث حجز
- `DELETE /api/bookings/:id` - حذف حجز
- `PATCH /api/bookings/:id/status` - تحديث حالة الحجز

#### Guests
- `GET /api/guests` - جميع الضيوف
- `GET /api/guests/:id` - ضيف محدد
- `POST /api/guests` - إنشاء ضيف
- `PUT /api/guests/:id` - تحديث ضيف
- `DELETE /api/guests/:id` - حذف ضيف

#### Rooms
- `GET /api/rooms` - جميع الغرف
- `GET /api/rooms/:id` - غرفة محددة
- `POST /api/rooms` - إنشاء غرفة
- `PUT /api/rooms/:id` - تحديث غرفة
- `DELETE /api/rooms/:id` - حذف غرفة

#### Contracts
- `GET /api/contracts` - جميع العقود
- `GET /api/contracts/:id` - عقد محدد
- `POST /api/contracts` - إنشاء عقد
- `PUT /api/contracts/:id` - تحديث عقد
- `DELETE /api/contracts/:id` - حذف عقد

#### Maintenance
- `GET /api/maintenance` - جميع طلبات الصيانة
- `GET /api/maintenance/:id` - طلب محدد
- `POST /api/maintenance` - إنشاء طلب جديد
- `PUT /api/maintenance/:id` - تحديث الطلب
- `DELETE /api/maintenance/:id` - حذف الطلب

#### Cameras
- `GET /api/cameras` - جميع الكاميرات
- `GET /api/cameras/:id` - كاميرا محددة
- `POST /api/cameras` - إنشاء كاميرا
- `PUT /api/cameras/:id` - تحديث كاميرا
- `DELETE /api/cameras/:id` - حذف كاميرا

#### Pricing
- `GET /api/pricing` - جميع أسعار الغرف
- `GET /api/pricing/:id` - سعر محدد
- `POST /api/pricing` - إنشاء سعر
- `PUT /api/pricing/:id` - تحديث السعر
- `DELETE /api/pricing/:id` - حذف السعر

#### Financial
- `GET /api/financial` - جميع التقارير المالية
- `GET /api/financial/:id` - تقرير محدد
- `POST /api/financial` - إنشاء تقرير
- `PUT /api/financial/:id` - تحديث التقرير
- `DELETE /api/financial/:id` - حذف التقرير

#### Offers
- `GET /api/offers` - جميع العروض
- `GET /api/offers/:id` - عرض محدد
- `POST /api/offers` - إنشاء عرض
- `PUT /api/offers/:id` - تحديث العرض
- `DELETE /api/offers/:id` - حذف العرض

#### Subscriptions
- `GET /api/subscriptions` - جميع الاشتراكات
- `GET /api/subscriptions/:id` - اشتراك محدد
- `POST /api/subscriptions` - إنشاء اشتراك
- `PUT /api/subscriptions/:id` - تحديث الاشتراك
- `DELETE /api/subscriptions/:id` - حذف الاشتراك

#### Users
- `GET /api/users` - جميع المستخدمين
- `GET /api/users/:id` - مستخدم محدد
- `POST /api/users` - إنشاء مستخدم
- `PUT /api/users/:id` - تحديث المستخدم
- `DELETE /api/users/:id` - حذف المستخدم

## نماذج البيانات (Payloads)

### Booking Payload
```typescript
{
  guestId: string;
  roomId: string;
  checkInDate: string;
  checkOutDate: string;
  totalPrice: number;
  status?: 'pending' | 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled' | 'no_show';
}
```

### Guest Payload
```typescript
{
  name: string;
  email: string;
  phone: string;
  nationalId?: string;
  address?: string;
  status?: 'active' | 'inactive';
}
```

### Room Payload
```typescript
{
  number: string;
  type: string;
  floor: number;
  capacity: number;
  amenities?: string[];
  status?: 'available' | 'occupied' | 'maintenance' | 'blocked';
}
```

### Contract Payload
```typescript
{
  vendorName: string;
  contractType: string;
  description: string;
  startDate: string;
  endDate: string;
  value: number;
  notes?: string;
}
```

### Maintenance Payload
```typescript
{
  title: string;
  description: string;
  location: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status?: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  assignedTo?: string;
}
```

## كيفية استخدام الخدمات في المكونات

```typescript
import bookingService from '../services/bookingService';
import { useEffect, useState } from 'react';

export function BookingsList() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    bookingService
      .getAll()
      .then(data => {
        setBookings(data);
        setError("");
      })
      .catch(err => {
        setError("خطأ في تحميل البيانات: " + err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>جاري التحميل...</div>;
  if (error) return <div className="text-red-600">{error}</div>;
  
  return <div>
    {bookings.map(booking => (
      <div key={booking.id}>{booking.id}</div>
    ))}
  </div>;
}
```

## التحقق من الربط

1. تأكد من أن الخادم الخلفي مشغل على البورت الصحيح
2. افتح DevTools في المتصفح (F12)
3. انتقل إلى Network tab
4. قم بتحميل الصفحة وتحقق من أن الطلبات API تظهر
5. تحقق من أن الحالة 200 (نجاح) أو 401 (إذا كانت هناك مشكلة في التفويض)

## الخطأ الشائع: CORS

إذا رأيت خطأ CORS:
```
Access to XMLHttpRequest at 'http://localhost:3000/api/...' 
from origin 'http://localhost:5173' has been blocked by CORS policy
```

يجب تفعيل CORS على الخادم الخلفي:

**مثال Express.js:**
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

**مثال FastAPI (Python):**
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## الخطوات التالية

1. تأكد من أن جميع endpoints في الخادم تطابق القائمة أعلاه
2. اختبر كل endpoint باستخدام Postman أو curl
3. تحقق من أن البيانات المرجعة تطابق الأنواع (Types) المعرفة
4. أضف معالجة الأخطاء المناسبة في الخدمات إذا لزم الأمر

