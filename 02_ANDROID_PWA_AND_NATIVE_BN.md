# Android-এ ব্যবহার ও অ্যাপ তৈরির পথ

## দ্রুততম: PWA ইনস্টল
1. আগে ওয়েবসাইট HTTPS-এ deploy করতে হবে।
2. Android Chrome-এ hosted website খোলো।
3. Chrome menu (⋮) → Install app / Add to Home screen নির্বাচন করো।
4. ফোনে icon থেকে খুলে বিভিন্ন screen size-এ পরীক্ষা করো।

এটি Play Store-এ প্রকাশিত native app নয়; এটি website install করার সুবিধা।

## Native Android wrapper (কম্পিউটার দরকার)
প্রজেক্ট root-এ terminal চালাও:
```bash
npm install
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync android
npx cap open android
```
Android Studio-তে project খুলে:
- package/application ID নিজের বৈধ publisher identity অনুযায়ী নির্ধারণ
- app name ও icon পরীক্ষা
- release build এবং signing configuration
- বাস্তব Android device-এ পরীক্ষা
- Play Console-এর বর্তমান target API, testing, privacy ও account requirements মেনে submission

এই ZIP-এ compiled APK বা AAB নেই। Android Studio build, signing এবং Play Store review আলাদা কাজ।
