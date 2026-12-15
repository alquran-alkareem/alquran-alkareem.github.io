/* panel.js: long-press an ayah to open the ayah panel (header, ayah, tabs, side actions). */
(function(){
const N=window.N||(n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]));
const TABS=[['m','المعنى'],['f','التفسير'],['i','الإعراب'],['q','القراءات']];
const SRC={
 m:'المعنى: التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف، عبر موسوعة القرآن الكريم QuranEnc.com.',
 f:'التفسير: المختصر في التفسير — مركز تفسير للدراسات القرآنية، عبر tafsir_api (رخصة MIT). النص كما ورد في المصدر.',
 i:'الإعراب: MASAQ (Mendeley Data, v5) برخصة CC BY 3.0 — أكواد المصدر بالإنجليزية، والتعريب للحركة والإعراب فقط. تحليل بحثي قد يحتوي أخطاء.',
 q:'القراءات: الموسوعة القرآنية Quranpedia.net (إصدار 2026-12-01)، مصدر بحثي، والنص كما ورد فيه دون تعديل.'
};
const NA='غير متاح حاليًا: لا يوجد مصدر موثوق مرخّص جاهز لهذا القسم، ولن نعرض نصًا غير موثّق.';
function starPts(cx,cy,ro,ri,n){const p=[];for(let i=0;i<2*n;i++){const r=i%2?ri:ro,t=Math.PI*i/n-Math.PI/2;p.push((cx+r*Math.cos(t)).toFixed(1)+','+(cy+r*Math.sin(t)).toFixed(1))}return p.join(' ')}
const ICON={
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.4 10.8l7.2-4.2M8.4 13.2l7.2 4.2"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z" fill="currentColor"/></svg>',
 playfrom:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="8.6"/><path d="M10.2 8.4l6 3.6-6 3.6z" fill="currentColor" stroke="none"/></svg>',
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10.4" cy="10.4" r="6.2"/><path d="M15.1 15.1L20.6 20.6M7.4 9.4h6M7.4 12.2h4"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19.14 12.94a7.07 7.07 0 0 0 0-1.88l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.61-.22l-2.39.96a7.3 7.3 0 0 0-1.62-.94l-.36-2.54a.5.5 0 0 0-.5-.42h-3.84a.5.5 0 0 0-.5.42l-.36 2.54c-.58.24-1.12.56-1.62.94l-2.39-.96a.5.5 0 0 0-.61.22L2.75 8.84a.5.5 0 0 0 .12.64l2.03 1.58a7.07 7.07 0 0 0 0 1.88l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32c.13.22.39.3.61.22l2.39-.96c.5.38 1.04.7 1.62.94l.36 2.54c.04.24.25.42.5.42h3.84c.25 0 .46-.18.5-.42l.36-2.54c.58-.24 1.12-.56 1.62-.94l2.39.96c.22.08.48 0 .61-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58zM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7z"/></svg>',
 bm:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6.5 3.5h11v17l-5.5-4.2-5.5 4.2z"/></svg>'
};
const st=document.createElement('style');
st.textContent=`
.qpo{position:fixed;inset:0;background:rgba(0,0,0,.62);z-index:70;display:flex;align-items:flex-end;justify-content:center}
.qps{background:var(--bg);color:var(--fg);width:min(100%,560px);height:92vh;max-height:92vh;overflow:hidden;display:flex;flex-direction:column;border-radius:20px 20px 0 0;padding:10px 10px 6px;gap:8px;box-shadow:0 -8px 30px rgba(0,0,0,.45)}
.qph{display:flex;align-items:center;gap:8px;background:var(--ac);color:var(--card);border-radius:16px;padding:7px 9px;flex:none}
.qph .qsh{width:42px;height:42px;flex:none;border:0;border-radius:12px;background:rgba(0,0,0,.2);color:inherit;display:grid;place-items:center;padding:0}
.qph .qsh svg{width:22px;height:22px}
.qph .qsn{flex:1;display:flex;align-items:center;justify-content:flex-end;gap:8px;min-width:0}
.qph .qsn b{font-family:var(--q);font-weight:400;font-size:22px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.qph .qjz{font-size:13px;opacity:.92;white-space:nowrap}
.qph .qbd{width:38px;height:38px;flex:none;position:relative;display:grid;place-items:center}
.qph .qbd svg{position:absolute;inset:0;width:100%;height:100%;opacity:.55}
.qph .qbd i{position:relative;font-style:normal;font-size:13px;font-weight:700;line-height:1}
.qpa{position:relative;flex:none;background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:44px 14px 10px;max-height:40vh;overflow:auto;scrollbar-width:none;-ms-overflow-style:none}.qpa::-webkit-scrollbar{display:none;width:0;height:0}.qpb{scrollbar-width:none;-ms-overflow-style:none}.qpb::-webkit-scrollbar{display:none;width:0;height:0}.qback{position:absolute;top:6px;right:6px;width:38px;height:38px;border:0;border-radius:12px;background:var(--ac);color:var(--card);display:grid;place-items:center;padding:0;z-index:3}.qback svg{width:22px;height:22px}.qw .c .cx{font-style:normal;opacity:.55;font-size:.82em;letter-spacing:.02em}.tf{font-size:17.5px;line-height:1.95;text-align:right;color:var(--fg)}
.qpa .t{font-family:var(--q);font-size:24px;line-height:2.05;text-align:right;padding:6px 2px 4px}
.qpa .n{display:block;margin-top:6px;text-align:left;font-size:12px;color:var(--gold)}
.qpmid{display:flex;gap:8px;flex:1 1 auto;min-height:0;align-items:stretch}
.qpmain{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}
.qpt{display:flex;flex:none;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:4px;gap:2px}
.qpt button{flex:1;min-width:0;background:none;border:0;border-radius:10px;padding:9px 2px;font:inherit;font-size:15px;color:var(--fg)}
.qpt button.on{background:var(--ac);color:var(--card)}
.qpb{flex:1 1 auto;min-height:0;overflow:auto;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:12px 14px;font-size:17px;line-height:1.95;text-align:right}
.qpb .na{color:var(--mut);font-size:15px;line-height:1.9}
.qpb .nt{margin-top:10px;font-size:14px;color:var(--mut)}
.qpside{flex:none;display:flex;flex-direction:column;gap:8px;overflow:auto;padding-bottom:2px}
.qpside button{width:46px;height:46px;border-radius:50%;padding:0;display:grid;place-items:center;background:var(--card);border:1px solid var(--bd);color:var(--ac)}
.qpside button.on{background:var(--ac);border-color:var(--ac);color:var(--card)}
.qpside svg{width:22px;height:22px}
.qpf{flex:none;font-size:10px;line-height:1.55;color:var(--mut);text-align:center;padding:2px 4px 2px;max-height:52px;overflow:auto}
`;
st.textContent+=`
.qr{border-bottom:1px solid var(--bd);padding:6px 2px}
.qr:last-child{border-bottom:0}
.qr .rwh{font-family:var(--q);font-size:19px;color:var(--gold)}
.qr .rd{font-size:14.5px;line-height:1.85;margin-top:2px}
.qr .rr{font-size:11.5px;color:var(--mut);margin-top:2px}
`;
st.textContent+=`
.qpwarn{background:rgba(255,170,0,.14);border:1px solid rgba(255,170,0,.45);color:var(--fg);border-radius:10px;padding:6px 10px;font-size:12.5px;line-height:1.6;margin-bottom:8px}
.qw{display:flex;align-items:baseline;gap:8px;padding:5px 2px;border-bottom:1px solid var(--bd);font-size:14px}
.qw:last-child{border-bottom:0}
.qw .w{font-family:var(--q);font-size:19px;min-width:90px;color:var(--fg)}
.qw .c{font-family:ui-monospace,monospace;font-size:11.5px;color:var(--ac);direction:ltr;text-align:left;flex:1;word-break:break-word}
.qw .k{font-size:12px;color:var(--mut);white-space:nowrap}
`;
st.textContent+=`
/* ---- mushaf bottom bars ---- */
body.bookmode #hx #ppl,body.bookmode #hx a[href="#/search"]{display:none!important}
body.bookmode .ctl{background:none!important;border:0!important;box-shadow:none!important;display:flex!important;flex-direction:column-reverse;gap:8px;padding:6px 10px calc(8px + env(safe-area-inset-bottom))!important}
body.bookmode .ctl .r1,body.bookmode .ctl .r2{background:var(--ac);border:0;border-radius:999px;display:flex;align-items:center;gap:8px;padding:7px 12px;box-shadow:0 4px 14px rgba(0,0,0,.28);height:auto!important}
body.bookmode .ctl .r1{color:var(--card);font-size:13px}
body.bookmode .ctl .r1 #lb{flex:1;text-align:center;color:var(--card);font-size:13px;opacity:.95}
body.bookmode .ctl .r1 .sj{max-width:32%;color:var(--card);background:none;border:0;font-size:13px;padding:2px 4px;opacity:.95}
body.bookmode .ctl .r2 button{width:34px;height:34px;border-radius:50%;background:none;border:0;color:var(--card);font-size:20px;padding:0;flex:none}
body.bookmode .ctl .r2 input[type=range]{flex:1;min-width:0;-webkit-appearance:none;appearance:none;height:26px;background:none;border:0}
body.bookmode .ctl .r2 input[type=range]::-webkit-slider-runnable-track{height:14px;border-radius:999px;background:var(--paper)}
body.bookmode .ctl .r2 input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-6px;border-radius:50%;background:var(--paper);border:2px solid var(--ac);box-shadow:0 2px 6px rgba(0,0,0,.28)}
body.bookmode .ctl .r2 input[type=range]::-moz-range-track{height:14px;border-radius:999px;background:var(--paper)}
body.bookmode .ctl .r2 input[type=range]::-moz-range-thumb{width:22px;height:22px;border:2px solid var(--ac);border-radius:50%;background:var(--paper)}
body.bookmode .ctl .r2 input[type=range]::-moz-range-progress{background:var(--paper);border-radius:999px;height:14px}
.qbb{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.14);border:0;color:var(--card);font-size:19px;padding:0;display:grid;place-items:center;text-decoration:none;flex:none}
.qbb:active{background:rgba(0,0,0,.12)}
.qbb svg{display:block}
`;
document.head.appendChild(st);
let ov=null,cur=null;
let qpPushed=false;
function close(skip){if(ov){ov.remove();ov=null;cur=null}if(qpPushed&&!skip){qpPushed=false;try{history.back()}catch(e){}}}
async function fill(t){
  const b=ov&&ov.querySelector('.qpb');if(!b)return;const {s,a}=cur;
  if(t==='m'){
    b.textContent='جارٍ التحميل…';
    try{const m=await window.loadTafsirData(s);if(!ov||!cur||cur.s!==s||cur.a!==a||ov.dataset.t!=='m')return;const x=m[a];b.textContent=x&&x.t?x.t:'لا يوجد تفسير لهذه الآية.';if(x&&x.f){const f=document.createElement('div');f.className='nt';f.textContent=x.f;b.append(f)}}
    catch(e){if(ov&&ov.dataset.t==='m')b.textContent='تعذر تحميل التفسير (يحتاج إنترنت).'}
  }else if(window.QPX&&window.QPX[t]){window.QPX[t](b,s,a)}
  else{b.innerHTML='<div class="na">'+NA+'</div>'}
}
function setTab(t){
  if(!ov)return;ov.dataset.t=t;
  ov.querySelectorAll('.qpt button').forEach(x=>x.classList.toggle('on',x.dataset.t===t));
  fill(t);
  const f=ov.querySelector('.qpf');const srcs=[SRC[t]||''];if(window.QPXSRC&&window.QPXSRC[t])srcs.push(window.QPXSRC[t]);
  f.textContent=srcs.filter(Boolean).join(' ');
}
function juzOf(s,a){
  try{const p=pageOfSA(s,a);return 'الجزء '+N(JZ[p])}catch(e){return ''}
}
function share(s,a){
  const txt=Q[s-1].v[a-1]+' ﴿'+N(a)+'﴾ ['+Q[s-1].n+': '+N(a)+']';
  let url=location.href.split('#')[0];try{url+='#/p/'+(pageOfSA(s,a)+1)}catch(e){}
  if(navigator.share){navigator.share({text:txt,url:url}).catch(()=>{});return}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt+' '+url).then(()=>toast('تم النسخ'),()=>toast('تعذر النسخ'));return}
  toast('تعذر النسخ');
}
function isPlaying(s,a){try{return !!(typeof playing!=='undefined'&&playing&&playing.s===s&&playing.a===a)}catch(e){return false}}
function playOne(s,a){
  // single ayah: play it, then stop instead of rolling on to the next one
  if(isPlaying(s,a)){stop();return}
  play(s,a);
  try{const A=(typeof audio!=='undefined')?audio:null;if(A)A.onended=function(){stop()}}catch(e){}
}
function playFrom(s,a){
  if(isPlaying(s,a)){stop();return}
  play(s,a);
}
function syncBm(){
  if(!ov||!cur)return;const b=ov.querySelector('.qsb');if(!b)return;
  const on=isBm(cur.s,cur.a);b.classList.toggle('on',on);
}
function cardTxt(s,a){
  let h=(window.DT?DT(s,a):DM(esc(Q[s-1].v[a-1])));
  h=String(h).replace(/^((?:<[^>]+>)*)[\u06dd\u06de]/,'$1');
  return h;
}
function open(s,a){
  if(ov){ov.remove();ov=null;cur=null}else{try{history.pushState({qp:1},'');qpPushed=true}catch(e){}}
  cur={s,a};
  const svg='<svg viewBox="0 0 40 40"><polygon points="'+starPts(20,20,19,14.2,8)+'" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  ov=document.createElement('div');ov.className='qpo';
  ov.innerHTML=
   '<div class="qps" role="dialog" aria-label="تفاصيل الآية">'+
    '<div class="qph">'+
      '<div class="qsn"><b>سورة '+esc(Q[s-1].n)+'</b><span class="qbd">'+svg+'<i>'+N(s)+'</i></span><span class="qjz">'+esc(juzOf(s,a))+'</span></div>'+
      '<button class="qsh" aria-label="مشاركة الآية">'+ICON.share+'</button>'+
    '</div>'+
    '<div class="qpa"><button class="qback" aria-label="العودة إلى المصحف"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9.4 5.6L15.8 12l-6.4 6.4"/></svg></button><div class="t q">'+cardTxt(s,a)+'</div><span class="n">'+N(s)+':'+N(a)+'</span></div>'+
    '<div class="qpmid">'+
      '<div class="qpmain">'+
        '<div class="qpt">'+TABS.map(x=>'<button data-t="'+x[0]+'">'+x[1]+'</button>').join('')+'</div>'+
        '<div class="qpb"></div>'+
      '</div>'+
      '<div class="qpside">'+
        '<button data-x="p1" aria-label="تشغيل الآية">'+ICON.play+'</button>'+
        '<button data-x="p2" aria-label="تشغيل من هنا">'+ICON.playfrom+'</button>'+
        '<button data-x="bm" class="qsb" aria-label="علامة على الآية">'+ICON.bm+'</button>'+
        '<button data-x="se" aria-label="بحث">'+ICON.search+'</button>'+
        '<button data-x="st" aria-label="الإعدادات">'+ICON.gear+'</button>'+
      '</div>'+
    '</div>'+
    '<div class="qpf"></div>'+
   '</div>';
  ov.addEventListener('click',e=>{
    if(e.target===ov){close();return}
    const t=e.target.closest('button');if(!t)return;
    if(t.classList.contains('qback')){close();return}
    if(t.classList.contains('qsh')){share(s,a);return}
    if(t.dataset.t){setTab(t.dataset.t);return}
    const x=t.dataset.x;
    if(x==='p1'){playOne(s,a);return}
    if(x==='p2'){playFrom(s,a);return}
    if(x==='bm'){toggleBm(s,a);syncBm();return}
    if(x==='se'){close();location.hash='#/search';return}
    if(x==='st'){close();location.hash='#/set';return}
  });
  document.body.appendChild(ov);setTab('m');syncBm();
}
window.openAyahPanel=open;
addEventListener('keydown',e=>{if(e.key==='Escape')close(true)});
addEventListener('hashchange',function(){close(true)});
addEventListener('popstate',function(){if(ov){qpPushed=false;close(true)}});
// long press on an ayah
let T=null,sx=0,sy=0;
const stopT=()=>{clearTimeout(T);T=null};
document.addEventListener('pointerdown',e=>{stopT();if(ov)return;const v=e.target.closest&&e.target.closest('.v');if(!v||!v.dataset.s)return;sx=e.clientX;sy=e.clientY;const s=+v.dataset.s,a=+v.dataset.a;T=setTimeout(()=>{T=null;open(s,a)},560)},true);
document.addEventListener('pointermove',e=>{if(T&&(Math.abs(e.clientX-sx)>8||Math.abs(e.clientY-sy)>8))stopT()},true);
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,stopT,true));

