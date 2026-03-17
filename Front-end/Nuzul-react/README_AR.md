# نزول - Nuzul Frontend

نظام إدارة الفنادق الحديث - الجزء الفرونت اند

## البدء السريع

### المتطلبات

- Node.js 18+ 
- npm أو yarn
- متصفح حديث

### التثبيت

```bash
npm install
```

### التطوير

```bash
npm run dev
```

يفتح التطبيق على `http://localhost:5173`

### البناء للإنتاج

```bash
npm run build
```

## التكوين

### متغيرات البيئة

تأكد من إنشاء ملف `.env.local` في جذر المشروع:

```env
VITE_API_URL=http://localhost:3000
```

لمزيد من التفاصيل، انظر `ENV_CONFIG.md`

## الهيكل المشروع

```
src/
├── api/
│   └── client.ts          # Axios client مع إعدادات API
├── components/            # React components
│   ├── Dashboard.tsx
│   ├── Bookings.tsx
│   ├── Guests.tsx
│   ├── Rooms.tsx
│   ├── Contracts.tsx
│   ├── Maintenance.tsx
│   ├── CameraMonitoring.tsx
│   ├── PricingManagement.tsx
│   ├── FinancialReports.tsx
│   ├── SubscriptionPage.tsx
│   ├── Login.tsx
│   ├── Signup.tsx
│   └── ui/                # Shadcn UI components
├── services/              # API services
│   ├── authService.ts
│   ├── bookingService.ts
│   ├── guestService.ts
│   ├── roomService.ts
│   ├── contractService.ts
│   ├── maintenanceService.ts
│   ├── cameraService.ts
│   ├── pricingService.ts
│   ├── financialService.ts
│   ├── offerService.ts
│   ├── subscriptionService.ts
│   └── userService.ts
├── types/                 # TypeScript interfaces
│   ├── booking.ts
│   ├── guest.ts
│   ├── room.ts
│   ├── contract.ts
│   ├── maintenance.ts
│   ├── camera.ts
│   ├── pricing.ts
│   ├── financial.ts
│   ├── offer.ts
│   ├── subscription.ts
│   └── user.ts
├── App.tsx
└── main.tsx
```

## الميزات الرئيسية

### 1. المصادقة (Authentication)
- تسجيل دخول المالك
- تسجيل دخول الموظفين (استقبال، تنظيف)
- تسجيل حساب جديد مع التحقق OTP

**ملفات ذات صلة:**
- `src/services/authService.ts`
- `src/components/Login.tsx`
- `src/components/Signup.tsx`

### 2. إدارة الحجوزات
- عرض جميع الحجوزات
- إنشاء حجز جديد
- تعديل الحجوزات
- تحديث حالة الحجز

**ملفات ذات صلة:**
- `src/services/bookingService.ts`
- `src/components/Bookings.tsx`

### 3. إدارة الضيوف
- إدارة معلومات الضيوف
- تتبع المجموعات الدائمة
- رسائل التسويق

**ملفات ذات صلة:**
- `src/services/guestService.ts`
- `src/components/Guests.tsx`

### 4. إدارة الغرف
- عرض الغرف المتاحة
- تتبع حالة الغرف
- إدارة الخدمات والمزايا

**ملفات ذات صلة:**
- `src/services/roomService.ts`
- `src/components/Rooms.tsx`

### 5. إدارة العقود
- تتبع عقود البائعين
- جدولة التجديدات
- إدارة الشروط

**ملفات ذات صلة:**
- `src/services/contractService.ts`
- `src/components/Contracts.tsx`

### 6. إدارة الصيانة
- طلبات الصيانة
- جدولة الأعمال
- تتبع الحالة

**ملفات ذات صلة:**
- `src/services/maintenanceService.ts`
- `src/components/Maintenance.tsx`

### 7. مراقبة الكاميرات
- عرض حالة الكاميرات
- تسجيل الأنشطة
- التنبيهات

**ملفات ذات صلة:**
- `src/services/cameraService.ts`
- `src/components/CameraMonitoring.tsx`

