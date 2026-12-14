/* إعدادات مشتركة لصفحات مشروع ربط الشواهد بالسجلات
   (evidence-link.html و approval-request.html و hardcopy.html و output.html و indicator.html)

   1) ETEC_STATUS_URL: رابط تطبيق الويب لـ Apps Script (ينتهي بـ /exec). يوضع مرة واحدة هنا.
   2) ETEC_VISIT_DATE: موعد زيارة التقويم الخارجي بصيغة السنة-الشهر-اليوم، مثل "2026-12-20" (اختياري).
      حين يُحدَّد يظهر في لوحة المتابعة سطر «على المسار / متأخر» ويُحسب الخط الزمني في طلب الموافقة.
   3) ETEC_PLAN_WEEKS: مدد المراحل الخمس بالأسابيع.
   4) ETEC_PHASE1: المرحلة السابقة (جمع الشواهد وإتمام التقويم الذاتي): نسبتها وتاريخ قياسها (من لوحة 2026-2027).
   5) ETEC_EVIDENCE_REF_URL: «مرجع الشواهد المؤمَّنة» (درايف مكتب الإشراف والتطوير). يخدم تغذية تقرير الشواهد البصرية فقط.
   6) ETEC_OFFICIAL_CENTER_URL: صفحة المركز الوطني للتقويم والتميز المدرسي (تميز).
  10) ETEC_SHORT_LINKS: روابط مختصرة تحلّ محل الطويلة في رسائل البريد. المفتاح الرابط الطويل كاملاً والقيمة الرابط المختصر.
       مثال:  "https://.../evidence-link.html?team=1": "https://tinyurl.com/xxxx"   (انظر قائمة الروابط في الحزمة الخاصة).
  13) ETEC_SHORT_BASE: أساس الروابط المختصرة المستضافة على نطاقك (صفحات تحويل في مجلد s). الافتراضي https://fcoodee.github.io/s/ ؛ وللمجلد داخل مستودع المشروع: .../etec_daralforsan-portal2026-2027/s/ ؛ و"" لتعطيلها.
  12) ETEC_SHORT_LINKS: روابط مختصرة مثبّتة (الرابط الكامل ← المختصر) تُستعمل في رسائل البريد قبل أي اتصال بخدمة الاختصار.
       تُملأ تلقائياً بزر «نسخ الروابط المختصرة لتثبيتها» في نافذة الرسالة أو بأداة make_short_links.js، ثم يُرفع هذا الملف.
  11) ETEC_LEGAL_POLICY: ظهور التنويه القانوني: first = عدد النقرات الأولى التي يظهر فيها دائماً، ثم highMinutes (روابط Drive والملفات والأدوات المقفلة والبريد) و mediumMinutes (صفحات المراجع والتحليل)
       و lowMinutes (التنقل العادي؛ 0 = لا يظهر). ولا يظهر أصلاً في جلسة عمل مصرح بها.
  10) ETEC_SHORTENER: "isgd" لاختصار الروابط تلقائياً في رسائل البريد (خدمة خارجية)، و"" لتعطيله.
  15) ETEC_DOC_ALIASES / ETEC_DOC_STAGE_SCOPED / ETEC_DOC_REFS: كتالوج الوثائق المشتركة (لوحة evidence-link).
       ETEC_DOC_ALIASES: اسم متقارب ← الاسم الرسمي، يُدمجان في وثيقة واحدة. لا يُضاف شيء هنا إلا بقرار منظّم المشروع (مثال: "سجل البرامج والأنشطة": "سجل الأنشطة والبرامج").
       ETEC_DOC_STAGE_SCOPED: أسماء رسمية لوثائق خاصة بكل مرحلة (الافتراضي: كل الوثائق «للمدرسة كلها»).
       ETEC_DOC_REFS: إحالة اختيارية لكل مؤشر تبيّن ما يخصه من الوثيقة، المفتاح «رمز المؤشر|الاسم الرسمي» (مثال: "1-2-1-1|سجل التوجيه والإرشاد": "الصفحات 3-7: برنامج الولاء"). لا تدخل في النسبة.
  14) ETEC_STAGES: مراحل قسم الدبلوما في صفحة الاختيار (stages.html). لكل مرحلة: id والاسم (بلا صفوف) وopen (true = تُفتح لكل المستخدمين) وurl (لوحة المرحلة) وwipUrl (مساحة الإعداد لمدير النظام).
       لفتح مرحلة لاحقاً: غيّر open إلى true وحدّد url لوحتها، دون تعديل أي صفحة.
   9) ETEC_SITE_BASE: العنوان الأساسي للموقع المنشور، تُبنى منه الروابط داخل رسائل البريد.
   8) ETEC_RIGHTS_OWNER: صاحب الحقوق الذي يظهر في مربع الحوار القانوني (مثل: «مدارس دار الفرسان الأهلية»). اتركه فارغاً حتى يُحدَّد قانونياً.
   7) ETEC_PROJECT_ORGANIZER: اسم منظّم المشروع (مهندس بيانات النظام) الذي يظهر في صفحة التسليم المطبوعة. */
