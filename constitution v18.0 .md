# 📜 دستور مشروع أولاد شعلان — v18.9 (App-like Mobile Experience)

**الإصدار:** 18.9 (App-like Mobile Experience)
**آخر تحديث:** 2026-12-14
**الغرض:** المرجع المعماري والتشغيلي الحالي للمشروع، مع فصل التنفيذ الفعلي عن الخطط المستقبلية والتعارضات المعروفة
**هذا الدستور هو مرجع القرارات والأدوار والصلاحيات ودورة العمل. أما حالة التنفيذ فتُثبت من ملفات المستودع، وحالة Firebase المنشورة لا تُفترض دون تحقق مباشر من Console.**

---

## 📌 ملاحظة هامة للمحادثة الجديدة

**في أي محادثة جديدة: اقرأ هذا الدستور كاملًا، وابدأ بمراجعة ملحقي مطابقة الواقع (القسمين 0.1 و0.2) قبل تنفيذ أي مهمة. لا تعتبر أي بند مخطط مكتملًا لمجرد وروده في هذا الدستور.**

**الملفات الموجودة في الـ repo:**
- `constitution v18.0 .md` ← اسم الملف الفعلي لهذا الدستور (المحتوى محدث إلى v18.9)
- `constitution.md` ← الدستور التاريخي v17.3
- `firestore.rules` ← غير موجود في المستودع؛ لا يمكن إثبات نسخة Firebase المنشورة من ملفات GitHub
- `assets/js/firebase-config.js` — رأس الملف v8.4
- `assets/js/main.js` — رأس الملف v8.12 بعد إعادة ترتيب هيدر الهاتف وتوحيد نوافذ الإشعارات
- `assets/js/public.js` v6.0
- `cashier/sales.html` v5.0 ✅
- `admin/dashboard.html` v1.0
- `admin/branches.html` v1.0
- `admin/transfers.html` v1.0
- `admin/products.html` v3.3
- `admin/customers.html` v2.0
- `admin/bootstrap.html` v1.1
- `customer/home.html` v3.0
- `checkout.html` v5.0
- `store-wholesale.html` v2.0

---

## 0️⃣ حالة المشروع في 30 ثانية

| المرحلة | الحالة | ما تم |
|---------|--------|-------|
| **Phase 0** | 🟡 حالة تاريخية | سبق توثيق إصلاحات وWorker؛ يلزم إعادة تحقق تشغيلي، ولا توجد نسخة Rules في المستودع |
| **Phase 1** | 🟡 حالة تاريخية | Bootstrap موجود؛ يلزم التحقق من نتائج Seeds/Migrations على قاعدة البيانات الفعلية |
| **Phase 2** | 🟡 التنفيذ الأساسي موجود | صفحات الطلبات والحجز والمخزون والكاشير موجودة؛ يلزم توحيد التدفقات واختبارها |
| **Phase 2 — نواقص التكامل** | ⏳ | مهلة الحجز، ربط المنطقة بالفرع، توحيد عرض المتاح، واختبارات الذرية والتوافق |
| **Phase 3** | 🟡 تنفيذ برمجي أولي + استكمال مالي جزئي | توحيد انتقالات التوصيل والتحصيل، استقبال إبلاغات السداد، تسجيل الصندوق، ربط الفواتير، وصفحات الأقساط والمصروفات والتقفيل؛ اختبارات Firebase الحية وبقية الاعتمادات المالية ما زالت مطلوبة |
| **Phase 3.5** | ⏳ مخطط | **Offline Price Check** + **Homepage Redesign** |
| **Phase 4** | ⏳ | Worker integration كامل |
| **Phase 5** | ⏳ | Rules صارمة |
| **Phase 6** | ⏳ | دستور نهائي |
| **🆕 Phase 7** | ⏳ مخطط مستقبلي | **Local Server + Barcode-on-Paper + WiFi** |

**آخر نقطة مرجعية في المستودع:** commit `d7d250ad509db1d0aba4d2ed3b5555fee3527763` على `main`.
**الأولوية الحالية:** توحيد تنفيذ الحجز على 3 ساعات، ثم إصلاح مسارات الدخول، ثم توحيد قراءة المخزون المتاح حسب الفرع. بعد ذلك تُستكمل Branch Price وOffline Price Check وفق المراحل المعتمدة. Local Server يظل مستقبلًا.


---

## 0.1️⃣ ملحق مطابقة الواقع — مرجع حالة التنفيذ في 2026-12-13

> **هذا الملحق يعلو على أي جدول حالة أو قائمة ملفات قديمة داخل هذا الدستور.** تم فحص شجرة المستودع على الفرع `main` عند commit `d7d250ad509db1d0aba4d2ed3b5555fee3527763`. الفحص يثبت وجود الملفات ومقاطع التنفيذ، لكنه لا يعادل اختبارًا حيًا لكل صفحة أو تحققًا من Firebase Console.

### أ) طريقة تصنيف الحالة

| الحالة | معناها |
|---|---|
| ✅ موجود | الملف موجود، وتم العثور على الوظيفة الأساسية أو الصفحة المقصودة |
| 🟡 موجود جزئيًا | يوجد تنفيذ فعلي، لكن هناك تعارضًا أو فجوة تكامل أو اختبارًا مطلوبًا |
| ❌ غير موجود | الملف أو المسار غير موجود في شجرة المستودع الحالية |
| 🔵 مخطط مستقبلًا | قرار معماري معتمد لم يبدأ تنفيذه؛ لا يُحسب كميزة مكتملة |

لا تُمنح نسبة إنجاز رقمية لأي Phase دون قائمة اختبارات قبول واضحة ونتائج تنفيذ موثقة.

### ب) ملفات ومسارات مؤكدة في المستودع

- المستودع: `awladsh3laan/gomla`، والفرع الافتراضي: `main`.
- الدستور الحالي موجود فعليًا باسم `constitution v18.0 .md`، ومحتواه أصبح v18.4.
- الدستور الأقدم موجود فعليًا باسم `constitution.md`، ويُعامل كأرشيف تاريخي.
- المكونات المشتركة موجودة: `assets/components/header.html` و`footer.html` و`sidebar.html`.
- ملفات التنسيق الموجودة: `assets/css/style.css` و`assets/css/invoice-print.css`. ملف `assets/css/pwa.css` غير موجود.
- ملفات JavaScript الأساسية الموجودة: `firebase-config.js` و`main.js` و`public.js` و`invoice-print.js` و`invoice-storage.js`.
- ملفات الصور الموجودة: `default-avatar.png` و`favicon.ico` و`no-image.png`.
- صفحات المخزون الموجودة: `admin/inventory-reports.html` و`admin/branch-inventory.html` و`cashier/inventory.html`.
- صفحات الطلبات والفواتير والكاشير الموجودة: `admin/orders.html` و`admin/invoices.html` و`checkout.html` و`cashier/sales.html`.
- توجد أيضًا صفحات فعلية لم تكن ممثلة بدقة في جرد v18.0، منها `admin/backup.html` و`admin/privacy-manager.html` و`trader-login.html`.

### ج) مسارات غير موجودة حاليًا ويجب عدم وصفها بأنها جاهزة

- `cashier/home.html`
- `admin/home.html`
- `customer-home.html` و`trader-home.html`
- `delivery/blocked.html`
- `admin/regions.html`
- `branch-price-check.html`
- `assets/css/pwa.css` و`assets/js/pwa-register.js`
- `assets/js/idb-cache.js` و`assets/js/product-sync.js` و`assets/js/sw.js`
- ملفات `local-server/*` و`local-home.html` و`admin/local-server-setup.html`
- `README.md` و`firestore.rules`
- `assets/js/core.js` و`assets/js/sidebar.js` و`assets/js/admin.js` المشار إليها في صفحة `admin/profile.html`؛ يجب اعتبار استدعاءاتها اعتمادًا مفقودًا يحتاج معالجة لاحقة.

### د) خريطة الأدوار والمسارات — المقصود مقابل الموجود

| الدور | صفحة الدخول الموجودة | الوجهة المقصودة في التصميم | حالة الوجهة |
|---|---|---|---|
| super / admin_plus / admin | `admin/login.html` | `admin/dashboard.html` | ✅ موجودة |
| wholesale | `trader/login.html` | `trader/home.html` | ✅ موجودة |
| retail | `customer/login.html` | `customer/home.html` | ✅ موجودة |
| cashier | `cashier/login.html` | `cashier/home.html` | ❌ غير موجودة؛ `cashier/sales.html` موجودة لكنها شاشة POS وليست بديلًا معتمدًا تلقائيًا |
| delivery | `delivery/login.html` | `delivery/home.html` | ✅ موجودة |

**تعارضات التحويل المرصودة:**
- `customer/login.html` يحتوي تحويلات إلى `/gomla/admin/home.html` و`/gomla/trader-home.html` و`/gomla/cashier/home.html` و`/gomla/customer-home.html`. أول وثانٍ ورابع غير موجودة، ووجهة الكاشير غير موجودة أيضًا.
- `cashier/login.html` والهيدر الموحد في `main.js` يشيران إلى `cashier/home.html` غير الموجودة.
- `trader-login.html` ملف موجود بجانب المسار الأحدث `trader/login.html`؛ يجب التعامل معه كمسار قديم/مكرر إلى أن تُحسم سياسة التوافق.
- لا تُعدّل التحويلات البرمجية ضمن هذا التحديث الدستوري؛ تُسجل كمهام توافق لاحقة.

### هـ) الحجز ودورة الطلب — الحالة الدقيقة

1. `checkout.html` ينفذ Reserve داخل `db.runTransaction`: يستخدم `products.reservedPieces` للجملة، و`branch_inventory.reservedQty/availableQty` للقطاعي.
2. `admin/orders.html` موجود ويحتوي على موافقة ورفض وتسليم وتحرير/تسوية حجز وتحديث مخزون عبر Transactions؛ لذلك الادعاء بأنه غير موجود أو لا يحتوي عمليات مخزون غير صحيح.
3. `assets/js/main.js` يحتوي `ORDER_RESERVATION_HOURS = 3`، ويحرر الطلبات التي حالتها `pending` فقط، ويسجل `auto_timeout_3h`.
4. `checkout.html` يحتوي تعريفًا ثانيًا للدالة `releaseExpiredOrders()` بمهلة 24 ساعة، ولا يطبق شرط `status === 'pending'` نفسه. وبما أن الصفحة تحمّل `main.js` قبل هذا التعريف، فإن تعريف الصفحة قد يحجب/يستبدل الدالة العامة أثناء صفحة Checkout.
5. **القرار الدستوري المعتمد: 3 ساعات** لتحرير الحجز التلقائي للطلبات المعلقة غير المعتمدة فقط. يجب توحيد التنفيذ لاحقًا على مصدر واحد، وعدم الخلط بين هذا وبين مهلة 24 ساعة المخططة لانتهاء Offline Queue في Phase 7.

### و) المخزون والفروع والأسعار

- `admin/inventory-reports.html` و`admin/branch-inventory.html` و`cashier/inventory.html` موجودة بالفعل.
- `cashier/inventory.html` يقرأ `branch_inventory` ويحسب المتاح من `piecesQty - reservedQty` أو `availableQty`.
- `store-retail.html` ما زال يستخدم `products.stockQuantity` لتحديد التوفر؛ لا يطابق بعد مخزون الفرع.
- `checkout.html` يعيد `WH` للجملة، لكنه يعيد `RGB` لكل مناطق القطاعي حاليًا. يوجد TODO لربط المنطقة بالفرع، و`admin/regions.html` غير موجودة.
- رؤية `products.branchPrice` و`branch_inventory.branchPrice` وواجهة تحرير السعر في `admin/products.html` لم تُنفذ بعد.
- `cashier/sales.html` يستخدم حاليًا `getProductPrice(p)` الذي يختار `wholesalePrice` أو `retailPrice`؛ لا يطبق بعد `branchPrice` ولا يوجد helper موحد بكل السياقات.

### ز) Offline وLocal Server

- `branch-price-check.html` وملفات Service Worker وIndexedDB ومزامنة المنتجات غير موجودة؛ تظل Phase 3.5 مخططة.
- Local Server وWiFi وOffline Order Queue وBarcode-on-Paper تظل Phase 7 مستقبلية، ولا تُعرض كوظائف منفذة.

### ح) مراجع Firebase والأمان

- لا يوجد `firestore.rules` في المستودع الحالي. وردت أرقام v1.2 وv1.3 في نصوص الدساتير، كما أرسل المستخدم سابقًا نصًا معنونا v1.4؛ ولا يثبت أي من ذلك وحده نسخة Console المنشورة.
- لا يجوز وصف القواعد بأنها آمنة أو محدثة أو نسبتها إلى إصدار منشور قبل مراجعة Firebase Console. لا تُغيّر القواعد المنشورة ضمن هذه المراجعة.
- يوجد `FRONTEND_TOKEN` ثابت داخل `assets/js/invoice-storage.js`. لا يُعاد نشر قيمته في الدستور أو التقارير؛ يجب مراجعة آلية تحقق Worker وتدوير الرمز إذا كان يمنح صلاحية فعلية.
- مفتاح Firebase Web API الظاهر في `firebase-config.js` إعداد عميل، ولا يُعامل وحده كسرّ خاص؛ الحماية الحقيقية تعتمد على Auth وFirestore Rules وضوابط Worker.

### ط) قاعدة التوافق

أي تعديل لاحق في المشروع يجب أن يحافظ على الأدوار الثمانية، ومصفوفة الصلاحيات المعتمدة، والفروع WH/TNT/RGB، والملفات المشتركة والهوية البصرية. عند تعارض صفحة مع الدستور، يُسجل التعارض ويُقترح إصلاحه؛ لا يُعاد تعريف الصلاحيات أو دورة العمل لتبرير التنفيذ الحالي. هذا الملحق لا يمنح إذنًا بتعديل ملفات التشغيل أو Firebase Rules.


---

## 1️⃣ معلومات المشروع

| البند | التفاصيل |
|------|----------|
| الاسم | أولاد شعلان للمنظفات والورقيات |
| النوع | متجر إلكتروني + POS + فروع + مخزون + كرتونة + نظام مالي + PWA + **Offline App** + **Local Server** |
| الرابط الحالي | https://awladsh3laan.github.io/gomla |
| GitHub | https://github.com/awladsh3laan/gomla.git |
| التقنيات | HTML + CSS + Vanilla JS + Firebase (Spark) + Cloudflare Worker + Gemini + **Service Worker** + **IndexedDB** + **Local Server (Phase 7)** |
| اللغة | العربية (RTL) |
| الخط | Tajawal |
| الأيقونات | Font Awesome فقط — **ممنوع إيموجي في UI** |
| Firebase Plan | **Spark مجاني** — بدون Cloud Functions |
| Repo | فرع `main` (الفرع الافتراضي الحالي) |
| **Worker URL** | `https://awlad-shalaan-apis.awladsh3laan.workers.dev` |
| **Collections** | 64 (عدد تصميمي غير متحقق من Firebase؛ 3 إضافية مخططة لـ Phase 7) |
| **Branches** | WH (مخزن) + TNT (طلعت حرب) + RGB (الرجبي) |
| **جهاز الكاشير** | كمبيوتر واحد متصل بالإنترنت + (مستقبلاً) local server |

---

## 2️⃣ الأدوار والصلاحيات (8 أدوار)

```javascript
ROLES = {
  SUPER: 'super',
  ADMIN_PLUS: 'admin_plus',
  ADMIN: 'admin',
  CASHIER: 'cashier',
  WHOLESALE: 'wholesale',
  RETAIL: 'retail',
  DELIVERY: 'delivery',
  GUEST: 'guest'
}
```

### جدول الصلاحيات الكامل

| الصلاحية | super | admin_plus | admin | cashier | trader | retail | delivery |
|---------|:-----:|:----------:|:-----:|:-------:|:------:|:------:|:--------:|
| المنتجات (إدارة) | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| البراندات/التصنيفات | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| الطلبات | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Reserve/Commit (مخزون) | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| تأكيد استلام نقد | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| الصندوق (كتابة) | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| الفروع | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| النقل (transfers) | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| مخزون الفرع (عرض) | ✅ | ✅ | ✅ | ✅ (فرعه) | ❌ | ❌ | ❌ |
| بيع كاشير (POS) | ✅ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ |
| مصروفات (إضافة) | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| مصروفات (اعتماد) | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| مرتجعات | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ |
| تلفيات | ✅ | ✅ | ✅ | ✅(pending) | ❌ | ❌ | ❌ |
| تقفيل يومي | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| أقساط | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| إعدادات النظام | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Bootstrap | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **🆕 رؤية `branchPrice`** | ✅ | ✅ | ✅ | ✅ (فرعه) | ❌ | ❌ | ❌ |
| **🆕 استخدام `branch-price-check.html`** | ✅ | ✅ | ❌ | ✅ (فرعه) | ❌ | ❌ | ❌ |
| **🆕 Local Server (Phase 7)** | ✅ (setup) | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **🆕 Barcode-on-Paper generation** | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |

