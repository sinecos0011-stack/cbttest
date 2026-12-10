# NTA JEE (Main) CBT Engine v2.2 — Native Android App Project

Is folder mein complete Android Studio / Gradle project hai jisme aapka **NTA JEE (Main) CBT Engine v2.2** (`app/src/main/assets/www/index.html`) native Android WebView, JSON file picker, Downloads export bridge (`.md`, `.json`), aur A4 PDF Print support ke saath packaged hai.

## APK Kaise Banayein? (2 Easy Options)

### Option 1: Bina Android Studio ke Free Cloud Build (GitHub Actions — ~2 mins)
1. Is zip ko unzip karo aur ek naya GitHub repository bana kar saari files (including `.github/workflows/build-apk.yml`) upload/push kar do.
2. GitHub repo ke **Actions** tab mein jao — **Build NTA CBT Pro Android APK** workflow automatically run hoga.
3. Complete hone ke baad **Artifacts** section se **`NTA-JEE-CBT-Pro-v2.2-APK`** download karo, unzip karo, aur `app-debug.apk` apne Android phone mein install kar lo!

### Option 2: Android Studio se Local Build
1. Is unzipped folder ko **Android Studio** mein **Open** karo.
2. Gradle sync complete hone ke baad menu se **Build > Build Bundle(s) / APK(s) > Build APK(s)** click karo.
3. Generated `app-debug.apk` ko phone mein transfer karke install kar lo.
