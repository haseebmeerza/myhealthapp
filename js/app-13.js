/* MyHealth app - script part 13: v6.10  Search tab at the bottom: type any test, medicine or report name, get every record date-wise in one table. Loaded after app-12.js */
(function v69(){
 if(window.__v69)return;window.__v69=1;
 const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
 const nav=Q('.bottom-nav'),box=Q('.container')||document.body;
 if(!nav||Q('#srch'))return;
 const st=document.createElement('style');
 st.textContent='html body .bottom-nav{display:grid !important;grid-template-columns:repeat(5,1fr) !important;gap:5px !important;padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px)) !important;background:#eef8f0 !important}html body .bottom-nav button[data-tab]{background:#fff !important;border:1.5px solid #86b99a !important;border-radius:10px !important;font-size:12px !important;font-weight:800 !important;color:#14532d !important;white-space:nowrap;min-width:0;min-height:50px !important;padding:4px 1px !important}html body .bottom-nav button[data-tab].on{background:#15803d !important;border-color:#15803d !important;color:#fff !important}#srch .sr-in{display:flex;gap:8px;position:sticky;top:0;z-index:5;background:#f1f5f9;padding:8px 0}#srch .sr-in input{flex:1;min-width:0;padding:11px 12px;font-size:1rem;border:1.5px solid #15803d;border-radius:8px;background:#fff;outline:none}#srch .sr-in button{padding:0 14px;border:0;border-radius:8px;background:#e2e8f0;font-size:1rem}#srch .sr-n{font-size:.78rem;color:#64748b;margin:4px 0}#srch td.H{color:#b91c1c;font-weight:700}#srch td.L{color:#b45309;font-weight:700}#srch .sr-t{font-size:.72rem;color:#64748b;display:block}#srch table{width:100%}';
 document.head.appendChild(st);
 const sec=document.createElement('section');sec.id='srch';sec.className='page-section';
 sec.innerHTML='<div class="sr-in"><input id="srQ" type="search" placeholder="Search test, medicine or report name" autocomplete="off" enterkeyhint="search"><button type="button" id="srX" aria-label="Clear">✕</button></div><div id="srOut"></div>';
 box.appendChild(sec);
 const b=document.createElement('button');b.dataset.tab='search';b.setAttribute('onclick',"closeOverlays();navigateTo('srch')");b.innerHTML='<span class="i">🔍</span>Search';
 {const cb=nav.querySelector('button[data-tab="care"]');if(cb&&cb.lastChild&&cb.lastChild.nodeType===3)cb.lastChild.nodeValue='Drs'}
 const bs=nav.querySelectorAll('button');if(bs.length>=2)nav.insertBefore(b,bs[2]);else nav.appendChild(b);
 const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();
 const typeOf=r=>{const k=sc(r),c=(window.CATS||[]).find(i=>i[0]===k);return c?c[2]:'Report'};
 const num=r=>/^\d{4}-\d\d-\d\d/.test(r.date||'')?r.date:'';
 function find(q){
  const w=norm(q).split(' ').filter(Boolean),out=[];if(!w.length)return out;
  const hit=s=>{const n=' '+norm(s)+' ';return w.every(x=>n.includes(x))};
  R.forEach(r=>{
   const x=X(r)||{},k=sc(r),d=num(r),rep=dispTitle(r);let got=false;
   (x.t||[]).forEach(t=>{if(hit(t.n)){got=true;out.push({d,id:r.id,ty:'Lab test',n:t.n,v:t.v,f:t.f,rep})}});
   (x.m||[]).forEach(m=>{if(hit(m.n+' '+(m.f||''))){got=true;out.push({d,id:r.id,ty:'Medicine',n:m.n,v:[m.d,m.f].filter(Boolean).join(' · '),f:'',rep})}});
   if(!got&&hit([x.h,x.s,r.title,r.name,x.hp].filter(Boolean).join(' '))){
    out.push({d,id:r.id,ty:typeOf(r),n:x.h||x.s||rep,v:[x.k,x.f||x.i].filter(Boolean).join(' · ')||(k==='lab'&&x.t?x.t.map(t=>t.n+' '+t.v).join(', ').slice(0,200):''),f:'',rep})}
  });
  return out.sort((a,b)=>(!a.d)-(!b.d)||(a.d<b.d?1:a.d>b.d?-1:0));
 }
 function run(){
  const q=Q('#srQ').value,o=Q('#srOut');
  if(!norm(q)){o.innerHTML='';return}
  const L=find(q);
  if(!L.length){o.innerHTML='<p class="mu">No record found for “'+esc(q)+'”.</p>';return}
  o.innerHTML='<div class="sr-n">'+L.length+' found</div><div class="table-wrap"><table><thead><tr><th>Date</th><th>Name</th><th>Result / Dose</th><th></th></tr></thead><tbody>'
   +L.map(i=>'<tr><td style="white-space:nowrap">'+fd(i.d)+'</td><td><b>'+esc(i.n)+'</b><span class="sr-t">'+esc(i.ty)+'</span></td><td class="'+esc(i.f)+'">'+esc(i.v||'—')+(i.f==='H'?' ↑':i.f==='L'?' ↓':'')+'</td><td><a class="doc-link" onclick="openRec(\''+esc(i.id)+'\')">Open</a></td></tr>').join('')
   +'</tbody></table></div>';
 }
 let t;Q('#srQ').addEventListener('input',()=>{clearTimeout(t);t=setTimeout(run,150)});
 Q('#srX').addEventListener('click',()=>{const i=Q('#srQ');i.value='';run();i.focus()});
 const rs=window.renderSection;
 window.renderSection=function(id){const v=rs.apply(this,arguments);
  if(id==='srch'){QA('.bottom-nav button').forEach(x=>x.classList.toggle('on',x.dataset.tab==='search'));run();setTimeout(()=>{const i=Q('#srQ');if(i&&!i.value)i.focus()},120)}
  return v};
})();