**قواعد صارمة:**
- **الموصل:** صفحات `delivery/*` فقط → غيرها → `/delivery/blocked.html`
- **الكاشير:** كل شيء مرتبط بفرعه فقط (`branchId` من `cashier.branchId`)
- **`branchPrice` لا يظهر أبدًا** في `store-wholesale.html` أو `store-retail.html`

---

## 3️⃣ المسارات المحدّثة

| الدور | صفحة الدخول | الوجهة بعد Login |
|-------|-------------|-------------------|
| super/admin_plus/admin | `/admin/login.html` | `/admin/dashboard.html` |
| wholesale | `/trader/login.html` | `/trader/home.html` |
| retail | `/customer/login.html` | `/customer/home.html` |
| cashier | `/cashier/login.html` | `/cashier/home.html` |
| delivery | `/delivery/login.html` | `/delivery/home.html` |

**مسارات قديمة محذوفة:**
- `customer-login.html` → `customer/login.html`
- `trader-login.html` → `trader/login.html`
- `cashier-login.html` → `cashier/login.html`
- `delivery-login.html` → `delivery/login.html`
- `admin/home.html` → **محذوف** → `admin/dashboard.html`

**🆕 مسارات v18.0:**
- `/branch-price-check.html` — عرض سعر الفرع (مستقلة — Optional Login)

**🆕 مسارات Phase 7 (Local Server):**
- `http://<local-ip>:<port>/` — الموقع المحلي للزبون
- `http://<local-ip>:<port>/branch-price-check.html` — عرض السعر المحلي
- `http://<local-ip>:<port>/store-retail.html` — متجر قطاعي محلي

---

## 4️⃣ هيكل الملفات + الحالة

```
📁 gomla/
├── 📁 assets/
│   ├── css/
│   │   ├── style.css              ✅
│   │   ├── invoice-print.css      ✅
│   │   └── pwa.css                ❌ غير موجود
│   ├── js/
│   │   ├── firebase-config.js     ✅ v8.4
│   │   ├── main.js                🟡 رأس الملف v8.4 (داخله تعليقات أحدث)
│   │   ├── public.js              ✅ v6.0
│   │   ├── invoice-print.js       ✅
│   │   ├── invoice-storage.js     ✅ (Backblaze B2 عبر Worker)
│   │   ├── pwa-register.js        ⏳ (Phase 4 — غير موجود)
│   │   ├── 🆕 idb-cache.js        ⏳ (Phase 3.5) — IndexedDB helper
│   │   ├── 🆕 product-sync.js     ⏳ (Phase 3.5) — Firestore→IDB syncer
│   │   ├── 🆕 sw.js               ⏳ (Phase 3.5) — Service Worker
│   │   ├── 🆕 local-server-bridge.js ⏳ (Phase 7) — sync layer
│   │   └── 🆕 local-queue.js      ⏳ (Phase 7) — offline order queue
│   ├── components/
│   │   ├── header.html            ✅
│   │   ├── footer.html            ✅
│   │   └── sidebar.html           ✅
│   └── images/                    ✅
│
├── 📁 admin/                      (34 صفحة)
│   ├── login.html                 ✅
│   ├── dashboard.html             ✅ v1.0
│   ├── bootstrap.html             ✅ v1.1
│   ├── products.html              ✅ v3.2 (سيتم v4.0 — branchPrice)
│   ├── customers.html             ✅ v2.0
│   ├── branches.html              ✅ v1.0
│   ├── transfers.html             ✅ v1.0
│   ├── orders.html                ✅ موجود — موافقة/رفض/تسليم/تحرير مخزون؛ الاختبارات الشاملة مطلوبة
│   ├── invoices.html              ✅ موجود
│   ├── cashbox.html               ⏳
│   ├── inventory-reports.html     ✅ موجود
│   ├── branch-inventory.html      ✅ موجود
│   ├── financial-reports.html     ⏳
│   ├── expenses.html              ⏳
│   ├── employees.html             ⏳
│   ├── salary-payments.html       ⏳
│   ├── returns.html               ⏳
│   ├── supplier-returns.html      ⏳
│   ├── purchases.html             ⏳
│   ├── damages.html               ⏳
│   ├── daily-closes.html          ⏳
│   ├── debts.html                 ⏳
│   ├── cash-flow.html             ⏳
│   ├── installments.html          ⏳
│   ├── settings.html              ⏳
│   ├── shipping-rates.html        ⏳
│   ├── suppliers.html             ⏳
│   ├── daily-sales.html           ⏳
│   ├── extract-pdf.html           ⏳
│   ├── cardoona-traders.html      ⏳
│   ├── brands-manager.html        ⏳
│   ├── reports.html               ⏳
│   ├── barcode-scanner.html       ⏳
│   ├── generate-codes.html        ✅
│   ├── delivery-agents.html       ✅
│   ├── assign-delivery.html       ⏳
│   ├── delivery-settlements.html  ⏳
│   ├── registration-requests.html ✅
│   ├── financial-transactions.html✅
│   ├── support.html               ✅
│   ├── content-manager.html       ✅
│   ├── sections-manager.html      ✅
│   ├── cashier-sales-manage.html  ⏳
│   ├── profile.html               ⏳
│   └── 🆕 local-server-setup.html ⏳ (Phase 7) — إعداد Local Server
│
├── 📁 cashier/                    (6 صفحات)
│   ├── login.html                 ✅
│   ├── home.html                  ❌ غير موجود حاليًا
│   ├── sales.html                 ✅ v5.0 🎉
│   ├── inventory.html             ✅ موجود
│   ├── history.html               ⏳
│   └── reports.html               ⏳
│
├── 📁 customer/                   (7 صفحات)
│   ├── login.html                 ✅
│   ├── register.html              ✅
│   ├── home.html                  ✅ v3.0
│   ├── orders.html                ✅
│   ├── invoices.html              ✅
│   ├── balance.html               ✅
│   └── profile.html               ✅
│
├── 📁 trader/                     (2 صفحات)
│   ├── login.html                 ✅
│   └── home.html                  ✅
│
├── 📁 delivery/                   (8 صفحات)
│   ├── login.html                 ✅
│   ├── home.html                  ✅
│   ├── orders.html                ✅
│   ├── available.html             ✅
│   ├── order-details.html         ✅
│   ├── collections.html           ✅
│   ├── profile.html               ✅
│   └── blocked.html               ❌ غير موجود حاليًا
│
├── 📄 الصفحات العامة (27)
│   ├── index.html                 ⏳ 🎨 Redesign v2.0 (Phase 3.5)
│   ├── store-wholesale.html       ✅ v2.0
│   ├── store-retail.html          ✅
│   ├── categories.html            ✅
│   ├── category-products.html     ✅
│   ├── brand-products.html        ✅
│   ├── offers.html                ⏳
│   ├── discounts.html             ⏳
│   ├── cart.html                  ✅
│   ├── checkout.html              🟡 موجود — Reserve فعلي؛ مهلة التحرير متعارضة وربط الفرع غير مكتمل
│   ├── order-success.html         ⏳
│   ├── invoice.html               ⏳
│   ├── product-details.html       ⏳
│   ├── login.html                 ✅
│   ├── register-guide.html        ✅
│   ├── tracking.html              ✅
│   ├── wishlist.html              ✅
│   ├── notification.html          ✅
│   ├── support.html               ✅
│   ├── about.html                 ✅
│   ├── privacy-policy.html        ✅
│   ├── shipping-policy.html       ✅
│   ├── exchange-policy.html       ✅
│   ├── terms.html                 ✅
│   ├── faq.html                   ✅
│   ├── 🆕 branch-price-check.html ❌ غير موجود (Phase 3.5)
│   ├── 🆕 local-home.html         ⏳ (Phase 7) — Local Server Home
│   └── 🆕 products-cache.json     ❌ غير موجود (Phase 3.5 — مخطط)
│
├── 📁 local-server/               🆕 (Phase 7 — Local Server files)
│   ├── server.js                  ⏳ (Node.js + Express)
│   ├── package.json               ⏳
│   ├── public/                    ⏳ (نسخة من الـ site)
│   ├── setup-wifi.bat             ⏳ (Windows — WiFi hotspot)
│   ├── setup-wifi.sh              ⏳ (Linux — hostapd)
│   ├── start-server.bat           ⏳
│   └── README.md                  ⏳
│
├── constitution v18.0 .md         ✅ هذا الملف (المحتوى v18.4)
├── constitution.md                ✅ أرشيف v17.3
├── firestore.rules                ❌ غير موجود في المستودع
└── README.md                      ❌ غير موجود في المستودع
```

**قائمة v18.0 الأصلية هي قائمة تخطيط وليست جردًا حاليًا؛ ملحق القسم 0.1 هو المرجع لحالة الملفات الفعلية.**

**أرقام v18.0 الأصلية (~34 مكتمل / ~30 متبقي) تقديرات تاريخية غير معتمدة بعد هذه المطابقة.**
- `branch-price-check.html` و`products-cache.json`: غير موجودين حاليًا، ضمن Phase 3.5.
- `local-server/*` و`local-home.html` و`local-server-setup.html`: مخططة لـ Phase 7، وغير موجودة حاليًا.

---

## 5️⃣ Collections (قائمة تصميمية: 64 + 3 مخططة في Phase 7)

### المستخدمون (7)
`admins`, `cashiers`, `customers`, `users`, `delivery_agents`, `delivery_lookup`, `trader_lookup`

### المنتجات والعلامات (3)
`products`, `categories`, `brands`

### الفروع والمخزون (4)
`branches`, `branch_inventory`, `transfers`, `inventory_snapshots`

### التجارة (6)
`cart`, `wishlist`, `orders`, `invoices`, `invoice_archives`, `manual_sales`

### البيع المباشر (2)
`cashier_sales`, `cashier_sales_audit`

### المالية (14)
`suppliers`, `purchases`, `cashbox`, `daily_sales`, `financial_notifications`, `expenses`, `salaries`, `damages`, `employees`, `salary_payments` ⏳, `returns` ⏳, `supplier_returns_pending` ⏳, `installment_plans` ⏳, `daily_closes` ⏳

### الإشعارات (4)
`notifications`, `customer_notifications`, `admin_notifications`, `whatsapp_outbox`

### السجلات (3)
`activityLog`, `barcode_scans`, `price_check_logs`

### المحتوى (8)
`quotes`, `news`, `ads`, `slider`, `custom_sections`, `site_content`, `public_stats`, `shipping_rates`

### الصفحات القانونية (5 + 5 meta)
`privacy_sections`, `shipping_sections`, `exchange_sections`, `terms_sections`, `faq_sections` + 5 meta

### الدعم والتوصيل (3)
`support_tickets`, `delivery_collections`, `registration_requests`

### كرتونة (2)
`cardoona_invoices`, `cardoona_extractions`

### 🆕 Collections مخططة لـ Offline Price Check (غير مثبت إنشاؤها)
- `price_check_cache` — نسخة Firestore من كاش المنتجات
- `product_price_snapshots` — أرشيف أسعار

### 🆕 Collections مخططة لـ Phase 7 (غير مثبت إنشاؤها)
- `local_server_sessions` — جلسات الاتصال بالـ local server
- `local_server_orders` — الطلبات المُستقبَلة من الزبائن المحليين قبل push إلى Firestore
- `barcode_papers` — سجل الباركودات الورقية المطبوعة (inventory + tracking)

**العدد المذكور في التصميم:** 64 collection، وهو عدد تخطيطي غير مثبت من Firebase Console.
**بعد Phase 7:** 67 collection مخططة، وليست Collections مؤكدة الإنشاء.

---

## 6️⃣ Schema Versions

### `products` — Master + WH Stock + branchPrice

```javascript
{
  // البيانات الأساسية
  id, name, categoryId, categoryName, brandId, brandName,
  description, notes, traderNotes,
  barcode, sku, keywords,

  // الوحدات
  unit: 'كرتونة' | 'بالة' | 'كجم' | 'علبة' | 'قطعة' | ...,
  piecesPerUnit: 12,
  retailUnit: 'قطعة',

  // primaryUnit + unitBreakdown (Proposed — لم يُنفذ)
  primaryUnit: 'كرتونة',
  unitBreakdown: { كرتونة: 12, بالة: 60, باكت: 4 },

  // المخزون في المخزن المركزي
  warehouseStock: 0,
  warehousePieces: 0,
  warehouseMinAlert: 10,
  reservedQty: 0,           // WH reserve
  stockQuantity: 0,         // = warehouseStock × piecesPerUnit + warehousePieces

  // الأسعار
  wholesalePrice: 0,         // للوحدة (WH)
  retailPrice: 0,            // للقطعة (RTL)
  purchasePrice: 0,          // super + admin_plus فقط

  // 🆕 v18.0 — سعر الفرع
  branchPrice: {
    TNT: 12.50,
    RGB: 13.00
    // WH لا يحتاج
  },
  hasBranchPrice: false,

  // العروض
  hasRetailOffer: false,
  retailOfferPrice: 0,
  retailOfferStart: null,
  retailOfferEnd: null,

  // الخصومات
  hasWholesaleDiscount: false,
  wholesaleDiscountPercent: 0,
  wholesaleDiscountStart: null,
  wholesaleDiscountEnd: null,

  // النشر
  available: true,
  maxOrder: null,
  lowStockThreshold: 5,

  createdAt, updatedAt, createdBy, updatedBy
}
```

### `branch_inventory` — الفروع + branchPrice

```javascript
{
  id: `${branchId}_${productId}`,
  branchId: 'TNT' | 'RGB',
  productId: 'prod_xyz',

  piecesQty: 0,           // الكمية الفعلية
  reservedQty: 0,         // محجوز لطلبات pending
  availableQty: 0,        // = piecesQty - reservedQty

  // 🆕 v18.0 — سعر الفرع
  branchPrice: 12.50,     // = products.branchPrice[this.branchId]

  minAlert: 10,
  productName, productImage, unit, piecesPerUnit,
  lastUpdated, updatedBy
}
```

### `branches`

```javascript
{
  id: 'WH' | 'TNT' | 'RGB',
  code: 'WH' | 'TNT' | 'RGB',
  name: 'المخزن المركزي' | 'طلعت حرب' | 'الرجبي',
  type: 'warehouse' | 'retail' | 'wholesale',
  isWarehouse: false,
  address, phone, managerId, managerName,
  regions: [],
  active: true,
  createdAt, updatedAt, createdBy, updatedBy
}
```

### `orders`

```javascript
{
  // العميل
  customerId, customerName, customerPhone, customerPhone2,
  customerAddress, deliveryAddress, deliveryChoice,
  isGuest, storeType, userRole,

  // Reserve fields
  reserved: false,
  reservedAt: null,
  released: false,
  releasedAt: null,
  releaseReason: '',

  // 🆕 Phase 7 — Local Server fields
  source: 'website' | 'local_server' | 'pos' | 'manual',
  localServerId: null,      // معرف جهاز الـ local server
  localOrderId: null,       // معرف الطلب المحلي

  // الفرع
  branchId: 'WH' | 'TNT' | 'RGB',

  // الشحن
  region, regionLocked, deliveryDate, notes,

  // المنتجات
  items: [{
    productId, productName, quantity, unit, price, total, imageUrl,
    branchPriceUsed: null   // 🆕 v18.0
  }],

  // المبالغ
  subtotal, shippingCost, total, isFreeShipping,

  // الدفع
  paymentMethod, paymentMethodLabel, paymentFeePercent,
  paymentFee, grandTotal, paymentProof, paymentProofUploadedAt,
  installmentDays, installmentStatus,

  // التوصيل
  deliveryStatus, deliveryAgentId, deliveryAgentName,
  deliveryAgentPhone, assignedAt, assignedBy,
  pickedUpAt, deliveredAt, failedReason, deliveryNotes,

  // تحصيل
  cashCollected, cashCollectedAt, cashHandedToAdmin, cashHandedAt,

  // الحالة
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'auto_cancelled',
  paymentStatus: 'unpaid' | 'pending' | 'paid' | 'partial' | 'awaiting_admin' | 'awaiting_cardoona' | 'awaiting_agent',
  paid, remaining,

  // الفواتير
  invoiceGenerated: false,
  invoiceId: '',

  // Balance
  balanceApplied: false,
  balanceAppliedAt: null,

  // التتبع
  modifications: [],
  notifications_sent: [],

  // التواريخ
  orderDate, createdAt, updatedAt
}
```

### `transfers`

```javascript
{
  id,
  fromBranchId, fromBranchName, fromBranchCode,
  toBranchId, toBranchName, toBranchCode,
  items: [{
    productId, productName, productImage,
    unit, piecesPerUnit,
    units, extraPieces, totalPieces
  }],
  totalItems, totalPieces,
  status: 'completed' | 'cancelled',
  notes,
  requestedBy, requestedByName, requestedAt,
  completedAt, completedBy, completedByName
}
```

