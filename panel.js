/* panel.js: long-press an ayah to open the ayah panel (header, ayah, tabs, side actions). */
(function(){
const N=window.N||(n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]));
const TABS=[['m','المعنى'],['s','التصريف'],['i','الإعراب'],['q','القراءات']];
const SRC={
 m:'المعنى: التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف، عبر موسوعة القرآن الكريم QuranEnc.com.',
 s:'التصريف: لا يوجد مصدر صرفي مرخّص جاهز بعد.',
 i:'الإعراب: لا يوجد مصدر إعرابي مرخّص جاهز بعد.',
 q:'القراءات: لم يتوفر لها مصدر علمي مرخّص بعد.'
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
.qpa{position:relative;flex:none;background:var(--card);border:1px solid var(--bd);border-radius:16px;padding:12px 14px 10px}
.qpa .t{font-family:var(--q);font-size:24px;line-height:2.05;text-align:right;max-height:30vh;overflow:auto;scrollbar-width:thin}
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
document.head.appendChild(st);
let ov=null,cur=null;
function close(){if(ov){ov.remove();ov=null;cur=null}}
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
function open(s,a){
  close();cur={s,a};
  const svg='<svg viewBox="0 0 40 40"><polygon points="'+starPts(20,20,19,14.2,8)+'" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  ov=document.createElement('div');ov.className='qpo';
  ov.innerHTML=
   '<div class="qps" role="dialog" aria-label="تفاصيل الآية">'+
    '<div class="qph">'+
      '<div class="qsn"><b>سورة '+esc(Q[s-1].n)+'</b><span class="qbd">'+svg+'<i>'+N(s)+'</i></span><span class="qjz">'+esc(juzOf(s,a))+'</span></div>'+
      '<button class="qsh" aria-label="مشاركة الآية">'+ICON.share+'</button>'+
    '</div>'+
    '<div class="qpa"><div class="t q">'+(window.DT?DT(s,a):DM(esc(Q[s-1].v[a-1])))+'</div><span class="n">'+N(s)+':'+N(a)+'</span></div>'+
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
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
addEventListener('hashchange',close);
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
  b.className='mi';b.id='updchk';b.innerHTML='<b>\u27F3</b>\u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u062D\u062F\u064A\u062B\u0627\u062A';
  const sec=document.createElement('div');sec.className='sec';sec.textContent='\u0627\u0644\u062A\u0637\u0628\u064A\u0642';
  const cred=dw.querySelector('.cred');
  if(cred){dw.insertBefore(sec,cred);dw.insertBefore(b,cred)}else{dw.append(sec,b)}
  const label=b.innerHTML;
  b.onclick=async function(){
    if(b.dataset.busy)return;
    const done=m=>{clearTimeout(guard);delete b.dataset.busy;b.innerHTML=label;if(m&&typeof toast==='function')toast(m)};
    const guard=setTimeout(()=>{if(b.dataset.busy)done('\u062A\u0639\u0630\u0631 \u0627\u0644\u062A\u062D\u0642\u0642 \u0627\u0644\u0622\u0646\u060C \u062C\u0631\u0651\u0628 \u0628\u0639\u062F \u0644\u062D\u0638\u0627\u062A')},15000);
    b.dataset.busy='1';b.innerHTML='<b>\u27F3</b>\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0642\u0642\u2026';
    if(!('serviceWorker' in navigator)){done('\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u062A\u062D\u062F\u064A\u062B');return}
    let reg=null;
    try{reg=await navigator.serviceWorker.getRegistration()}catch(e){}
    if(!reg){location.reload();return}
    let err=null;
    for(let i=0;i<2;i++){
      try{await reg.update();err=null;break}catch(e){err=e;await new Promise(r=>setTimeout(r,900))}
    }
    let w=reg.waiting||reg.installing;
    if(!w){done(err?'\u062A\u0639\u0630\u0631 \u0627\u0644\u062A\u062D\u0642\u0642 \u0627\u0644\u0622\u0646\u060C \u062C\u0631\u0651\u0628 \u0628\u0639\u062F \u0644\u062D\u0638\u0627\u062A':'\u0623\u0646\u062A \u0639\u0644\u0649 \u0622\u062E\u0631 \u0646\u0633\u062E\u0629');return}
    if(!navigator.serviceWorker.controller&&w.state!=='installed'){done('\u0623\u0646\u062A \u0639\u0644\u0649 \u0622\u062E\u0631 \u0646\u0633\u062E\u0629');return}
    const st=await new Promise(res=>{
      if(w.state==='installed'||w.state==='activated'||w.state==='redundant')return res(w.state);
      w.addEventListener('statechange',function h(){if(w.state==='installed'||w.state==='activated'||w.state==='redundant'){w.removeEventListener('statechange',h);res(w.state)}});
    });
    if(st!=='installed'){done('\u0623\u0646\u062A \u0639\u0644\u0649 \u0622\u062E\u0631 \u0646\u0633\u062E\u0629');return}
    b.innerHTML='<b>\u27F3</b>\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u062F\u064A\u062B\u2026';
    try{navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true})}catch(e){}
    try{w.postMessage('SKIP_WAITING')}catch(e){}
    setTimeout(()=>location.reload(),3000);
  };
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind);else bind();
})();
})();
