// 화면은 인터넷이 되면 항상 새 버전을 쓰고, 소리 파일은 한 번 받으면 저장해 두고 씁니다.
const C='todays-english',A='rose-audio-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','rose-192.png','rose-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function sound(r){const c=await caches.open(A);let x=await c.match(r.url);
 if(!x){x=await fetch(r.url);if(x.status!==200)return x;await c.put(r.url,x.clone())}
 const m=/bytes=(\d+)-(\d*)/.exec(r.headers.get('range')||'');if(!m)return x;
 const b=await x.arrayBuffer(),n=b.byteLength,s=+m[1],e=m[2]?Math.min(+m[2],n-1):n-1;
 return new Response(b.slice(s,e+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':`bytes ${s}-${e}/${n}`,'Content-Length':String(e-s+1),'Accept-Ranges':'bytes'}})}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.endsWith('.mp3')){e.respondWith(sound(r));return}
 e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.status===200){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())))});
