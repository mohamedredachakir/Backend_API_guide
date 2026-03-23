# 📘 Laravel API Documentation — Darija Docs Project

> **Prompt complet pour créer une documentation site web pour développeurs juniors**
> Style: éducatif, en darija marocaine, inspiré de Tadrajt-Laravel

---

## 🎯 Vue d'ensemble du projet

Un site web de documentation interactif et pédagogique destiné aux développeurs juniors marocains qui veulent apprendre à créer une **API Backend avec Laravel from scratch**. La documentation est rédigée entièrement en **darija marocaine** (avec les mots techniques en anglais/français expliqués clairement), avec un style visuel inspiré d'une interface académique/école de code.

---

## 🎨 Design & Style

### Palette de couleurs
```
--color-bg-deep:     #05131a   → background principal (très sombre, bleu marine profond)
--color-bg-dark:     #0d1e2a   → sidebar, cards sombres
--color-bg-mid:      #223442   → éléments secondaires, hover states
--color-text-muted:  #98a5a9   → texte secondaire, descriptions
--color-text-light:  #ccd0cf   → texte principal
--color-accent:      #2dd4bf   → accent teal (liens, highlights, boutons actifs)
--color-accent-2:    #f59e0b   → accent amber (warnings, badges importants)
--color-success:     #22c55e   → code valid, success states
--color-border:      #223442   → bordures subtiles
```

### Typographie
- **Display/Titres** : `IBM Plex Mono` ou `JetBrains Mono` → donne un feeling terminal/code
- **Corps de texte** : `Cairo` ou `Tajawal` → parfait pour le texte arabe/darija en Latin
- **Code blocks** : `Fira Code` avec ligatures activées

### Aesthetic Direction
- **Dark academic meets developer terminal** : sombre, structuré, sérieux mais approchable
- Pas de dégradés violets génériques — on reste dans les bleus marine profonds avec accents teal
- Sidebar fixe avec navigation hiérarchique
- Code syntax highlighting avec thème custom aligné sur la palette
- Animations subtiles : fade-in au scroll, highlight actif dans la sidebar
- Badges colorés pour les niveaux (مبتدئ / متوسط / متقدم)
- Terminal-style pour les démos Postman et commandes Artisan

---

## 🗂️ Structure du site (Pages & Sections)

```
/                          → Landing page (intro du cours)
/intro                     → شنو هي API؟ — Introduction générale
/setup                     → تهيئة المشروع — Setup Laravel
/structure                 → بنية المشروع — Architecture API
/routing                   → الـ Routes ديال API
/controllers               → الـ Controllers
/models-migrations         → Models & Migrations
/requests-responses        → Requests & Responses
/auth-sanctum              → الـ Authentication مع Sanctum
/middleware                → الـ Middleware & Security
/queues                    → نظام الـ Queues
/events-listeners          → Events & Listeners
/testing-pest              → الـ Tests مع Pest
/swagger-docs              → توثيق API مع Swagger
/postman-demo              → ديمو مع Postman
/glossary                  → قاموس المصطلحات التقنية
```

---

## 📚 Contenu de chaque section (en darija)

---

### 1. 🏠 Landing Page — الصفحة الرئيسية

**Contenu:**
- عنوان كبير: `"تعلم تبني API بـ Laravel من الصفر"`
- وصف قصير بالدارجة عن محتوى الدوكيومنتيشن
- زر CTA: `"بدا نتعلم ←"`
- Grid ديال المواضيع مع أيقونات
- Badge: `"مكتوب بالدارجة المغربية"`

---

### 2. 📖 شنو هي API؟ — Introduction

**مصطلحات تقنية مشروحة:**
- **API** (Application Programming Interface) → هي واجهة كتخلي برامج مختلفة يتواصلو مع بعضهم
- **REST** (Representational State Transfer) → ستايل معين لبناء APIs
- **HTTP Methods** → الطرق اللي كنستعملو باش نتواصلو مع السيرفر
  - `GET` → جيب معطيات
  - `POST` → ضيف معطيات جديدة
  - `PUT/PATCH` → عدل معطيات
  - `DELETE` → حذف معطيات
