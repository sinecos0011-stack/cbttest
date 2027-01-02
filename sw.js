const prefix='jee-cbt:'+self.registration.scope+':';
const key=prefix+'2.9.32';
const assets=[
  "./",
  "./index.html",
  "./app.js?v=2914",
  "./study-tools.js?v=2912",
  "./study-tools.css?v=240",
  "./revision-data.js?v=299",
  "./revision-methods.js?v=260",
  "./revision-additions.js?v=270",
  "./revision-physics.js?v=294",
  "./revision-organic.js?v=297",
  "./revision-physical.js?v=298",
  "./revision-mathematics.js?v=300",
  "./math-visuals.js?v=2923",
  "./math-formula-memory.js?v=2922",
  "./reaction-diagrams.js?v=2918",
  "./physics-solvers.js?v=2919",
  "./physics-solvers-more.js?v=2921",
  "./physics-mnemonics-mechanics.js?v=2931",
  "./physics-mnemonics-thermal.js?v=2924",
  "./physics-mnemonics-electricity.js?v=2931",
  "./physics-mnemonics-modern.js?v=2930",
  "./physics-formula-recall-2027.js",
  "./revision.js?v=3003",
  "./revision.css?v=3003",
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
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(assets.map(path=>new Request(new URL(path,self.registration.scope),{cache:"reload"}))).then(()=>self.skipWaiting()))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k);
  await self.clients.claim();
})()));
const paths=new Set(assets.map(a=>new URL(a,self.registration.scope).href));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(url.origin!==self.location.origin)return;
  const path=new URL(url.pathname,url.origin).href;
  if(e.request.mode==='navigate' && paths.has(path)){
    e.respondWith((async()=>{
      try{
        const response=await fetch(e.request,{cache:'no-store'});
        if(response.ok)return response;
      }catch{}
      return (await caches.open(key)).match('./index.html');
    })());
    return;
  }
  if(paths.has(url.href))e.respondWith(caches.open(key).then(async c=>(await c.match(url.href))||fetch(e.request)));
});
