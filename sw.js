const LEGACY=/\.github\.io$/i.test(location.hostname);
if(LEGACY){
/* kill switch for the old domain: drop old caches so the new page loads from network.
   no forced navigation, no unregister. */
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil((async function(){
var ks=await caches.keys();await Promise.all(ks.map(function(k){return caches.delete(k)}));
await self.clients.claim();
})())});
}else{
const V="v139";const C="quran-"+V;
const SCOPE=self.registration.scope;
const CORE=["./","app.js","name.js","reciters.js","ext.js","tajweed.js","hafs.css","lines.js","tj1.js","tj2.js","tj3.js","tj4.js","tk.js","panel.js","q1.js","q2.js","q3.js","q4.js","q5.js","q6.js","q7.js","q8.js","manifest.webmanifest"];
const DATA=[];
const BROKEN=["quran-v68","quran-v74","quran-v75","quran-v76","quran-v77","quran-v78","quran-v79","quran-v80","quran-v81","quran-v82","quran-v83","quran-v84","quran-v85","quran-v86","quran-v87","quran-v88","quran-v89","quran-v90","quran-v91","quran-v92","quran-v93","quran-v94","quran-v95","quran-v96","quran-v97","quran-v98","quran-v99","quran-v100","quran-v101","quran-v102","quran-v103","quran-v104","quran-v105","quran-v106","quran-v107","quran-v108","quran-v109","quran-v110","quran-v111","quran-v112","quran-v113","quran-v114","quran-v115","quran-v116","quran-v117","quran-v118","quran-v119","quran-v120","quran-v121","quran-v122","quran-v123","quran-v124","quran-v125","quran-v126","quran-v127","quran-v128","quran-v129","quran-v130","quran-v131","quran-v132","quran-v133","quran-v134","quran-v135","quran-v136","quran-v137","quran-v138"];
let unstick=false;
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(f=>c.add(new Request(f,{cache:"reload"}))))).then(()=>caches.keys()).then(ks=>{unstick=ks.some(x=>BROKEN.indexOf(x)>=0);if(unstick||!self.registration.active)return self.skipWaiting()}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("quran-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>{if(!unstick)return;return self.clients.matchAll({type:"window"}).then(cs=>{cs.forEach(c=>{try{c.navigate(c.url).catch(()=>{})}catch(err){}})})}))});
let run=false;
function note(d,f){self.clients.matchAll({includeUncontrolled:true}).then(cs=>cs.forEach(c=>c.postMessage({type:"precache",done:d,total:DATA.length,failed:f})))}
async function precache(){if(run)return;run=true;const c=await caches.open(C);let d=0,f=0;note(0,0);
for(const x of DATA){if(await c.match(x,{ignoreSearch:true})){d++;note(d,f);continue}try{await c.add(new Request(x,{cache:"reload"}));d++}catch(e){f++}note(d,f)}
run=false}
self.addEventListener("message",e=>{const m=e.data;if(m==="SKIP_WAITING"){self.skipWaiting();return}if(m&&m.type==="precache"){e.waitUntil(precache())}});
const XO={"api.quran.com":1,"verses.quran.foundation":1};
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
if(XO[u.hostname]){e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>{const net=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>m||Response.error());return m||net})));return}
if(u.origin!==location.origin)return;
if(r.mode==="navigate"){e.respondWith(caches.match(SCOPE).then(m=>m||fetch(r)));return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{const cl=res.clone();if(res.ok&&/\.(?:js|css|json|woff2?|png|jpe?g|webp)$/i.test(u.pathname))caches.open(C).then(c=>c.put(r,cl));return res})))})

}
