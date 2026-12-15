const LEGACY=/\.github\.io$/i.test(location.hostname);
const NEWORIGIN="https://alquran-alkareem.pages.dev/";
if(LEGACY){
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil((async function(){
var ks=await caches.keys();await Promise.all(ks.map(function(k){return caches.delete(k)}));
await self.clients.claim();
var cs=await self.clients.matchAll({type:"window"});cs.forEach(function(c){try{c.navigate(c.url)}catch(err){}});
})())});
self.addEventListener("fetch",function(e){var r=e.request;if(r.mode!=="navigate")return;
e.respondWith((async function(){try{var res=await fetch(r,{cache:"reload"});if(res&&res.ok)return res}catch(_){}
return new Response('<!doctype html><meta charset="utf-8"><title>alquran</title><script>location.replace("'+NEWORIGIN+'")\<\/script>',{headers:{"content-type":"text/html;charset=utf-8"}});
})())});
}else{
const V="v120";const C="quran-"+V;
const CORE=["./","index.html","app.js","name.js","reciters.js","ext.js","tajweed.js","hafs.css","lines.js","tj1.js","tj2.js","tj3.js","tj4.js","tk.js","panel.js","q1.js","q2.js","q3.js","q4.js","q5.js","q6.js","q7.js","q8.js","manifest.webmanifest"];
const DATA=["mas0.js","mas1.js","mas2.js","mas3.js","mas4.js","mas5.js","mas6.js","mas7.js","mas8.js","mas9.js","mas10.js","mas11.js","mas12.js","mas13.js","mas14.js","mas15.js","mas16.js","mas17.js","mas18.js","mas19.js","mas20.js","mas21.js","mas22.js","qir0.js","qir1.js","qir2.js","qir3.js","qir4.js","qir5.js","qir6.js","qir7.js","qir8.js","qir9.js","qir10.js","qir11.js","qir12.js","qir13.js","qir14.js","qir15.js","qir16.js","qir17.js","qir18.js","qir19.js","qir20.js","qir21.js","tf1.js","tf2.js","tf3.js","tf4.js","tf5.js","tf6.js","tf7.js","tf8.js","tf9.js","tf10.js","tf11.js"];
const BROKEN=["quran-v68","quran-v74","quran-v75","quran-v76","quran-v77","quran-v78","quran-v79","quran-v80","quran-v81","quran-v82","quran-v83","quran-v84","quran-v85","quran-v86","quran-v87","quran-v88","quran-v89","quran-v90","quran-v91","quran-v92","quran-v93","quran-v94","quran-v95","quran-v96","quran-v97","quran-v98","quran-v99","quran-v100","quran-v101","quran-v102","quran-v103","quran-v104","quran-v105","quran-v106","quran-v107","quran-v108","quran-v109","quran-v110","quran-v111","quran-v112"];
let unstick=false;
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(f=>c.add(new Request(f,{cache:"reload"}))))).then(()=>caches.keys()).then(ks=>{unstick=ks.some(x=>BROKEN.indexOf(x)>=0);if(unstick||!self.registration.active)return self.skipWaiting()}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("quran-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>{if(!unstick)return;return self.clients.matchAll({type:"window"}).then(cs=>{cs.forEach(c=>{try{c.navigate(c.url).catch(()=>{})}catch(err){}})})}))});
let run=false;
function note(d,f){self.clients.matchAll({includeUncontrolled:true}).then(cs=>cs.forEach(c=>c.postMessage({type:"precache",done:d,total:DATA.length,failed:f})))}
async function precache(){if(run)return;run=true;const c=await caches.open(C);let d=0,f=0;note(0,0);
for(const x of DATA){if(await c.match(x,{ignoreSearch:true})){d++;note(d,f);continue}try{await c.add(new Request(x,{cache:"reload"}));d++}catch(e){f++}note(d,f)}
run=false}
self.addEventListener("message",e=>{const m=e.data;if(m==="SKIP_WAITING"){self.skipWaiting();return}if(m&&m.type==="precache"){e.waitUntil(precache())}});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
if(r.mode==="navigate"){e.respondWith(caches.match("index.html").then(m=>m||fetch(r)));return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{const cl=res.clone();if(res.ok&&/\/mas[0-9]+\.js$/.test(u.pathname))caches.open(C).then(c=>c.put(r,cl));return res})))})

}
