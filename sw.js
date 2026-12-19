const prefix='jee-cbt:'+self.registration.scope+':';
const key=prefix+'2.3.1';
const assets=[
  "./",
  "./index.html",
  "./app.js",
  "./config.js",
  "./manifest.json",
  "./vendor/katex.min.js",
  "./vendor/mhchem.min.js",
  "./vendor/katex.min.css",
  "./vendor/smiles-drawer.min.js",
  "./vendor/auto-render.min.js",
  "./vendor/tailwind.js",
  "./vendor/fonts/KaTeX_Math-Italic.woff2",
  "./vendor/fonts/KaTeX_Main-Italic.woff2",
  "./vendor/fonts/KaTeX_Size1-Regular.woff2",
  "./vendor/fonts/KaTeX_Main-Bold.woff2",
  "./vendor/fonts/KaTeX_SansSerif-Bold.woff2",
  "./vendor/fonts/KaTeX_Size2-Regular.woff2",
  "./vendor/fonts/KaTeX_Caligraphic-Regular.woff2",
  "./vendor/fonts/KaTeX_Size4-Regular.woff2",
  "./vendor/fonts/KaTeX_Main-Regular.woff2",
  "./vendor/fonts/KaTeX_Fraktur-Bold.woff2",
  "./vendor/fonts/KaTeX_SansSerif-Regular.woff2",
  "./vendor/fonts/KaTeX_Size3-Regular.woff2",
  "./vendor/fonts/KaTeX_Fraktur-Regular.woff2",
  "./vendor/fonts/KaTeX_SansSerif-Italic.woff2",
  "./vendor/fonts/KaTeX_Typewriter-Regular.woff2",
  "./vendor/fonts/KaTeX_Script-Regular.woff2",
  "./vendor/fonts/KaTeX_AMS-Regular.woff2",
  "./vendor/fonts/KaTeX_Math-BoldItalic.woff2",
  "./vendor/fonts/KaTeX_Main-BoldItalic.woff2",
  "./vendor/fonts/KaTeX_Caligraphic-Bold.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k);
  await self.clients.claim();
})()));
const paths=new Set(assets.map(a=>new URL(a,self.registration.scope).href));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  url.search='';
  if(e.request.method!=='GET'||!paths.has(url.href))return;
  e.respondWith(caches.open(key).then(async c=>(await c.match(url.href))||fetch(e.request)));
});
