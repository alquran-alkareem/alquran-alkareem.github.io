/* tajweed.js: tajweed coloring. Rule data: Quran.com API v4 (uthmani_tajweed), aligned letter by letter to the site's Tanzil text (tj.js). Text itself is never changed. */
(function(){
const RULES=[
['madda_normal','مد طبيعي','٢ حركتين','#e8579f'],
['madda_permissible','مد جائز (عارض / لين / منفصل)','٢ أو ٤ أو ٦ حركات','#f57c00'],
['madda_obligatory','مد واجب (متصل)','٤ أو ٥ حركات','#d6336c'],
['madda_necessary','مد لازم','٦ حركات','#d50000'],
['ghunnah','غنة','نون وميم مشددتان','#1e9e4f'],
['ikhafa','إخفاء','','#1e9e4f'],
['ikhafa_shafawi','إخفاء شفوي','','#1e9e4f'],
['idgham_ghunnah','إدغام بغنة','','#8a8a8a'],
['idgham_wo_ghunnah','إدغام بلا غنة','','#8a8a8a'],
['idgham_shafawi','إدغام شفوي','','#8a8a8a'],
['idgham_mutajanisayn','إدغام متجانسين','','#8a8a8a'],
['idgham_mutaqaribayn','إدغام متقاربين','','#8a8a8a'],
['iqlab','إقلاب','','#1e9e4f'],
['qalaqah','قلقلة','','#009ec2'],
['ham_wasl','همزة الوصل','','#8a8a8a'],
['laam_shamsiyah','لام شمسية','','#8a8a8a'],
['slnt','حرف لا يُنطق','','#8a8a8a'],
['tafkhim','تفخيم','','#1f5fbf']];
const DK={'madda_normal': '#fec1e0', 'madda_permissible': '#fe8e3c', 'madda_obligatory': '#fd5f90', 'madda_necessary': '#f20000', 'ghunnah': '#28b45d', 'ikhafa': '#28b45d', 'ikhafa_shafawi': '#28b45d', 'iqlab': '#28b45d', 'qalaqah': '#08dafd', 'idgham_ghunnah': '#999999', 'idgham_wo_ghunnah': '#999999', 'idgham_shafawi': '#999999', 'idgham_mutajanisayn': '#999999', 'idgham_mutaqaribayn': '#999999', 'ham_wasl': '#999999', 'laam_shamsiyah': '#999999', 'slnt': '#999999', 'tafkhim': '#3d84d6'};const lighten=(h,k)=>{const n=parseInt(h.slice(1),16);const f=c=>Math.round(c+(255-c)*k);return '#'+[n>>16,n>>8&255,n&255].map(f).map(x=>x.toString(16).padStart(2,'0')).join('')};
const st=document.createElement('style');
st.textContent=RULES.map(r=>`.tj-${r[0]}{color:${r[3]}}body.dark .tj-${r[0]}{color:${DK[r[0]]}}.tjd-${r[0]}{background:${r[3]}!important}body.dark .tjd-${r[0]}{background:${DK[r[0]]}!important}`).join('')+
`.xx{}.tjp .mi{display:flex;width:100%;align-items:center;gap:12px;padding:11px 8px;border:0;border-bottom:1px solid var(--bd);border-radius:0;background:none;font-size:16px;text-align:right;color:var(--fg)}.tjp .mi b{width:26px;text-align:center;font-weight:400;font-size:20px;color:var(--gold)}.tjp .tgl{margin-inline-start:auto;font-size:12px;padding:2px 10px;border-radius:12px;border:1px solid var(--bd);color:var(--mut)}.tjp.on .tgl{background:var(--ac);color:var(--card);border-color:var(--ac)}.tjl{display:none;padding:6px 4px}.tjp.on .tjl{display:block}.tjl div{display:flex;align-items:center;gap:8px;padding:4px 2px;font-size:14px}.tjl i{width:14px;height:14px;border-radius:50%;flex:none}.tjl small{color:var(--mut);font-size:11px;margin-inline-start:auto}.tjn{font-size:11px;color:var(--mut);padding:4px 2px}`;
st.textContent+=`.tg-m2{background:#e8579f}body.dark .tg-m2{background:#fec1e0}.tg-perm{background:#f57c00}body.dark .tg-perm{background:#fe8e3c}.tg-wajib{background:#d6336c}body.dark .tg-wajib{background:#fd5f90}.tg-lazim{background:#d50000}body.dark .tg-lazim{background:#f20000}.tg-grn{background:#1e9e4f}body.dark .tg-grn{background:#28b45d}.tg-gry{background:#8a8a8a}body.dark .tg-gry{background:#999999}.tg-taf{background:#1f5fbf}body.dark .tg-taf{background:#3d84d6}.tg-qal{background:#009ec2}body.dark .tg-qal{background:#08dafd}.tjl{display:grid!important;grid-template-columns:1fr 1fr;gap:0;border:1px solid var(--bd);border-radius:12px;padding:10px 8px!important;margin-top:10px}.tjl div{padding:12px 4px!important;gap:10px!important;font-size:15px!important;line-height:1.5}.tjl i{width:30px!important;height:30px!important}.tjl span{flex:1}.tjn{font-size:10.5px!important;line-height:1.6;text-align:center;margin-top:10px}`;
st.textContent+=`.tbb{background:none;border:0;padding:4px 7px;color:var(--ac);display:flex;align-items:center}.tbb svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.tjo{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:60;display:none;align-items:flex-end;justify-content:center}.tjo.open{display:flex}.tjs{background:var(--card);color:var(--fg);width:min(100%,460px);max-height:86vh;overflow-y:auto;border-radius:16px 16px 0 0;padding:14px 16px 22px;border-top:2px solid var(--gold)}.tjs h3{margin:0;font-family:var(--q);font-weight:400;font-size:22px;color:var(--ac);flex:1}.tjh{display:flex;align-items:center;gap:8px;margin-bottom:6px}.tjh button{background:none;border:0;font-size:20px;color:var(--mut)}.tjr{display:flex;align-items:center;justify-content:space-between;padding:12px 4px;border-bottom:1px solid var(--bd);font-size:16px}.tsw{width:46px;height:26px;border-radius:13px;background:var(--bd);position:relative;border:0;padding:0;transition:background .2s}.tsw:after{content:"";position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:right .2s}.tsw.on{background:var(--ac)}.tsw.on:after{right:23px}.tjl{display:block;padding:4px 0}.tjl.off{opacity:.45}.tjl div{padding:7px 2px}.tjl i{width:18px;height:18px}`;
document.head.appendChild(st);
const KEY='qtj';let on=false;try{on=localStorage.getItem(KEY)==='1'}catch(e){}
let D=null,loading=false;
const cache={};
function spans(s,a){const k=s+':'+a;if(cache[k])return cache[k];const str=D.d[s-1][a-1];const out=[];if(str){let p=0;for(const tok of str.split(';')){const [d,l,c]=tok.split(',').map(Number);p+=d;out.push([p,p+l,D.codes[c]]);p+=l}}if(window.TKP){const ts=(window.TKP[s-1]||[])[a-1];if(ts){let q=0;for(const tok of ts.split(';')){const [d,l]=tok.split(',').map(Number);q+=d;out.push([q,q+l,'tafkhim']);q+=l}out.sort((x,y)=>x[0]-y[0])}}return cache[k]=out}
const PRI={madda_necessary:7,madda_obligatory:6,madda_permissible:5,madda_normal:4,qalaqah:3,ghunnah:2,ikhafa:2,ikhafa_shafawi:2,iqlab:2,tafkhim:1};
/* Colouring is per letter again, but a letter is never separated from its own diacritics,
   and every boundary between two coloured pieces carries a ZERO WIDTH JOINER on both sides.
   Without the joiners, engines that shape each inline box on its own (WebKit) draw the
   letters in isolated/final form: the word gets wider and the mushaf line falls apart. */
const ZWJ='\u200d',MRK=/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed\u08d3-\u08ff]/,RJ='آأؤإاةدذرزوٱى';
const jt=c=>c==='ء'?'U':MRK.test(c)?'M':RJ.indexOf(c)>=0?'R':'D';
const joinFwd=c=>jt(c)==='D',joinBack=c=>jt(c)==='D'||jt(c)==='R';
const baseEnd=(t,i)=>{while(i>=0&&MRK.test(t[i]))i--;return i>=0?t[i]:''};
function runs(s,a){const k='u'+s+':'+a;if(cache[k])return cache[k];
  const t=Q[s-1].v[a-1],n=t.length,sp=spans(s,a),rule=new Array(n);
  for(const[b,e,c]of sp){const p=PRI[c]||0;for(let i=Math.max(0,b);i<e&&i<n;i++){const cur=rule[i];if(!cur||p>(PRI[cur]||0))rule[i]=c}}
  const out=[];let i=0;
  while(i<n){let j=i+1;while(j<n&&MRK.test(t[j]))j++;
    let r=null,rp=-1;for(let x=i;x<j;x++){const c=rule[x];if(c&&(PRI[c]||0)>rp){rp=PRI[c]||0;r=c}}
    const p=out[out.length-1];
    if(p&&p.r===r){p.e=j}else out.push({b:i,e:j,r});
    i=j}
  return cache[k]=out}
/* Blink and Gecko shape a whole line at once, so plain inline spans keep the word intact and
   no joiner is needed. WebKit shapes every inline box on its own, so there the joiners are the
   only thing that keeps the letters connected. One probe tells which engine we are on. */
let ZM=null;
function needZwj(){if(ZM!=null)return ZM;
  try{const d=document.createElement('div');
    d.style.cssText='position:absolute;left:-99999px;top:0;white-space:nowrap;direction:rtl;font-family:"UHafs",serif;font-size:40px';
    d.textContent='بِبِ';document.body.appendChild(d);const a=d.getBoundingClientRect().width;
    d.innerHTML='بِ<span>بِ</span>';const b=d.getBoundingClientRect().width;
    d.remove();ZM=!(a>0)||Math.abs(b-a)/a>0.004;
  }catch(e){ZM=false}
  return ZM}
function piece(t,segs,i){const sg=segs[i],nx=segs[i+1],pv=segs[i-1];let pre='',post='';
  if(ZM&&pv){const A=baseEnd(t,pv.e-1),B=t[sg.b];if(A&&B&&joinFwd(A)&&joinBack(B))pre=ZWJ}
  if(ZM&&nx){const A=baseEnd(t,sg.e-1),B=t[nx.b];if(A&&B&&joinFwd(A)&&joinBack(B))post=ZWJ}
  const txt=pre+DM(t.slice(sg.b,sg.e))+post;
  return sg.r?'<span class="tj-'+sg.r+'">'+txt+'</span>':txt}
function mergeTo(segs,n){const out=segs.slice();
  while(out.length>n){let bi=0,bl=1e9;
    for(let i=0;i<out.length-1;i++){const l=out[i+1].e-out[i].b;if(l<bl){bl=l;bi=i}}
    const A=out[bi],B=out[bi+1],r=((PRI[A.r]||0)>=(PRI[B.r]||0))?A.r:B.r;
    out.splice(bi,2,{b:A.b,e:B.e,r})}
  return out}
function emit(s,a,b0,e0,n){const t=Q[s-1].v[a-1],segs0=[];
  for(const r of runs(s,a)){const b=Math.max(r.b,b0),e=Math.min(r.e,e0);if(e<=b)continue;
    const p=segs0[segs0.length-1];if(p&&p.r===r.r){p.e=e}else segs0.push({b,e,r:r.r})}
  const segs=n?mergeTo(segs0,n):segs0;
  let h='';for(let i=0;i<segs.length;i++)h+=piece(t,segs,i);
  return h}
window.DT=function(s,a,b0,e0){
  const t=Q[s-1].v[a-1];
  if(b0!=null){if(!on||!D)return DM(t.slice(b0,e0));return emit(s,a,b0,e0)}
  if(!on||!D)return DM(t);
  const re=/\S+/g;let out='',last=0,m;
  while((m=re.exec(t))){out+=DM(t.slice(last,m.index));out+=emit(s,a,m.index,m.index+m[0].length);last=m.index+m[0].length}
  return out+DM(t.slice(last));
};
function load(cb){if(D)return cb();if(loading)return;loading=true;window.TJP=window.TJP||[];let n=0;const fail=()=>{loading=false;on=false;try{localStorage.setItem(KEY,'0')}catch(e){}ui();alert('تعذر تحميل بيانات التجويد')};const done=()=>{if(++n<5)return;const P=window.TJP.slice().sort((x,y)=>(x.a||0)-(y.a||0));if(P.length<4)return fail();D={codes:P[0].codes,d:[].concat(...P.map(p=>p.d))};loading=false;cb()};for(let i=1;i<=4;i++){const sc=document.createElement('script');sc.src='tj'+i+'.js';sc.onload=done;sc.onerror=fail;document.head.appendChild(sc)}{const sc=document.createElement('script');sc.src='tk.js';sc.onload=done;sc.onerror=done;document.head.appendChild(sc)}}
function ui(){document.body.classList.toggle('tjc',on&&needZwj());if(!sw)return;sw.classList.toggle('on',on);sw.setAttribute('aria-checked',on);lg.classList.toggle('off',!on)}
function setOn(v,after){on=v;try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}ui();const rr=()=>{try{route()}catch(e){location.reload()}};if(v&&!D)load(rr);else rr()}
const THEMES=['sepia','dark','light'];
function cycleTheme(){const i=THEMES.indexOf(S.theme);S.theme=THEMES[(i+1)%3];saveS();document.body.classList.remove('dark','sepia');if(S.theme!=='light')document.body.classList.add(S.theme)}
function mount(){const hd=document.querySelector('header');if(!hd||document.getElementById('tjb'))return;
const hx=document.getElementById('hx');
const mk=(id,label,svg,fn)=>{const b=document.createElement('button');b.id=id;b.className='tbb';b.setAttribute('aria-label',label);b.innerHTML=svg;b.onclick=fn;hd.insertBefore(b,hx);return b};
mk('thb','تغيير المظهر: ورقي / غامق / فاتح','<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>',cycleTheme);
mk('tjb','التجويد','<svg viewBox="0 0 24 24"><rect x="8" y="3" width="12" height="15" rx="2"/><path d="M5 7v12a2 2 0 0 0 2 2h9M11 8h6M11 12h6"/></svg>',()=>{ov.classList.add('open')});
ov=document.createElement('div');ov.className='tjo';
ov.innerHTML='<div class="tjs" role="dialog" aria-label="التجويد"><div class="tjh"><h3>التجويد</h3><button aria-label="إغلاق">✕</button></div><div class="tjr"><span>تلوين أحكام التجويد</span><button class="tsw" role="switch" aria-label="تشغيل التجويد"></button></div><div class="tjl"><div><i class="tg-m2"></i><span>مدّ حركتان</span></div><div><i class="tg-perm"></i><span>مدّ ٢ أو ٤ أو ٦ جوازا</span></div><div><i class="tg-wajib"></i><span>مدّ واجب ٤ أو ٥ حركات</span></div><div><i class="tg-lazim"></i><span>مدّ ٦ حركات لزوما</span></div><div><i class="tg-grn"></i><span>إخفاء ، ومواقع الغُنَّة (حركتان)</span></div><div><i class="tg-gry"></i><span>إدغام ، وما لا يُلفَظ</span></div><div><i class="tg-taf"></i><span>تفخيم</span></div><div><i class="tg-qal"></i><span>قلقلة</span></div></div><div class="tjn">مصادر الألوان: أحكام التجويد من Quran.com (uthmani_tajweed)، والتفخيم من Quran Lab (quran-tajweed-phonetics، رخصة Quran-Lab No-Profit License 1.2). نص القرآن لم يتغير.</div></div>';
document.body.appendChild(ov);
sw=ov.querySelector('.tsw');lg=ov.querySelector('.tjl');
ov.onclick=e=>{if(e.target===ov||e.target.closest('.tjh button'))ov.classList.remove('open')};
sw.onclick=()=>setOn(!on);
addEventListener('keydown',e=>{if(e.key==='Escape')ov.classList.remove('open')});
ui();if(on&&!D)load(()=>{try{route()}catch(e){}})}
function redetect(){if(!window.DT)return;const before=ZM;ZM=null;const now=needZwj();if(now!==before){ui();try{route()}catch(e){}}}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(redetect);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