### `employees`

```javascript
{
  id, name, phone,
  employeeType: 'admin_plus' | 'admin' | 'cashier' | 'delivery' | 'branch_manager' | 'worker' | 'accountant',
  branchId, userId, userType,
  baseSalary, allowances: {housing, transport, phone, other},
  incentiveConfig: {perDelivery, perSuccessfulCollection},
  active, advances, notes,
  createdAt, updatedAt
}
```

### `cashbox`

```javascript
{
  id,
  type: 'income' | 'expense',
  category: 'order_payment' | 'cashier_sale' | 'cardoona_sale' | 'manual_sale' |
            'installment_payment' | 'expense' | 'supplier_payment' | 'supplier_refund' |
            'customer_refund' | 'salary' | 'damage' | 'other',
  source: 'website' | 'cashier' | 'cardoona' | 'manual' | 'local_server',
  branchId,
  relatedId, relatedType,
  amount, description,
  method: 'cash' | 'instapay' | 'wallet' | 'transfer',
  attachments: [],
  dailyCloseId, isOpening,
  refundOf, isRefund,
  status: 'pending' | 'approved' | 'rejected',
  approvedBy, approvedByName, approvedAt, rejectionReason,
  createdBy, createdByName, createdByRole, createdAt
}
```

### 🆕 `price_check_cache`

```javascript
{
  id: productId,
  name, barcode, imageUrl,
  categoryName, description, usage, notes, keywords,
  branchPrice: { TNT: 12.50, RGB: 13.00 },
  retailPrice, wholesalePrice,
  available,
  lastUpdatedAt: Firestore.Timestamp,
  syncedAt: Firestore.Timestamp
}
```

### 🆕 `price_check_logs`

```javascript
{
  id: autoId,
  branchId,
  productId, productName, barcode,
  userId, userType,
  action: 'scan' | 'manual' | 'not_found',
  ip: '',
  userAgent,
  source: 'page' | 'local_server' | 'cashier',
  timestamp: Firestore.Timestamp
}
```

### 🆕 Phase 7 — `local_server_sessions`

```javascript
{
  id: autoId,
  serverId: 'MAIN-PC-TNT',        // معرف الجهاز
  branchId: 'TNT',
  ipAddress: '192.168.1.5',
  localPort: 8080,
  startedAt: Firestore.Timestamp,
  lastHeartbeat: Firestore.Timestamp,
  status: 'online' | 'offline' | 'degraded',
  connectedClients: 0,             // عدد الزبائن المتصلين
  pendingOrders: 0,                 // عدد الطلبات في الـ queue
  pendingSync: 0,                   // عدد الطلبات اللي محتاجة push
  version: '1.0.0',
  metadata: {
    os: 'Windows 11',
    node: 'v20.10.0',
    internetOnline: true,
    uptime: 3600
  }
}
```

### 🆕 Phase 7 — `local_server_orders`

```javascript
{
  id: autoId,                        // orderId محلي
  serverId: 'MAIN-PC-TNT',
  branchId: 'TNT',
  // بيانات الطلب (نفس بنية orders)
  customerName, customerPhone, customerAddress,
  items: [{ productId, quantity, price, subtotal }],
  subtotal, total,
  paymentMethod,
  // حالة الـ sync
  syncStatus: 'pending' | 'syncing' | 'synced' | 'failed',
  syncedAt: Firestore.Timestamp,
  firestoreOrderId: null,            // يُملأ بعد push
  retryCount: 0,
  lastError: '',
  // metadata
  clientIP: '192.168.1.10',
  userAgent: '',
  createdAt: Firestore.Timestamp,
  expiresAt: Firestore.Timestamp
}
```

### 🆕 Phase 7 — `barcode_papers`

```javascript
{
  id: autoId,
  label: 'ورقة QR — طاولة 1',
  barcode: 'LOCAL-TNT-001',          // الباركود على الورقة
  qrContent: 'http://192.168.1.5:8080/?branch=TNT&table=1',
  branchId: 'TNT',
  printedAt: Firestore.Timestamp,
  printedBy: 'cashier_name',
  copies: 5,
  status: 'active' | 'revoked' | 'expired',
  expiresAt: null,                    // null = لا ينتهي
  notes: '',
  createdAt, updatedAt
}
```

---

## 7️⃣ الميزات في v18.0

### 7.1 — `cashier/sales.html` v5.0 ✅

**ما تم:**
- ✅ POS كامل: بيع يومي / قطاعي / جملة
- ✅ Autocomplete للعملاء
- ✅ Autocomplete للمنتجات في البحث
- ✅ عرض سعر (بحث ذكي + اقتراحات فورية + كاميرا + USB Scanner)
- ✅ حاسبة احترافية (Glassmorphism + Tabs عادية/علمية + نسخ النتيجة + منطق % صحيح)
- ✅ سلة موبايل Sheet
- ✅ إدارة مديونية العملاء
- ✅ Draft (localStorage)
- ✅ حفظ في `cashier_sales` + `cashbox` (pending approval)
- ✅ خصم من `branch_inventory.availableQty`
- ✅ ربط `main.js` v8.7 (aliases: `openCalc`, `closeCalc`)
- ✅ USB Barcode Scanner Global Listener (بدون focus على حقل معين)
- ✅ **منطق `%` الصحيح:** مع `+`/`−` يُحسب نسبة من الرقم الأول | مع `×`/`÷` يُقسم على 100

**المتبقي:**
- ⏳ طباعة الفاتورة (invoice-print.js integration)
- ⏳ approval workflow (admin_plus يوافق على cashbox)

### 7.2 — 🎨 Homepage Redesign (Phase 3.5)

**Hero Section:**
- Slider رئيسي (من `slider` collection) — 3-5 صور
- CTA buttons: "تسوق الآن" (retail) + "بوابة التجار" (wholesale)
- شريط بحث ذكي (dropdown live suggestions)
- 4 كروت سريعة: "عروض اليوم" / "الأكثر مبيعًا" / "وصل حديثًا" / "الأكثر طلبًا"

**Categories Grid:**
- 8-12 تصنيف (grid 2x4 / 3x4 / 4x3 حسب الشاشة)
- كل تصنيف: صورة + اسم + عدد المنتجات
- Hover: zoom بسيط + shadow

**Featured Products:**
- 8 منتجات مميزة (scrollable rows)
- كل منتج: صورة + اسم + سعر + زر "إضافة للسلة"
- Badges: "خصم" / "جديد" / "الأكثر مبيعًا"

**Brands Strip:**
- شريط أفقي scrollable للبراندات

**Trust Signals:**
- 4 أيقونات: "توصيل سريع" / "دفع آمن" / "ضمان الاستبدال" / "دعم 24/7"

**Customer Reviews:**
- 3-6 آراء عملاء (من `quotes`)

**Newsletter (اختياري):**
- "اشترك ليصلك أحدث العروض"

**Mobile-First:**
- Hero أطول
- Categories grid 2x4
- منتجات في swipeable carousel

**CSS:**
- أنيميشن Fade-in on scroll (Intersection Observer)
- Lazy loading للصور
- Skeleton loading

**JS:**
- `index.js` (جديد)
- استخدام `public.js` للـ rendering

### 7.3 — `products.html` v4.0 — إضافة `branchPrice`

**في نموذج إضافة/تعديل منتج:**
```
┌─────────────────────────────────────────────┐
│ الأسعار                                      │
├─────────────────────────────────────────────┤
│ سعر الجملة (WH): [___]                      │
│ سعر القطاعي (RTL): [___]                    │
│ سعر الشراء: [___] (super + admin_plus فقط) │
│                                             │
│ 🆕 سعر الفرع (يظهر للكاشير فقط):           │
│ ├── طلعت حرب (TNT): [___]                  │
│ └── الرجبي (RGB): [___]                    │
│ ☐ استخدام سعر قطاعي كسعر فرع افتراضي       │
└─────────────────────────────────────────────┘
```

**في القائمة:**
- عمود جديد (اختياري): "أسعار الفروع"
- يظهر فقط لو `hasBranchPrice === true`

**في البحث:**
- فلتر جديد: "منتجات لها سعر فرع"

### 7.4 — `branch-price-check.html` — Standalone Offline Page

**الوصف:** صفحة احترافية مستقلة تعرض سعر المنتج وتفاصيله داخل الفرع، تعمل Online + Offline.

**التصميم:**

```
┌─────────────────────────────────────────────┐
│              🏪 (لوجو أولاد شعلان)         │
│           أولاد شعلان للمنظفات والورقيات    │
│              عرض سعر الفرع                 │
├─────────────────────────────────────────────┤
│                                             │
│  📝 وجه رقم الباركود لقارئ الباركود         │
│     أو استخدم كاميرا الهاتف                │
│                                             │
│  ┌───────────────────────────────────┐     │
│  │ 🔍 امسح أو اكتب الباركود...       │ 📷  │
│  └───────────────────────────────────┘     │
│                                             │
├─────────────────────────────────────────────┤
│  (منطقة النتيجة — تظهر بعد البحث)         │
│  ┌───────────────────────────────────┐     │
│  │   [صورة المنتج]                    │     │
│  │   اسم المنتج                       │     │
│  │   القسم: منظفات                    │     │
│  │   💰 السعر في هذا الفرع: 12.50 ج   │     │
│  │   📦 متوفر: 45 قطعة                │     │
│  │   📝 الوصف / 🎯 الاستخدام          │     │
│  └───────────────────────────────────┘     │
│  ⏱️ يختفي تلقائيًا بعد 10 ثواني            │
├─────────────────────────────────────────────┤
│  🟢 متصل | 📥 تحديث البيانات | ⚙️ إعدادات  │
└─────────────────────────────────────────────┘
```

**الوظائف:**
1. **الإدخال:** حقل بحث + زر Camera + USB Scanner
2. **البحث:** barcode (exact) → name (fallback) → IDB/Firestore
3. **النتيجة:** صورة + اسم + قسم + سعر الفرع + مخزون + وصف + استخدام
4. **Auto-Clear:** بعد 10 ثواني → تختفي + عداد تنازلي
5. **Offline Mode:** SW cache + IDB
6. **Sync التلقائي:** onSnapshot
7. **JSON Import:** زر استيراد للطوارئ
8. **JSON Export:** من `admin/products.html`

**بنية JSON:**
```json
{
  "version": 1,
  "exportedAt": "2026-11-05T...",
  "branchId": "TNT",
  "products": [
    {
      "id": "prod_xyz",
      "name": "منظف أرضيات لافندر",
      "barcode": "6221031001234",
      "imageUrl": "https://...",
      "categoryName": "منظفات",
      "description": "...",
      "usage": "...",
      "notes": "...",
      "branchPrice": { "TNT": 12.50, "RGB": 13.00 },
      "retailPrice": 13.00,
      "available": true
    }
  ]
}
```

### 7.5 — 🆕 Local Server Architecture (Phase 7)

**هذا القسم يوثق المخطط المستقبلي لتحويل جهاز الكاشير إلى Local Server يخدم الزبائن المحليين.**

#### 📖 السيناريو الكامل

**الهدف:** عندما يدخل زبون إلى المحل، يفتح WiFi، يتصل بشبكة المحل، يمسح باركود ورقة (QR code) موجودة على الطاولة، فيفتح متصفح جواله → الموقع المحلي → يتصفح المنتجات → يعرض السعر → يطلب → الكاشير يستلم الطلب.

#### 🏗️ المعمارية

```
┌─────────────────────────────────────────────────────────┐
│  الإنترنت (Cloud)                                        │
│  ┌──────────────────────────────────────────────┐       │
│  │  Firebase Firestore (Source of Truth)        │       │
│  │  - products, orders, branch_inventory        │       │
│  └──────────────────────────────────────────────┘       │
│                       ▲                                  │
│                       │ HTTPS                            │
│                       │ (sync only)                      │
│                       ▼                                  │
├─────────────────────────────────────────────────────────┤
│  المتجر (محلياً في المحل)                                │
│  ┌──────────────────────────────────────────────┐       │
│  │  الكاشير PC (Main Device)                    │       │
│  │  - Cashier Dashboard                         │       │
│  │  - branch-price-check.html                   │       │
│  │  - cashier/sales.html                        │       │
│  │  - Local Server (Node.js)                    │       │
│  │  - WiFi Hotspot                              │       │
│  └──────────────────────────────────────────────┘       │
│                       │                                  │
│                       │ LAN / WiFi                       │
│                       ▼                                  │
│  ┌──────────────────────────────────────────────┐       │
│  │  الزبائن (Mobile Devices)                    │       │
│  │  - Scan QR (paper)                           │       │
│  │  - Browse local site                         │       │
│  │  - Add to cart                               │       │
│  │  - Submit order                              │       │
│  └──────────────────────────────────────────────┘       │
└─────────────────────────────────────────────────────────┘
```

#### 🔧 المكونات التقنية

**1. الجهاز الرئيسي (Main PC):**
- Windows 10/11 أو Linux
- Node.js v20+ (لتشغيل local server)
- متصل بالإنترنت (Ethernet أو WiFi)
- يعمل 24/7 أثناء ساعات العمل

**2. Local Server (Node.js + Express):**
- يستضيف نسخة من الموقع على `http://<local-ip>:8080/`
- يقدم ملفات HTML/CSS/JS من مجلد `local-server/public/`
- يوفّر API endpoints:
  - `GET /api/products` — قائمة المنتجات (من IDB المحلي)
  - `POST /api/order` — استقبال طلب جديد
  - `GET /api/order/:id` — حالة الطلب
  - `GET /api/health` — حالة السيرفر
- يزامن المنتجات مع Firestore (عند توفر الإنترنت)
- يدفع الطلبات إلى Firestore (في queue عند انقطاع الإنترنت)

**3. WiFi Hotspot:**
- إما راوتر منفصل (الأنسب)
- أو hotspot من الكمبيوتر نفسه (Windows Mobile Hotspot / Linux hostapd)
- SSID: `AwladShaalan-Guest`
- Password: يتغير دورياً (أمان)
- IP Range: `192.168.1.0/24`

**4. الباركود على الورق:**
- QR Code مطبوع على ورق A5
- يحتوي: `http://192.168.1.5:8080/?branch=TNT`
- كل طاولة/نقطة لها QR مستقل (لتتبع المصدر)
- يُولَّد تلقائياً من `admin/barcode-papers.html` (Phase 7)

**5. تدفق البيانات:**

```
Customer Phone                    Local Server                Firestore
     │                                 │                          │
     │ 1. Scan QR                      │                          │
     │ ───────────────────────────────►│                          │
     │                                 │                          │
     │ 2. GET /                        │                          │
     │ ───────────────────────────────►│                          │
     │ ◄───── HTML (cached) ───────────│                          │
     │                                 │                          │
     │ 3. GET /api/products            │                          │
     │ ───────────────────────────────►│                          │
     │ ◄───── JSON (from IDB) ─────────│                          │
     │                                 │                          │
     │ 4. User browses, adds to cart   │                          │
     │                                 │                          │
     │ 5. POST /api/order              │                          │
     │ ───────────────────────────────►│                          │
     │                                 │ 6. Store locally         │
     │ ◄───── {orderId, status} ───────│    (local_server_orders) │
     │                                 │                          │
     │                                 │ 7. Push to Firestore     │
     │                                 │ ────────────────────────►│
     │                                 │ ◄────── OK ──────────────│
     │                                 │                          │
     │ 8. Cashier sees order on PC     │                          │
     │ ◄───────────────────────────────│                          │
```

#### 🔄 وضع عدم الاتصال (Offline Resilience)

**عندما ينقطع الإنترنت على الـ Main PC:**

1. **الـ Local Server يستمر في العمل:**
   - المنتجات من IDB (آخر نسخة)
   - عرض الأسعار يعمل
   - استقبال الطلبات يعمل
   - الطلبات تُحفَظ في `local_server_orders` بحالة `pending`

2. **عند عودة الإنترنت:**
   - `local-server-bridge.js` يبدأ الدفع التلقائي
   - كل طلب `pending` يُرسل إلى Firestore
   - عند النجاح → `syncStatus: 'synced'`
   - عند الفشل → retry كل 30 ثانية (max 10 محاولات)
   - بعد 10 محاولات → `failed` → تنبيه للكاشير

3. **المزامنة العكسية (Firestore → Local):**
   - `onSnapshot` على `products` و `branch_inventory`
   - أي تعديل في السعر/المخزون → يُحدِّث IDB فورًا
   - الزبون التالي يرى السعر الجديد

#### 🖨️ الباركود على الورق (Barcode-on-Paper)

**الغرض:** الزبون لا يحتاج كتابة عنوان — يمسح ورقة → يفتح الموقع.