// ---- drawer: check for updates now ----
(function(){
function bind(){
  const dw=document.getElementById('dw');
  if(!dw||document.getElementById('updchk'))return;
  const b=document.createElement('button');
  b.className='mi';b.id='updchk';b.innerHTML='<b>\u27F3</b>التحقق من التحديثات';
  const set=dw.querySelector('a[href="#/set"]');
  const cred=dw.querySelector('.cred');
  if(set&&set.parentNode===dw){set.insertAdjacentElement('afterend',b)}
  else if(cred){dw.insertBefore(b,cred)}else{dw.append(b)}
  const label=b.innerHTML;
  const norm=v=>String(v||'').replace(/^quran-/,'').replace(/^v/i,'');
  b.onclick=async function(){
    if(b.dataset.busy)return;
    let guard=null;
    const done=m=>{if(guard){clearTimeout(guard);guard=null}delete b.dataset.busy;b.innerHTML=label;if(m&&typeof toast==='function')toast(m)};
    guard=setTimeout(()=>{if(b.dataset.busy)done('تعذر التحقق الآن، جرّب بعد لحظات')},15000);
    b.dataset.busy='1';b.innerHTML='<b>\u27F3</b>جارٍ التحقق\u2026';
    if(!('serviceWorker' in navigator)){done('المتصفح لا يدعم التحقق من التحديث');return}
    let reg=null;
    try{reg=await navigator.serviceWorker.getRegistration()}catch(e){}
    if(!reg){location.reload();return}
    let curV=null,netV=null;
    try{const ks=await caches.keys();const k=ks.find(x=>/^quran-v/.test(x));curV=k?norm(k.slice(6)):null}catch(e){}
    try{const r=await fetch('sw.js?ts='+Date.now(),{cache:'no-store'});const t=await r.text();const m=t.match(/const\s+V\s*=\s*["']([^"']+)["']/);netV=m?norm(m[1]):null}catch(e){}
    if(curV&&netV&&curV===netV&&!reg.waiting&&!reg.installing){done('أنت على آخر نسخة');return}
    let err=null;
    for(let i=0;i<4;i++){
      try{await reg.update();err=null}catch(e){err=e}
      if(reg.waiting||reg.installing)break;
      await new Promise(r=>setTimeout(r,1200));
    }
    let w=reg.waiting||reg.installing;
    if(!w){
      if(curV&&netV&&curV===netV){done('أنت على آخر نسخة');return}
      if(netV){
        b.innerHTML='<b>\u27F3</b>جارٍ التحديث\u2026';
        try{await reg.unregister()}catch(e){}
        try{const ks=await caches.keys();await Promise.all(ks.filter(x=>x.indexOf('quran-')===0).map(x=>caches.delete(x)))}catch(e){}
        setTimeout(()=>location.reload(),600);
        return;
      }
      done(err?'تعذر التحقق الآن، جرّب بعد لحظات':'أنت على آخر نسخة');
      return;
    }
    if(!navigator.serviceWorker.controller&&w.state!=='installed'){done('أنت على آخر نسخة');return}
    const st=await new Promise(res=>{
      if(w.state==='installed'||w.state==='activated'||w.state==='redundant')return res(w.state);
      w.addEventListener('statechange',function h(){if(w.state==='installed'||w.state==='activated'||w.state==='redundant'){w.removeEventListener('statechange',h);res(w.state)}});
    });
    if(st!=='installed'){done('أنت على آخر نسخة');return}
    b.innerHTML='<b>\u27F3</b>جارٍ التحديث\u2026';
    try{navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true})}catch(e){}
    try{w.postMessage('SKIP_WAITING')}catch(e){}
    setTimeout(()=>location.reload(),3000);
  };
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();
})();

