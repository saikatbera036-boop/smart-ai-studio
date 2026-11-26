SMART AI STUDIO V15 — WEB + ANDROID PREPARATION

এই প্যাকেজে:
- public/index.html : V15 ওয়েব অ্যাপ
- manifest.webmanifest + sw.js + icon.svg : PWA install support
- server.js : server-side image generation endpoint
- helmet + rate limit : basic security headers and request throttling
- render.yaml : deployment blueprint sample
- capacitor.config.json : Android wrapper preparation
- PRIVACY_POLICY_BN.md / TERMS_BN.md : publication drafts

LOCAL TEST (কম্পিউটার/সার্ভার):
1. Node.js 20 বা তার পরের সংস্করণ ইনস্টল থাকতে হবে।
2. এই ফোল্ডারে terminal খুলে: npm install
3. OPENAI_API_KEY server host-এর secret/environment settings-এ যোগ করতে হবে।
4. npm start
5. http://localhost:3000 খুলে পরীক্ষা করো।
6. /api/health খুলে {"ok":true,...} এলে backend চলছে।

DEPLOY:
- Git repository-তে এই ফোল্ডারের ফাইলগুলো upload করো।
- Node web service হিসেবে deploy করো; Render Blueprint-এর render.yaml একটি নমুনা।
- Host-এর Environment/Secrets-এ OPENAI_API_KEY যোগ করো; key কখনো index.html, Git বা ZIP-এ লিখবে না।
- HTTPS, domain, generation quota/budget alert, moderation, access controls ও privacy notice যাচাই করে তারপর public করো।
- AI Image models ব্যবহারের জন্য provider account/organization verification লাগতে পারে এবং প্রতিটি generation-এ খরচ হতে পারে।

ANDROID:
- এখনই Android APK/AAB তৈরি করা হয়নি।
- PWA: HTTPS-এ deploy করার পর Android Chrome-এ সাইট খুলে browser menu > Install app / Add to Home screen ব্যবহার করে test করা যায়।
- Native Android wrapper বানাতে: npm install @capacitor/core @capacitor/cli @capacitor/android
  npx cap add android
  npx cap sync android
  npx cap open android
- Android Studio দিয়ে build, test, app signing, store listing ও policy review দরকার। Play Store প্রকাশনা সম্পন্ন হয়নি।

প্রকাশের আগে করণীয়:
[ ] নিজের/প্রতিষ্ঠানের নাম ও support email বসানো
[ ] Privacy Policy বাস্তব data flow অনুযায়ী সংশোধন
[ ] Terms পর্যালোচনা
[ ] HTTPS ও নিজস্ব domain
[ ] API key secret হিসেবে সেট
[ ] ব্যয় সীমা, rate limit, abuse protection ও moderation
[ ] বিভিন্ন Android ফোনে পরীক্ষা
[ ] app icon, screenshots, store description
[ ] Play Console-এর বর্তমান বয়স, account ও testing requirements যাচাই
[ ] প্রাপ্তবয়স্ক অভিভাবক/প্রকাশকের সহায়তায় অ্যাকাউন্ট ও পেমেন্ট সংক্রান্ত কাজ

এই প্যাকেজ একটি deployable starter; এটি নিজে থেকে live website, production-secure service বা Play Store app প্রকাশ করে না।