**المحتوى:**
```
┌──────────────────────────────────────┐
│                                      │
│         [QR CODE IMAGE]              │
│                                      │
│   امسح الكود لعرض المنتجات           │
│   Scan to view products              │
│                                      │
│   أولاد شعلان للمنظفات والورقيات     │
│   طلعت حرب — طاولة 1                │
│                                      │
│   LOCAL-TNT-001                      │
└──────────────────────────────────────┘
```

**QR Content:** `http://192.168.1.5:8080/?branch=TNT&table=1&t=LOCAL-TNT-001`

**التتبع:**
- كل ورقة لها `barcode` في collection `barcode_papers`
- عند المسح → `?t=LOCAL-TNT-001` → يُسجَّل في `local_server_sessions`
- إحصائيات: كم زبون فتح من كل طاولة؟ (تحليلات)

**التوليد:**
- `admin/barcode-papers.html` (Phase 7)
- اختيار: الفرع + عدد الطاولات + التصميم
- توليد PDF جاهز للطباعة
- كل QR فريد

#### 🛡️ الأمان

**الشبكة:**
- WiFi محمي بكلمة سر (WPA2/WPA3)
- كل زبون يحصل على IP من DHCP
- عزل الزبائن عن بعضهم (AP Isolation اختياري)

**الـ Local Server:**
- لا يوجد login مطلوب للتصفح (public read)
- Order placement: rate-limited (max 3 orders/دقيقة لكل IP)
- Input validation (server-side)
- HTTPS محلي (self-signed cert) — اختياري لكن مُستحسن

**البيانات الحساسة:**
- `branchPrice` **لا يُعرض** في local server public pages
- يُعرض فقط عند التحقق من cashier login
- `purchasePrice` **لا يُرسل** إلى local server إطلاقًا

**التحكم في الأمان:**
- كلمة سر WiFi تتغير أسبوعياً
- مراقبة الطلبات المشبوهة
- Log كل activity في `price_check_logs`

#### ⚙️ الإعداد (Setup)

**المرة الأولى (super admin فقط):**

1. تسجيل الدخول كـ super admin
2. فتح `admin/local-server-setup.html`
3. اتباع الخطوات:
   - **Step 1:** تثبيت Node.js على الـ PC
   - **Step 2:** تحميل `local-server/` folder
   - **Step 3:** تشغيل `npm install`
   - **Step 4:** تشغيل `start-server.bat` (Windows) أو `start-server.sh` (Linux)
   - **Step 5:** إعداد WiFi Hotspot (دليل تفصيلي)
   - **Step 6:** اختبار الاتصال من جهاز آخر
   - **Step 7:** طباعة الباركودات
   - **Step 8:** لصقها على الطاولات

**التشغيل اليومي:**
1. الكاشير يفتح `start-server.bat` (double-click)
2. Windows Firewall يسمح بالاتصال
3. Local Server يبدأ → يطبع IP
4. الكاشير يفتح `cashier/sales.html` في المتصفح
5. WiFi Hotspot يبدأ تلقائياً
6. جاهز للعمل

**الإيقاف:**
1. إنهاء `start-server.bat` window
2. إيقاف WiFi Hotspot

#### 🧪 اختبار

**Test 1 — Local Access:**
- من نفس PC: `http://localhost:8080` → يعمل
- من جهاز آخر على نفس الشبكة: `http://192.168.1.5:8080` → يعمل

**Test 2 — Products Available:**
- افتح `http://192.168.1.5:8080` → تشوف المنتجات
- الأسعار تظهر
- التصنيفات تظهر

**Test 3 — Order Flow:**
- أضف منتج للسلة
- Checkout
- اطلب
- الكاشير يشوف الطلب فوراً

**Test 4 — Offline Mode:**
- افصل الإنترنت عن الـ Main PC
- الزبون يفتح الموقع → يعمل
- يطلب → يُحفَظ في queue
- أعد الإنترنت → يُدفع الطلب تلقائياً

**Test 5 — Realtime Sync:**
- غيّر سعر منتج من `admin/products.html`
- افتح `http://192.168.1.5:8080` من جديد
- السعر الجديد يظهر (خلال ثواني)

#### 📊 مراقبة

**في `admin/dashboard.html`:**
- كارت جديد: "Local Server Status"
  - 🟢 Online / 🔴 Offline
  - عدد الزبائن المتصلين
  - عدد الطلبات المعلقة
  - آخر heartbeat

**في `admin/local-server-setup.html`:**
- Live monitoring
- Restart server button
- View logs
- Force sync

#### ⚠️ القيود والتحذيرات

| القيد | التوضيح |
|-------|---------|
| **جهاز واحد فقط** | Local Server يعمل على PC واحد. لا multi-instance. |
| **عدد الزبائن** | حتى ~30-50 زبون متزامن (حسب HW). أكثر → يحتاج server أقوى. |
| **المدى** | WiFi range ~30-50 متر (مباني) — استخدم Extenders لو مساحة كبيرة. |
| **الإنترنت** | Local Server يعمل بدون internet، لكن sync محتاج internet. |
| **الطاقة** | PC يجب أن يبقى شغال 24/7 (UPS مُستحسن). |
| **الصيانة** | مراقبة logs يومياً في الأسبوع الأول. |
| **الترقية** | تحديث `local-server/public/` يدوياً أو عبر git pull. |

#### 💰 التكاليف المتوقعة

| العنصر | التكلفة التقريبية |
|--------|-------------------|
| PC موجود | 0 ج (مستخدم) |
| راوتر (اختياري) | 500-1500 ج |
| UPS للطاقة | 1000-2000 ج |
| ورق + طباعة QR | 100 ج/شهر |
| Node.js + Local Server | 0 ج (مجاني) |
| **الإجمالي مرة واحدة** | **1500-3500 ج** |

#### 🎯 مؤشرات النجاح

- ✅ 90% من الزبائن يفتحون الموقع خلال 15 ثانية من مسح QR
- ✅ 0% over-selling (بسبب availableQty sync)
- ✅ وقت استجابة الصفحة < 1.5 ثانية (على LAN)
- ✅ 99% من الطلبات تُزامن في < 60 ثانية
- ✅ الكاشير لا يحتاج أي تدخل تقني أثناء العمل

---

## 8️⃣ Workflows محدّثة

### A) طلب أونلاين (website)

```
1. Guest/Customer → cart → checkout
2. checkout v6.0 (NEW):
   TRANSACTION:
     if wholesale: products.reservedQty += qty
     else:
       branch_inventory.RGB.reservedQty += qty
       branch_inventory.RGB.availableQty -= qty
     orders.add({reserved: true, source: 'website'})
3. Admin يعالج → status='processing' + balanceApplied
4. Delivery: assigned → picked_up → delivered (أو delivered مع دفع مسبق دون تحصيل نقدي)
5. عند التحصيل: يُسجل المبلغ الفعلي، وأي نقص عن grandTotal يتطلب سببًا محفوظًا في سجل التحصيل والطلب.
6. تحديث حالة الطلب وسجل delivery_collections ورصيد المندوب وإحصاءاته يجب أن يكون في Transaction واحدة مع تحقق حديث من الإسناد والحالة ومنع التكرار. الإشعارات ونسخ localStorage والسجلات غير الحرجة تأتي بعد نجاح المعاملة.
   TRANSACTION:
     if wholesale:
       products.warehouseStock -= units
       products.reservedQty -= qty
     else:
       branch_inventory.piecesQty -= qty
       branch_inventory.reservedQty -= qty
     orders.update({
       status:'delivered', reserved:false,
       paymentStatus:'paid', invoiceGenerated: true
     })
     invoices.add()
     cashbox.add({category:'order_payment'})
```

### B) طلب ملغي

```
TRANSACTION:
  if wholesale: products.reservedQty -= qty
  else:
    branch_inventory.reservedQty -= qty
    branch_inventory.availableQty += qty
  orders.update({released:true, status:'cancelled'})
```

### C) Auto-Release (بعد 3 ساعات — القرار المعتمد)

```
Orders where reserved=true, released=false, status='pending', and createdAt < now-3h:
  → Release (زي B)
  → orders.update({status:'auto_cancelled', releaseReason:'auto_timeout_3h'})
```

### D) بيع كاشير (POS)

```
1. cashier/sales.html — يضيف منتجات من مخزون فرعه (availableQty)
   → سعر الفرع = branchPrice[branchId] ?? retailPrice

2. يحفظ:
   TRANSACTION:
     branch_inventory.piecesQty -= qty
     branch_inventory.availableQty -= qty
     cashier_sales.add({
       cashboxStatus: 'pending_approval',
       branchPriceUsed: price
     })
     cashbox.add({category: 'cashier_sale', status: 'pending', amount: paid})
     price_check_logs.add({action: 'sale'})

3. admin_plus يوافق:
   TRANSACTION:
     cashbox.update({status: 'approved'})
     cashier_sales.update({cashboxStatus: 'approved'})
```

### E) كرتونة (كما في v17.2)

### F) فاتورة يدوية (كما في v17.2)

### G) نقل المخزون (transfers — v1.0 ✅)

```
TRANSACTION:
  for each item:
    // Deduct from source
    if from WH: warehouseStock/Pieces -= totalPieces
    else: branch_inventory.piecesQty -= totalPieces
    
    // Add to destination
    if to WH: warehouseStock/Pieces += totalPieces
    else: branch_inventory.piecesQty += totalPieces
  
  transfers.add({status: 'completed'})
```

### H) شراء (purchases)

```
TRANSACTION:
  products.warehouseStock += qty (WH only)
  if cash: cashbox.add({category:'supplier_payment'})
  if credit: suppliers.balance += total
```

### 🆕 I) عرض سعر المنتج (Price Check)

```
1. يفتح branch-price-check.html:
   - SW يخدم الصفحة (cache)
   - IDB يُحمّل المنتجات (offline ready)
   - Firestore onSnapshot يستمع (online)

2. يمسح باركود:
   a. USB Scanner → يُرسل الأحرف + Enter
   b. Camera → Html5Qrcode.decode
   c. Manual → يكتب

3. البحث:
   - IDB.findByBarcode(barcode) → نتيجة فورية
   - لو مش موجود → IDB.findByName(query)

4. عند نتيجة:
   - render product card مع branchPrice
   - أرشفة في price_check_logs (لو online)
   - بدء auto-clear timer (10 ثواني)

5. بعد 10 ثواني:
   - clearResult() → الصفحة تعود نظيفة
   - focus على input

6. عند Offline:
   - يعرض من IDB (آخر نسخة)
   - indicator "🔴 غير متصل"
```

### 🆕 J) Admin يعدّل branchPrice

```
1. admin/products.html → يفتح منتج
2. حقل "سعر الفرع" — TNT / RGB
3. حفظ:
   TRANSACTION:
     products.update({
       branchPrice: {TNT: 12.5, RGB: 13.0},
       hasBranchPrice: true
     })
     branches.forEach(bid => {
       const invRef = db.collection('branch_inventory').doc(`${bid}_${productId}`);
       invRef.update({ branchPrice: newPrice[bid] });
     });

4. onSnapshot في branch-price-check.html يُحدِّث IDB تلقائيًا
5. الكاشير يفتح الصفحة → السعر الجديد موجود ✅
```

### 🆕 K) Local Server Order Flow (Phase 7)

```
1. الزبون يمسح QR (ورقة على الطاولة)
   ↓
2. يفتح http://192.168.1.5:8080/?branch=TNT&table=1
   ↓
3. Local Server:
   - يقدم الموقع من cache
   - products من IDB
   ↓
4. الزبون يتصفح، يضيف للسلة
   ↓
5. Checkout: POST /api/order
   ↓
6. Local Server:
   - validate input
   - rate limit check
   - save to local_server_orders (pending)
   - create local_server_session
   - return {orderId, status: 'received'}
   ↓
7. Local Server → Firestore (لو internet متاح):
   - orders.add({
       source: 'local_server',
       localServerId: 'MAIN-PC-TNT',
       localOrderId: orderId,
       ...
     })
   - local_server_orders.update({syncStatus: 'synced'})
   ↓
8. Cashier PC يشوف الطلب فوراً (onSnapshot)
   ↓
9. الكاشير يجهز الطلب → status='delivered'
   ↓
10. transactions (commit + cashbox) كالمعتاد
```

### 🆕 L) Offline Recovery (Phase 7)

```
When internet returns on Main PC:

1. local-server-bridge.js يبدأ
2. Query local_server_orders where syncStatus='pending'
3. For each:
   a. try Firestore push
   b. if success → syncStatus='synced', firestoreOrderId=X
   c. if fail → retryCount++
   d. if retryCount >= 10 → syncStatus='failed' + alert
4. Every 30 seconds → check for pending orders
5. On Main PC startup → immediate check
```

### 🆕 M) WiFi Setup Workflow (Phase 7)

```
Initial setup (one-time by super admin):

1. Windows: Settings → Mobile Hotspot
   - Network name: AwladShaalan-Guest
   - Password: [strong 12-char]
   - Turn on
   
2. OR dedicated router:
   - SSID: AwladShaalan-Guest
   - Password: [strong 12-char]
   - DHCP range: 192.168.1.100-200
   - AP isolation: OFF (للسماح للزبائن بالوصول للـ local server)
   
3. Main PC IP: static 192.168.1.5
   - Windows → Network → Adapter → IPv4 settings
   - IP: 192.168.1.5
   - Subnet: 255.255.255.0
   - Gateway: 192.168.1.1
   
4. Configure Node.js to bind 0.0.0.0:8080
   
5. Test: from phone → http://192.168.1.5:8080

Daily:
1. Ensure Main PC on
2. Ensure WiFi Hotspot on
3. Ensure Node.js running
4. Check admin dashboard → local_server_sessions → online
```

---

## 9️⃣ المشاكل المعروفة

### ✅ إصلاحات موثقة تاريخيًا (Phase 0 + 1 + 2 + sales v5.0) — ليست بديلًا عن اختبار الحالة الحالية

| # | المشكلة | الحل |
|---|---------|------|
| A1 | API keys في client | ✅ Worker فقط |
| A2-A10 | Security issues | 🟡 Rules مرنة (Phase 5) |
| B4-B9 | products issues | ✅ products.html v3.2 |
| B10, B11 | main.js issues | 🟡 توجد إصلاحات موثقة؛ رأس الملف الحالي v8.4 ويحتاج توحيد إصدار |
| B15, B21, B22, B29, B38, B40 | مسارات قديمة | 🟡 ما زالت بعض التحويلات القديمة ظاهرة؛ راجع ملحق 0.1 |
| C3-C10 | Schema issues | ✅ migration |
| H1, H2 | Worker issues | ✅ |
| N7 | POS كاشير مفقود | ✅ cashier/sales.html v5.0 |
| N9 | USB Scanner لا يعمل | ✅ Global Listener |
| N10 | حاسبة بسيطة | ✅ FAMO Calculator Glass v2 |
| N11 | عرض سعر لا يفتح في الديسكتوب | ✅ زر في pos-header-actions |
| N12 | البحث في عرض السعر غير ذكي | ✅ Autocomplete فوري |
| N18 | كتلة كود يتيمة في sales.html | ✅ تم حذفها |
| N19 | مودال priceCheckModal غير مغلق | ✅ تم إغلاقه |

### ⏳ متبقية — حرجة

| # | المشكلة | الأولوية | المرحلة |
|---|---------|----------|---------|
| **N1** | Reserve موجود في checkout.html؛ المطلوب توحيد مهلة التحرير ومعالجة تعارض الدالة المكررة | 🟡 | تكامل Phase 2 |
| **N2** | المتجر القطاعي يعتمد stockQuantity بدل مخزون الفرع availableQty | 🔴 | تكامل Phase 2 |
| **N3** | admin/orders.html موجود ويحتوي اعتماد/رفض/تسليم وتحديث مخزون؛ يلزم اختبار الحالات الطرفية | 🟡 | اختبار وتكامل |
| **N4** | admin/inventory-reports.html موجودة | ✅ | موجود |
| **N5** | admin/branch-inventory.html موجودة | ✅ | موجود |
| **N6** | cashier/inventory.html موجودة | ✅ | موجود |
| **N8** | Auto-release موجود في main.js بمهلة 3 ساعات، ونسخة ثانية في checkout.html بمهلة 24 ساعة | 🔴 | توحيد مطلوب |
| **N13** | branchPrice غير مطبق في admin/products.html ولا في helper موحد للأسعار | 🔴 | Phase 3.5 |
| **N14** | branch-price-check.html غير موجودة | 🔴 | Phase 3.5 |
| **N15** | Homepage تحتاج Redesign | 🟡 | Phase 3.5 |
| **N16** | Service Worker غير موجود | 🔴 | Phase 3.5 |
| **N17** | IndexedDB caching غير موجود | 🔴 | Phase 3.5 |
| **N20** | 🆕 Local Server files | 🔴 | Phase 7 |
| **N21** | 🆕 Barcode-on-Paper generation | 🟡 | Phase 7 |
| **N22** | 🆕 WiFi Hotspot setup | 🔴 | Phase 7 |
| **N23** | 🆕 Offline order queue | 🔴 | Phase 7 |

