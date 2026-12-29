/* Keeps a saved copy of the board so it opens with no internet. A new version is swapped in whole, by the page, once unsent work is saved. */
const C="tb-app";
async function box(){const ks=(await caches.keys()).filter(k=>/^tb-app-v\d+$/.test(k)).sort((a,b)=>b.slice(8)-a.slice(8));
  for(const k of ks){const c=await caches.open(k);if(await c.match("./__ok")) return c}return caches.open(C)}
const CORE=["./","./index.html","./team.js","./fb.js","./firebase-app-compat.js","./firebase-firestore-compat.js","./manifest.json","./icon.svg","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(box().then(async c=>{if(await c.match("./index.html")) return;const got=await Promise.all(CORE.map(async u=>{const r=await fetch(u,{cache:"reload"});if(!r.ok) throw new Error(u);return [u,r]}));await Promise.all(got.map(x=>c.put(x[0],x[1])))}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET") return;const u=new URL(q.url);
  const font=u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";
  if(u.origin!==location.origin&&!font) return;
  if(u.searchParams.has("_")) return;
  e.respondWith(box().then(async c=>{const hit=await c.match(q,{ignoreSearch:true,ignoreVary:true});if(hit) return hit;
    const r=await fetch(q);if(font&&(r.ok||r.type==="opaque")) c.put(q,r.clone());return r}))});
