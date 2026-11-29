/* tajweed.js: tajweed coloring. Rule data: Quran.com API v4 (uthmani_tajweed), aligned letter by letter to the site's Tanzil text (tj.js). Text itself is never changed. */
(function(){
const RULES=[
['madda_normal','مد طبيعي','٢ حركتين','#e6b800'],
['madda_permissible','مد جائز (عارض / لين / منفصل)','٢ أو ٤ أو ٦ حركات','#ff8000'],
['madda_obligatory','مد واجب (متصل)','٤ أو ٥ حركات','#e60026'],
['madda_necessary','مد لازم','٦ حركات','#6d3b1a'],
['ghunnah','غنة','نون وميم مشددتان','#2ecc40'],
['ikhafa','إخفاء','','#2979ff'],
['ikhafa_shafawi','إخفاء شفوي','','#00bcd4'],
['idgham_ghunnah','إدغام بغنة','','#00695c'],
['idgham_wo_ghunnah','إدغام بلا غنة','','#a4c400'],
['idgham_shafawi','إدغام شفوي','','#b388ff'],
['idgham_mutajanisayn','إدغام متجانسين','','#0a1f6e'],
['idgham_mutaqaribayn','إدغام متقاربين','','#ff8fab'],
['iqlab','إقلاب','','#6a0dad'],
['qalaqah','قلقلة','','#d500b0'],
['ham_wasl','همزة الوصل','','#a0522d'],
['laam_shamsiyah','لام شمسية','','#6b7b8c'],
['slnt','حرف لا يُنطق','','#b8b8b8']];
const DK={'madda_normal': '#ffd24a', 'madda_permissible': '#ff9a2e', 'madda_obligatory': '#ff4b5c', 'madda_necessary': '#b07a4f', 'ghunnah': '#5cdb6b', 'ikhafa': '#4d94ff', 'ikhafa_shafawi': '#26e0f5', 'idgham_ghunnah': '#1fb89f', 'idgham_wo_ghunnah': '#c5e61a', 'idgham_shafawi': '#c9a8ff', 'idgham_mutajanisayn': '#8a7bff', 'idgham_mutaqaribayn': '#ffa3bd', 'iqlab': '#b04dff', 'qalaqah': '#ff3fd4', 'ham_wasl': '#d9825b', 'laam_shamsiyah': '#8fa3b5', 'slnt': '#9a9a9a'};const lighten=(h,k)=>{const n=parseInt(h.slice(1),16);const f=c=>Math.round(c+(255-c)*k);return '#'+[n>>16,n>>8&255,n&255].map(f).map(x=>x.toString(16).padStart(2,'0')).join('')};
const st=document.createElement('style');
st.textContent=RULES.map(r=>`.tj-${r[0]}{color:${r[3]}}body.dark .tj-${r[0]}{color:${DK[r[0]]}}.tjd-${r[0]}{background:${r[3]}!important}body.dark .tjd-${r[0]}{background:${DK[r[0]]}!important}`).join('')+
`.xx{}.tjp .mi{display:flex;width:100%;align-items:center;gap:12px;padding:11px 8px;border:0;border-bottom:1px solid var(--bd);border-radius:0;background:none;font-size:16px;text-align:right;color:var(--fg)}.tjp .mi b{width:26px;text-align:center;font-weight:400;font-size:20px;color:var(--gold)}.tjp .tgl{margin-inline-start:auto;font-size:12px;padding:2px 10px;border-radius:12px;border:1px solid var(--bd);color:var(--mut)}.tjp.on .tgl{background:var(--ac);color:var(--card);border-color:var(--ac)}.tjl{display:none;padding:6px 4px}.tjp.on .tjl{display:block}.tjl div{display:flex;align-items:center;gap:8px;padding:4px 2px;font-size:14px}.tjl i{width:14px;height:14px;border-radius:50%;flex:none}.tjl small{color:var(--mut);font-size:11px;margin-inline-start:auto}.tjn{font-size:11px;color:var(--mut);padding:4px 2px}`;
st.textContent+=`.tbb{background:none;border:0;padding:4px 7px;color:var(--ac);display:flex;align-items:center}.tbb svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.tjo{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:60;display:none;align-items:flex-end;justify-content:center}.tjo.open{display:flex}.tjs{background:var(--card);color:var(--fg);width:min(100%,460px);max-height:86vh;overflow-y:auto;border-radius:16px 16px 0 0;padding:14px 16px 22px;border-top:2px solid var(--gold)}.tjs h3{margin:0;font-family:var(--q);font-weight:400;font-size:22px;color:var(--ac);flex:1}.tjh{display:flex;align-items:center;gap:8px;margin-bottom:6px}.tjh button{background:none;border:0;font-size:20px;color:var(--mut)}.tjr{display:flex;align-items:center;justify-content:space-between;padding:12px 4px;border-bottom:1px solid var(--bd);font-size:16px}.tsw{width:46px;height:26px;border-radius:13px;background:var(--bd);position:relative;border:0;padding:0;transition:background .2s}.tsw:after{content:"";position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:right .2s}.tsw.on{background:var(--ac)}.tsw.on:after{right:23px}.tjl{display:block;padding:4px 0}.tjl.off{opacity:.45}.tjl div{padding:7px 2px}.tjl i{width:18px;height:18px}`;
document.head.appendChild(st);
const KEY='qtj';let on=false;try{on=localStorage.getItem(KEY)==='1'}catch(e){}
let D=null,loading=false;
const cache={};
function spans(s,a){const k=s+':'+a;if(cache[k])return cache[k];const str=D.d[s-1][a-1];const out=[];if(str){let p=0;for(const tok of str.split(';')){const [d,l,c]=tok.split(',').map(Number);p+=d;out.push([p,p+l,D.codes[c]]);p+=l}}return cache[k]=out}
window.DT=function(s,a,b0,e0){const t=Q[s-1].v[a-1];if(b0==null){b0=0;e0=t.length}if(!on||!D)return DM(t.slice(b0,e0));const sp=spans(s,a);let h='',p=b0;for(const[b,e,c]of sp){if(e<=b0)continue;if(b>=e0)break;const bb=Math.max(b,b0),ee=Math.min(e,e0);if(bb>p)h+=DM(t.slice(p,bb));h+='<span class="tj-'+c+'">'+DM(t.slice(bb,ee))+'</span>';p=ee}if(p<e0)h+=DM(t.slice(p,e0));return h};
function load(cb){if(D)return cb();if(loading)return;loading=true;window.TJP=window.TJP||[];let n=0;const fail=()=>{loading=false;on=false;try{localStorage.setItem(KEY,'0')}catch(e){}ui();alert('تعذر تحميل بيانات التجويد')};const done=()=>{if(++n<4)return;const P=window.TJP.slice().sort((x,y)=>(x.a||0)-(y.a||0));if(P.length<4)return fail();D={codes:P[0].codes,d:[].concat(...P.map(p=>p.d))};loading=false;cb()};for(let i=1;i<=4;i++){const sc=document.createElement('script');sc.src='tj'+i+'.js';sc.onload=done;sc.onerror=fail;document.head.appendChild(sc)}}
function ui(){if(!sw)return;sw.classList.toggle('on',on);sw.setAttribute('aria-checked',on);lg.classList.toggle('off',!on)}
function setOn(v,after){on=v;try{localStorage.setItem(KEY,v?'1':'0')}catch(e){}ui();const rr=()=>{try{route()}catch(e){location.reload()}};if(v&&!D)load(rr);else rr()}
const THEMES=['sepia','dark','light'];
function cycleTheme(){const i=THEMES.indexOf(S.theme);S.theme=THEMES[(i+1)%3];saveS();document.body.classList.remove('dark','sepia');if(S.theme!=='light')document.body.classList.add(S.theme)}
function mount(){const hd=document.querySelector('header');if(!hd||document.getElementById('tjb'))return;
const hx=document.getElementById('hx');
const mk=(id,label,svg,fn)=>{const b=document.createElement('button');b.id=id;b.className='tbb';b.setAttribute('aria-label',label);b.innerHTML=svg;b.onclick=fn;hd.insertBefore(b,hx);return b};
mk('thb','تغيير المظهر: ورقي / غامق / فاتح','<svg viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/></svg>',cycleTheme);
mk('tjb','التجويد','<svg viewBox="0 0 24 24"><rect x="8" y="3" width="12" height="15" rx="2"/><path d="M5 7v12a2 2 0 0 0 2 2h9M11 8h6M11 12h6"/></svg>',()=>{ov.classList.add('open')});
ov=document.createElement('div');ov.className='tjo';
ov.innerHTML='<div class="tjs" role="dialog" aria-label="التجويد"><div class="tjh"><h3>التجويد</h3><button aria-label="إغلاق">✕</button></div><div class="tjr"><span>تلوين أحكام التجويد</span><button class="tsw" role="switch" aria-label="تشغيل التجويد"></button></div><div class="tjl">'+RULES.map(r=>`<div><i class="tjd-${r[0]}"></i>${r[1]}${r[2]?`<small>${r[2]}</small>`:''}</div>`).join('')+'</div><div class="tjn">ألوان الأحكام من بيانات التجويد في Quran.com. نص القرآن لم يتغير.</div></div>';
document.body.appendChild(ov);
sw=ov.querySelector('.tsw');lg=ov.querySelector('.tjl');
ov.onclick=e=>{if(e.target===ov||e.target.closest('.tjh button'))ov.classList.remove('open')};
sw.onclick=()=>setOn(!on);
addEventListener('keydown',e=>{if(e.key==='Escape')ov.classList.remove('open')});
ui();if(on&&!D)load(()=>{try{route()}catch(e){}})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
