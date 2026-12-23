/* sw.js — 홈 화면 설치·오프라인용. 항상 최신을 먼저 받고(네트워크 우선), 인터넷이 없을 때만 저장본을 씀 */
const CACHE="taegil-20261223c";
const ASSETS=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).catch(()=>{})); self.skipWaiting(); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("taegil-")&&k!==CACHE).map(k=>caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch",e=>{ const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin||!u.pathname.includes("/taegil/")) return;
  e.respondWith(fetch(e.request).then(r=>{ const c=r.clone(); caches.open(CACHE).then(x=>x.put(e.request,c)); return r; }).catch(()=>caches.match(e.request).then(m=>m||caches.match("./index.html")))); });