---

## 🔟 ⚠️ القواعد الاستراتيجية الصارمة (must follow)

### Rule 1: `main.js` = المصدر الوحيد للدوال العامة

**ممنوع إعادة تعريف:**
- `showToast`, `getCurrentUser`, `uploadImage`, `formatDate`, `protectAnyAdminPage`, `addToCart`, `generateCode`, `playBeep`, `getBusinessDate`, `getBusinessDateRange`, `calcWalletFee`

**الاستخدام:** `window.xxx()` فقط.

### Rule 2: لا API keys في `firebase-config.js`

كل الخدمات عبر Worker:
```javascript
window.uploadImage(file)  // → Worker
window.WORKER_ENDPOINTS.gemini  // → Worker
window.WORKER_ENDPOINTS.pdf     // → Worker
```

**🚫 ممنوع في client:**
- `IMGBB_API_KEY`
- `CATBOX_USERHASH`
- `GEMINI_API_KEY`

### Rule 3: كل عملية مخزون = Transaction

`checkout`, `orders`, `transfers`, `sales`, `purchases`, `returns` — كلها `db.runTransaction`.

### Rule 4: `pageState` object في كل صفحة

بدل `let isAdminPlus`:
```javascript
const pageState = { isSuper: false, isAdminPlus: false, ... };
```

### Rule 5: `branchPrice` لا يُعرض أبدًا في:

- `store-wholesale.html`
- `store-retail.html`
- `checkout.html`
- `cart.html`
- `product-details.html`
- `wishlist.html`
- `offers.html`
- `index.html` (public)
- **🆕 `local-home.html`** (public)

**يُعرض فقط في:**
- `cashier/sales.html` (فرعه)
- `cashier/inventory.html` (فرعه)
- `branch-price-check.html` (بعد التحقق)
- `admin/products.html` (تحرير)
- `admin/inventory-reports.html`
- `admin/branch-inventory.html`

### Rule 6: Offline First

كل صفحة تحتاج تعمل Offline **يجب**:
1. تسجيل Service Worker
2. استخدام IndexedDB
3. `onSnapshot` sync تلقائي
4. Fallback JSON يدوي

### Rule 7: Auto-Clear Timer

`branch-price-check.html` — نتيجة البحث **تُمسح تلقائيًا بعد 10 ثواني**.

### 🆕 Rule 8: Local Server Security

- `purchasePrice` **لا يُرسل** إلى local server
- `branchPrice` **لا يُعرض** في public pages
- Order placement: **rate limit** (3/min per IP)
- WiFi: **WPA2/WPA3** فقط
- HTTPS محلي **مُستحسن** (self-signed)

### 🆕 Rule 9: Sync Ownership

- Firestore = **Source of Truth** (للمخزون، الأسعار، الطلبات)
- Local Server = **Cache + Queue** (offline resilience)
- Local Server **لا يعدل** Firestore مباشرةً بدون bridge
- أي تعديل من الكاشير → يذهب لـ Firestore أولاً → onSnapshot يعكس للـ IDB

### 🆕 Rule 10: Barcode-on-Paper Tracking

- كل ورقة QR لها `barcode_papers` entry
- عند المسح → `?t=LOCAL-TNT-001` → يُسجَّل
- الإحصائيات: عدد المسحات، معدل التحويل، الطلبات لكل طاولة

### 🆕 Rule 11: Single Device

- **جهاز واحد فقط** هو الـ Main PC
- لا multi-instance
- لا redundancy (Phase 8 → ممكن)
- Backup: يومي على الـ cloud

### 🆕 Rule 12: Data Sensitivity

**حقول حساسة لا تُرسَل أبدًا إلى client**:
- `purchasePrice`
- `supplierCost`
- `employeeSalary`
- `profitMargin`

---

## 1️⃣1️⃣ المفاتيح والإعدادات

```javascript
// Firebase (مسموح في client)
const firebaseConfig = {
  apiKey: "AIzaSyCdU3HadKWtzKtTAO9x7mcVPq6eodTqPzA",
  authDomain: "awlad-shalaan-wholesale.firebaseapp.com",
  projectId: "awlad-shalaan-wholesale",
  storageBucket: "awlad-shalaan-wholesale.firebasestorage.app",
  messagingSenderId: "390602001768",
  appId: "1:390602001768:web:05ec185f34ff0b5f7c1add"
};

// Worker
window.WORKER_URL = 'https://awlad-shalaan-apis.awladsh3laan.workers.dev';
window.WORKER_ENDPOINTS = {
  uploadImage: `${WORKER_URL}/api/upload-image`,
  gemini: `${WORKER_URL}/api/gemini`,
  pdf: `${WORKER_URL}/api/pdf`,
  health: `${WORKER_URL}/health`
};

// Constants
window.WHATSAPP_NUMBER = '01068385028';
window.PAYMENT_ACCOUNT = '01068385028';
window.SUPPORT_EMAIL = 'awladsh3laan@gmail.com';
window.SITE_URL = 'https://awladsh3laan.github.io/gomla';

// 🆕 Phase 7
window.LOCAL_SERVER_DEFAULTS = {
  port: 8080,
  bind: '0.0.0.0',
  serverId: 'MAIN-PC-TNT',       // يُخصَّص في setup
  branchId: 'TNT',                // يُخصَّص
  wifiSSID: 'AwladShaalan-Guest',
  ipRange: '192.168.1.0/24',
  staticIP: '192.168.1.5',
  sessionTimeout: 30 * 60 * 1000,   // 30 min
  orderExpiry: 24 * 60 * 60 * 1000, // 24h للـ Offline Queue فقط، وليس مهلة Reserve
  maxOrdersPerMinute: 3,
  syncRetryInterval: 30 * 1000,     // 30 sec
  maxRetries: 10
};
```

---

## 1️⃣2️⃣ CREDIT_CONFIG + الثوابت

```javascript
window.CREDIT_CONFIG = {
  MAX_AMOUNT: 5000,
  ALLOWED_DAYS: [7, 10],
  INSTALLMENTS_PER_DAYS: { 7: 2, 10: 3 },
  WALLET_FEE_PER_1000: 10,
  MIN_AMOUNT: 500
};

window.WALLET_FEE_PERCENT = 1;
window.WHOLESALE_MIN_ORDER = 1500;
window.RETAIL_MIN_ORDER = 0;

window.DEFAULT_BRANCHES = {
  WH:  { code: 'WH',  name: 'المخزن المركزي', type: 'warehouse' },
  TNT: { code: 'TNT', name: 'طلعت حرب',       type: 'retail' },
  RGB: { code: 'RGB', name: 'الرجبي',         type: 'retail' }
};

window.RETURN_WINDOW_HOURS = 48;
window.ORDER_RESERVATION_HOURS = 3;
```

---

## 1️⃣3️⃣ Firestore Rules (حالة المستودع وFirebase غير متحققة)

**لا يوجد ملف `firestore.rules` داخل المستودع الحالي.** الدستور السابق ذكر v1.2/v1.3، والمستخدم سبق أن أرسل نسخة v1.4؛ لكن لا يمكن الجزم بأن أيًا منها هي القواعد المنشورة حاليًا في Firebase Console. لا تُعدّل القواعد المنشورة ولا تنسب لها رقم إصدار دون مراجعة Console وموافقة مستقلة.

**الخلاصة:**
- **Public read:** `products`, `categories`, `brands`, `slider`, `site_content`, `shipping_rates`, `public_stats`, `price_check_cache`, `barcode_papers` (limited fields)
- **Admins فقط:** `employees`, `salary_payments`, `returns`, `supplier_returns_pending`, `installment_plans`, `daily_closes`, `whatsapp_outbox`
- **Owner read:** `customers`, `delivery_agents`, `cart`, `wishlist`
- **Staff (admin + cashier + delivery):** `orders`, `invoices`, `branch_inventory`, `cashier_sales`, `local_server_sessions`
- **Local Server (via cashier session):** `local_server_orders`, `price_check_logs`
- **Super only:** `system_pulse`, `barcode_papers` (write)
- **Default:** deny all

**⚠️ Phase 5:** Rules صارمة + اختبار شامل

---

## 1️⃣4️⃣ القرارات النهائية (v17.1 → v18.0)

### v17.1 (1-126) — محفوظة كاملة
### v17.2 (127-150) — محفوظة كاملة
### v17.3 (151-175) — محفوظة كاملة

### 🆕 v18.0 (176-200):

| # | القرار |
|---|--------|
| 176 | `cashier/sales.html` v5.0 = POS كامل ✅ |
| 177 | USB Barcode Scanner Global Listener في sales v5.0 (بدون focus) |
| 178 | FAMO Calculator Glass v2 (Tabs عادية/علمية + Copy + منطق % صحيح) |
| 179 | زر الحاسبة في `pos-header-actions` (ديسكتوب) |
| 180 | Autocomplete فوري في عرض السعر (بحث محلي في `posState.products`) |
| 181 | `products.branchPrice` = `{ branchId: price }` — **ممنوع في المتاجر** |
| 182 | `products.hasBranchPrice` = boolean (للفلترة السريعة) |
| 183 | `branch_inventory.branchPrice` = مرآة من `products.branchPrice[branchId]` |
| 184 | `getProductPrice(p, context)` — context: `'retail'` \| `'wholesale'` \| `'cashier'` \| `'branch'` |
| 185 | `branch-price-check.html` = Standalone Offline-First |
| 186 | بدون هيدر/فوتر — فقط لوجو + إسم + barcode input + نتيجة |
| 187 | Auto-clear بعد 10 ثواني + عداد تنازلي |
| 188 | Service Worker (`sw.js`) = Cache-first للـ shell، Network-first للـ API |
| 189 | IndexedDB (`idb-cache.js`) = products + meta |
| 190 | `product-sync.js` = Firestore `onSnapshot` → IDB |
| 191 | PWA Manifest (`manifest-price-check.json`) = installable app |
| 192 | JSON Import يدوي = طوارئ للـ cold-start offline |
| 193 | JSON Export من `admin/products.html` = seed file |
| 194 | `price_check_cache` collection = نسخة lightweight للـ offline الأول |
| 195 | `price_check_logs` = تحليلات (scan/manual/not_found) |
| 196 | `product_price_snapshots` = أرشيف أسعار |
| 197 | Homepage Redesign v2.0 = Hero slider + Categories grid + Featured + Brands + Reviews + Newsletter |
| 198 | Mobile-first + Lazy Loading + Skeleton |
| 199 | `products.html` v4.0 = branchPrice UI |
| 200 | All pages use `getProductPrice()` — لا قراءة مباشرة من `p.retailPrice` |

### 🆕 v18.0 — Phase 7 Decisions (201-220):

| # | القرار |
|---|--------|
| 201 | **جهاز واحد** = Main PC + Local Server + Cashier Terminal |
| 202 | **Local Server = Node.js + Express** على `http://192.168.1.5:8080` |
| 203 | **Firestore = Source of Truth** — Local Server = cache + queue |
| 204 | **Barcode-on-Paper** — QR Code على ورق يفتح Local Server |
| 205 | **WiFi Hotspot** (SSID: `AwladShaalan-Guest`) — إما من PC أو راوتر منفصل |
| 206 | **Offline Resilience** — Local Server يعمل بدون internet (queue للطلبات) |
| 207 | **Auto-sync** — عند عودة الإنترنت → push pending orders |
| 208 | **Rate limiting** — 3 orders/دقيقة per IP |
| 209 | **No purchasePrice** يُرسل إلى local server |
| 210 | **No branchPrice** في public pages |
| 211 | **`local_server_sessions`** collection — heartbeat monitoring |
| 212 | **`local_server_orders`** collection — offline queue |
| 213 | **`barcode_papers`** collection — inventory of printed codes |
| 214 | **QR tracking** — `?t=LOCAL-TNT-001` in URL |
| 215 | **Static IP** for Main PC = `192.168.1.5` |
| 216 | **Session timeout** = 30 min (idle) |
| 217 | **Offline queue expiry** = 24h للطلبات المحلية المؤجلة في Phase 7 فقط؛ لا تخلطها بمهلة تحرير Reserve التي أصبحت 3h |
| 218 | **Max 10 retries** for failed sync |
| 219 | **HTTPS محلي** — self-signed cert (اختياري لكن مُستحسن) |
| 220 | **Backup يومي** — Firestore + local server folder |

---

## 1️⃣5️⃣ الخطوة القادمة (بالترتيب)

### 🔴 الأولوية القصوى — توحيد تكامل Phase 2

| # | الملف | المدة | الأولوية |
|---|-------|-------|---------|
| 1 | توحيد تحرير Reserve على 3 ساعات وإزالة التنفيذ المكرر | 🔴 حرج |
| 2 | `admin/orders.html` | 4 ساعات | 🔴 حرج |
| 3 | `admin/inventory-reports.html` | 2 ساعة | 🔴 حرج |
| 4 | `admin/branch-inventory.html` | 1 ساعة | 🔴 حرج |
| 5 | `cashier/inventory.html` | 1 ساعة | 🔴 حرج |
| 6 | توحيد عرض مخزون القطاعي مع branch_inventory.availableQty | 🔴 حرج |
| 7 | تحديث `store-wholesale.html` (availableQty) | 30 دقيقة | 🔴 حرج |
| 8 | تحديث `dashboard.html` (كارت Total) | 30 دقيقة | 🔴 حرج |
| 9 | تحديث `main.js` (`getAvailableQty` helper) | 15 دقيقة | 🔴 حرج |

### 🟡 Phase 3.5 — Offline Price Check + Redesign

| # | الملف | المدة |
|---|-------|-------|
| 10 | `products.html` v4.0 (branchPrice UI) | 2 ساعة |
| 11 | `sw.js` (Service Worker) | 1 ساعة |
| 12 | `idb-cache.js` (IndexedDB) | 1 ساعة |
| 13 | `product-sync.js` (Sync) | 1 ساعة |
| 14 | `branch-price-check.html` | 3 ساعات |
| 15 | `manifest-price-check.json` | 15 دقيقة |
| 16 | `index.html` Redesign v2.0 | 4 ساعات |
| 17 | `products-cache.json` seed | 15 دقيقة |
| 18 | تحديث `firestore.rules` (3 collections) | 30 دقيقة |
| 19 | تحديث `admin/products.html` (JSON export) | 30 دقيقة |

### 🟢 Phase 3 — التوصيل والتحصيل ثم استكمال المالي/الإداري

**تدقيق 2026-12-14 — الملفات التي تمت مراجعتها:** `delivery/home.html`, `delivery/order-details.html`, `delivery/collections.html`, `delivery/orders.html`, `admin/delivery-agents.html`.

**خط الأساس قبل إصلاحات الكود في 2026-12-14 (مراجعة ساكنة، وليست اختبار Firebase حيًا):**
- `delivery/home.html` و`delivery/order-details.html` يكرران منطق استلام الطلب والتسليم والتحصيل في مسارين منفصلين.
- استلام الطلب يحدث `orders` ثم يزيد `pendingOrdersCount` في طلب منفصل؛ لا يوجد تحقق ذري من أن الطلب ما زال مسندًا للمندوب الحالي أو أن حالته تسمح بالانتقال.
- التحصيل يحدث تحديث الطلب، ثم إضافة `delivery_collections`، ثم تحديث `delivery_agents`، ثم مزامنة `delivery_lookup` في عمليات منفصلة. فشل خطوة لاحقة قد يترك حالة مالية جزئية، وإعادة المحاولة قد تكرر الأثر.
- مسار التسليم دون تحصيل يحدّث الطلب وإحصاءات المندوب و`delivery_lookup` منفصلًا أيضًا.
- المبلغ الأقل من الإجمالي مقبول في الواجهة، لكن لا يوجد حقل سبب إلزامي، وسجل التحصيل يكتب `notes: ''`.
- `delivery/collections.html` يقرأ سجلات `delivery_collections` ويعرض `currentCashOnHand` وإجماليات التحصيل/التسوية؛ يجب أن يعتمد على سجل موحد ذي معرف ثابت لكل عملية.
- `delivery/orders.html` يعرض ويفلتر حالات الطلبات، ولا يمثل مصدرًا مستقلاً معتمدًا لتغيير حالتها في المسارات التي تمت مراجعتها.
- `admin/delivery-agents.html` ينشئ بيانات المندوب في `delivery_agents` ثم يكتب مرآة `delivery_lookup` منفصلة؛ يلزم توثيق اتساق السجلين، دون تغيير صلاحيات إدارة المندوبين.

