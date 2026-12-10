# NTA CBT Pro — Cloud-Synced Android App (`cbttest`)

Ye Android App directly aapke live GitHub Pages CBT site se synced hai:
**`https://sinecos0011-stack.github.io/cbttest/`**

## Features
- **Live Cloud Sync:** Jab bhi aap `sinecos0011-stack.github.io/cbttest/` update karoge, Android app automatically latest version load kar lega — APK dubara install karne ki zaroorat nahi!
- **Smart Offline Support:** Internet na hone par cached cloud version open hota hai (same `localStorage` saved tests ke saath), aur first-time offline hone par built-in fallback copy open karne ka option milta hai.
- **Native Exports & Print:** `.json` file picker, `blob:`/`data:` file downloads directly to Android `Downloads`, aur `window.print()` automatically native Android A4 Print / Save PDF dialog open karta hai.

## APK Kaise Build Karein? (GitHub Actions — ~2 mins)
1. Is zip ko unzip karke ek GitHub repository mein upload/push karo (ya apne `cbttest` repo ke andar ek alag branch/repo mein rakho).
2. Repo ke **Actions** tab mein jao — **Build NTA CBT Pro Cloud-Sync APK** workflow automatically `app-debug.apk` bana dega.
3. **Artifacts** se `NTA-JEE-CBT-CloudSync-APK` download karke phone mein install kar lo!