// ---- mushaf: bar 2 (prev surah, search, index emblem with page label, play, next surah) ----
(function(){
const IC={
 search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10.6" cy="10.6" r="6.2"/><path d="M15.3 15.3l5.1 5.1"/><path d="M8.3 11.7a2.6 2.6 0 0 1 2.6-2.6"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M9.1 6.5c0-1 1.1-1.5 1.9-1l7.2 5.2c.7.5.7 1.5 0 2L11 17.9c-.8.5-1.9 0-1.9-1z" fill="currentColor"/><path d="M20.9 9.3a4.7 4.7 0 0 1 0 5.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
 emblem:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M24 3.6l5.1 5.1h7.2v7.2l5.1 5.1-5.1 5.1v7.2h-7.2L24 44.4l-5.1-5.1h-7.2v-7.2L6.6 27l5.1-5.1V14.7h7.2z"/><path d="M16.2 19.9c2.6-1.2 5.4-1.2 7.8.7 2.4-1.9 5.2-1.9 7.8-.7v9.1c-2.6-1.2-5.4-1.2-7.8.7-2.4-1.9-5.2-1.9-7.8-.7z"/><path d="M24 20.6v9.1"/></svg>',
 prev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.6 5.8L15.8 12l-6.2 6.2"/></svg>',
 next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.4 5.8L8.2 12l6.2 6.2"/></svg>',
 fs:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="fs-out" d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/><path class="fs-in" d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/></svg>'
};
function css(){if(document.getElementById('qbarcss'))return;var st=document.createElement('style');st.id='qbarcss';st.textContent=
'.ctl{flex-direction:column!important}'
+'.ctl .r1{display:none!important}'
+'.ctl .r2{order:2!important;background-image:linear-gradient(180deg,rgba(255,255,255,.62),rgba(255,255,255,.44))!important;border:1px solid rgba(255,255,255,.78)!important;border-radius:16px!important;padding:4px 8px!important;box-shadow:inset 0 1.5px 0 #fff,0 3px 0 -1px rgba(226,230,226,.85),0 6px 12px rgba(0,0,0,.14)!important;-webkit-backdrop-filter:blur(10px)!important;backdrop-filter:blur(10px)!important}'
+'body.dark .ctl .r2{background-image:linear-gradient(180deg,rgba(255,255,255,.62),rgba(255,255,255,.44))!important}'
+'.ctl .r2 button{color:#0e3a2c!important;background:none!important;border:0!important}'
+'.ctl .r2 input{-webkit-appearance:none;appearance:none;background:transparent!important}'
+'.ctl .r2 input::-webkit-slider-runnable-track{height:8px;border-radius:99px;background:rgba(255,255,255,.34)}'
+'body.dark .ctl .r2 input::-webkit-slider-runnable-track{background:rgba(255,255,255,.26)}'
+'.ctl .r2 input::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;margin-top:-6px;border-radius:50%;background:#E7D9B8;border:2px solid #3F5145}'
+'body.dark .ctl .r2 input::-webkit-slider-thumb{border-color:#465A4E}'
+'.qbar{order:3!important;display:flex;align-items:stretch;justify-content:space-between;background-image:linear-gradient(180deg,rgba(255,255,255,.62),rgba(255,255,255,.44))!important;border:1px solid rgba(255,255,255,.78)!important;border-radius:20px!important;padding:4px 6px!important;margin-top:6px!important;box-shadow:inset 0 1.5px 0 #fff,0 3px 0 -1px rgba(226,230,226,.85),0 6px 12px rgba(0,0,0,.16)!important;-webkit-backdrop-filter:blur(10px)!important;backdrop-filter:blur(10px)!important}'
+'body.dark .qbar{background-image:linear-gradient(180deg,rgba(255,255,255,.62),rgba(255,255,255,.44))!important}'
+'.qbar .qbi{flex:1;min-width:0;height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:none;border:0;border-radius:14px;color:#0e3a2c;padding:0;text-decoration:none;-webkit-tap-highlight-color:transparent}'
+'.qbar .qbi:active{background:rgba(255,255,255,.55)}'
+'.qbar .qbi.on,.qbar .qbplay.on{background-image:linear-gradient(180deg,#efd79a,#d8b25e)!important;color:#0e3a2c!important}'
+'.qbar .qbi.on svg,.qbar .qbplay.on svg{color:#0e3a2c!important}'
+'.qbar .qbi svg{filter:drop-shadow(0 1px 0 rgba(255,255,255,.55))}'
+'.qbar .qbi svg{width:24px;height:24px;flex:none}'
+'.qbar .nm{font-size:10.5px;line-height:1.15;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;opacity:.96;font-family:var(--q)}'
+'.qbar .qbprev,.qbar .qbnext{flex:1.15}'
+'.qbar .qbprev svg,.qbar .qbnext svg{width:20px;height:20px;opacity:.9}'
+'.qbar .qbc{flex:1.35;gap:0}'
+'.qbar .qbc svg{width:34px;height:34px}'
+'.qbar .qpage{font-size:10.5px;line-height:1.1;opacity:.96;font-family:var(--q);white-space:nowrap}';
(document.body||document.head).appendChild(st)}
function clean(t){return (t||'').replace(/[\u2039\u203a\u25c0\u25b6<>]/g,'').replace(/\s+/g,' ').trim()}
function build(){
  const ctl=document.querySelector('.ctl');if(!ctl)return;css();
  let bar=ctl.querySelector('.qbar');
  if(!bar){
    bar=document.createElement('div');bar.className='qbar';
    bar.innerHTML='<button class="qbi qbprev" aria-label="السورة السابقة">'+IC.prev+'<span class="nm"></span></button>'
      +'<a class="qbi" href="#/search" aria-label="بحث">'+IC.search+'</a>'
      +'<a class="qbi qbc" href="#/surahs" aria-label="الفهرس"><span class="qpage"></span>'+IC.emblem+'</a>'
      +'<button class="qbi qbfs" data-fs aria-label="ملء الشاشة">'+IC.fs+'</button>'
      +'<button class="qbi qbplay" aria-label="تشغيل الصفحة">'+IC.play+'</button>'
      +'<button class="qbi qbnext" aria-label="السورة التالية">'+IC.next+'<span class="nm"></span></button>';
    ctl.appendChild(bar);
    bar.querySelector('.qbplay').onclick=function(){var p=document.getElementById('ppl');if(p)p.click()};
    bar.querySelector('.qbprev').onclick=function(){var b=document.getElementById('ps');if(b)b.click()};
    bar.querySelector('.qbnext').onclick=function(){var b=document.getElementById('ns');if(b)b.click()};
  }
  sync(bar);
}
function sync(bar){
  const ps=document.getElementById('ps'),ns=document.getElementById('ns'),lb=document.getElementById('lb');
  const pv=bar.querySelector('.qbprev .nm'),nx=bar.querySelector('.qbnext .nm'),pg=bar.querySelector('.qpage');
  if(pv&&ps){const t=clean(ps.textContent);if(pv.textContent!==t)pv.textContent=t}
  if(nx&&ns){const t=clean(ns.textContent);if(nx.textContent!==t)nx.textContent=t}
  if(pg&&lb){const t=(lb.textContent||'').trim();if(pg.textContent!==t)pg.textContent=t}
}
const hx=document.getElementById('hx');
if(hx)new MutationObserver(function(){const c=document.querySelector('.ctl');const b=c&&c.querySelector('.qbar');if(b)sync(b);else build()}).observe(hx,{childList:true,subtree:true,characterData:true});
addEventListener('hashchange',function(){setTimeout(build,60)});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(build,300)});else setTimeout(build,300);
})();