**متطلبات الإغلاق قبل إعلان اكتمال تدفق التوصيل والتحصيل:**
1. اعتماد منطق واحد مشترك سلوكيًا بين شاشة المندوب الرئيسية وتفاصيل الطلب؛ لا تسمح أي شاشة بتجاوز قواعد الانتقال.
2. داخل Transaction واحدة: قراءة الطلب والمندوب وأي سجل تحصيل ذي معرف ثابت قبل الكتابة؛ التحقق من `deliveryAgentId === currentAgentId` ومن الحالة الحالية؛ ثم تحديث الطلب، وإضافة سجل التحصيل مرة واحدة، وتحديث `currentCashOnHand` و`totalCollected` و`totalDelivered` و`pendingOrdersCount`، وتحديث `delivery_lookup` إذا ظل جزءًا من العقد التشغيلي.
3. استخدام معرف ثابت للتحصيل مشتق من الطلب/نوع العملية أو علامة idempotency مكافئة؛ يمنع تسجيل التحصيل أو التسليم مرتين حتى عند النقر المتكرر أو إعادة المحاولة.
4. منع انتقالات الحالة غير المسموح بها، ورفض التسليم/التحصيل إذا لم يكن الطلب مسندًا للمندوب الحالي أو لم يكن `picked_up`، مع استثناء الدفع المسبق وفق حالة دفع موثقة.
5. إذا كان `collected < grandTotal`، يكون سبب النقص مطلوبًا وغير فارغ، ويحفظ في `delivery_collections.notes` وحقل واضح في الطلب؛ لا تُقبل ملاحظة فارغة.
6. التسليم المدفوع مسبقًا لا ينشئ تحصيلًا نقديًا وهميًا ولا يزيد `currentCashOnHand`، لكنه يحدث عداد التسليم مرة واحدة.
7. تكون الإشعارات و`logActivity` و`localStorage` بعد نجاح المعاملة فقط؛ فشلها لا يعيد تنفيذ الأثر المالي.
8. توحيد تعريف `paymentStatus` مع القيم الفعلية، ومنها `partial`، ومراجعة عرض السجل في `delivery/collections.html` مقابل مصدر الحقيقة.
9. مراجعة إنشاء/تحديث المندوب بحيث لا تتباعد `delivery_agents` و`delivery_lookup`، دون تغيير الأدوار أو مصفوفة الصلاحيات.

**الاختبارات المطلوبة:** استلام متزامن، تسليم/تحصيل متكرر، مندوب غير مسند، حالة غير صالحة، تحصيل كامل، تحصيل جزئي بسبب محفوظ، دفع مسبق دون نقد، فشل كتابة مرآة lookup، وإعادة تحميل شاشة التحصيل. لا توجد نتائج لهذه الاختبارات الحية ضمن هذا التدقيق.

**تحديث التنفيذ البرمجي — 2026-12-14 (v18.3):**
- `assets/js/main.js` أصبح v8.6 ويحتوي `processDeliveryOrderTransition` كمسار موحد لاستلام الطلب، والتحصيل النقدي، والتسليم دون نقد، وفشل التسليم.
- المعاملة تقرأ الطلب والمندوب ومرآة `delivery_lookup` وسجل التحصيل الثابت قبل الكتابة، وتتحقق من الإسناد والحالة ونشاط الحساب.
- سجل التحصيل يستخدم معرفًا ثابتًا `delivery_collect_{orderId}`؛ يمنع إنشاء سجل تحصيل ثانٍ عند إعادة المحاولة.
- تحديث الطلب وسجل التحصيل ورصيد المندوب وإحصاءاته ومرآة الدخول يتم داخل Transaction واحدة. تُرسل إشعارات العميل وتُحدّث نسخة الجلسة بعد نجاحها فقط.
- `delivery/home.html` و`delivery/order-details.html` يستخدمان المسار المشترك؛ سبب نقص التحصيل مطلوب ويحفظ في الطلب والسجل.
- `delivery/collections.html` يزامن رصيد المندوب مباشرة من `delivery_agents` ويعرض المتبقي من التحصيل الجزئي.
- `delivery/orders.html` يوضح المتبقي في الطلبات ذات `paymentStatus: partial`.
- `admin/delivery-agents.html` يستخدم Firestore Batch لمزامنة إنشاء/تعديل/تفعيل/حذف سجلات المندوب ومرآة الدخول.

**نتائج التحقق:** اجتازت ملفات `assets/js/main.js` والصفحات الخمس المرتبطة اختبارات JavaScript Syntax ساكنة، واجتازت كتل CSS المضمنة فحص توازن الأقواس. فحوص ساكنة أكدت وجود منع التكرار والتحقق من المندوب وسبب النقص ومسار المعاملة. لم تظهر GitHub Actions أو Status Checks مرتبطة بآخر commit.

**ما لم يُختبر أو يُغلق بعد:** لا يوجد اختبار متصفح حي أو Firestore فعلي، ولا اختبار تزامن مستخدمين حقيقي، ولا تأكيد نشر Firebase. كما أن بقية دورة تصفية عهدة المندوب واعتماد التحصيل الإداري وباقي صفحات Phase 3 المالية/الإدارية تحتاج تدقيقًا مستقلًا. لم تتغير Firebase Rules أو مصفوفة الأدوار والصلاحيات أو الإعدادات المنشورة.

- تظل Phase 3 جزئية حتى تنفيذ اختبارات القبول الحية واستكمال بقية الدورة المالية والإدارية؛ لا تُعلن مكتملة بناءً على Syntax Check فقط.

### 🟢 Phase 7 — Local Server (مستقبلي)
- `local-server/server.js`
- `local-server/public/` (نسخة من الـ site)
- `local-server/setup-wifi.bat` / `.sh`
- `admin/local-server-setup.html`
- `admin/barcode-papers.html`
- `local-home.html`
- `assets/js/local-server-bridge.js`
- `assets/js/local-queue.js`
- تحديث `firestore.rules` (3 collections)

---

## 1️⃣6️⃣ كيفية الاستكمال في محادثة جديدة

**أرسل هذا الملف وقول:**

```
هذا دستور مشروع أولاد شعلان جملة v18.4. اقرأه كاملًا، واعتمد ملحق مطابقة الواقع المالي وصفحات لوحة الإدارة في القسم 0.2.
الحالة: إصلاحات Phase 2 موجودة على main؛ Phase 3 بها تنفيذ أولي لتدفق التوصيل والتحصيل وفحوص Syntax ساكنة، لكن اختبارات Firebase الحية وبقية الدورة المالية والإدارية لم تُغلق بعد. Phase 3.5 وPhase 7 تظلان حسب ترتيب الخطة.
آخر تنفيذ: توحيد انتقالات التوصيل والتحصيل في main.js، ربط صفحات المندوب بالمعاملة المشتركة، تحسين سجل التحصيل، ومزامنة سجلات المندوب.
التالي: اختبارات قبول حية للتوصيل والتحصيل، ثم استكمال بقية Phase 3 المالية والإدارية، ثم المراحل التالية.
لا تغيّر هوية المشروع أو الأدوار والصلاحيات أو Firebase Rules المنشورة دون موافقة منفصلة.
```

**الملفات اللي في الـ repo:**

**مكتملة حديثًا:**
- `cashier/sales.html` v5.0

**مكتملة سابقًا:**
- `CONSTITUTION.md` v18.0
- `firestore.rules` v1.2
- `assets/js/firebase-config.js` v8.4
- `assets/js/main.js` v8.4 (رأس الملف الحالي)
- `assets/js/public.js` v6.0
- `admin/dashboard.html` v1.0
- `admin/branches.html` v1.0
- `admin/transfers.html` v1.0
- `admin/products.html` v3.2
- `admin/customers.html` v2.0
- `admin/bootstrap.html` v1.1
- `customer/home.html` v3.0
- `checkout.html` v5.0
- `store-wholesale.html` v2.0

**سيُنشأ في Phase 3.5:**
- `branch-price-check.html`
- `assets/js/sw.js`
- `assets/js/idb-cache.js`
- `assets/js/product-sync.js`
- `manifest-price-check.json`
- `products-cache.json`

**سيُنشأ في Phase 7:**
- `local-server/` folder (Node.js)
- `admin/local-server-setup.html`
- `admin/barcode-papers.html`
- `local-home.html`
- `assets/js/local-server-bridge.js`
- `assets/js/local-queue.js`

---

## 1️⃣7️⃣ ملاحظات ختامية

1. **الدستور حي** — يُحدَّث بعد كل صفحة/مرحلة
2. **كل صورة** تُرفع عبر `window.uploadImage` (Worker)
3. **كل عملية مالية/مخزون** في Transaction
4. **صفر API keys** في client
5. **`main.js`** = مصدر واحد للدوال
6. **`pageState`** object بدل متغيرات مستقلة
7. **Reserve/Available** = قاعدة صارمة
8. **Total Inventory** = WH + Σ branches
9. **`branchPrice`** = سعر فرع (كاشير فقط)
10. **Offline-First** = Service Worker + IndexedDB + Sync
11. **Auto-clear** في price-check = 10 ثواني
12. **Phase 5** = Rules صارمة (بعد كل الصفحات)
13. **Spark Plan** فقط — بدون Cloud Functions
14. **PWA** = كل صفحة يمكن تثبيتها كتطبيق
15. **🆕 Local Server** = جهاز واحد + WiFi + Barcode-on-Paper
16. **🆕 Firestore = Source of Truth**، Local Server = cache + queue
17. **🆕 Offline Resilience** — Local Server يعمل بدون internet
18. **🆕 QR Tracking** — كل ورقة لها `barcode_papers` entry
19. **🆕 Rate Limiting** — 3 orders/دقيقة per IP
20. **🆕 Data Sensitivity** — `purchasePrice`, `profitMargin` لا تُرسل أبدًا
21. **🆕 Single Device** — لا multi-instance
22. **🆕 Backup يومي** — Firestore + local folder
23. **🆕 Session timeout** — 30 min للـ local sessions
24. **🆕 Order expiry** — 24h في queue
25. **🆕 Max 10 retries** — بعدها تنبيه للكاشير

---

**هذا هو المرجع الرسمي الحالي v18.4 بعد تنفيذ أولي لـ Phase 3 واستكمال برمجي أولي لدورة المالية وصفحات لوحة الإدارة.**
**الإصدار:** 18.4
**آخر تحديث:** 2026-12-14
**الحالة:** Phase 2 أُجريت عليها إصلاحات تكامل؛ Phase 3 بها تنفيذ برمجي أولي واستكمال مالي/إداري جزئي وفحوص Syntax ساكنة، وما زالت اختبارات Firebase الحية وبقية الدورة المالية مطلوبة؛ Phase 3.5 مخطط جزئيًا وPhase 7 مستقبلية
**التالي:** اختبارات قبول حية للتوصيل والتحصيل → إغلاق بقية Phase 3 المالية/الإدارية → المراحل التالية حسب ترتيب الدستور

---

## 📊 ملخص التغييرات من v18.0 (المختصر) → v18.0 (الموسع) → v18.2 → v18.3 → v18.4

| البند | قبل | بعد |
|-------|-----|-----|
| **Phase 7 (Local Server)** | ❌ غير مذكور | ✅ قسم كامل (7.5) + Workflows (K, L, M) |
| **Collections** | 64 | **67** (+3 Phase 7) |
| **قرارات** | 200 | **220** (+20 Phase 7) |
| **قواعد صارمة** | 7 | **12** (+5 Phase 7) |
| **Schemas** | 10 | **13** (+3 Phase 7) |
| **Workflows** | 10 | **13** (+3 Phase 7) |
| **مشاكل حرجة** | N1-N17 | **N1-N23** (+6) |
| **تفاصيل Phase 7** | ❌ | ✅ 6 أقسام كاملة |
| **Phase 3** | تدقيق توصيل/تحصيل | **تنفيذ ذري أولي + idempotency + سجل تحصيل موحد + فحوص Syntax ساكنة** |
| **paymentStatus** | لا يذكر partial | **إضافة partial لمطابقة الاستخدام المرصود** |
| **حجم الدستور** | ~700 سطر | **~2000 سطر + تدقيق وتنفيذ Phase 3** |

## 🎯 الخلاصة النهائية

**الدستور الآن شامل:**
- ✅ كل شيء من v18.0 الأصلي
- ✅ تعديلات Phase 3.5 (Offline Price Check + Redesign)
- ✅ **Phase 7 الكامل** (Local Server + WiFi + Barcode-on-Paper)
- ✅ كل التفاصيل التقنية والتشغيلية
- ✅ جاهز للاستكمال في أي محادثة جديدة

**المسار الفعلي لهذا الملف هو `constitution v18.0 .md`؛ احتُفظ بالاسم الحالي لتجنب إنشاء/إعادة تسمية ملفات خارج النطاق.**

**عند فتح محادثة جديدة، الصق هذا الدستور كاملاً وقل:**
> "هذا دستور المشروع v18.4. اقرأه كاملًا، وراجع ملحق 0.2، ثم أكمل اختبارات القبول الحية وبقية مراحل المشروع دون تغيير الهوية أو الصلاحيات أو Firebase Rules دون موافقة."

**بالتوفيق في الاستكمال! 🚀**


---

## 0.2️⃣ ملحق مطابقة الواقع — إصلاحات المالية ولوحة الإدارة (2026-12-14)

> **هذا الملحق أحدث من قوائم الملفات القديمة الواردة في الأقسام التاريخية.** يثبت ما تم إنشاؤه أو تعديله برمجيًا على `main`، ولا يثبت أن Collections أو صلاحيات Firebase المنشورة تسمح بالتشغيل الحي.

### أ) دورة إبلاغات السداد والمديونية

- `admin/financial-transactions.html` كانت موجودة بالفعل، لكنها لم تكن مرتبطة بكروت الوصول السريع في لوحة التحكم. أُضيف رابطها إلى كروت `super` و`admin_plus` فقط، وفق الصلاحيات الموثقة.
- مسار اعتماد إبلاغ سداد العميل/التاجر أصبح:
  1. إعادة قراءة الإبلاغ والحساب داخل Transaction.
  2. منع اعتماد الإبلاغ أكثر من مرة.
  3. رفض مبلغ أكبر من المديونية الحالية بدل تحويل رصيد العميل إلى قيمة سالبة.
  4. توزيع المبلغ المعتمد على أقدم الفواتير المفتوحة أولًا (حتى 200 فاتورة في المعاملة)، مع تحديث `paid` و`remaining` وحقول `paidAmount` و`remainingAmount` المتوافقة، ومزامنة `paid` و`remaining` و`paymentStatus` في الطلب المرتبط بعد التحقق من تطابق العميل.
  5. تسجيل إيراد في `cashbox` بمعرف ثابت `financial_notification_{reportId}` داخل المعاملة نفسها.
  6. تسجيل المبلغ غير الموزع على فواتير في `unallocatedPaymentAmount` على الإبلاغ، مع خصمه من رصيد العميل.
- إذا كان للعميل رصيد دائن أو لا توجد مديونية كافية، يرفض النظام الاعتماد ويطلب مراجعة كشف الحساب. لا يسمح المسار بإنشاء رصيد دائن من إبلاغ أكبر من المديونية.

### ب) إنشاء الطلب والفاتورة

- `checkout.html` ينشئ مستند `invoices` أوليًا مرتبطًا بالطلب في Transaction نفسها التي تنشئ الطلب وتحجز المخزون.
- الفاتورة الأولية غير مدفوعة، ولا تنشئ حركة إيراد في الصندوق بمجرد إنشاء الطلب.
- يحفظ الطلب `invoiceGenerated` و`invoiceId`، وتُحفظ الفاتورة بحقول التوافق `paid` و`remaining` بالإضافة إلى `paidAmount` و`remainingAmount` لأن صفحات العميل والإدارة تستخدم الحقول القديمة.
- مسار تأكيد النقد في `admin/orders.html` يحدث الفاتورة المرتبطة بدل إنشاء فاتورة مكررة.
- أُنشئت `invoice.html` لعرض الفاتورة وطباعتها، وأصبح رابط `admin/invoices.html` يشير إلى صفحة موجودة.
- صفحات العميل `customer/invoices.html` و`customer/balance.html` تعرض الفواتير والذمة، وتوضح أن السداد المعتمد يوزع على أقدم الفواتير المستحقة.
- مسار تحصيل المندوب في `assets/js/main.js` يزامن قيمة التحصيل مع الطلب والفاتورة ورصيد العميل (ومرآة التاجر عند توفرها) داخل Transaction واحدة، ويحسب المتبقي بعد احتساب أي سداد سابق. النقد المحصل يظل عهدة على المندوب إلى أن تُستكمل دورة التسوية الإدارية؛ لا يُسجل كإيراد صندوق نهائي بمجرد تحصيل المندوب.

### ج) صفحات مالية جديدة

