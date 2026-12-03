/* panel.js: long-press an ayah to open a panel with four tabs: المعنى / التصريف / الإعراب / القراءات. */
(function(){
const N=window.N||(n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]));
const TABS=[['m','المعنى'],['s','التصريف'],['i','الإعراب'],['q','القراءات']];
const SRC={m:'المعنى: التفسير الميسر، مجمع الملك فهد لطباعة المصحف الشريف، عبر موسوعة القرآن الكريم QuranEnc.com.',
 q:'القراءات: لم يتوفر لها مصدر علمي مرخّص بعد.'};
const st=document.createElement('style');
st.textContent=`.qpo{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:70;display:flex;align-items:flex-end;justify-content:center}.qps{background:var(--card);color:var(--fg);width:min(100%,640px);height:78vh;display:flex;flex-direction:column;border-radius:18px 18px 0 0;border-top:3px solid var(--gold);padding:12px 14px 10px}.qph{display:flex;align-items:center;gap:8px;margin-bottom:8px}.qph b{flex:1;font-weight:400;color:var(--ac);font-size:17px}.qph button{background:none;border:0;font-size:20px;color:var(--mut)}.qpa{font-family:var(--q);font-size:22px;line-height:2;max-height:96px;overflow:auto;border:1px solid var(--bd);border-radius:12px;padding:6px 12px;margin-bottom:8px}.qpt{display:flex;border:1px solid var(--bd);border-radius:12px;overflow:hidden;margin-bottom:8px}.qpt button{flex:1;background:none;border:0;padding:10px 2px;font-size:15px;color:var(--fg);font-family:inherit}.qpt button.on{background:var(--ac);color:var(--card)}.qpb{flex:1;overflow:auto;border:1px solid var(--bd);border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.9}.qpb .na{color:var(--mut);font-size:15px}.qpb .nt{margin-top:10px;font-size:14px;color:var(--mut)}.qpf{font-size:10.5px;line-height:1.6;color:var(--mut);margin-top:8px;text-align:center}`;
document.head.appendChild(st);
let ov=null,cur=null;
function close(){if(ov){ov.remove();ov=null}}
async function fill(t){
  const b=ov&&ov.querySelector('.qpb');if(!b)return;const {s,a}=cur;
  if(t==='m'){
    b.textContent='جارٍ التحميل…';
    try{const m=await window.loadTafsirData(s);if(!ov||cur.s!==s||cur.a!==a||ov.dataset.t!=='m')return;const x=m[a];b.textContent=x&&x.t?x.t:'لا يوجد تفسير لهذه الآية.';if(x&&x.f){const f=document.createElement('div');f.className='nt';f.textContent=x.f;b.append(f)}}
    catch(e){if(ov&&ov.dataset.t==='m')b.textContent='تعذر تحميل التفسير (يحتاج إنترنت).'}
  }else if(window.QPX&&window.QPX[t]){window.QPX[t](b,s,a)}
  else{b.innerHTML='<div class="na">غير متاح حاليًا: لا يوجد مصدر موثوق مرخّص جاهز لهذا القسم، ولن نعرض نصًا غير موثّق.</div>'}
}
function setTab(t){if(!ov)return;ov.dataset.t=t;ov.querySelectorAll('.qpt button').forEach(x=>x.classList.toggle('on',x.dataset.t===t));fill(t);
  const f=ov.querySelector('.qpf');const srcs=[];if(t==='m')srcs.push(SRC.m);if(t==='q')srcs.push(SRC.q);if(window.QPXSRC&&window.QPXSRC[t])srcs.push(window.QPXSRC[t]);f.innerHTML=srcs.join('<br>')}
function open(s,a){
  close();cur={s,a};
  ov=document.createElement('div');ov.className='qpo';
  ov.innerHTML=`<div class="qps" role="dialog" aria-label="تفاصيل الآية"><div class="qph"><b>سورة ${Q[s-1].n} · آية ${N(a)}</b><button aria-label="إغلاق">✕</button></div><div class="qpa q">${DM(esc(Q[s-1].v[a-1]))}</div><div class="qpt">${TABS.map(x=>`<button data-t="${x[0]}">${x[1]}</button>`).join('')}</div><div class="qpb"></div><div class="qpf"></div></div>`;
  ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.qph button'))close();const b=e.target.closest('.qpt button');if(b)setTab(b.dataset.t)});
  document.body.appendChild(ov);setTab('m');
}
window.openAyahPanel=open;
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
addEventListener('hashchange',close);
// long press on an ayah
let T=null,sx=0,sy=0;
const stop=()=>{clearTimeout(T);T=null};
document.addEventListener('pointerdown',e=>{stop();if(ov)return;const v=e.target.closest&&e.target.closest('.v');if(!v||!v.dataset.s)return;sx=e.clientX;sy=e.clientY;const s=+v.dataset.s,a=+v.dataset.a;T=setTimeout(()=>{T=null;open(s,a)},560)},true);
document.addEventListener('pointermove',e=>{if(T&&(Math.abs(e.clientX-sx)>8||Math.abs(e.clientY-sy)>8))stop()},true);
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,stop,true));
})();