- **Endpoint** → عنوان URL معين فالـ API
- **Request** → الطلب اللي كيبعثو الـ Client للسيرفر
- **Response** → الجواب اللي كيرجع من السيرفر
- **JSON** (JavaScript Object Notation) → فورما كنستعملو لتبادل المعطيات
- **Status Code** → رقم كيبين نتيجة الطلب (200, 201, 400, 401, 404, 500...)
- **Client** → التطبيق اللي كيبعث الطلبات (frontend, mobile app...)
- **Server** → السيرفر اللي كيعالج الطلبات ويرجع الجواب

**مثال عملي بالدارجة:**
```
مثلاً عندك تطبيق ديال الطلبات:
- Frontend React كيقول: "عطيني ليستا ديال المنتجات"
- API Laravel كتقول: "واخا، هاهي"
- كترجع JSON فيها كل المنتجات
```

---

### 3. ⚙️ تهيئة المشروع — Setup Laravel API

**المصطلحات:**
- **Composer** → مدير الباكيجات ديال PHP
- **Artisan** → أداة command line ديال Laravel
- **`.env`** → ملف الإعدادات السرية (environment variables)
- **Migration** → ملف يصف بنية جدول فقاعدة البيانات

**الخطوات (بالدارجة + commands):**

```bash
# 1. خلق مشروع جديد
composer create-project laravel/laravel my-api

# 2. دخل للمجلد
cd my-api

# 3. شغل السيرفر
php artisan serve

# 4. هيئ قاعدة البيانات فـ .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=my_api_db
DB_USERNAME=root
DB_PASSWORD=
```

---

### 4. 🏗️ بنية المشروع — Architecture API Laravel

**المجلدات المهمة:**
```
app/
├── Http/
│   ├── Controllers/     → المنطق ديال كل endpoint
│   ├── Middleware/      → فلاتر الطلبات
│   └── Requests/        → validation ديال البيانات
├── Models/              → نماذج قاعدة البيانات
├── Events/              → الأحداث
├── Listeners/           → المستمعون للأحداث
├── Jobs/                → المهام للـ Queue
routes/
├── api.php              → كل routes ديال API
database/
├── migrations/          → بنية الجداول
└── seeders/             → بيانات تجريبية
```

**مصطلحات معمارية:**
- **MVC** (Model-View-Controller) → نمط معماري كيفصل المسؤوليات
- **Repository Pattern** → طبقة إضافية بين Controller و Model
- **Service Layer** → كلاس كيحتوي منطق الأعمال المعقد
- **Dependency Injection** → تقنية لتمرير الكلاسات عوض خلقها يدوياً

---

### 5. 🛣️ الـ Routes ديال API

**المصطلحات:**
- **Route** → عنوان URL مرتبط بـ action معينة
- **Route Group** → مجموعة routes بنفس الخصائص (prefix, middleware)
- **Route Parameter** → قيمة متغيرة فالـ URL مثل `/users/{id}`
- **Named Route** → route عندها اسم باش تقدر تستعملها في الكود

```php
// routes/api.php

// Routes عامة — بلا authentication
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Routes محمية — محتاجة authentication
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/profile', [UserController::class, 'profile']);
    Route::apiResource('/products', ProductController::class);
});
```

**HTTP Status Codes المهمة:**
| Code | المعنى | متى كنستعملو |
|------|--------|-------------|
| `200` | OK | الطلب نجح |
| `201` | Created | تم إنشاء مورد جديد |
| `204` | No Content | تم الحذف بنجاح |
| `400` | Bad Request | البيانات المرسلة غلطة |
| `401` | Unauthorized | محتاج تسجل دخول |
| `403` | Forbidden | مسموحلكش |
| `404` | Not Found | ماكاينش |
| `422` | Unprocessable Entity | validation فشل |
| `500` | Server Error | مشكل فالسيرفر |

---

### 6. 🔐 الـ Authentication مع Sanctum

**مصطلحات:**
- **Authentication** → التحقق من هوية المستخدم (شكون هو)
- **Authorization** → التحقق من صلاحيات المستخدم (شنو يقدر يدير)
- **Token** → مفتاح سري كيتعطى للمستخدم بعد تسجيل الدخول
- **Bearer Token** → نوع من Authentication كيتبعت فـ Header
- **Sanctum** → باكيج Laravel للـ Authentication ديال APIs