| الصفحة | الوظيفة البرمجية الحالية | الحدود المعروفة |
|---|---|---|
| `admin/cashbox.html` | دفتر حركات الصندوق، ملخص الإيرادات والمصروفات، البحث والتصفية، اعتماد/رفض المصروفات المعلقة بواسطة super/admin_plus | إجراءات اعتماد حركات الكاشير الأخرى غير مفعلة في هذه الصفحة لتجنب تحديث الصندوق دون سجل البيع المقابل |
| `admin/installments.html` | عرض خطط `installment_plans` وتحصيل القسط كاملًا مع تحديث الخطة والطلب والفاتورة والعميل والصندوق في Transaction واحدة | لا ينشئ الخطة؛ إنشاء الخطة يظل من مسار الطلب الإداري الحالي |
| `admin/debts.html` | كشف أرصدة العملاء المدينة والدائنة وربط مراجعة الإبلاغات والفواتير والأقساط | عرض ومتابعة فقط؛ لا يسجل سدادًا مباشرًا من شاشة كشف المديونية |
| `admin/expenses.html` | إضافة مصروف مع مستند `expenses` وحركة صندوق معلقة، ثم مراجعتها من الصندوق | لا يوجد رفع مرفقات في النموذج الحالي |
| `admin/employees.html` | إضافة وعرض وتفعيل/إيقاف سجلات `employees` | لا ينشئ أو يحذف حسابات Firebase Auth |
| `admin/salary-payments.html` | صرف راتب شهري وربطه بحركة مصروف معتمدة في الصندوق، ومنع التكرار لنفس الموظف والشهر | لا يحسب الحوافز والخصومات والسلف تلقائيًا |
| `admin/daily-closes.html` | تجميع الحركات المعتمدة حسب الفرع وتاريخ العمل وحفظ Snapshot للتقفيل | يتطلب مراجعة تشغيلية؛ لا يقفل كتابة الصندوق على مستوى Firebase ولا يمنع حركة لاحقة بتاريخ العمل نفسه |
| `admin/shipping-rates.html` | تعديل مستندات `shipping_rates` الموجودة | لا ينشئ أسعارًا أو مناطق تلقائيًا؛ عند غياب البيانات يلزم مراجعة Bootstrap |
| `admin/returns.html` | سجل قراءة للمرتجعات المنشأة من مسار الطلبات | لا ينشئ مرتجعًا جديدًا؛ الإنشاء يظل في `admin/orders.html` |
| `admin/extract-pdf.html` | استعراض مستندات `cardoona_invoices` وطباعتها إلى PDF من المتصفح | يعتمد على شكل المستندات الموجودة؛ لم يتم التحقق من بيانات حية |
| `admin/settings.html` | مركز روابط لإعدادات النظام المعروفة | لا يكتب إعدادات عامة؛ لا يوجد Schema موحد موثق لإعدادات النظام |

### د) تغطية كروت لوحة السوبر أدمن

- أُنشئت صفحات كانت روابطها موجودة في لوحة التحكم ولم تكن ملفاتها موجودة: الصندوق، كشف المديونيات، الأقساط، المصروفات، الموظفون، المرتبات، المرتجعات، أسعار الشحن، التقفيل اليومي، إعدادات النظام، واستخراج فواتير كرتونة.
- أُنشئت `cashier/home.html` كصفحة توجيه للكاشير، وجرى إصلاح `invoice.html` ومسارات التحويل القديمة للإدارة والعميل والتاجر.
- فحص روابط لوحة التحكم أظهر 45 مرجع رابط و24 مسارًا فريدًا؛ جميع المسارات الفريدة المرتبطة بكروت لوحة الإدارة موجودة في شجرة المستودع وقت الفحص.
- رابط إبلاغات السداد يظهر لـ `super` و`admin_plus` فقط، ولا يظهر في كروت `admin` العادي.

### هـ) الاختبارات والقيود

- اجتازت كتل JavaScript وفحوص توازن أقواس CSS للصفحات التي أُنشئت أو عُدلت في هذه الدفعة.
- لم يتم تنفيذ اختبار متصفح end-to-end، أو اختبار مستخدمين متزامنين، أو اختبار كتابة/قراءة حي على Firebase.
- لم يتم التحقق من إنشاء Collections `expenses` و`employees` و`salary_payments` و`installment_plans` و`daily_closes` و`cardoona_invoices` في Firebase Console.
- لم يتم تعديل `firestore.rules` أو الصلاحيات أو إعدادات Firebase المنشورة.
- يجب اختبار قواعد Firestore الفعلية قبل اعتبار أي صفحة مالية جاهزة للإنتاج؛ اجتياز Syntax لا يثبت صلاحية القراءة والكتابة.
- يلزم استكمال اعتماد حركات مبيعات الكاشير وربطها بسجل البيع، ومراجعة تسويات المندوب، ومراجعة تقفيل اليوم، وتوحيد ترحيل المديونية للفواتير القديمة التي لا تحتوي حقول `paid` و`remaining`.
- الفواتير القديمة التي لا تملك `invoiceId` أو حقول المدفوع والمتبقي قد تحتاج تقرير مصالحة/ترحيل منفصلًا؛ لم تُجرَ أي Migration تلقائية على بيانات Firebase.

**قاعدة الاستكمال:** اعتبر v18.4 المرجع الحالي لحالة التنفيذ البرمجي، مع بقاء اختبارات Firebase الحية ومراجعة البيانات القديمة مطلوبة. لا تغيّر الأدوار أو الصلاحيات أو Firebase Rules المنشورة دون موافقة منفصلة.


---

## 0.3 سجل تأسيس التصميم الموحد وPWA — v18.5

**التاريخ:** 2026-12-14  
**الحالة:** تأسيس بصري وتقني أولي؛ إعادة التصميم الشاملة لكل الصفحات لم تُغلق بعد.

### أ) قواعد الهوية والتصميم المعتمدة
- الحفاظ على ألوان الهوية الحالية: الكحلي `#1a2a4a` والذهبي `#c9a84c` والأبيض والدرجات الرمادية، مع خط Tajawal واتجاه RTL.
- اعتماد طبقة تصميم موحدة تدريجية داخل `assets/css/style.css` بدل استبدال الأنماط القديمة دفعة واحدة.
- الأزرار الثانوية وعناصر التنقل تستخدم خلفيات شفافة وحدودًا خفيفة وتأثير blur محسوبًا؛ أزرار الإجراءات الأساسية تحتفظ بتمييز لوني واضح.
- تحسين أحجام اللمس والتركيز بلوحة المفاتيح وتقليل الحركة عند تفعيل `prefers-reduced-motion`.
- تحسين التخطيطات العامة للهاتف: بطاقات الإحصائيات عمودان، الأقسام متعددة الأعمدة تتحول إلى عمود واحد، الجداول تظل قابلة للتمرير أفقيًا ولا يتم ضغط أعمدتها إلى نص غير مقروء.
- يجب مراجعة CSS الداخلي بكل صفحة؛ طبقة التصميم العامة لا تعني أن كل صفحة أصبحت مكتملة بصريًا.

### ب) الملفات التي تغيرت في تأسيس v18.5
1. `assets/css/style.css` — إضافة Unified Responsive Design Layer v7.0 لتوحيد الزجاج الشفاف والهيدر والبطاقات والحقول والتجاوب.
2. `assets/js/main.js` — رفع الرأس إلى v8.11، وإظهار شعار الهوية داخل شريط الهاتف، وإضافة ربط manifest وتسجيل Service Worker وزر التثبيت عند إتاحة المتصفح لذلك.
3. `manifest.webmanifest` — ملف تعريف التطبيق العربي ونطاق GitHub Pages `/gomla/` ووضع standalone.
4. `sw.js` — Service Worker محدود بغلاف التطبيق والملفات الثابتة. لا يخزن استجابات Firebase أو بيانات المستخدم ولا ينفذ Offline Orders أو IndexedDB Sync.
5. هذا الدستور — توثيق التقدم والقيود.

### ج) القيود التي يجب عدم إخفائها
- لم تُستكمل مراجعة وإعادة تصميم كل صفحة على حدة؛ التنفيذ الحالي هو طبقة تأسيس مشتركة ودفعة أولى، ويجب استكمال مراجعة مجموعات المتجر والإدارة والمالية والكاشير والمندوب والعميل والدخول.
- ملف manifest الحالي يستخدم favicon الحالي بصيغة `sizes:any`. يلزم توفير أيقونات تطبيق أصلية منفصلة بمقاسي 192×192 و512×512 قبل اعتماد جاهزية التثبيت على كل أجهزة Android.
- Service Worker يوفر App Shell fallback للصفحة الرئيسية فقط، ولا يعني أن الطلبات أو المدفوعات أو المخزون تعمل دون اتصال.
- لم يتم إجراء اختبار تثبيت فعلي على Android/iOS أو اختبار Offline Browser أو Lighthouse في هذه الدفعة.
- لا يجوز تعديل Firebase Rules أو الصلاحيات أو دورة العمل تحت مسمى إعادة التصميم.
- يجب عدم تخزين صفحات مالية أو بيانات مستخدمين أو ردود API في Cache Storage.

### د) اختبارات v18.5 المنفذة
- فحص تركيب `assets/js/main.js` و`sw.js` باستخدام JavaScript compile check: ناجح.
- فحص JSON لملف `manifest.webmanifest`: ناجح.
- فحص توازن أقواس `assets/css/style.css`: ناجح.
- فحص تركيب كتل JavaScript المضمنة في 10 صفحات تمثيلية من المتجر والعميل والإدارة والكاشير والمندوب: ناجح، دون أخطاء تركيب في الكتل المفحوصة.
- لا توجد Status Checks أو GitHub Actions Runs ظاهرة للـ commit الأخير؛ ولا يوجد اختبار Browser/E2E حي في هذه الدفعة.

**الاستكمال الإلزامي:** تنفيذ تدقيق بصري ووظيفي لكل صفحات HTML، وإزالة التعارضات المحلية تدريجيًا، وتوحيد الهيدر والتنقل لجميع الأدوار، ثم تجهيز أيقونات PWA الأصلية واختبار التثبيت والعمل دون اتصال دون ادعاء اكتمال Offline Business Workflows.


---

## 0.4 سجل الدفعة الثانية من إعادة التصميم — v18.6

**التاريخ:** 2026-12-14  
**الحالة:** تنفيذ بصري مرحلي لصفحات المتجر والعميل والإدارة والمالية والكاشير والمندوب؛ لم تكتمل مراجعة كل صفحات HTML.

### أ) الصفحات التي تلقت إعادة ترتيب متجاوبة
**المتجر والشراء**
- `store-wholesale.html`
- `store-retail.html`
- `product-details.html`
- `cart.html`
- `checkout.html`

**لوحة الإدارة والمالية**
- `admin/dashboard.html`
- `admin/orders.html`
- `admin/products.html`
- `admin/customers.html`
- `admin/cashbox.html`
- `admin/installments.html`
- `admin/expenses.html`
- `admin/debts.html`
- `admin/salary-payments.html`
- `admin/daily-closes.html`

**العميل والكاشير والمندوب**
- `customer/home.html`
- `cashier/sales.html`
- `cashier/inventory.html`
- `delivery/home.html`
- `delivery/orders.html`
- `delivery/order-details.html`
- `delivery/collections.html`

### ب) طبيعة التحسينات
- المتاجر: إعادة توزيع شبكة المنتجات والتصنيفات على الكمبيوتر والهاتف، ضبط أحجام الصور والعناوين والأسعار، وتحسين مساحة البطاقات.
- تفاصيل المنتج: تخطيط مرن للصور والمعلومات والأسعار والأزرار مع تحسين العرض على الهاتف.
- السلة: تحويل كل منتج إلى بطاقة مقروءة على الهاتف، إخفاء رأس الجدول غير الملائم، وإلغاء تثبيت ملخص السلة على الشاشة الصغيرة.
- Checkout: ترتيب ملخص الطلب والنموذج على الهاتف، تحسين الحقول والنماذج وأزرار التأكيد.
- الإدارة: توزيع مؤشرات الأداء والفلاتر وبطاقات الطلبات والمنتجات والعملاء، وتحسين النوافذ المنبثقة.
- المالية: تحسين بطاقات الإحصاء وأدوات البحث، وتحويل صفوف السجل إلى وحدات قابلة للقراءة على الهاتف حيث تدعم البيانات ذلك.
- العميل: توحيد لوحة العميل مع تدرج الكحلي والذهبي وتحسين الوصول السريع والرصيد.
- الكاشير والمندوب: تحسين أحجام اللمس والبطاقات والإجراءات وتوزيع الشبكات مع الحفاظ على ألوان الدور التشغيلية.

### ج) ملفات إضافية
- `assets/css/style.css` — تحديث رأس إصدار الملف إلى 7.0.
- `assets/js/main.js` — تحسين زر تثبيت PWA بحيث ينتظر ظهور الهيدر الديناميكي عبر MutationObserver إذا وصل حدث التثبيت قبل إنشاء عناصر الهيدر.

### د) الاختبارات المنفذة
- فحص JavaScript المضمن في 22 صفحة: جميع الكتل التي فُحصت اجتازت `new Function()` دون أخطاء تركيب.
- فحص توازن أقواس CSS المضمن في الصفحات الـ22: ناجح.
- التأكد من وجود viewport meta في الصفحات الـ22: ناجح.
- لا توجد اختبارات Browser visual regression أو أجهزة فعلية أو Firebase E2E في هذه الدفعة.
- لم تتغير قواعد Firebase أو الصلاحيات أو دورة العمل أو منطق الطلبات والمخزون.

### هـ) نقاط تدقيق لازمة قبل إغلاق إعادة التصميم
- يجب مواصلة فحص كل صفحة HTML المتبقية في المستودع؛ هذه الدفعة لا تعني أن كل المشروع أصبح متجاوبًا بالكامل.
- يجب تدقيق الصفحات المالية الجديدة التي تحتوي سجلات أو جداول؛ بعض تنسيقات الجداول تعتمد على وجود `data-label` في الخلايا حتى تعرض تسميات مناسبة على الهاتف.
- يجب مراجعة تداخل الأنماط القديمة ذات `!important` مع طبقات v7.x.
- يلزم اختبار فعلي عند عروض 360 و390 و430 و768 و1024 و1440 بكسل.
- يلزم توفير أيقونات PWA أصلية 192 و512 بكسل واختبار التثبيت على Android/iOS. لا تُعتبر PWA مكتملة بسبب وجود manifest وservice worker فقط.

**الدفعة التالية:** تدقيق بقية صفحات الدخول والحسابات والصفحات المشتركة والتقارير والبحث والتصنيفات والعلامات التجارية وصفحات الإعدادات، ثم تنفيذ مراجعة روابط كل الصفحات وتوحيد الهيدر/السايدبار والتنقل على جميعها.


---

## 0.5 سجل توسيع إعادة التصميم — v18.7

**التاريخ:** 2026-12-14  
**الحالة:** تم المرور على 78 صفحة HTML فعلية بالمستودع وإضافة/تأكيد تحسينات responsive page-level؛ لا يعني ذلك إجراء اختبار بصري حي لكل صفحة.

### أ) نطاق المرور
- عدد ملفات HTML في المستودع: 81.
- مكونات HTML الجزئية المشتركة: 3 ملفات داخل `assets/components/` (header/sidebar/footer)، وتستفيد من نظام التنسيق المشترك.
- صفحات HTML الفعلية: 78 صفحة؛ تم المرور عليها جميعًا وإضافة أو ضبط طبقات عرض متجاوبة بحسب نوع الصفحة.
- أضيفت معالجة خاصة لصفحة النسخ الاحتياطي التي كانت تفتقد viewport meta ورابط CSS المشترك.
- أضيف رابط CSS المشترك لصفحة الملف الشخصي الإداري التي كانت تعتمد على CSS داخلي فقط.

### ب) مجموعات الصفحات التي تمت مراجعتها
- المتجر والمنتجات والسلة والشراء: الجملة، القطاعي، تفاصيل المنتج، السلة، Checkout، التصنيفات، منتجات التصنيف، منتجات البراند، العروض والخصومات، المفضلة.
- الصفحات العامة: الرئيسية، من نحن، الأسئلة الشائعة، دليل التسجيل، السياسات، الشروط، الدعم، تتبع الطلب، نجاح الطلب، الفاتورة والإشعارات.
- العميل والتاجر: الصفحة الرئيسية، الرصيد، الفواتير، الطلبات، الملف الشخصي، تسجيل الدخول والتسجيل.
- الكاشير: الصفحة الرئيسية، تسجيل الدخول، نقطة البيع والمخزون.
- المندوب: الصفحة الرئيسية، الطلبات، تفاصيل الطلب، التحصيلات، الطلبات المتاحة، الملف الشخصي وتسجيل الدخول.
- الإدارة: لوحة التحكم، الطلبات، المنتجات، العملاء، الفروع، مخزون الفروع، التحويلات، المندوبون، الموظفون، المحتوى، التسجيلات، الدعم، النسخ الاحتياطي، الإعدادات، والصفحات المالية والتقارير.

