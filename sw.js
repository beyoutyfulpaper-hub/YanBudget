const CACHE="mama-v1",FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r})
    .catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))));
});

const C=[["🛒","Groceries"],["🧸","Kids"],["☕","Treats"],["👗","Clothes"],["📦","Online"],["🍕","Eating out"],["🏠","Home"],["✨","Other"]];
const T=[["Plan meals and shop with a list.","Check the pantry first."],["Wait a day before new kids’ items.","Check hand-me-downs first."],["Try a no-treat day today.","Make coffee at home."],["Wait 48 hours before buying clothes.","Wear something you already own."],["Leave online carts overnight.","Unsubscribe from sale emails."],["Cook at home tonight.","Pack snacks before going out."],["Fix or reuse before buying new.","Compare two prices first."],["Ask: need or want?","Pause 24 hours on non-essentials."]];
const m=n=>"$"+(Math.round(n*100)/100).toLocaleString();
function msg(S){
  const it=(S&&S.items)||[];
  if(!it.length)return["🌸 Good morning, mama","Log today’s spending to stay on track."];
  const sp=it.reduce((t,x)=>t+x.a,0),tot=C.map((_,i)=>it.filter(x=>x.c===i).reduce((t,x)=>t+x.a,0)),ti=tot.indexOf(Math.max(...tot)),left=S.budget-sp,day=Math.floor(Date.now()/864e5),n=new Date();
  const dl=Math.max(1,new Date(n.getFullYear(),n.getMonth()+1,0).getDate()-n.getDate()+1);
  let b=m(tot[ti])+" so far ("+Math.round(tot[ti]/sp*100)+"%). "+T[ti][day%T[ti].length];
  b+=left<0?" You’re over budget by "+m(-left)+".":" About "+m(left/dl)+"/day keeps you on budget.";
  return[C[ti][0]+" "+C[ti][1]+" is your biggest spend",b];
}
function getS(){return new Promise(res=>{const r=indexedDB.open("mama",1);r.onupgradeneeded=()=>r.result.createObjectStore("kv");r.onsuccess=()=>{try{const g=r.result.transaction("kv").objectStore("kv").get("S");g.onsuccess=()=>res(g.result);g.onerror=()=>res(null)}catch(e){res(null)}};r.onerror=()=>res(null)})}
function show(){return getS().then(S=>{const [t,b]=msg(S);return self.registration.showNotification(t,{body:b,icon:"icon-192.png",badge:"icon-192.png",tag:"daily"})})}
self.addEventListener("push",e=>e.waitUntil(show()));
self.addEventListener("message",e=>{if(e.data==="test")e.waitUntil(show())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(l=>l.length?l[0].focus():clients.openWindow("./")))});
