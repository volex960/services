# قالب شركة خدمات — الأفق للخدمات المتكاملة
**VIZORA · Services Company Template (Arabic, RTL)**

قالب موقع شركة خدمات كامل بالعربية: ست صفحات تعريفية، لوحة تشغيل، وبوابة عميل — بلا أي مكتبة خارجية، وبسرعة تحميل أقل من ثانية.

A complete Arabic (RTL) services-company template: six public pages, an operations dashboard, and a client portal, with zero external dependencies.

| | |
| --- | --- |
| **معاينة مباشرة / Live preview** | https://volex960.github.io/services/ |
| **ديمو تفاعلي / Interactive demo** | https://volex960.github.io/services/demo/ |
| **لوحة الإدارة / Admin dashboard** | https://volex960.github.io/services/admin/ |
| **بوابة المستخدم / User portal** | https://volex960.github.io/services/portal/ |
| **دليل التركيب** | [`INSTALL-ar.md`](INSTALL-ar.md) |
| **الترخيص** | VIZORA Commercial License v1.0 — [`LICENSE.md`](LICENSE.md) |

## بيانات دخول الديمو
| الدور | البريد | كلمة المرور |
| --- | --- | --- |
| مدير التشغيل | `admin@demo.com` | `demo1234` |
| عميل | `client@demo.com` | `demo1234` |

الديمو يعمل في المتصفح فقط، ببيانات وهمية، ولا يحتاج خادمًا.

---

## ما يوجد داخل القالب

1. **الصفحة الرئيسية** — واجهة داكنة، أرقام متحركة، ست خدمات، خطوات العمل، لماذا نحن، مشروعات، باقات، آراء، أسئلة، ودعوة لطلب عرض سعر.
2. **خدماتنا** — شرح تفصيلي لكل خدمة من الست، وجدول زمن الاستجابة حسب نوع البلاغ.
3. **مشروعاتنا** — ستة مشروعات بأرقام نتائج، مع تصفية حسب نوع الموقع.
4. **من نحن** — القصة، القيم، وفريق التشغيل.
5. **الباقات والأسعار** — ثلاث باقات، جدول مقارنة كامل، وأسئلة عن السعر.
6. **تواصل معنا** — بيانات التواصل، خط الطوارئ، مكان الخريطة، ونموذج طلب زيارة.
7. **لوحة التشغيل** (`/admin/`) — نظرة عامة، البلاغات (بحث وتصفية وإضافة)، المواقع، الفواتير.
8. **بوابة العميل** (`/portal/`) — البلاغات، الفواتير، والتقارير الشهرية.
9. **صفحة الديمو** (`/demo/`) — دخول بضغطة واحدة إلى اللوحتين.

## الملفات

```
index.html  services.html  projects.html  about.html  pricing.html  contact.html
admin/index.html      لوحة التشغيل (ديمو)
portal/index.html     بوابة العميل (ديمو)
demo/index.html       صفحة الدخول للديمو
assets/css/style.css  تصميم الموقع
assets/css/dash.css   تصميم اللوحات
assets/js/main.js     حركة الموقع والنماذج
assets/js/dash.js     منطق اللوحات (جلسة، بحث، إضافة، رسم بياني)
assets/img/           صور القالب + الأيقونة
INSTALL-ar.md         دليل التركيب خطوة بخطوة
LICENSE.md            الترخيص
```

## التقنية
HTML5 · CSS3 (متغيّرات، Grid، Flexbox) · JavaScript خالص (ES5 آمن للمتصفحات القديمة). **لا** jQuery، **لا** Bootstrap، **لا** خطوط أو أيقونات خارجية. الأيقونات SVG مضمّنة، والخطوط من نظام الزائر، فتفتح الصفحة فورًا حتى على شبكة ضعيفة.

## التخصيص في دقيقة
- الألوان: أول ٢٠ سطرًا في `assets/css/style.css` (`--navy` الأساسي، `--accent` البرتقالي، `--bg` الخلفية).
- النصوص: مباشرة في ملفات HTML.
- الصور: استبدل ما في `assets/img/` بنفس الأسماء (`hero.jpg` ١٥٠٠ عرضًا، `work.jpg`، `tech.jpg`، `city.jpg`).
- نموذج طلب العرض: راجع «ربط النموذج» في `INSTALL-ar.md`.

## ما لا يفعله القالب
- لا يشمل خادمًا أو قاعدة بيانات: اللوحات واجهات ديمو ببيانات في المتصفح.
- نماذج الطلب تتحقق من البيانات وتعرض رسالة نجاح، ولا ترسل بريدًا حتى تربطها بخدمة.
- لا يشمل بوابة دفع؛ زر السداد في بوابة العميل توضيحي.

## الترخيص
الاستخدام بموجب **VIZORA Commercial License v1.0** (ترخيص VIZORA التجاري، الإصدار ١٫٠) — النص الكامل في [`LICENSE.md`](LICENSE.md). للباقة الكاملة (تعديل واستخدام في أعمال العملاء) تواصل معنا.

## الدعم
لا يتضمن الشراء فترة دعم. لأي سؤال قبل الشراء، أو لأي دعم لاحق يُتفق عليه كتابةً: إيميل volex131@gmail.com.

---

### English summary
Six-page Arabic RTL services-company website (home, services, projects, about, pricing, contact) plus an operations dashboard and a client portal, written in plain HTML/CSS/JS with no frameworks, no external fonts and no icon libraries. Demo logins are on `/demo/`. Install steps are in `INSTALL-ar.md` (Arabic). Licensed under the VIZORA commercial licence.
