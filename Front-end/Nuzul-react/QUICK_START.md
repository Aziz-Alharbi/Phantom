# خطوات ربط الفرونت اند مع الباك اند - دليل سريع

## 1. التحضير

### على جهازك:

```bash
# في مجلد المشروع
cd /Users/abdulazizalharbi/Nuzul/Front-end/Nuzul-react

# تثبيت الحزم (إذا لم تكن مثبتة)
npm install

# تأكد من وجود .env.local مع الإعدادات الصحيحة
cat .env.local
# يجب أن يحتوي على:
# VITE_API_URL=http://localhost:3000
```

## 2. البدء مع الخادم الخلفي

### تشغيل الخادم:

```bash
# على الوقت 1: في terminal الخادم
cd /path/to/backend
npm install
npm start
# أو استخدم الأمر المناسب لمشروعك

# تحقق من أنه يعمل على البورت 3000
# افتح في المتصفح: http://localhost:3000/api/health
```

## 3. تشغيل الفرونت اند

```bash
# على الوقت 2: في terminal الفرونت
npm run dev

# سيفتح على http://localhost:5173
```

## 4. اختبار الربط

### الخطوة 1: افتح DevTools
- اضغط F12 أو Command+Option+I (Mac)
- انتقل إلى Network tab

### الخطوة 2: اختبر تسجيل الدخول
- اذهب إلى صفحة Login
- أدخل بيانات اعتماد صحيحة
- اضغط Login

### الخطوة 3: تحقق من Network Requests
- يجب أن ترى طلب `POST /api/auth/login`
- الحالة يجب أن تكون 200 أو 401
- في Response يجب أن ترى token

### الخطوة 4: تحقق من Storage
- في DevTools، اذهب إلى Application/Storage
- تحقق من localStorage
- يجب أن ترى `token` و `user` محفوظين

## 5. استكشاف الأخطاء الشائعة

### خطأ: "Cannot GET /api/..."

**السبب:** الخادم لا يعمل أو غير متوافق

**الحل:**
```bash
# تأكد من تشغيل الخادم
# تحقق من البورت 3000:
lsof -i :3000

# إذا كان هناك عملية تستخدم البورت، أوقفها:
kill -9 <PID>
```

### خطأ: CORS Error

**الرسالة:**
```
Access to XMLHttpRequest at 'http://localhost:3000/api/...' 
from origin 'http://localhost:5173' has been blocked by CORS policy
```

**الحل:** أضف هذا على الخادم:

**Express.js:**
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

**FastAPI (Python):**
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

### خطأ: 401 Unauthorized

**السبب:** الـ token غير صحيح أو محفوظ بشكل خاطئ

**الحل:**
- تحقق من أن login يعود token
- تأكد من أن الـ token محفوظ في localStorage
- في Network tab، تحقق من Authorization header

### خطأ: Network Timeout

**السبب:** الخادم بطيء جداً أو معلق

**الحل:**
```bash
# تحقق من حالة الخادم
curl -v http://localhost:3000/api/health

# أعد تشغيل الخادم
# من terminal الخادم: Ctrl+C ثم npm start
```

## 6. اختبار جميع الـ Pages

بعد نجاح Login، اختبر كل صفحة:

```
✓ Dashboard - يجب أن تحمل البيانات
✓ Bookings - GET /api/bookings
✓ Guests - GET /api/guests
✓ Rooms - GET /api/rooms
✓ Contracts - GET /api/contracts
✓ Maintenance - GET /api/maintenance
✓ Cameras - GET /api/cameras
✓ Pricing - GET /api/pricing
✓ Financial Reports - GET /api/financial
✓ Subscriptions - GET /api/subscriptions
```

## 7. استخدام API Test Utils

```typescript
// في وحدة التحكم (F12 > Console):
import { testApiConnection, logApiConfig } from './utils/apiTest';

logApiConfig();
testApiConnection();
```

## 8. ملفات التوثيق المهمة

- `API_INTEGRATION.md` - تفاصيل كاملة للـ API
- `BACKEND_IMPLEMENTATION.md` - دليل تنفيذ الخادم
- `ENV_CONFIG.md` - إدارة البيئة
- `INTEGRATION_CHECKLIST.md` - قائمة التحقق الكاملة

## 9. أوامر مفيدة

```bash
# بناء المشروع
npm run build

# التحقق من الأخطاء
npm run lint

# التنظيف
rm -rf node_modules
npm install

# إعادة تشغيل dev server
# من terminal: Ctrl+C ثم npm run dev
```

## 10. ملاحظات مهمة

1. **التطوير المحلي:**
   - استخدم `http://localhost:3000`
   - استخدم `http://localhost:5173`

2. **الإنتاج:**
   - استخدم عنوان URL الفعلي للخادم
   - عدّل `.env.production`

3. **الأمان:**
   - استخدم HTTPS في الإنتاج
   - لا تحفظ كلمات المرور
   - استخدم tokens آمنة

4. **الأداء:**
   - مراقب Network tab
   - لاحظ أوقات التحميل
   - أضف التخزين المؤقت إذا لزم الأمر

## الدعم

إذا واجهت مشاكل:

1. اقرأ التوثيق الكاملة في `BACKEND_IMPLEMENTATION.md`
2. افتح DevTools وتحقق من الأخطاء
3. تحقق من Network tab للطلبات
4. انظر إلى console logs على كلا الجانبين

**Good luck! 🚀**
