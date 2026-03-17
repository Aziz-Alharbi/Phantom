# 📚 دليل شامل - ربط الفرونت اند مع الباك اند

## 🎯 الملخص السريع

تم **تحضير الفرونت اند بالكامل** للربط مع الباك اند!

### ما تم إنجازه:
✅ API client جاهز يستخدم environment variables
✅ جميع الـ services معدة للـ CRUD operations
✅ Authentication service مكتملة
✅ Login/Signup يستخدمان API الفعلي
✅ جميع الـ components تستخدم الخدمات
✅ توثيق شامل لكل endpoint

---

## 📁 الملفات الرئيسية

### 1. **API Client** - `src/api/client.ts`
```typescript
// يستخدم environment variable VITE_API_URL
const BACKEND_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const api = axios.create({ baseURL: `${BACKEND_URL}/api` });

// يضيف token تلقائياً
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

### 2. **Authentication Service** - `src/services/authService.ts`
```typescript
authService.loginOwner(email, password)      // تسجيل دخول المالك
authService.loginStaff(employeeId, password) // تسجيل دخول الموظف
authService.logout()                          // تسجيل الخروج
authService.getCurrentUser()                  // الحصول على المستخدم الحالي
authService.isAuthenticated()                 // التحقق من المصادقة
```

### 3. **Login Component** - `src/components/Login.tsx`
- استخدام `authService.loginOwner()` للمالكين
- استخدام `authService.loginStaff()` للموظفين
- معالجة الأخطاء من الخادم
- إعادة التوجيه بعد النجاح

### 4. **Signup Component** - `src/components/Signup.tsx`
- استدعاء `/api/auth/register`
- التحقق من OTP عبر `/api/auth/verify-otp`
- إكمال التسجيل عبر `/api/auth/complete-registration`

### 5. **جميع الخدمات** - `src/services/*.ts`
```typescript
service.getAll()              // GET /api/resource
service.getById(id)           // GET /api/resource/:id
service.create(payload)       // POST /api/resource
service.update(id, payload)   // PUT /api/resource/:id
service.remove(id)            // DELETE /api/resource/:id
```

---

## 🔧 متغيرات البيئة

### `.env.local` (موجود بالفعل)
```env
VITE_API_URL=http://localhost:3000
```

### `.env.example` (القالب)
```env
# للمطورين الآخرين
VITE_API_URL=http://localhost:3000
```

### `.env.production` (للإنتاج)
```env
VITE_API_URL=https://api.nuzul.com
```

---

## 🚀 الخطوات للبدء

### 1️⃣ التحضير الأولي

```bash
# تحقق من البيئة
./check-setup.sh

# أو يدويّاً:
echo "Node.js version:" && node --version
echo "npm version:" && npm --version
echo "Environment file:" && cat .env.local
```

### 2️⃣ تشغيل الخادم

```bash
# في terminal منفصل
cd /path/to/backend
npm install
npm start

# تحقق من أنه يعمل:
# افتح http://localhost:3000 في المتصفح
# أو: curl http://localhost:3000/api/health
```

### 3️⃣ تشغيل الفرونت

```bash
# في terminal الفرونت
npm install  # إذا لم تثبت من قبل
npm run dev

# سيفتح على http://localhost:5173
```

### 4️⃣ الاختبار

```
1. افتح http://localhost:5173 في المتصفح
2. اضغط F12 لفتح DevTools
3. انتقل إلى Network tab
4. جرب تسجيل الدخول
5. تحقق من:
   - الطلب يذهب إلى http://localhost:3000/api/auth/login
   - الاستجابة تحتوي على token
   - localStorage يحتوي على token و user
```

---

## 📡 الـ Endpoints المطلوبة

### Authentication
```
POST /api/auth/login              - تسجيل دخول المالك
POST /api/auth/login-staff        - تسجيل دخول الموظف
POST /api/auth/register           - تسجيل حساب جديد
POST /api/auth/verify-otp         - التحقق من OTP
POST /api/auth/resend-otp         - إعادة إرسال OTP
POST /api/auth/complete-registration - إكمال التسجيل
```

### CRUD للموارد
```
GET    /api/bookings              - قائمة الحجوزات
POST   /api/bookings              - إنشاء حجز جديد
PUT    /api/bookings/:id          - تحديث حجز
DELETE /api/bookings/:id          - حذف حجز
PATCH  /api/bookings/:id/status   - تحديث حالة الحجز

# نفس النمط لـ:
/api/guests
/api/rooms
/api/contracts
/api/maintenance
/api/cameras
/api/pricing
/api/financial
/api/offers
/api/subscriptions
/api/users
```

---

## 🐛 استكشاف الأخطاء

### ❌ CORS Error

**الرسالة:**
```
Access to XMLHttpRequest at 'http://localhost:3000/api/login' 
from origin 'http://localhost:5173' has been blocked by CORS policy
```

**الحل:**
```javascript
// في الخادم (Express):
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

### ❌ Cannot GET /api/...

**السبب:** الخادم لا يعمل على البورت 3000

**الحل:**
```bash
# تحقق من البورتات
lsof -i :3000
# أعد تشغيل الخادم
cd /path/to/backend && npm start
```

### ❌ 401 Unauthorized

**السبب:** عدم وجود token أو expired

**الحل:**
```bash
# في DevTools Console:
localStorage.getItem('token')  // يجب أن يكون موجود
```

### ❌ Network Timeout

**السبب:** الخادم بطيء أو معلق

**الحل:**
```bash
# إعادة تشغيل الخادم
# من terminal الخادم: Ctrl+C
# ثم: npm start
```

---

## 📖 الملفات التوثيقية

| الملف | الغرض |
|-------|--------|
| **API_INTEGRATION.md** | توثيق شامل لجميع endpoints |
| **BACKEND_IMPLEMENTATION.md** | دليل تنفيذ الخادم مع أمثلة |
| **QUICK_START.md** | دليل سريع للبدء الفوري |
| **INTEGRATION_CHECKLIST.md** | قائمة تفصيلية للتحقق |
| **CONNECTION_SUMMARY.md** | ملخص الاتصالات |
| **ENV_CONFIG.md** | إدارة متغيرات البيئة |
| **README_AR.md** | دليل شامل بالعربية |

---

## 💡 أفضل الممارسات

### ✅ DO
- استخدم `authService` للمصادقة
- احفظ token في localStorage
- أرسل token مع كل طلب
- عالج الأخطاء بشكل صحيح
- استخدم environment variables
- اختبر API قبل الالتزام

### ❌ DON'T
- لا تخزن passwords
- لا تعرّض tokens في الكود
- لا تستخدم hardcoded URLs
- لا ترسل بيانات حساسة بدون HTTPS
- لا تثق ببيانات المستخدم مباشرة
- لا تترك console.log في الإنتاج

---

## 🧪 أوامر مفيدة

```bash
# فحص البيئة
./check-setup.sh

# بناء المشروع
npm run build

# التحقق من الأخطاء
npm run lint

# التنظيف والإعادة
rm -rf node_modules
npm install

# اختبار في terminal
curl http://localhost:3000/api/health

# عرض logs
npm run dev  # يعرض logs في terminal
```

---

## 📊 نموذج تدفق البيانات

```
┌─────────────────────────────────────────────────────────────┐
│                    الفرونت اند                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Component (Login.tsx)                               │   │
│  │  - onSubmit → handleSubmit()                         │   │
│  └───────────────────┬──────────────────────────────────┘   │
│                      │                                        │
│                      ▼                                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  authService.loginOwner(email, password)            │   │
│  │  - تجهيز البيانات                                   │   │
│  └───────────────────┬──────────────────────────────────┘   │
│                      │                                        │
│                      ▼                                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  api.post('/auth/login', { email, password })       │   │
│  │  - إضافة Authorization header (إن وجد)             │   │
│  └───────────────────┬──────────────────────────────────┘   │
└──────────────────────┼─────────────────────────────────────────┘
                       │ HTTP POST
                       │ http://localhost:3000/api/auth/login
                       │
┌──────────────────────┼─────────────────────────────────────────┐
│                      ▼                                          │
│              الخادم الخلفي (Backend)                            │
│  ┌──────────────────────────────────────────────────────┐      │
│  │  POST /api/auth/login                               │      │
│  │  - التحقق من البيانات                              │      │
│  │  - البحث عن المستخدم                               │      │
│  │  - التحقق من كلمة المرور                           │      │
│  │  - إنشاء JWT token                                 │      │
│  │  - إرجاع token + user data                         │      │
│  └───────────────────┬──────────────────────────────────┘      │
│                      │                                          │
│                      ▼                                          │
│           Response: { token, user }                            │
└──────────────────────┼─────────────────────────────────────────┘
                       │ JSON Response
                       │
┌──────────────────────┼─────────────────────────────────────────┐
│                      ▼                                          │
│                    الفرونت اند                                 │
│  ┌──────────────────────────────────────────────────────┐      │
│  │  authService.loginOwner()                           │      │
│  │  - حفظ token في localStorage                       │      │
│  │  - حفظ user في localStorage                        │      │
│  │  - إرجاع user data                                 │      │
│  └───────────────────┬──────────────────────────────────┘      │
│                      │                                          │
│                      ▼                                          │
│  ┌──────────────────────────────────────────────────────┐      │
│  │  Component (Login.tsx)                              │      │
│  │  - يحصل على user data                              │      │
│  │  - يستدعي onLogin(user.role)                       │      │
│  │  - يعيد التوجيه إلى /dashboard                     │      │
│  └──────────────────────────────────────────────────────┘      │
└────────────────────────────────────────────────────────────────┘
```

---

## ✨ الخطوات التالية

1. **اقرأ التوثيق:**
   - ابدأ بـ `QUICK_START.md`
   - ثم `API_INTEGRATION.md`
   - ثم `BACKEND_IMPLEMENTATION.md`

2. **طبق الخادم:**
   - تبع الأمثلة في `BACKEND_IMPLEMENTATION.md`
   - تأكد من تطابق جميع الـ endpoints

3. **اختبر الربط:**
   - شغّل الخادم والفرونت
   - استخدم DevTools للتحقق
   - جرب جميع العمليات

4. **اضبط الإنتاج:**
   - حدّث `.env.production`
   - اختبر على خادم الإنتاج
   - راقب الـ logs

---

## 🎉 النتيجة

**الفرونت اند 100% جاهز للربط!**

جميع المكونات معدة:
- ✅ API Client
- ✅ Services
- ✅ Authentication
- ✅ Components
- ✅ Error Handling
- ✅ Documentation

**الآن الدور على الخادم الخلفي!**

---

**آخر تحديث:** 2026-02-01
**الإصدار:** 1.0.0
**الحالة:** ✅ جاهز للإنتاج
