# 🛍️ Rork Store – Frontend

<div align="center">

![Rork Store](https://img.shields.io/badge/Rork-Store-teal?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?style=for-the-badge&logo=tailwindcss)

**منصة متكاملة لإنشاء وإدارة المتاجر الإلكترونية**

[الميزات](#-الميزات) · [التثبيت](#-التثبيت) · [المتطلبات](#-المتطلبات) · [هيكل المشروع](#-هيكل-المشروع)

</div>

---

## 📖 نظرة عامة

Rork Store هو تطبيق React متكامل لإدارة منصة التجارة الإلكترونية. يدعم ثلاثة أدوار:

- **🛡️ الأدمن** – يدير المنصة بالكامل (المتاجر، المستخدمين، الخطط، الاشتراكات)
- **🏪 التاجر** – يدير متجره (المنتجات، الطلبات، العملاء، التخصيص)
- **👤 العميل** – يتسوق من المتجر العام

---

## ✨ الميزات

### لوحة الأدمن
- 📊 إحصائيات المنصة الشاملة
- 🏪 إدارة المتاجر والتجار
- 👥 إدارة المستخدمين والأدوار
- 📦 إدارة خطط الاشتراكات والباقات
- 🎧 نظام الدعم الفني
- ⚙️ إعدادات المنصة

### لوحة التاجر
- 📈 لوحة تحكم مع إحصائيات المبيعات والطلبات
- 📦 إدارة المنتجات مع رفع الصور
- 🛒 إدارة الطلبات وتتبع الحالات
- 👥 إدارة العملاء وتاريخ طلباتهم
- 🏷️ إدارة الكوبونات والخصومات
- 🎨 تخصيص المتجر (الثيم، الألوان، الخطوط، الصور)
- 🖼️ المحرر المرئي للمتجر
- 📊 التقارير والإشعارات

### واجهة المتجر العامة
- 🏠 صفحة رئيسية قابلة للتخصيص الكامل
- 🛍️ تصفح المنتجات مع الفلترة والبحث
- 🛒 سلة تسوق ذكية
- 💳 صفحة دفع متكاملة
- 📦 تتبع الطلبات للعملاء
- 👤 ملف شخصي للعميل
- 🔐 نظام تسجيل دخول منفصل للعملاء

---

## 🚀 التثبيت

### المتطلبات
- Node.js 18+
- npm أو yarn

### خطوات التثبيت

```bash
# 1. استنساخ المشروع
git clone <repository-url>
cd Rork-Frontend-main

# 2. تثبيت الاعتماديات
npm install

# 3. إعداد متغيرات البيئة
cp .env.example .env
# عدّل الملف وضع رابط الباكند
```

### ملف `.env`

```env
VITE_API_URL=http://localhost:8000/api
```

> في البرودكشن: استبدل `http://localhost:8000/api` بـ `https://yourdomain.com/api`

### تشغيل بيئة التطوير

```bash
npm run dev
```

التطبيق سيعمل على: `http://localhost:5173`

### بناء الإنتاج

```bash
npm run build
```

الملفات المُخرجة ستكون في مجلد `dist/`

---

## 📁 هيكل المشروع

```
src/
├── components/
│   ├── layout/          # تخطيطات الصفحات (Admin, Dashboard, Landing, Store)
│   ├── shared/          # مكونات مشتركة (EditableContent)
│   └── ui/              # مكونات الواجهة (shadcn/ui)
├── contexts/
│   ├── AuthContext.tsx      # إدارة حالة المصادقة
│   ├── StoreContext.tsx     # إدارة حالة المتجر والسلة
│   └── ThemeEditorContext.tsx # إدارة ثيم المتجر
├── pages/
│   ├── landing/         # صفحات الصفحة الرئيسية للمنصة
│   ├── store/           # صفحات المتجر العام للعملاء
│   ├── AdminDashboardPage.tsx
│   ├── DashboardPage.tsx
│   ├── ProductsPage.tsx
│   ├── OrdersPage.tsx
│   └── ...              # باقي صفحات لوحة التحكم
├── services/
│   └── api.ts           # طبقة الاتصال بالـ API
├── data/
│   └── mockData.ts      # بيانات الثيمات
├── hooks/               # Custom hooks
├── types/               # TypeScript types
└── App.tsx              # جذر التطبيق والروابط
```

---

## 🔐 نظام المصادقة

| الدور | صفحة الدخول | لوحة التحكم |
|---|---|---|
| الأدمن | `/auth` | `/admin/dashboard` |
| التاجر | `/auth` | `/dashboard` |
| العميل | `/store/:slug/auth` | `/store/:slug/orders` |

---

## 🌐 مسارات المتجر العام

```
/store/:slug              # الصفحة الرئيسية للمتجر
/store/:slug/products     # قائمة المنتجات
/store/:slug/product/:id  # تفاصيل المنتج
/store/:slug/cart         # سلة التسوق
/store/:slug/checkout     # صفحة الدفع
/store/:slug/orders       # طلبات العميل
/store/:slug/profile      # ملف العميل
/store/:slug/about        # عن المتجر
/store/:slug/contact      # تواصل معنا
/store/:slug/auth         # تسجيل دخول العميل
```

---

## 🛠️ التقنيات المستخدمة

| التقنية | الإصدار | الغرض |
|---|---|---|
| React | 18 | مكتبة الواجهة |
| TypeScript | 5 | الكتابة الآمنة |
| Vite | 7 | أداة البناء |
| React Router | 6 | التوجيه |
| TailwindCSS | 3 | التنسيق |
| shadcn/ui | - | مكونات الواجهة |
| Lucide React | - | الأيقونات |
| Sonner | - | الإشعارات |
| Recharts | - | الرسوم البيانية |

---

## 📝 ملاحظات للمطورين

- جميع طلبات API تمر عبر `src/services/api.ts`
- نظام المصادقة يعتمد على JWT tokens مخزنة في `localStorage`
- التاجر والأدمن يستخدمون نفس الـ token (`rork_admin_token`)
- العميل يستخدم token منفصل (`rork_customer_token`)
- ثيم المتجر يُطبَّق عبر CSS variables (`--theme-primary`, `--theme-secondary`)

---

## 📄 الترخيص

جميع الحقوق محفوظة © Rork Store
