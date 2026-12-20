# My AI — المساعد الذكي العربي

نسخة أولية موسعة تشمل واجهة عربية داكنة، تسجيل حسابات، جلسات دخول، حفظ المحادثات في SQLite، وإرفاق الصور وملفات TXT وMD.

## التشغيل
1. استخدم Node.js 18 أو أحدث.
2. نفّذ `npm install`.
3. انسخ `.env.example` إلى `.env`.
4. أضف مفتاح API وسراً قوياً للجلسة داخل `.env`.
5. نفّذ `npm start` وافتح `http://localhost:3000`.

## إعداد البيئة
```env
OPENAI_API_KEY=ضع_مفتاحك_هنا
OPENAI_MODEL=gpt-4o
SESSION_SECRET=سر_عشوائي_طويل
PORT=3000
```

لا ترفع ملف `.env` إلى GitHub ولا تضع مفتاح API في الواجهة الأمامية. الصور ترسل إلى النموذج المختار إذا كان يدعم الصور؛ وملفات TXT وMD تُقرأ كنص. PDF غير مدعوم في هذه النسخة.

## قبل النشر العام
هذه نسخة MVP وليست جاهزة للإنتاج دون مراجعة أمنية. استخدم HTTPS، وسراً قوياً للجلسات، وحدود معدل للطلبات وتسجيل الدخول، وحماية CSRF، وسياسة خصوصية، ونسخاً احتياطية. أضف تخزين جلسات وقاعدة بيانات مُدارة عند التوسع. استخدام API قد يترتب عليه رسوم مستقلة.


## النشر على DigitalOcean App Platform

المستودع يحتوي على GitHub Actions workflow في `.github/workflows/deploy.yml` لإطلاق نشر جديد بعد كل push إلى `main` (وكذلك يدوياً من تبويب Actions).

1. أنشئ التطبيق أولاً من هذا المستودع في DigitalOcean App Platform، واختر الفرع `main`.
2. في GitHub افتح **Settings → Secrets and variables → Actions → New repository secret**.
3. أضف السر بالاسم `DIGITALOCEAN_ACCESS_TOKEN` وضع فيه DigitalOcean Personal Access Token بصلاحيات App Platform اللازمة للنشر. لا تضع الرمز في ملفات المشروع أو المحادثات.
4. في DigitalOcean، ضمن متغيرات بيئة خدمة الويب، أضف:
   - `OPENAI_API_KEY` = مفتاح OpenAI API (Encrypted / Secret)
   - `OPENAI_MODEL` = `gpt-4o`
   - `SESSION_SECRET` = قيمة عشوائية طويلة وفريدة
   - `NODE_ENV` = `production`
   - `PORT` = `3000` إذا ضبطت HTTP Port للخدمة على `3000`
5. اضبط Build Command على `npm install` وRun Command على `npm start`، واجعل HTTP Port يطابق `3000`.
6. احفظ الإعدادات وأنشئ التطبيق. بعد ذلك ستنفذ عمليات النشر تلقائياً من GitHub Actions.

**تنبيه تخزين مهم:** التطبيق الحالي يستخدم SQLite لبيانات الحسابات والمحادثات والجلسات، ومجلداً محلياً مؤقتاً للملفات. DigitalOcean App Platform لا يوفر قرصاً دائماً للحاوية؛ لذلك قد تفقد الحسابات والمحادثات والجلسات عند إعادة النشر أو استبدال الحاوية. لا تستخدمه كخدمة إنتاجية حقيقية قبل نقل قاعدة البيانات والجلسات إلى تخزين مُدار دائم (مثل DigitalOcean Managed PostgreSQL) ونقل الملفات إلى Object Storage مثل Spaces. 