// ---- MASAQ: تصريف / إعراب ----
(function(){
const CH=[[1,1],[2,2],[3,3],[4,4],[5,5],[6,6],[7,7],[8,9],[10,11],[12,15],[16,17],[18,20],[21,23],[24,26],[27,29],[30,34],[35,39],[40,44],[45,54],[55,67],[68,98],[99,114]];
const AR={"PREP":"حرف جر","PREP_OBJ":"اسم مجرور","AGNT":"فاعل","OBJ":"مفعول به","GEN_CONS":"مضاف إليه","IV":"فعل مضارع","CV":"فعل أمر","IV_PASS":"فعل مضارع للمجهول","CONJ":"حرف عطف","SUBJ":"مبتدأ","PRED":"خبر","ADJ":"نعت","APPOS":"بدل","SUBJ_COP_PART":"اسم إنّ وأخواتها","SUBJ_COP_V":"اسم كان وأخواتها","PART_COP_PRED":"خبر إنّ وأخواتها","V_COP_PRED":"خبر كان وأخواتها","ANNUL_PART":"حرف ناسخ","IV_COP":"فعل مضارع ناسخ","CV_COP":"فعل أمر ناسخ","ADV_TIME":"ظرف زمان","ADV_PLCE":"ظرف مكان","PASS_SUBJ":"نائب فاعل","VOC":"منادى","VOC_PART":"حرف نداء","PART_INTERROG":"حرف استفهام","PART_CONDITION":"حرف شرط","PART_JUSSIVE":"حرف جزم","SUBJUNC_PART":"حرف نصب","CERT_PART":"حرف تحقيق","NEG":"حرف نفي","NEG_MAA":"ما النافية","NEG_CAT":"لا النافية للجنس","SUBJ_NEG_CAT":"اسم لا النافية للجنس","PART_EXCEPT":"حرف استثناء","EXCP":"مستثنى","PURP":"مفعول لأجله","COGN":"مفعول مطلق","COMIT":"مفعول معه","ACC_SPECIF":"تمييز","EXPLET":"لفظ لا محل له من الإعراب","INTENCIF":"توكيد","PART_INHIB":"حرف نهي","INTERJ_CV":"اسم فعل أمر","INTERJ_IV":"اسم فعل مضارع","INTERJ_PV":"اسم فعل ماض","NON_INFLECT":"مبني"};
const CASE={ACCUSATIVE:'منصوب',GENITIVE:'مجرور',INVARIABLE:'مبني',JUSSIVE:'مجزوم',NOMINATIVE:'مرفوع'};
const MARK={ALIF:'ألف',DEL_NUN:'حذف النون',DEL_VOWEL:'حذف الحركة',DHAMMA:'ضمة',FATHA:'فتحة',FATHA_DIPTOTE:'فتحة (ممنوع من الصرف)',IMP_DHAMMA:'ضمة مقدرة',IMP_FATHA:'فتحة مقدرة',IMP_KASRA:'كسرة مقدرة',KASRA:'كسرة',NUN:'نون',SUKUN:'سكون',WAW:'واو',YAA:'ياء'};
function chunkOf(s){for(let i=0;i<CH.length;i++)if(s>=CH[i][0]&&s<=CH[i][1])return i+1;return 1}
function loadJS(src){return new Promise(function(res){const sc=document.createElement('script');sc.src=src;sc.onload=function(){res(true)};sc.onerror=function(){res(false)};document.head.appendChild(sc)})}
let dP=null;
function loadD(){return dP||(dP=loadJS('mas0.js').then(function(ok){return ok&&window.MSQD?window.MSQD:null}))}
function loadMSQ(s){return new Promise(function(res){window.MSQ=window.MSQ||{};if(window.MSQ[s])return res(true);loadJS('mas'+chunkOf(s)+'.js').then(res)})}
function render(kind,b,s,a){
  b.innerHTML='<div class="na">جارٍ التحميل…</div>';
  Promise.all([loadD(),loadMSQ(s)]).then(function(r){
    const D=r[0],rows=D&&window.MSQ&&window.MSQ[s]&&window.MSQ[s][s+':'+a];
    if(!rows){b.innerHTML='<div class="na">لا توجد بيانات لهذه الآية في المصدر.</div>';return}
    const warn='<div class="qwarn">تحليل بحثي قد يحتوي أخطاء. المصطلحات العربية ترجمتنا لأكواد المصدر، وما لم نجد له مقابلًا عربيًا واضحًا يظهر بالكود الإنجليزي.</div>';
    b.innerHTML=warn+rows.map(function(w){
      const raw=(w[kind==='s'?1:2]||[]).map(function(i){return (kind==='s'?D.t:D.r)[i]||''}).filter(Boolean);
      const codes=raw.map(function(c){return AR[c]?AR[c]:'<i class="cx">'+c+'</i>'}).join(' ');
      const cs=CASE[D.c[w[3]]]||'',mk=MARK[D.m[w[4]]]||'';
      const k=(cs||mk)?(cs+(mk&&cs?' · ':'')+mk):'';
      return '<div class="qw"><span class="w">'+esc(w[0]||'')+'</span><span class="c">'+(codes||'—')+'</span><span class="k">'+k+'</span></div>';
    }).join('');
  });
}
window.QPX=window.QPX||{};
const TFM={"1":1,"2":1,"3":2,"4":2,"5":3,"6":3,"7":4,"8":4,"9":4,"10":5,"11":5,"12":5,"13":5,"14":5,"15":5,"16":6,"17":6,"18":6,"19":6,"20":6,"21":6,"22":7,"23":7,"24":7,"25":7,"26":7,"27":7,"28":7,"29":8,"30":8,"31":8,"32":8,"33":8,"34":8,"35":8,"36":8,"37":8,"38":8,"39":9,"40":9,"41":9,"42":9,"43":9,"44":9,"45":9,"46":9,"47":9,"48":9,"49":9,"50":9,"51":9,"52":9,"53":10,"54":10,"55":10,"56":10,"57":10,"58":10,"59":10,"60":10,"61":10,"62":10,"63":10,"64":10,"65":10,"66":10,"67":10,"68":10,"69":10,"70":10,"71":10,"72":10,"73":10,"74":10,"75":10,"76":10,"77":10,"78":10,"79":10,"80":10,"81":10,"82":10,"83":10,"84":10,"85":10,"86":10,"87":10,"88":11,"89":11,"90":11,"91":11,"92":11,"93":11,"94":11,"95":11,"96":11,"97":11,"98":11,"99":11,"100":11,"101":11,"102":11,"103":11,"104":11,"105":11,"106":11,"107":11,"108":11,"109":11,"110":11,"111":11,"112":11,"113":11,"114":11}
function loadTFS(s){return new Promise(function(res){window.TFS=window.TFS||{};if(window.TFS[s])return res(true);loadJS('tf'+TFM[s]+'.js').then(res)})}
window.QPX['f']=function(b,s,a){
  b.innerHTML='<div class="na">جارٍ التحميل…</div>';
  loadTFS(s).then(function(){
    const arr=window.TFS&&window.TFS[s];
    const t=arr&&arr[a-1];
    if(!t){b.innerHTML='<div class="na">لا يوجد نص لهذه الآية في المصدر.</div>';return}
    b.innerHTML='<div class="qwarn">المختصر في التفسير — النص كما ورد في المصدر دون إضافة.</div><div class="tf">'+esc(t)+'</div>';
  });
};

window.QPX['i']=function(b,s,a){render('i',b,s,a)};
const QM={"1":[[3,0]],"2":[[1,0],[213,1]],"3":[[2,1],[93,2]],"4":[[1,2],[128,3]],"5":[[1,3]],"6":[[2,3],[25,4]],"7":[[1,4],[65,5]],"8":[[1,5]],"9":[[2,5],[38,6]],"10":[[1,6]],"11":[[1,6],[32,7]],"12":[[1,7],[110,8]],"13":[[1,8]],"14":[[1,8]],"15":[[1,8]],"16":[[1,8],[86,9]],"17":[[1,9]],"18":[[2,9],[73,10]],"19":[[1,10]],"20":[[1,10],[130,11]],"21":[[1,11]],"22":[[1,11]],"23":[[8,11]],"24":[[1,11],[22,12]],"25":[[1,12]],"26":[[1,12]],"27":[[1,12],[6,13]],"28":[[1,13]],"29":[[1,13],[55,14]],"30":[[1,14]],"31":[[1,14]],"32":[[1,14]],"33":[[1,14]],"34":[[2,14],[43,15]],"35":[[1,15]],"36":[[1,15]],"37":[[1,15]],"38":[[1,15]],"39":[[2,15],[8,16]],"40":[[1,16]],"41":[[1,16]],"42":[[2,16]],"43":[[1,16],[4,17]],"44":[[1,17]],"45":[[1,17]],"46":[[1,17]],"47":[[3,17]],"48":[[2,17],[27,18]],"49":[[1,18]],"50":[[1,18]],"51":[[1,18]],"52":[[13,18]],"53":[[11,18]],"54":[[4,18]],"55":[[2,18]],"56":[[16,18]],"57":[[4,18]],"58":[[1,18],[2,19]],"59":[[2,19]],"60":[[1,19]],"61":[[5,19]],"62":[[2,19]],"63":[[1,19]],"64":[[2,19]],"65":[[1,19]],"66":[[1,19]],"67":[[3,19]],"68":[[1,19]],"69":[[3,19]],"70":[[1,19]],"71":[[3,19],[21,20]],"72":[[1,20]],"73":[[3,20]],"74":[[5,20]],"75":[[1,20]],"76":[[1,20]],"77":[[5,20]],"78":[[10,20]],"79":[[3,20]],"80":[[2,20]],"81":[[6,20]],"82":[[7,20]],"83":[[2,20]],"84":[[6,20]],"85":[[5,20]],"86":[[2,20]],"87":[[3,20]],"88":[[4,20]],"89":[[3,20]],"90":[[1,20]],"91":[[2,20]],"92":[[2,20]],"93":[[2,20]],"94":[[6,20]],"96":[[1,20]],"97":[[2,20]],"98":[[4,20]],"99":[[6,20]],"100":[[1,20]],"101":[[3,20]],"102":[[3,21]],"104":[[2,21]],"105":[[1,21]],"106":[[1,21]],"107":[[1,21]],"108":[[3,21]],"109":[[3,21]],"110":[[1,21]],"111":[[1,21]],"112":[[4,21]],"114":[[1,21]]};
function qchunks(su){const m=QM[su];if(!m)return [];const o=[];for(let i=0;i<m.length;i++){const c=m[i][1];if(o.indexOf(c)<0)o.push(c)}return o}
window.QPX['q']=function(b,s,a){
  b.innerHTML='<div class="na">جارٍ التحميل…</div>';
  const cs=qchunks(s);
  if(!cs.length){b.innerHTML='<div class="na">غير متاح لهذه الآية: لا يوجد نص قراءات في المصدر.</div>';return}
  Promise.all(cs.map(function(c){return loadJS('qir'+c+'.js')})).then(function(){
    const rows=window.QPD&&window.QPD[s]&&window.QPD[s][a];
    if(!rows){b.innerHTML='<div class="na">غير متاح لهذه الآية: لا يوجد نص قراءات في المصدر.</div>';return}
    let h='<div class="qwarn">مصدر بحثي: نص القراءات كما ورد في الموسوعة القرآنية، دون تعديل منا.</div>';
    rows.forEach(function(w){
      h+='<div class="qr"><div class="rwh">'+esc(w[0]||'')+'</div>';
      (w[1]||[]).forEach(function(q){
        if(q[0])h+='<div class="rd">'+esc(q[0])+'</div>';
        if(q[1]&&q[1].length)h+='<div class="rr">'+esc(q[1].join('، '))+'</div>';
      });
      h+='</div>';
    });
    b.innerHTML=h;
  });
};})();

