/* MyHealth app - script part 15: v6.12  (1) Confirmed Diagnosis & Surgical Summary back on Home, (2) bottom "Record" tab holding Summary + Analysis, (3) bottom "Due Test" tab: which tests/scans are due after the latest report. Loaded after app-14.js */
(function v612(){
 if(window.__v612)return;window.__v612=1;
 const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
 const nav=Q('.bottom-nav'),box=Q('.container')||document.body;
 const iso=d=>/^\d{4}-\d\d-\d\d/.test(d||'')?String(d).slice(0,10):'';
 const DAY=86400000;

 /* ---------- styles ---------- */
 if(!Q('#v612css')){const st=document.createElement('style');st.id='v612css';
  st.textContent='#record .rbtn{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;background:#fff;border:1.5px solid #86b99a;border-radius:10px;padding:16px 14px;margin:0 0 10px;font-size:1rem;font-weight:800;color:#14532d;text-align:left;cursor:pointer}#record .rbtn:active{background:#eef8f0}#record .rbtn small{display:block;font-weight:500;font-size:.78rem;color:#64748b}#record .rbtn .ri{font-size:1.6rem}'
  +'#dxCard{padding:12px !important}#dxCard h2{font-size:1rem !important}#dxCard p{font-size:.86rem;margin:6px 0}'
  +'#due h2{font-size:1rem;margin:0 0 6px}#due table{width:100%}#due td small{display:block;font-size:.72rem;color:#64748b;font-weight:400}#due tr.od td{background:#fef2f2}#due tr.sn td{background:#fffbeb}#due .s-od{color:#b91c1c;font-weight:800}#due .s-sn{color:#b45309;font-weight:800}#due .s-ok{color:#15803d;font-weight:800}#due .dchips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 2px}#due .dchip{background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;border-radius:999px;padding:3px 10px;font-size:.78rem;font-weight:700}#due .dchip.sn{background:#fef3c7;color:#92400e;border-color:#fcd34d}#due .nb{font-size:.76rem;color:#64748b;margin-top:8px}#due .nb a{color:#0f766e}';
  document.head.appendChild(st)}

 /* ---------- 1. Confirmed Diagnosis & Surgical Summary back on Home ---------- */
 const rh=Q('#recHome');
 if(rh&&!Q('#dxCard')){
  const card=QA('.card').find(c=>/^\s*Confirmed Diagnosis/i.test((c.textContent||'').slice(0,60)));
  if(card){card.id='dxCard';card.style.display='';
   const hero=Q('#v6hero');
   if(hero&&hero.parentNode===rh)hero.after(card);else rh.insertBefore(card,rh.firstChild)}
 }

 /* ---------- 2. Record page (Summary + Analysis) ---------- */
 if(!Q('#record')){
  const sec=document.createElement('section');sec.id='record';sec.className='page-section';
  sec.innerHTML='<div class="card"><h2>📁 Record</h2>'
   +'<button class="rbtn" onclick="navigateTo(\'allrec\')"><span class="ri">📊</span><span>Summary<small>All reports in one table, filter by type</small></span></button>'
   +'<button class="rbtn" onclick="navigateTo(\'analysis\')"><span class="ri">🧠</span><span>Analysis<small>MRI, CT, medicines, labs, eye, growth</small></span></button></div>';
  box.appendChild(sec);
  ['allrec','analysis'].forEach(id=>{const s=document.getElementById(id);
   if(s&&!s.querySelector(':scope > .back-row.rec-back')){const d=document.createElement('div');d.className='back-row rec-back';d.innerHTML='<button class="btn-3d" onclick="navigateTo(\'record\')">← Record</button>';s.insertBefore(d,s.firstChild)}});
 }

 /* ---------- 3. Due Test page ---------- */
 if(!Q('#due')){const s=document.createElement('section');s.id='due';s.className='page-section';box.appendChild(s)}
 const num=s=>{const m=String(s==null?'':s).replace(/,/g,'').match(/-?\d+(\.\d+)?/);return m?parseFloat(m[0]):NaN};
 const fields=r=>{const x=X(r)||{};return [r.title,r.name,x.h,x.s,x.k,x.i,x.f,typeof txt==='function'?txt(r):''].filter(Boolean).join(' ')};
 const latest=L=>L.filter(q=>q.d).sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:0)[0]||null;
 const labLast=re=>{const L=[];R.forEach(r=>{const d=iso(r.date);if(!d)return;((X(r)||{}).t||[]).forEach(t=>{if(re.test(String(t.n||'').trim()))L.push({d,id:r.id})})});return latest(L)};
 const catLast=k=>latest(R.filter(r=>sc(r)===k).map(r=>({d:iso(r.date),id:r.id})));
 const txtLast=re=>latest(R.filter(r=>re.test(fields(r))).map(r=>({d:iso(r.date),id:r.id})));
 const growthLast=()=>{const L=[];
  [...R,...(typeof SV!=='undefined'?[SV]:[])].forEach(q=>{const e=(X(q)||{}).e||{};
   if(isFinite(num(e.ht))){const d=iso(e.hd||q.date);if(d)L.push({d,id:q.id})}
   if(isFinite(num(e.w))){const d=iso(e.wd||q.date);if(d)L.push({d,id:q.id})}});
  R.filter(r=>sc(r)==='gr').forEach(r=>{const d=iso(r.date);if(d)L.push({d,id:r.id})});
  return latest(L)};
 /* test, why, repeat every N months, how often (text), basis, finder */
 const T=[
  ['🧲 Brain MRI (pituitary / sella)','Check for regrowth or cyst change',12,'every 12 months now (6-monthly for the first 3 years after surgery); keep going at least 5 years, up to 10 if any tumour was left','G',()=>catLast('mri')],
  ['🩺 Endocrinologist review + prescription','Hormone doses, growth, puberty',6,'every 6 months (lifelong)','G',()=>catLast('rx')],
  ['🧪 Free T4 (thyroid)','TSH is not reliable after pituitary surgery',6,'every 6 months','G',()=>labLast(/free\s*t4|\bft4\b|free thyroxine|thyroxine.*free/i)],
  ['🧪 Serum sodium','Diabetes insipidus / water balance',6,'at least every 6 months, sooner if unwell or doses change','G',()=>labLast(/^(serum\s)?sodium|^na\b|^na\+/i)],
  ['🧪 IGF-1','Growth hormone dose check',12,'every 6–12 months while on growth hormone','P',()=>labLast(/igf/i)],
  ['🧪 LH, FSH, Estradiol','Puberty / hormone check',12,'every 12 months (endocrinologist decides)','P',()=>labLast(/\blh\b|luteinizing|\bfsh\b|follicle|estradiol|oestradiol|\be2\b/i)],
  ['👁️ Eye: vision, visual fields, OCT','Optic nerve and field (bitemporal) follow-up',6,'every 6 months','G',()=>catLast('eye')],
  ['📏 Height, weight, BMI, BP','Growth chart and weight gain watch',6,'every 3–6 months at clinic','P',growthLast],
  ['🧪 Sugar (HbA1c / glucose) and cholesterol','Weight gain, diabetes and lipid risk',12,'every 12 months','P',()=>labLast(/hba1c|a1c|glucose|^fbs|^fbg|cholesterol|^ldl|triglycerid/i)],
  ['🦴 Bone age X-ray (hand / wrist)','Growth and puberty planning',12,'every 12 months while growing','P',()=>txtLast(/bone age|skeletal (age|matur)|greulich|\bhand\b.*\bwrist\b|left hand/i)],
  ['🦴 Bone density (DEXA)','Low bone density is common after this tumour',24,'about every 2 years (endocrinologist decides)','P',()=>txtLast(/dexa|\bdxa\b|bone (mineral )?densit|\bbmd\b/i)],
  ['🧠 Neuropsychology / school learning check','Memory, learning and mood follow-up until adulthood',24,'repeat at intervals the team sets (about 1–2 years)','G',()=>txtLast(/neuropsych|psychologist|\biq\b test|cognitive assess|developmental assess/i)]
 ];
 const addM=(d,m)=>{const t=new Date(d+'T00:00:00Z');t.setUTCMonth(t.getUTCMonth()+m);return t.toISOString().slice(0,10)};
 const todayISO=()=>new Date().toISOString().slice(0,10);
 const since=days=>days>=60?Math.round(days/30.44)+' months':days+' days';
 function build(){
  const today=todayISO(),t0=Date.parse(today);
  const rows=T.map(([n,why,m,how,b,f])=>{let last=null;try{last=f()}catch(e){console.error(e)}
   let st,cls,due='',ord;
   if(!last){st='Not in app — due';cls='od';due='';ord=-9999}
   else{due=addM(last.d,m);const dd=Math.round((Date.parse(due)-t0)/DAY);ord=dd;
    if(dd<0){st='Overdue by '+since(-dd);cls='od'}else if(dd<=30){st='Due in '+since(dd);cls='sn'}else{st='Up to date';cls='ok'}}
   return {n,why,m,how,b,last,due,st,cls,ord}}).sort((a,b)=>a.ord-b.ord);
  return rows}
 function renderDue(){
  const s=Q('#due');if(!s)return;
  const rows=build(),od=rows.filter(r=>r.cls==='od'),sn=rows.filter(r=>r.cls==='sn');
  const chip=(r,c)=>'<span class="dchip'+(c?' '+c:'')+'">'+esc(r.n.replace(/^\S+\s/,''))+'</span>';
  let h='<div class="card"><h2>⏰ Due Test</h2>';
  h+=od.length||sn.length
   ?'<div class="dchips">'+od.map(r=>chip(r,'')).join('')+sn.map(r=>chip(r,'sn')).join('')+'</div><div class="nb" style="margin-top:4px">'+(od.length?od.length+' due now':'')+(od.length&&sn.length?' · ':'')+(sn.length?sn.length+' due within 30 days':'')+'</div>'
   :'<p style="margin:4px 0;color:#15803d;font-weight:700">Everything is up to date.</p>';
  h+='<div class="table-wrap" style="margin-top:10px"><table><thead><tr><th>Test</th><th>Last · Next due</th><th>Status</th></tr></thead><tbody>'
   +rows.map(r=>'<tr class="'+r.cls+'"><td><b>'+esc(r.n)+'</b><small>'+esc(r.why)+'</small><small style="color:#334155">Repeat: '+esc(r.how)+'</small></td>'
    +'<td style="white-space:nowrap">'+(r.last?'<a class="doc-link" onclick="openRec(\''+esc(r.last.id)+'\')">'+fd(r.last.d)+'</a>':'No report')+'<small>Next: '+(r.due?fd(r.due):'now')+'</small></td>'
    +'<td class="s-'+r.cls+'">'+esc(r.st)+'</td></tr>').join('')
   +'</tbody></table></div>'
   +'<div class="nb">Schedule follows international guidance for childhood craniopharyngioma: SIOP PODC 2023 (6-monthly clinical, MRI, eye and endocrine checks), UK national paediatric guideline (lifelong endocrine follow-up, MRI interval set by the team, neuropsychology until adulthood) and SIOPE-ESCP (MRI at least 5 years, up to 10 if partly removed). Sugar, cholesterol, bone age, bone density and IGF-1 intervals are usual endocrine practice, not fixed by the guidelines. <b>Dates are counted from the report date in this app</b>: if a test was done but not uploaded, upload it and the list updates. Her doctors decide the real timing.</div></div>';
  s.innerHTML=h}

 /* ---------- bottom bar: Home, Record, Search, Drs, Due Test ---------- */
 if(nav&&!nav.querySelector('[data-tab="record"]')){
  nav.querySelectorAll('button[data-tab="summary"],button[data-tab="analysis"]').forEach(b=>b.remove());
  const mk=(tab,ic,label,go)=>{const b=document.createElement('button');b.dataset.tab=tab;b.setAttribute('onclick','closeOverlays();'+go);b.innerHTML='<span class="i">'+ic+'</span>'+label;return b};
  const home=nav.querySelector('button[data-tab="home"]'),rec=mk('record','📁','Record',"navigateTo('record')");
  if(home)home.after(rec);else nav.insertBefore(rec,nav.firstChild);
  nav.appendChild(mk('due','⏰','Due Test',"navigateTo('due')"));
 }

 /* ---------- highlight + render when a page opens ---------- */
 const rs=window.renderSection;
 window.renderSection=function(id){const v=rs.apply(this,arguments);
  const t=({record:'record',allrec:'record',analysis:'record',due:'due'})[id];
  if(t)QA('.bottom-nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));
  if(id==='due'){try{renderDue()}catch(e){console.error(e)}}
  return v};
 /* new report uploaded or records changed: keep the Due list fresh if it is open */
 ['renderRecords','renderLive'].forEach(n=>{const f=window[n];if(typeof f==='function')window[n]=function(){const v=f.apply(this,arguments);try{if(Q('#due.active'))renderDue()}catch(e){}return v}});
})();