### 8. إدارة الأسعار
- تسعير ديناميكي
- أسعار موسمية
- العروض الخاصة

**ملفات ذات صلة:**
- `src/services/pricingService.ts`
- `src/components/PricingManagement.tsx`

### 9. التقارير المالية
- تحليل الإيرادات
- تتبع المصروفات
- التنبؤات

**ملفات ذات صلة:**
- `src/services/financialService.ts`
- `src/components/FinancialReports.tsx`

### 10. إدارة الاشتراكات
- خطط الاشتراكات
- إدارة الفواتير
- تتبع الحالة

**ملفات ذات صلة:**
- `src/services/subscriptionService.ts`
- `src/components/SubscriptionPage.tsx`

## استخدام الخدمات

### مثال: الحصول على الحجوزات

```typescript
import bookingService from '../services/bookingService';
import { useEffect, useState } from 'react';

export function MyComponent() {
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
        setError("خطأ في تحميل البيانات");
        console.error(err);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>جاري التحميل...</div>;
  if (error) return <div className="text-red-600">{error}</div>;
  
  return (
    <div>
      {bookings.map(booking => (
        <div key={booking.id}>{booking.id}</div>
      ))}
    </div>
  );
}
```

### مثال: إنشاء حجز

```typescript
import bookingService from '../services/bookingService';

const handleCreateBooking = async (bookingData) => {
  try {
    const newBooking = await bookingService.create({
      guestId: 'guest-123',
      roomId: 'room-456',
      checkInDate: '2026-02-01',
      checkOutDate: '2026-02-05',
      totalPrice: 500
    });
    console.log('تم إنشاء الحجز:', newBooking);
  } catch (err) {
    console.error('خطأ:', err);
  }
};
```

## ربط الفرونت اند مع الباك اند

### خطوات الربط:

1. **تشغيل الخادم الخلفي**
   - تأكد من أن الخادم يعمل على `http://localhost:3000`
   - أو عدّل `VITE_API_URL` في `.env.local`

2. **تحديث متغيرات البيئة**
   ```env
   VITE_API_URL=http://localhost:3000
   ```

3. **اختبار الاتصال**
   - افتح Developer Tools (F12)
   - انتقل إلى Network tab
   - حاول تسجيل الدخول
   - تحقق من أن الطلبات تذهب للخادم الصحيح

### معالجة الأخطاء الشائعة:

#### خطأ CORS
```
Access to XMLHttpRequest blocked by CORS policy
```

الحل: تأكد من أن الخادم يفعّل CORS:

**Express.js:**
```javascript
const cors = require('cors');
app.use(cors({ origin: 'http://localhost:5173' }));
```

#### خطأ 401 Unauthorized
المعنى: عدم تعيين token أو token منتهي الصلاحية
الحل: تحقق من أن token محفوظ في localStorage

#### خطأ 404 Not Found
المعنى: الـ endpoint غير موجود على الخادم
الحل: تحقق من أن جميع endpoints موجودة كما هي محددة

## الأدوات والمكتبات

- **React 19** - مكتبة UI
- **TypeScript** - لغة البرمجة
- **Vite** - أداة البناء
- **Axios** - HTTP client
- **Tailwind CSS** - تصميم استجابي
- **Shadcn/ui** - مكونات UI جاهزة
- **React Router** - التنقل بين الصفحات
- **Sonner** - إشعارات

## اختبار API

استخدم ملف اختبار API للتحقق من الاتصال:

```typescript
import { testApiConnection, logApiConfig } from './utils/apiTest';

// في وحدة التحكم (console):
logApiConfig();
testApiConnection();
```

## توثيق إضافي

- `API_INTEGRATION.md` - توثيق تفصيلي للـ API
- `BACKEND_IMPLEMENTATION.md` - دليل تنفيذ الخادم
- `ENV_CONFIG.md` - إدارة متغيرات البيئة

## الدعم والمساعدة

للأسئلة أو الاستفسارات، تواصل مع:
- فريق التطوير
- التوثيق الداخلي

## الترخيص

هذا المشروع خاص ولا يمكن استخدامه إلا بإذن من المالك.