**التثبيت:**
```bash
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

**مثال كامل:**
```php
// AuthController.php
class AuthController extends Controller
{
    // تسجيل الدخول
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json([
                'message' => 'البيانات غلطة'
            ], 401);
        }

        $token = $request->user()->createToken('api-token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'user' => $request->user()
        ]);
    }

    // تسجيل الخروج
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'خرجت بنجاح']);
    }
}
```

---

### 7. 🛡️ أمان الـ Endpoints — Security

**مصطلحات:**
- **Middleware** → كود كيشغل قبل أو بعد الـ Request
- **CORS** (Cross-Origin Resource Sharing) → سياسة للسماح لدومينات معينة بالوصول
- **Rate Limiting** → تحديد عدد الطلبات في وقت معين (لمنع الـ spam)
- **Validation** → التحقق من صحة البيانات المدخلة
- **Sanitization** → تنظيف البيانات قبل حفظها
- **SQL Injection** → هجوم يحاول يدخل SQL خبيث في البيانات
- **XSS** (Cross-Site Scripting) → هجوم يدخل JavaScript خبيث

**أمثلة:**
```php
// Rate Limiting فـ routes/api.php
Route::middleware(['throttle:60,1'])->group(function () {
    // 60 طلب في الدقيقة الواحدة
});

// Form Request Validation
class StoreProductRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'الاسم مطلوب',
            'price.required' => 'الثمن مطلوب',
        ];
    }
}
```

---

### 8. 📬 نظام الـ Queues

**مصطلحات:**
- **Queue** → طابور مهام تتنفذ في الخلفية
- **Job** → مهمة واحدة في الطابور
- **Worker** → عملية تشغل المهام من الطابور
- **Driver** → محرك الـ Queue (database, redis, sqs...)
- **Dispatch** → إرسال مهمة للطابور
- **Failed Jobs** → المهام اللي فشلت فالتنفيذ
- **Horizon** → داشبورد لمراقبة الـ Queues مع Redis

**متى كنستعملو الـ Queues؟**
- إرسال إيميلات
- معالجة صور
- إرسال notifications
- أي عملية تاخذ وقت طويل

```bash
# إنشاء Job
php artisan make:job SendWelcomeEmail

# شغل الـ Worker
php artisan queue:work
```

```php
// Job ديال إرسال إيميل
class SendWelcomeEmail implements ShouldQueue
{
    public function __construct(public User $user) {}

    public function handle(): void
    {
        Mail::to($this->user->email)
            ->send(new WelcomeMail($this->user));
    }
}

// Dispatch المهمة
SendWelcomeEmail::dispatch($user);
```

---

### 9. 📡 Events & Listeners

**مصطلحات:**
- **Event** → حدث وقع في التطبيق (مثلاً: مستخدم سجل)
- **Listener** → كود يتشغل لما يوقع الحدث
- **Observer** → نمط مراقبة تغييرات الـ Model
- **Broadcasting** → إرسال Events للـ Frontend في الوقت الفعلي

```php
// Event
class UserRegistered
{
    public function __construct(public User $user) {}
}

// Listener
class SendRegistrationEmail
{
    public function handle(UserRegistered $event): void
    {
        // ابعث إيميل ترحيب
        Mail::to($event->user->email)->send(new WelcomeMail());
    }
}

// في الـ Controller
event(new UserRegistered($user));
```

---

### 10. 🧪 الـ Tests مع Pest

**مصطلحات:**
- **Unit Test** → اختبار وحدة صغيرة من الكود
- **Feature Test** → اختبار feature كاملة (endpoint مثلاً)
- **Assertion** → تحقق من نتيجة معينة
- **Mock** → محاكاة لـ class أو service
- **TDD** (Test Driven Development) → كتبتي التست قبل الكود

```bash
# تثبيت Pest
composer require pestphp/pest --dev
php artisan pest:install

# تشغيل التستات
php artisan test
```

```php
// اختبار endpoint تسجيل الدخول
it('يقدر يسجل دخول بمعطيات صحيحة', function () {
    $user = User::factory()->create([
        'password' => Hash::make('password123')
    ]);

    $response = $this->postJson('/api/login', [
        'email' => $user->email,
        'password' => 'password123'
    ]);

    $response->assertStatus(200)
             ->assertJsonStructure(['token', 'user']);
});

