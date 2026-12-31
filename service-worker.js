const CACHE_NAME='bas-portfolio-v6';
const CORE_ASSETS=[
 './','./index.html','./styles.css','./motion.css','./app.js','./motion.js','./public/vendor/gsap/gsap.min.js','./public/vendor/gsap/ScrollTrigger.min.js','./manifest.webmanifest',
 './public/icons/bas-logo.png','./public/icons/favicon-48.png',
 './public/icons/apple-touch-icon.png','./public/icons/pwa-192.png','./public/icons/pwa-512.png',
 './public/icons/pwa-maskable-192.png','./public/icons/pwa-maskable-512.png',
 './public/images/profile/hero.webp','./public/images/profile/about.webp','./public/images/profile/full-body.webp','./public/images/brand/brand-banner.webp',
 './public/resume/resume.pdf'
];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE_ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).then(response=>{const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put('./index.html',copy));return response}).catch(()=>caches.match('./index.html')));
  return;
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy))}
  return response;
 })));
});
