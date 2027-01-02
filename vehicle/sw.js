/* เก็บเฉพาะไฟล์ของแอปนี้ คำขอไป flow แผนที่ และ ping.txt ไม่ผ่านที่นี่ */
const P="sph-vehicle-",V=P+"9b707d02483c",F=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-mask.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url),S=new URL(self.registration.scope);if(r.method!=="GET"||u.origin!==S.origin||!u.pathname.startsWith(S.pathname))return;const n=u.pathname.slice(S.pathname.length);
 if(r.mode==="navigate"&&(n===""||n==="index.html"))return e.respondWith(caches.open(V).then(c=>c.match("./")).then(x=>x||fetch(r)));
 if(F.includes(n))e.respondWith(caches.open(V).then(c=>c.match(n)).then(x=>x||fetch(r)))});
