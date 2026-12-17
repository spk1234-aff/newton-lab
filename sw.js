/* Newton Lab offline helper */
const C='nlab-app-v1',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','media/index.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES);const l=await (await fetch('media/index.json',{cache:'no-store'})).json();await c.addAll(l.map(m=>'media/'+encodeURIComponent(m.file)));}).catch(()=>{}));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.url.indexOf('version.json')>=0)return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));});