window.ETEC_STATUS_URL = "https://script.google.com/macros/s/AKfycbwSbMOfVD2N0168mu9ETA00sPT1DgsY7gIKue2FoDmnamBV7aQoyKqE8t1JNiGNZYys1w/exec";
window.ETEC_VISIT_DATE = "";
window.ETEC_PLAN_WEEKS = [1, 2, 5, 2, 1];
window.ETEC_PHASE1 = { pct: 99, atClose: 76, date: "2026-09-20", pending: 2, pendingNote: "1-4-1-1 (الموارد البشرية) و1-4-1-3 (الإدارة المالية)" };
window.ETEC_EVIDENCE_REF_URL = "https://drive.google.com/drive/folders/19eBfs6wK7rZvje81ANWFTl_ORLAqK3v6?usp=sharing";
window.ETEC_OFFICIAL_CENTER_URL = "https://etec.gov.sa/ar/centers/ncsee";
window.ETEC_PROJECT_ORGANIZER = "";
window.ETEC_RIGHTS_OWNER = "";
window.ETEC_SITE_BASE = "https://fcoodee.github.io/etec_daralforsan-portal2026-2027/";
window.ETEC_SHORT_LINKS = {};
window.ETEC_SHORTENER = "isgd";
window.ETEC_LEGAL_POLICY = { first: 3, highMinutes: 20, mediumMinutes: 1440, lowMinutes: 0 };
/* v8.10.11 — مرجع الهيئة (reference.html) وتحليل الأدوات في evidence-link.html:
   ETEC_DOMAIN_RESULTS: نتائج المجالات الفعلية من تقرير التقويم الذاتي على منصة تميز (نسب مئوية حقيقية فقط)، مثل {1:78,2:82,3:70,4:91}.
      تبقى null حتى يصدر التقرير؛ وما دامت null لا يُحسب أي «حالة اعتماد متوقعة» ولا يُدخل رقم تجريبي. لا تُملأ بنسب «جاهزية الوثائق».
   ETEC_TOOLS_STATUS: حالة جاهزية أدوات التقويم الذاتي، تُحدَّث يدوياً من المنصة. القيم: null (لم يُسجَّل) أو {done:عدد,total:عدد,note:"..."}.
      المفاتيح: team (فريق التقويم)، surveyTeacher، surveyLearner، surveyFamily، obsClass (الملاحظات الصفية)، obsEnv، interviews، docs.
   (إخفاء شعار الهيئة من الترويسات: المفتاح showEtecLogo في portal-meta.js — يعمل في كل الصفحات.) */
window.ETEC_DOMAIN_RESULTS = null;
window.ETEC_TOOLS_STATUS = { team: null, surveyTeacher: null, surveyLearner: null, surveyFamily: null, obsClass: null, obsEnv: null, interviews: null, docs: null };
/* v10.8.66 (قرار FD، 23 نوفمبر 2026): true = اللوحة مفتوحة لدور «لوحة نحو التميز» عبر صفحة اختيار المرحلة. (النص التالي يصف القيمة false سابقاً) — لوحة نحو التميز (dashboard.html): false (قرار مدير المشروع 20 نوفمبر 2026، مؤقت) = اللوحة مقفلة لمدير النظام وحده وبطاقتها في الهبوط معطّلة؛ true = مفتوحة من الهبوط للزائر للاستعراض فقط، وتبقى صفحات العمل وأزرارها لمدير النظام وحده. */
/* v10.8.46: هذا العلم نفسه يتحكم بصفحات العرض الثلاث (dashboard / indicators / reference): true = تُفتح لدور «لوحة نحو التميز» (استعراض فقط، أزرار العمل مخفية)، ويختفي زر «معاينة لوحة التميز (مؤقت)» من قائمة إدارة. sources.html وreport.html تبقيان لمدير النظام وحده. */
window.ETEC_DASH_PUBLIC = false; /* v10.8.144 (طلب FD، 14 ديسمبر 2026): أُغلق مسار الزائر مؤقتًا مع رسالة التواصل مع مهندس بيانات النظام؛ لإعادة الفتح: true. (السابق) v10.8.95 (قرار FD، 24 نوفمبر 2026): أُعيد فتح المسار؛ كان قفلًا مؤقتًا منذ v10.8.86 لمسار «لوحة نحو التميز» من صفحة الهبوط. لإعادة الفتح: true */
window.ETEC_STAGES = [
  { id: "primary",      name: "الابتدائي", open: true,  url: "dashboard.html" },
  { id: "intermediate", name: "المتوسط",   open: false, wipUrl: "stage-wip.html?s=intermediate" },
  { id: "secondary",    name: "الثانوي",   open: false, wipUrl: "stage-wip.html?s=secondary" }
];
window.ETEC_DOC_ALIASES = {};
window.ETEC_DOC_STAGE_SCOPED = [];
window.ETEC_DOC_REFS = {};
// SHORT-LINKS-BEGIN
window.ETEC_SHORT_LINKS = {};
// SHORT-LINKS-END
/* أساس «التقدّم الرسمي» (v10.3.6، قرار مدير المشروع): "mixed" = ينطلق المؤشر من 50% بإنشاء سجلاته كلها، ثم يرتفع 25% بجاهزية السجلات (جاهزة ÷ إجمالي سجلات المؤشر) و25% بجاهزية تقرير الشواهد؛ "uploaded" = الجاهزة فقط (50% سجلات + 50% تقرير)؛ "created" = المنشأة فقط. */
window.ETEC_PROGRESS_BASIS = "mixed";
/* عدد صور تقرير الشواهد البصرية لاعتباره «مربوطاً»: قرار FD (22 نوفمبر) باتباع القاعدة 19 (4–6 صور) فالحد الأدنى 4. */
window.ETEC_REPORT_TARGET = 4;
