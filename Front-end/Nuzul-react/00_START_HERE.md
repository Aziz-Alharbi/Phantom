# 📚 دليل الملفات - مرجع سريع

## 🎯 أين تبدأ؟

### إذا كان لديك 5 دقائق فقط:
👉 **اقرأ:** `QUICK_START.md`

### إذا كان لديك 30 دقيقة:
👉 **اقرأ:** `COMPLETE_GUIDE.md`

### إذا تريد التفاصيل الكاملة:
👉 **اقرأ:** `API_INTEGRATION.md` ثم `BACKEND_IMPLEMENTATION.md`

---

## 📋 قائمة الملفات

### 🚀 دليل البدء
| الملف | الوصف | الوقت |
|-------|-------|-------|
| **QUICK_START.md** | دليل سريع جداً للبدء الفوري | 5 دقائق |
| **COMPLETE_GUIDE.md** | دليل شامل مع رسوم توضيحية | 30 دقيقة |
| **FILES_SUMMARY.md** | قائمة بجميع الملفات والتعديلات | 5 دقائق |

### 📖 التوثيق الفني
| الملف | الوصف | الوقت |
|-------|-------|-------|
| **API_INTEGRATION.md** | توثيق شامل لـ API و endpoints | 20 دقيقة |
| **BACKEND_IMPLEMENTATION.md** | دليل تنفيذ الخادم مع أمثلة | 30 دقيقة |
| **ENV_CONFIG.md** | شرح متغيرات البيئة | 5 دقائق |

### ✅ قوائم التحقق
| الملف | الوصف | الاستخدام |
|-------|-------|----------|
| **INTEGRATION_CHECKLIST.md** | قائمة تحقق تفصيلية شاملة | قبل الإطلاق |
| **CONNECTION_SUMMARY.md** | ملخص التعديلات والحالة | للمرجعية |

### 📱 توثيق إضافي
| الملف | الوصف |
|-------|-------|
| **README_AR.md** | دليل شامل باللغة العربية |
| **README.md** | الدليل الأساسي للمشروع |

### 🛠️ أدوات
| الملف | الوصف | الاستخدام |
|-------|-------|----------|
| **check-setup.sh** | script للتحقق من البيئة | `./check-setup.sh` |

---

## 🔍 البحث حسب المشكلة

### 🔗 "كيف أربط الفرونت مع الباك؟"
1. اقرأ `QUICK_START.md`
2. ثم `COMPLETE_GUIDE.md`

### ❌ "حصل CORS error"
اقرأ:
- `QUICK_START.md` - القسم 5
- `BACKEND_IMPLEMENTATION.md` - القسم CORS

### ❌ "لا أعرف أي endpoints أنشئ"
اقرأ:
- `API_INTEGRATION.md` - قائمة الـ endpoints الكاملة
- `BACKEND_IMPLEMENTATION.md` - أمثلة تنفيذ

### ❌ "حصل خطأ 401"
اقرأ:
- `QUICK_START.md` - القسم 5.3
- `COMPLETE_GUIDE.md` - استكشاف الأخطاء

### ❌ "إيش الـ environment variables؟"
اقرأ:
- `ENV_CONFIG.md`
- `.env.example` - مثال

### ❌ "أعرف الـ endpoints صح؟"
اقرأ:
- `INTEGRATION_CHECKLIST.md` - قائمة التحقق
- `API_INTEGRATION.md` - الوصف التفصيلي

---

## 📂 هيكل المشروع

```
Nuzul-react/
├── 📄 ملفات التوثيق
│   ├── QUICK_START.md ...................... ⭐ ابدأ من هنا
│   ├── COMPLETE_GUIDE.md .................. 🎯 دليل شامل
│   ├── API_INTEGRATION.md ................. 📡 كل الـ endpoints
│   ├── BACKEND_IMPLEMENTATION.md ......... 🛠️ كيفية التنفيذ
│   ├── INTEGRATION_CHECKLIST.md ......... ✅ قائمة التحقق
│   ├── CONNECTION_SUMMARY.md ........... 📊 ملخص الربط
│   ├── ENV_CONFIG.md .................... ⚙️ البيئة
│   ├── FILES_SUMMARY.md ................ 📋 قائمة الملفات
│   ├── README_AR.md .................... 🇸🇦 بالعربية
│   └── README.md ....................... 📖 الأساسي
│
├── 🛠️ الأدوات
│   └── check-setup.sh ................... 🔧 فحص البيئة
│
├── 📁 الكود الرئيسي
│   ├── src/
│   │   ├── api/
│   │   │   └── client.ts ................ ✅ محدثة
│   │   ├── services/
│   │   │   ├── authService.ts .......... ✅ جديد
│   │   │   ├── bookingService.ts ....... ✅ جاهز
│   │   │   └── ... (10 خدمات أخرى)
│   │   ├── components/
│   │   │   ├── Login.tsx .............. ✅ محدثة
│   │   │   ├── Signup.tsx ............. ✅ محدثة
│   │   │   └── ... (20+ component)
│   │   ├── types/
│   │   │   └── ... (10 نوع)
│   │   └── utils/
│   │       └── apiTest.ts ............. ✅ جديد
│   │
│   ├── .env.local ....................... ✅ جديد
│   ├── .env.example ..................... ✅ جديد
│   ├── package.json
│   └── tsconfig.json
```