it('يرفض تسجيل الدخول بكلمة سر غلطة', function () {
    $user = User::factory()->create();

    $response = $this->postJson('/api/login', [
        'email' => $user->email,
        'password' => 'wrong_password'
    ]);

    $response->assertStatus(401);
});
```

---

### 11. 📄 توثيق API مع Swagger

**مصطلحات:**
- **Swagger / OpenAPI** → معيار لتوثيق APIs
- **Swagger UI** → واجهة تفاعلية لاستعراض وتجربة API
- **Schema** → وصف بنية البيانات
- **Annotation** → تعليقات في الكود لتوليد التوثيق تلقائياً
- **L5-Swagger** → باكيج Laravel لدعم Swagger

```bash
composer require darkaonline/l5-swagger
php artisan vendor:publish --provider="L5Swagger\L5SwaggerServiceProvider"
php artisan l5-swagger:generate
```

```php
/**
 * @OA\Post(
 *     path="/api/login",
 *     summary="تسجيل الدخول",
 *     tags={"Authentication"},
 *     @OA\RequestBody(
 *         @OA\JsonContent(
 *             required={"email","password"},
 *             @OA\Property(property="email", type="string"),
 *             @OA\Property(property="password", type="string")
 *         )
 *     ),
 *     @OA\Response(response=200, description="تم تسجيل الدخول بنجاح"),
 *     @OA\Response(response=401, description="بيانات خاطئة")
 * )
 */
```

---

### 12. 🚀 ديمو مع Postman

**مصطلحات:**
- **Postman** → أداة لاختبار APIs
- **Collection** → مجموعة منظمة من الطلبات
- **Environment** → مجموعة متغيرات (مثلاً: URL البيس)
- **Headers** → معلومات إضافية مع الطلب
- **Body** → البيانات المرسلة مع الطلب
- **Authorization** → إعداد الـ Authentication في Postman

**خطوات استعمال Postman:**
1. خلق Collection جديدة: `My Laravel API`
2. إعداد Environment variable: `base_url = http://localhost:8000/api`
3. إضافة طلب Login → احفظ الـ Token في المتغيرات
4. استعمل الـ Token في باقي الطلبات

---

## 📖 قاموس المصطلحات التقنية الكاملة

| المصطلح | التعريف بالدارجة |
|---------|-----------------|
| **API** | واجهة تخلي تطبيقات تتواصل مع بعضها |
| **REST** | ستايل معماري لبناء APIs |
| **HTTP** | بروتوكول نقل البيانات على الويب |
| **Endpoint** | عنوان URL معين في API |
| **Request** | الطلب المرسل للسيرفر |
| **Response** | الجواب الراجع من السيرفر |
| **JSON** | فورما لتبادل البيانات |
| **Token** | مفتاح سري للتحقق من الهوية |
| **Middleware** | كود يشتغل قبل معالجة الطلب |
| **Migration** | ملف لإنشاء أو تعديل جدول في القاعدة |
| **Seeder** | كود لملء القاعدة ببيانات تجريبية |
| **Eloquent** | ORM ديال Laravel للتعامل مع القاعدة |
| **Route** | ربط URL بـ Controller action |
| **Controller** | كلاس يحتوي منطق الـ Endpoint |
| **Model** | كلاس يمثل جدول في القاعدة |
| **Validation** | التحقق من صحة البيانات المدخلة |
| **Sanctum** | باكيج Authentication ديال Laravel |
| **Queue** | طابور مهام تتنفذ في الخلفية |
| **Job** | مهمة واحدة في الطابور |
| **Event** | حدث وقع في التطبيق |
| **Listener** | كود يشتغل عند وقوع الحدث |
| **Test** | كود يتحقق من صحة كود آخر |
| **Swagger** | أداة توثيق APIs |
| **Postman** | أداة اختبار APIs |
| **CORS** | سياسة للتحكم في الوصول عبر المصادر |
| **Rate Limiting** | تحديد عدد الطلبات في وقت معين |
| **Pagination** | تقسيم النتائج لصفحات |
| **Factory** | كلاس لإنشاء بيانات وهمية للتست |
| **Artisan** | CLI ديال Laravel |
| **Composer** | مدير الباكيجات ديال PHP |
| **Redis** | قاعدة بيانات في الذاكرة للـ Cache/Queue |
| **ORM** | Object Relational Mapper — تحويل جداول لكلاسات |
| **CRUD** | Create, Read, Update, Delete |
| **MVC** | Model-View-Controller — نمط معماري |
| **Bearer Token** | نوع Token يُرسل في Header |
| **Payload** | البيانات المحتواة في Request/Response |