// ---- offline: background precache of tab data (after idle, never blocks) ----
(function(){
if(!('serviceWorker' in navigator))return;
let el=null;
function bar(txt){
  if(!txt||1){if(el){el.remove();el=null}return}
  if(!el){el=document.createElement('div');el.id='pcu';
    el.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 6px);z-index:60;background:var(--card);color:var(--mut);border:1px solid var(--bd);border-radius:999px;padding:3px 10px;font-size:11px;pointer-events:none;opacity:.9';
    document.body.appendChild(el)}
  el.textContent=txt;
}
function idle(f){if(window.requestIdleCallback)requestIdleCallback(f,{timeout:8000});else setTimeout(f,3000)}
function run(){
  navigator.serviceWorker.ready.then(function(r){const w=r.active;if(w){bar('تحميل بيانات التبويبات للعمل دون اتصال…');w.postMessage({type:'precache'})}});
}
navigator.serviceWorker.addEventListener('message',function(e){
  const d=e.data||{};if(d.type!=='precache')return;
  if(d.total&&d.done>=d.total){bar('');return}
  bar('تحميل بيانات التبويبات للعمل دون اتصال '+Math.round(d.done*100/(d.total||1))+'٪');
});
if(document.readyState==='complete')idle(run);else addEventListener('load',function(){idle(run)});
})();
})();

;(function(){try{var st=document.createElement('style');st.textContent='.pgbody{padding-left:max(4px,env(safe-area-inset-left))!important;padding-right:max(4px,env(safe-area-inset-right))!important}';document.head.appendChild(st)}catch(e){}})();
