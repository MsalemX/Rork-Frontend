# 📚 توثيق مشروع Rork Store – الواجهة الأمامية

## جدول المحتويات
1. [نظرة عامة](#1-نظرة-عامة)
2. [بنية المشروع التفصيلية](#2-بنية-المشروع-التفصيلية)
3. [الـ Contexts والحالة العامة](#3-الـ-contexts-والحالة-العامة)
4. [طبقة الـ API](#4-طبقة-الـ-api)
5. [نظام الروابط والتوجيه](#5-نظام-الروابط-والتوجيه)
6. [وصف الصفحات](#6-وصف-الصفحات)
7. [نظام الثيم والتخصيص](#7-نظام-الثيم-والتخصيص)
8. [متغيرات البيئة](#8-متغيرات-البيئة)
9. [نشر التطبيق](#9-نشر-التطبيق)

---

## 1. نظرة عامة

Rork Store هو تطبيق React + TypeScript + Vite يعمل كـ SPA (Single Page Application) لمنصة التجارة الإلكترونية متعددة المتاجر. يتواصل مع باكند Laravel عبر REST API باستخدام JWT Authentication.

**الأدوار الثلاثة في النظام:**

```
Admin  ──► يدير المنصة بالكامل
Merchant ──► يدير متجره الخاص
Customer ──► يتسوق من المتاجر
```

---

## 2. بنية المشروع التفصيلية

```
Rork-Frontend-main/
├── src/
│   ├── App.tsx                    # Root component + Router configuration
│   ├── main.tsx                   # Application entry point
│   ├── index.css                  # Global styles + Tailwind imports
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AdminLayout.tsx    # Shell للأدمن (sidebar + notifications)
│   │   │   ├── DashboardLayout.tsx # Shell للتاجر (sidebar + notifications)
│   │   │   ├── LandingLayout.tsx  # Shell للصفحة الرئيسية للمنصة (navbar + footer)
│   │   │   └── StoreLayout.tsx    # Shell للمتجر العام (header + cart icon)
│   │   ├── shared/
│   │   │   └── EditableContent.tsx # مكون النص/الصور القابل للتعديل inline
│   │   └── ui/                    # مكونات shadcn/ui (Button, Card, Dialog, ...)
│   │
│   ├── contexts/
│   │   ├── AuthContext.tsx         # JWT tokens + user session management
│   │   ├── StoreContext.tsx        # Public store data + shopping cart state
│   │   └── ThemeEditorContext.tsx  # Theme settings save/load for merchant editor
│   │
│   ├── pages/
│   │   ├── landing/               # صفحات الـ Landing Page للمنصة
│   │   │   ├── AboutPage.tsx
│   │   │   ├── ApiPage.tsx
│   │   │   ├── BlogPage.tsx
│   │   │   ├── CommercialTermsPage.tsx
│   │   │   ├── DocumentationPage.tsx
│   │   │   ├── FaqPage.tsx
│   │   │   ├── FeaturesPage.tsx
│   │   │   ├── HelpCenterPage.tsx
│   │   │   ├── JobsPage.tsx
│   │   │   ├── MarketersPage.tsx
│   │   │   ├── PartnersPage.tsx
│   │   │   ├── PricingPage.tsx
│   │   │   ├── PrivacyPage.tsx
│   │   │   ├── RefundPage.tsx
│   │   │   ├── TermsPage.tsx
│   │   │   └── VideoPage.tsx
│   │   │
│   │   ├── store/                 # صفحات المتجر العام (Customer-facing)
│   │   │   ├── StoreLandingPage.tsx     # الصفحة الرئيسية للمتجر
│   │   │   ├── StoreProductsPage.tsx    # قائمة المنتجات مع فلترة وبحث
│   │   │   ├── StoreProductDetailPage.tsx # تفاصيل المنتج
│   │   │   ├── StoreCartPage.tsx        # سلة التسوق
│   │   │   ├── StoreCheckoutPage.tsx    # صفحة إتمام الطلب
│   │   │   ├── StoreOrdersPage.tsx      # طلبات العميل
│   │   │   ├── StoreAuthPage.tsx        # تسجيل دخول/تسجيل العملاء
│   │   │   ├── StoreProfilePage.tsx     # ملف العميل الشخصي
│   │   │   ├── StoreAboutPage.tsx       # صفحة "عن المتجر"
│   │   │   └── StoreContactPage.tsx     # صفحة "تواصل معنا"
│   │   │
│   │   ├── LandingPage.tsx              # الصفحة الرئيسية للمنصة
│   │   ├── AuthPage.tsx                 # تسجيل دخول الأدمن/التاجر
│   │   ├── DashboardPage.tsx            # لوحة تحكم التاجر
│   │   ├── ProductsPage.tsx             # إدارة المنتجات
│   │   ├── OrdersPage.tsx               # إدارة الطلبات
│   │   ├── CustomersPage.tsx            # إدارة العملاء
│   │   ├── CategoriesPage.tsx           # إدارة الفئات
│   │   ├── CouponsPage.tsx              # إدارة الكوبونات
│   │   ├── StoreCustomizationPage.tsx   # تخصيص المتجر
│   │   ├── StoreVisualEditor.tsx        # المحرر المرئي
│   │   ├── ReportsPage.tsx              # التقارير
│   │   ├── NotificationsPage.tsx        # الإشعارات
│   │   ├── SettingsPage.tsx             # إعدادات الحساب
│   │   ├── ProfilePage.tsx              # الملف الشخصي
│   │   ├── SupportPage.tsx              # الدعم الفني للتاجر
│   │   ├── SubscriptionsPage.tsx        # الاشتراكات
│   │   ├── MerchantSubscriptionsPage.tsx
│   │   ├── PricingPage.tsx              # صفحة الأسعار
│   │   ├── MultiStoresPage.tsx          # إدارة متعدد المتاجر
│   │   ├── AdminDashboardPage.tsx       # لوحة تحكم الأدمن
│   │   ├── AdminSettingsPage.tsx        # إعدادات المنصة
│   │   ├── AdminSupportPage.tsx         # الدعم الفني للأدمن
│   │   └── UsersPage.tsx                # إدارة المستخدمين
│   │
│   ├── services/
│   │   └── api.ts                 # كل طلبات HTTP للباكند
│   │
│   ├── data/
│   │   └── mockData.ts            # بيانات الثيمات المتاحة
│   │
│   ├── hooks/                     # React custom hooks
│   ├── lib/                       # أدوات مساعدة (cn utility)
│   └── types/                     # TypeScript type definitions
│
├── .env                           # متغيرات البيئة (لا يُرفع على Git)
├── .env.example                   # مثال على متغيرات البيئة
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

---

## 3. الـ Contexts والحالة العامة

### `AuthContext.tsx`
يتولى إدارة حالة المصادقة لكل أنواع المستخدمين.

```typescript
// المتغيرات المتاحة
adminUser: User | null       // بيانات الأدمن/التاجر المسجل
isAuthenticated: boolean     // هل هناك أدمن/تاجر مسجل؟
isCustomerAuthenticated: boolean  // هل هناك عميل مسجل؟
loading: boolean             // هل التحقق من الهوية جارٍ؟

// الدوال المتاحة
login(email, password)       // تسجيل دخول الأدمن/التاجر
logout()                     // تسجيل خروج
```

**آلية التخزين:**
- Token الأدمن/التاجر: `localStorage['rork_admin_token']`
- Token العميل: `localStorage['rork_customer_token']`

---

### `StoreContext.tsx`
يدير بيانات المتجر العام وسلة التسوق.

```typescript
store: StoreData | null      // بيانات المتجر المحملة من الـ API
cart: CartItem[]             // محتويات سلة التسوق
cartCount: number            // عدد العناصر في السلة
cartTotal: number            // الإجمالي

addToCart(product)           // إضافة منتج للسلة
removeFromCart(productId)    // إزالة منتج
updateQuantity(id, qty)      // تعديل الكمية
clearCart()                  // تفريغ السلة
```

**ملاحظة:** السلة تُخزَّن في `localStorage` تحت المفتاح `rork_cart_{slug}` مع دعم دمج سلة الزوار مع سلة العميل بعد تسجيل الدخول.

---

### `ThemeEditorContext.tsx`
يدير إعدادات الثيم في المحرر المرئي (`StoreVisualEditor`).

```typescript
themeSettings: ThemeSettings  // إعدادات الثيم الحالية
updateSetting(key, value)      // تعديل إعداد معين
saveSettings()                 // حفظ للباكند
```

---

## 4. طبقة الـ API

الملف `src/services/api.ts` يحتوي دالة `fetchApi` مركزية تتولى:
- إضافة `Authorization: Bearer {token}` تلقائياً
- تحديد نوع Token بناءً على نوع الـ endpoint
- معالجة أخطاء Laravel validation وإرجاع رسائل عربية مناسبة

### APIs المتاحة:

| الاسم | الوصف |
|---|---|
| `authApi` | تسجيل الدخول، التسجيل، تسجيل الخروج |
| `productsApi` | CRUD للمنتجات + رفع الصور |
| `ordersApi` | CRUD للطلبات + تحديث الحالة |
| `customersApi` | جلب العملاء وطلباتهم |
| `categoriesApi` | CRUD للفئات |
| `couponsApi` | CRUD للكوبونات + التحقق |
| `storeSettingsApi` | جلب وتحديث إعدادات المتجر |
| `plansApi` | جلب خطط الاشتراك |
| `subscriptionsApi` | إدارة الاشتراكات |
| `dashboardApi` | إحصائيات لوحة تحكم التاجر |
| `adminApi` | كل إجراءات الأدمن |
| `notificationsApi` | الإشعارات |
| `publicStoreApi` | APIs المتجر العام (بدون Admin token) |
| `uploadImageApi` | رفع الصور لأي مجلد |
| `healthApi` | فحص صحة الـ API |

---

## 5. نظام الروابط والتوجيه

### مسارات المنصة (Landing)
```
/                    ← الصفحة الرئيسية
/about              ← عن رورك
/pricing            ← الأسعار
/features           ← الميزات
/faq                ← الأسئلة الشائعة
/terms              ← الشروط والأحكام
/privacy            ← سياسة الخصوصية
...
```

### مسارات التاجر
```
/auth               ← صفحة الدخول
/dashboard          ← لوحة التحكم الرئيسية
/products           ← المنتجات
/orders             ← الطلبات
/customers          ← العملاء
/categories         ← الفئات
/coupons            ← الكوبونات
/store-customize    ← تخصيص المتجر
/store-editor       ← المحرر المرئي
/reports            ← التقارير
/notifications      ← الإشعارات
/settings           ← الإعدادات
/profile            ← الملف الشخصي
/support            ← الدعم الفني
/subscription       ← الاشتراك
```

### مسارات الأدمن
```
/admin/dashboard    ← لوحة تحكم الأدمن
/admin/stores       ← المتاجر
/admin/users        ← المستخدمون
/admin/plans        ← الخطط والأسعار
/admin/support      ← الدعم الفني
/admin/settings     ← إعدادات المنصة
```

### مسارات المتجر العام
```
/store/:slug                  ← الصفحة الرئيسية
/store/:slug/products         ← المنتجات
/store/:slug/product/:id      ← تفاصيل المنتج
/store/:slug/cart             ← السلة
/store/:slug/checkout         ← الدفع
/store/:slug/orders           ← طلبات العميل
/store/:slug/profile          ← ملف العميل
/store/:slug/about            ← عن المتجر
/store/:slug/contact          ← التواصل
/store/:slug/auth             ← تسجيل الدخول
```

---

## 6. وصف الصفحات

### صفحات لوحة التحكم

| الصفحة | الملف | الوصف |
|---|---|---|
| لوحة التحكم | `DashboardPage.tsx` | إحصائيات المبيعات والطلبات والرسوم البيانية |
| المنتجات | `ProductsPage.tsx` | CRUD المنتجات مع رفع متعدد للصور |
| الطلبات | `OrdersPage.tsx` | عرض وإدارة الطلبات مع تحديث الحالة |
| العملاء | `CustomersPage.tsx` | قائمة العملاء مع تاريخ طلباتهم |
| الفئات | `CategoriesPage.tsx` | إنشاء وإدارة فئات المنتجات |
| الكوبونات | `CouponsPage.tsx` | إنشاء كوبونات خصم بشروط متقدمة |
| التخصيص | `StoreCustomizationPage.tsx` | كل إعدادات المتجر في مكان واحد |
| المحرر المرئي | `StoreVisualEditor.tsx` | تعديل محتوى المتجر مع معاينة مباشرة |
| التقارير | `ReportsPage.tsx` | تقارير المبيعات الشهرية |
| الاشتراك | `MerchantSubscriptionsPage.tsx` | حالة الاشتراك الحالية والترقية |

### صفحات المتجر العام

| الصفحة | الملف | الوصف |
|---|---|---|
| الرئيسية | `StoreLandingPage.tsx` | يُحمِّل template المتجر المناسب |
| المنتجات | `StoreProductsPage.tsx` | Grid/List مع فلترة حسب الفئة والبحث |
| تفاصيل المنتج | `StoreProductDetailPage.tsx` | صور، وصف، سعر، أضف للسلة |
| السلة | `StoreCartPage.tsx` | تعديل الكميات، حذف، رمز الكوبون |
| الدفع | `StoreCheckoutPage.tsx` | بيانات الشحن، كوبون، ملخص الطلب |
| الطلبات | `StoreOrdersPage.tsx` | تاريخ الطلبات مع تأكيد الاستلام |
| تسجيل الدخول | `StoreAuthPage.tsx` | Login/Register مع صورة المتجر |
| الملف الشخصي | `StoreProfilePage.tsx` | تعديل البيانات وتغيير كلمة المرور |

---

## 7. نظام الثيم والتخصيص

### CSS Variables
يتم تطبيق ثيم المتجر عبر CSS variables تُحقن في `<html>` تلقائياً عند تحميل المتجر:

```css
--theme-primary: #0d9488;
--theme-secondary: #f59e0b;
--theme-font: 'Tajawal', sans-serif;
--theme-bg: #ffffff;
```

### قوالب المتاجر
الملف `src/data/mockData.ts` يحتوي قائمة القوالب المتاحة. كل قالب له:
- `id`: معرّف فريد
- `name`: اسم القالب
- `preview`: صورة معاينة
- `theme_id`: رقم يُرسل للباكند عند الحفظ

---

## 8. متغيرات البيئة

| المتغير | الوصف | المثال |
|---|---|---|
| `VITE_API_URL` | رابط الباكند API | `http://localhost:8000/api` |

> **ملاحظة:** في بيئة الإنتاج، استبدل القيمة بـ `https://yourdomain.com/api`

---

## 9. نشر التطبيق

### 1. بناء التطبيق
```bash
npm run build
```

### 2. رفع محتوى `dist/` على السيرفر

### 3. إعداد ملف `.htaccess` (Apache) أو nginx config للـ SPA Routing

**Apache - `.htaccess`:**
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

**Nginx:**
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### 4. تعديل `.env` قبل البناء
```env
VITE_API_URL=https://yourdomain.com/api
```

---

*وثّق بكل محبة لمشروع Rork Store 🛍️*