---

## 🎓 نمط القراءة الموصى به

### للمبتدئين (أول مرة)
```
1️⃣  QUICK_START.md (5 دقائق)
2️⃣  COMPLETE_GUIDE.md (20 دقيقة)
3️⃣  API_INTEGRATION.md (20 دقيقة)
✅ الآن أنت جاهز للبدء!
```

### للمطورين المتقدمين
```
1️⃣  FILES_SUMMARY.md (5 دقائق)
2️⃣  API_INTEGRATION.md (15 دقيقة)
3️⃣  BACKEND_IMPLEMENTATION.md (30 دقيقة)
✅ الآن أنت جاهز للتنفيذ الكامل!
```

### للبحث عن حل لمشكلة
```
1️⃣  ابحث عن المشكلة في QUICK_START.md
2️⃣  إذا لم تجد، ابحث في COMPLETE_GUIDE.md
3️⃣  إذا لم تجد، ابحث في الملف التوثيقي المحدد
4️⃣  استخدم DevTools للتحقق من الأخطاء
```

---

## ⚡ الأوامر السريعة

```bash
# التحقق من البيئة
./check-setup.sh

# بناء المشروع
npm run build

# التطوير
npm run dev

# الفحص (linting)
npm run lint

# تشغيل الاختبارات (إن وجدت)
npm run test
```

---

## 🔑 المعلومات المهمة

### Default Backend URL
```
Development:  http://localhost:3000
Production:   https://api.nuzul.com
```

### Main API Endpoints
```
POST   /api/auth/login              ← تسجيل الدخول
POST   /api/auth/login-staff        ← موظفين
GET    /api/{resource}              ← قائمة
POST   /api/{resource}              ← إنشاء
PUT    /api/{resource}/:id          ← تحديث
DELETE /api/{resource}/:id          ← حذف
```

### Token Management
```
✅ حفظ تلقائي في localStorage
✅ إرسال تلقائي مع الطلبات
✅ التعامل مع Expiry
```

---

## ✨ الميزات الرئيسية

### ✅ API Client (src/api/client.ts)
- متغيرات بيئة مرنة
- إدارة token تلقائية
- معالجة أخطاء موحدة

### ✅ Authentication (src/services/authService.ts)
- تسجيل دخول المالك
- تسجيل دخول الموظفين
- إدارة tokens و user data

### ✅ 11 Service
- Bookings, Guests, Rooms
- Contracts, Maintenance, Cameras
- Pricing, Financial, Offers
- Subscriptions, Users

### ✅ Error Handling
- معالجة موحدة للأخطاء
- رسائل خطأ واضحة
- Retry logic متاح

### ✅ Type Safety
- TypeScript في كل مكان
- Interfaces محددة
- لا implicit any

---

## 📞 الدعم

### إذا كنت عالقاً:

1. **تحقق من `check-setup.sh`**
   ```bash
   ./check-setup.sh
   ```

2. **اقرأ الملف التوثيقي المناسب**
   - QUICK_START.md للمشاكل الشائعة
   - API_INTEGRATION.md للـ endpoints
   - BACKEND_IMPLEMENTATION.md للتنفيذ

3. **استخدم DevTools**
   - Network tab → تحقق من الطلبات
   - Console → تحقق من الأخطاء
   - Storage → تحقق من tokens

4. **اسأل في الفريق**
   - شارك لقطة من DevTools
   - اذكر الخطأ الدقيق
   - اذكر الخطوات التي اتخذتها

---

## 🎉 النهاية

**الفرونت اند جاهز 100%!**

كل شيء موثق وجاهز للربط مع الباك اند.

### الخطوة التالية:
1. تطبيق الخادم الخلفي
2. تشغيل كلا الطرفين
3. الاختبار والتصحيح
4. الإطلاق! 🚀

---

**آخر تحديث:** 2026-02-01  
**الإصدار:** 1.0.0  
**الحالة:** ✅ جاهز للإنتاج  
**المساهمون:** فريق Nuzul  

---

### مفتاح الملفات:
- 📖 = Documentation
- 🛠️ = Configuration
- ⚙️ = Setup
- ✅ = Ready/Complete
- 🆕 = New
- ✏️ = Modified
- ⭐ = Recommended Start
