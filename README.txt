NTA JEE (Main) CBT Engine v2.2 — Installable PWA Package
========================================================

Included files:
- index.html         : Main CBT Engine app (linked to manifest.json & sw.js)
- manifest.json      : Web App Manifest for Chrome / Edge / Android / iOS install
- sw.js              : Offline Service Worker (caches app + KaTeX + SmilesDrawer)
- icons/icon-192.png : 192x192 App Icon
- icons/icon-512.png : 512x512 App Icon

HOW TO INSTALL AS AN APP IN 30 SECONDS
--------------------------------------
Option A — Free Permanent HTTPS Link (Recommended, works on Phone + Laptop):
  1. Unzip this folder.
  2. Go to https://app.netlify.com/drop (or upload to GitHub Pages / Vercel).
  3. Drag and drop the unzipped folder.
  4. Open your new HTTPS URL in Chrome, Edge, or Safari:
     - Chrome / Edge / Android: Click the "Install App" button in the top bar (or the address bar install icon).
     - iPhone / iPad Safari: Tap Share -> "Add to Home Screen".

Option B — Localhost on Your PC/Laptop (No Hosting Needed):
  1. Unzip this folder and open a terminal inside it.
  2. Run: python3 -m http.server 8080
  3. Open http://localhost:8080 in Chrome or Edge.
  4. Click "Install App" in the top header!