### ج) تحسينات إضافية في هذه الدفعة
- إضافة تنسيقات خاصة لشاشات الهاتف على صفحات التحويلات وإدارة الفروع والمخزون والمندوبين والتقارير والطلبات والتسجيلات.
- تحويل بعض الجداول المالية إلى سجلات قابلة للتمرير أو بطاقات ذات تسميات على الهاتف حسب بنية الصفحة.
- تحسين نوافذ الحوارات لتلائم ارتفاع الشاشة مع تمرير داخلي.
- تحسين صفحات تسجيل الدخول والنماذج الطويلة لتقليل التكبير التلقائي على الهاتف عبر أحجام خط مناسبة.
- الحفاظ على تمييز ألوان التشغيل للمندوب والكاشير مع اتساق المسافات والحواف والظلال.

### د) اختبارات v18.7
- فُحصت كتل JavaScript المضمنة في الصفحات المعدلة على دفعات؛ لم تظهر أخطاء تركيب في الصفحات التي شملها الفحص.
- فُحص توازن أقواس CSS المضمن في الصفحات المفحوصة؛ ناجح.
- تحقق وجود viewport meta في الصفحات المفحوصة، وأضيف إلى صفحة النسخ الاحتياطي.
- فحوص التركيب لا تكشف أخطاء التصميم المرئي أو سلوك CSS في المتصفح.
- لم يتم تشغيل Browser visual regression أو Playwright أو Lighthouse أو اختبار أجهزة فعلية.
- لم تتغير عمليات Firestore أو الصلاحيات أو Firebase Rules أو تدفقات العمل.

### هـ) نقاط ما قبل اعتماد الشكل النهائي
1. تشغيل كل صفحة على متصفح حقيقي بمقاسات 360 و390 و430 و768 و1024 و1440 بكسل، ومراجعة التمرير الأفقي والقص والتراكب.
2. مراجعة العناصر التي تحمل `!important` في CSS الداخلي؛ قد تتغلب على الطبقات الجديدة.
3. فحص دلالات الأزرار والروابط والتنقل بلوحة المفاتيح وقارئ الشاشة.
4. اختبار تثبيت PWA على Android وiOS، وتوفير أيقونات أصلية 192×192 و512×512.
5. اختبار Service Worker في بيئة النشر الفعلية والتأكد من عدم تخزين صفحات المستخدم أو ردود Firebase.
6. إعادة فحص الصفحات بعد تحميل بيانات Firestore؛ فبعض البطاقات والجداول تُنشأ ديناميكيًا وقد يختلف شكلها عن HTML الأولي.

**الحالة:** اكتملت دفعة التهيئة والتنسيق المتجاوب على ملفات صفحات HTML؛ الاعتماد النهائي يحتاج مراجعة مرئية واختبارات متصفح فعلية.


---

## 📱 سجل تحديث v18.8 — Mobile App Experience Refinement

**التاريخ:** 2026-12-14  
**النسخة البرمجية:** `assets/css/style.css` v7.1  
**Commit:** `c606496cff90fce6931d81acbc6db369f6074581`

### نطاق التنفيذ
- إضافة طبقة CSS مخصصة للشاشات حتى 768px، مع ضبط إضافي حتى 420px، دون تغيير قواعد تخطيط الكمبيوتر خارج هذه الاستعلامات.
- تقليل الارتفاعات والحشوات والمساحات الرأسية للعناوين والبطاقات ولوحات الإحصاء.
- تصغير الأزرار الثانوية وأزرار البطاقات مع الحفاظ على مساحة لمس عملية، وتوحيد الحواف والتباعد.
- ضبط صور بطاقات المنتجات ومساحاتها لتكون أكثر إحكامًا، مع الحفاظ على تناسب الصور وعدم قصها.
- تحسين شريط الهاتف العلوي والسفلي والتبويبات، ومراعاة مناطق الأمان في الأجهزة الحديثة.
- تقليل كثافة النماذج والجداول وتحسين تمرير الجداول داخل الحاويات بدل تمديد الصفحة.
- تحسين النوافذ المنبثقة ومراعاة تفضيل تقليل الحركة.
- الإبقاء على ألوان وهوية الكحلي والذهبي والطبقة الزجاجية الهادئة للأزرار الثانوية.

### حدود التغيير والتحقق
- التغيير في هذه الدفعة محصور في ملف CSS المشترك؛ لا تغيير في JavaScript أو البيانات أو Firebase أو الأدوار والصلاحيات أو دورة العمل.
- قواعد التحسين الجديدة محصورة داخل `@media (max-width: 768px)` و`@media (max-width: 420px)`، وبالتالي لا تستهدف عرض الكمبيوتر.
- اجتاز الملف فحص توازن الأقواس بعد التحديث.
- هذه مراجعة برمجية للأنماط وليست اختبارًا بصريًا على أجهزة فعلية أو Browser automation. ما زالت هناك حاجة لمراجعة المقاسات 360 و390 و420 و768 بكسل، والتحقق من أي أنماط inline أو `!important` خاصة بالصفحات قد تتقدم على الطبقة العامة.


---

## 📱 سجل تحديث v18.9 — App-like Mobile Experience

**التاريخ:** 2026-12-14  
**الملفات:** `assets/css/style.css` v7.2، `assets/js/main.js` v8.12، `admin/products.html` v3.3

### الهوية وتجربة الهاتف
- إعادة ترتيب الهيدر الذي يتم توليده من `main.js`: شعار الموقع أقصى اليمين في اتجاه RTL، ثم البحث، ثم الإشعارات والسلة وأدوات الحساب.
- تصغير اسم العلامة التجارية في الهيدر وتقليل حجم الأيقونة مع المحافظة على وضوحها.
- إضافة طبقة بصرية زجاجية/ضبابية موحدة لشريط التطبيق وأزراره الثانوية، مع درجات الكحلي والذهبي المعتمدة.
- تعميم تحسينات المسافات والبطاقات والنوافذ المنبثقة على الشاشات الصغيرة من خلال CSS المشترك، دون تعديل تخطيط الكمبيوتر في قواعد الموبايل الجديدة.
- إضافة نظام نافذة منبثقة موحد للهاتف: رأس ثابت، محتوى داخلي قابل للتمرير، وأزرار إجراءات واضحة مع مراعاة Safe Area.

### الإشعارات
- فصل حاوية إشعارات الهاتف عن حاوية الكمبيوتر لتجنب محاولة فتح عنصر غير ظاهر في نسخة الهاتف.
- توحيد رسم قائمة الإشعارات والعداد، وإضافة رأس واضح وزر إغلاق، وتحسين التباين والتمرير.
- الحفاظ على مجموعات البيانات وآلية قراءة الإشعار الحالية؛ لم تتغير صلاحيات الوصول أو مصادر الإشعارات.
- ترميز النصوص المعروضة من بيانات الإشعارات قبل إدراجها في الواجهة.

### إدارة المنتجات
- إضافة حقل فعلي لإدخال رابط صورة المنتج مع زر معاينة، بجانب اختيار الصورة من الجهاز.
- توحيد مساحة الصورة وأزرار الإجراءات وبطاقات المنتجات والفلاتر في عرض الهاتف.
- تحسين نافذة إضافة/تعديل المنتج على الهاتف بحيث يكون التمرير داخل محتوى النافذة وتظل أزرار الحفظ والإلغاء ظاهرة.
- دعم الرفع الحالي ما زال يستخدم `window.uploadImage` كما كان؛ لم يتم تغيير خدمة الرفع أو قواعد التخزين.

### حدود التغيير والتحقق
- لم تتغير قواعد Firebase أو البيانات أو الأدوار أو الصلاحيات أو دورة العمل.
- لم تُنشأ ملفات JavaScript أو CSS جديدة؛ التعديلات في الملفات المشتركة والقائمة.
- اجتاز ملف CSS فحص توازن الأقواس بعد الإضافات.
- تم التحقق من وجود حقل رابط الصورة في نموذجي المنتج (super والنسخة المحدودة)، ومن وجود حاوية إشعارات منفصلة للهاتف.
- لم يُجرَ اختبار بصري فعلي على Browser أو أجهزة هاتف، ولم يُنفذ اختبار Firebase حي. يلزم فحص 360/390/430/768px ونافذة الطلبات على أجهزة فعلية، وكذلك تجربة رفع صورة ورابط صورة من لوحة المنتجات.


---

## 📱 سجل تحديث v19.0 — إعادة تصميم شاملة على دفعات + ضبط ظهور متجر الجملة

**التاريخ:** 2026-12-14  
**الحالة:** بدء تنفيذ إعادة تصميم واجهات المشروع بالكامل على دفعات؛ هذه النسخة توثق الدفعة الأولى ولا تعني اكتمال جميع الصفحات.

### أ) ضبط إتاحة متجر الجملة في الواجهة
- إزالة رابط متجر الجملة الثابت من الصفحة الرئيسية؛ أصبح كارت المتجر يُنشأ ديناميكيًا فقط بعد التحقق من الدور.
- الأدوار التي تظهر لها بطاقة الجملة في الصفحة الرئيسية هي: التاجر، السوبر أدمن، الأدمن بلص، الأدمن، والكاشير؛ وهي قائمة السماح المطابقة للحماية الحالية في صفحة المتجر.
- الزائر والعميل القطاعي لا يظهر لهما كارت متجر الجملة أو رابطه في الصفحة الرئيسية.
- إزالة اختصار متجر الجملة من واجهة السلة المشتركة.
- الإبقاء على روابط الجملة داخل القوائم المخصصة للأدوار المصرح لها فقط.
- تمت مراجعة حماية `store-wholesale.html` والتأكد من وجود تحويل للزائر والدور غير المصرح به. لم يتم تعديل قواعد Firebase أو تعريفات الصلاحيات.

### ب) الصفحات التي تلقت تحسينات واجهة في هذه الدفعة
**الصفحة الرئيسية والمتجر والشراء**
- `index.html`
- `store-retail.html`
- `product-details.html`
- `cart.html`
- `checkout.html`
- `categories.html`
- `offers.html`

**لوحات الأدوار والتشغيل**
- `customer/home.html`
- `trader/home.html`
- `cashier/home.html`
- `cashier/sales.html`
- `delivery/home.html`
- `delivery/orders.html`

**الإدارة والمالية**
- `admin/dashboard.html`
- `admin/orders.html`
- `admin/customers.html`
- `admin/cashbox.html`

**الملف المشترك**
- `assets/js/main.js` أصبح v8.13، مع helper مركزي `canAccessWholesaleStore()` ودالة `renderHomeStoreCards()` لعرض بطاقة الجملة للأدوار المصرح لها فقط.

### ج) طبيعة التحسينات
- تطوير الصفحة الرئيسية لتكون retail-first للزوار والعملاء القطاعيين، مع إبقاء بطاقة الجملة مشروطة بالدور بدل ظهورها للجميع.
- تحسين بطاقات المنتجات والتصنيفات والعروض، ومساحات الصور والأسعار، وتدرج الهيرو.
- تحسين تخطيط تفاصيل المنتج والسلة وإتمام الطلب، مع وضوح أعلى لملخص الطلب وأزرار الإجراء.
- تحسين لوحات العميل والتاجر ومؤشرات الأداء والوصول السريع.
- تحسين واجهة نقطة البيع ومساحات اللمس والبطاقات والنوافذ.
- تحسين لوحات المندوب والطلبات وبطاقات الإجراءات.
- تحسين بطاقات لوحة الإدارة والطلبات والعملاء ودفتر الصندوق.
- التغييرات في هذه الدفعة بصرية/عرضية؛ لم يتم تغيير منطق الطلبات أو المخزون أو التحصيلات.

### د) التحقق المنفذ
- اجتاز `assets/js/main.js` فحص تركيب JavaScript باستخدام `new Function()`.
- اجتازت كتل JavaScript المضمنة في الصفحات المعدلة فحص التركيب.
- اجتازت كتل CSS المضمنة فحص توازن الأقواس.
- تأكد خلو HTML الثابت في `index.html` و`cart.html` من رابط مباشر إلى متجر الجملة.
- لم يتم إجراء اختبار متصفح مرئي أو Playwright أو Lighthouse أو Firebase حي؛ لا تُعد هذه الدفعة اعتمادًا نهائيًا للتصميم.

### هـ) الاستكمال الإلزامي
- الاستمرار على جميع صفحات HTML المتبقية، بما فيها بقية صفحات الإدارة والمالية والموظفين والفروع والمخزون والمرتجعات والتقارير والإعدادات، وصفحات حسابات العملاء والتجار والدخول والتسجيل، وبقية صفحات الكاشير والمندوب والسياسات والصفحات العامة.
- مراجعة كل رابط يُنشأ ديناميكيًا للتأكد من مطابقته للدور، مع إبقاء الحماية الفعلية للصفحة وعدم الاكتفاء بإخفاء الرابط.
- اختبار مرئي فعلي عند عروض 360 و390 و430 و768 و1024 و1440 بكسل قبل إعلان اكتمال المشروع.
- عدم تغيير Firebase Rules أو صلاحيات الأدوار أو دورة العمل إلا بطلب وموافقة منفصلين.


### و) استكمال نطاق إعادة التصميم ضمن v19.0
- تم توسيع الدفعة من الصفحات الأساسية إلى بقية مجموعات المشروع، مع المرور على صفحات المتجرين والكتالوج والشراء، جميع صفحات الإدارة والمالية الموجودة، صفحات العميل والتاجر، الكاشير، المندوب، وصفحات الموقع العامة والسياسات والدعم والدخول والتسجيل.
- تم استكمال تخصيص `store-wholesale.html` و`admin/sections-manager.html`، وتحسين صفحات العملاء المالية والطلبات والملفات الشخصية، وإدارة الفروع والموظفين والمخزون والنسخ الاحتياطي والإعدادات والتذاكر.
- أصبح `assets/css/style.css` بالإصدار 7.3، وأضاف طبقة موحدة للأسطح والبطاقات والأزرار والحقول والنوافذ، مع احترام reduced-motion. وأضيفت طبقات page-level حسب وظيفة كل صفحة، بدل الاعتماد على قواعد الهاتف العامة فقط.
- الصفحات التي تمت مراجعتها بصريًا عبر CSS/HTML تشمل كل مجموعات الصفحات الفعلية المعروفة في المستودع؛ لا يعني ذلك أن جميع الصفحات اجتازت اختبار متصفح حي.
- فحوص JavaScript المضمن في الصفحات التي شملتها دفعات الفحص اجتازت `new Function()`، وفحوص توازن CSS المضمن نجحت. كما اجتاز `assets/js/main.js` فحص التركيب، و`assets/css/style.css` فحص توازن الأقواس.
- ما زالت هناك روابط تنقل إلى ملفات غير موجودة في المستودع وقت الفحص: `admin/financial-reports.html` و`cashier/purchases.html` و`cashier/barcode-scanner.html`. يجب إما إنشاء الصفحات المطلوبة بعد تحديد نطاقها الوظيفي أو تعديل الروابط إلى صفحات موجودة؛ لا تُعتبر هذه الروابط صفحات منفذة.
- لم يتم إجراء Browser visual regression أو Playwright أو Lighthouse أو اختبار على أجهزة فعلية أو Firebase حي. يلزم هذا الاختبار قبل إعلان الاعتماد النهائي.

### ز) فحص صلاحية ظهور متجر الجملة بعد اكتمال الدفعة
- تم اختبار helper الخاص بإظهار بطاقة متجر الجملة على الأدوار: guest وretail وwholesale وadmin وadmin_plus وsuper وcashier وdelivery.
- النتيجة: لا تظهر البطاقة للزائر أو العميل القطاعي أو المندوب؛ وتظهر للتاجر والأدوار الإدارية والكاشير، بما يطابق قائمة السماح الموجودة في حماية صفحة المتجر.
- تم تأكيد عدم وجود رابط ثابت لمتجر الجملة داخل `index.html` و`cart.html`؛ وتظل روابط الأدوار المصرح لها داخل القوائم الخاصة بها فقط.

### ح) الحفاظ على نسخة الكمبيوتر
- بعد مراجعة قيد التصميم السابق، تم حصر طبقات التحسين البصرية الجديدة المضافة في هذه الدفعة داخل استعلامات `max-width: 768px`؛ وأعيد تنظيم CSS الصفحة الرئيسية بحيث تبقى قواعد الكمبيوتر الأساسية كما كانت، بينما تعمل تحسينات بطاقة المتجر على الهاتف فقط.
- استثناء ذلك هو إخفاء/إظهار روابط متجر الجملة حسب الدور، لأنه شرط صلاحيات وظهور مطلوب على كل أحجام الشاشات وليس تغييرًا في تخطيط الكمبيوتر.