---

## 🛠️ Stack التقني

| الأداة | الاستخدام |
|--------|----------|
| **Laravel 11** | PHP Framework للـ Backend |
| **Sanctum** | API Authentication |
| **Pest** | Testing Framework |
| **L5-Swagger** | API Documentation |
| **Postman** | API Testing & Demo |
| **MySQL** | قاعدة البيانات |
| **Redis** (اختياري) | Queue Driver / Cache |

---

## 🖥️ Architecture du site web (Frontend Documentation)

```
/
├── index.html              → Landing page
├── assets/
│   ├── css/
│   │   ├── main.css        → Variables, reset, base
│   │   ├── sidebar.css     → Navigation latérale
│   │   ├── content.css     → Styles du contenu
│   │   └── code.css        → Syntax highlighting
│   ├── js/
│   │   ├── navigation.js   → Active state sidebar
│   │   ├── search.js       → Recherche dans la doc
│   │   └── highlight.js    → Code highlighting
│   └── fonts/
├── pages/
│   ├── intro.html
│   ├── setup.html
│   ├── structure.html
│   ├── auth-sanctum.html
│   ├── queues.html
│   ├── events.html
│   ├── testing.html
│   ├── swagger.html
│   ├── postman.html
│   └── glossary.html
└── components/
    ├── sidebar.html        → Navigation component
    ├── header.html         → Top bar
    └── footer.html
```

---

## 🧩 Composants UI Clés

### Sidebar Navigation
- Logo + nom du cours en haut
- Sections collapsibles avec icônes
- Highlight de la page active
- Badge de progression (اختياري)
- Sticky sur desktop, drawer sur mobile

### Code Blocks
- Syntax highlighting avec thème custom sombre
- Bouton "Copy" en haut à droite
- Badge du langage (PHP, bash, JSON...)
- Numérotation des lignes

### Callout Boxes
- 🔵 **ملاحظة** → معلومة إضافية
- 🟡 **تحذير** → شيء مهم تعرفه
- 🟢 **نصيحة** → best practice
- 🔴 **خطأ شائع** → غلطة شايعة

### Glossary Cards
- بطاقة لكل مصطلح
- Search/Filter بالاسم
- Badge للتصنيف (Security, Architecture, Laravel...)

### Progress Indicator
- شريط في أعلى الصفحة يبين وين وصلت في القراءة

---

## 📋 Checklist du projet

### Phase 1 — Structure & Design
- [ ] إعداد ملفات HTML/CSS/JS الأساسية
- [ ] تطبيق نظام الألوان والخطوط
- [ ] بناء Sidebar التنقل
- [ ] تصميم Landing Page

### Phase 2 — Contenu
- [ ] كتابة محتوى كل section بالدارجة
- [ ] إضافة أمثلة الكود لكل قسم
- [ ] بناء قاموس المصطلحات
- [ ] إضافة الـ Callout boxes

### Phase 3 — Interactivité
- [ ] تفعيل Syntax Highlighting
- [ ] إضافة Copy button للكود
- [ ] بناء Search functionality
- [ ] تحسين للموبايل (Responsive)

### Phase 4 — Polish
- [ ] Animations subtiles
- [ ] Scroll progress indicator
- [ ] Dark/Light mode (اختياري)
- [ ] SEO basics

---

## 🎓 الجمهور المستهدف

- مطورون مبتدئون يعرفو PHP الأساسي
- خريجو bootcamps ومدارس برمجة
- مطورو Frontend يريدون تعلم Backend
- أي شخص مغربي يريد يتعلم Laravel API بلغته الدارجة

---

## 💡 ملاحظات مهمة للتطوير

1. **الدارجة أولاً**: كل شرح بالدارجة، المصطلحات التقنية تبقى بالإنجليزية
2. **أمثلة عملية**: كل concept معاه مثال كود حقيقي يشتغل
3. **Progressive Disclosure**: من البسيط للمعقد في كل section
4. **Mobile-First**: الكثير من المتعلمين يقرأو من الهاتف
5. **Copy-Paste Ready**: كل الأمثلة جاهزة للاستعمال المباشر

---

