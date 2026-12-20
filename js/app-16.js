/* MyHealth app - script part 16: v6.14  (1) bottom bar: bigger text, smaller icons, (2) SOS card as 2 visiting cards (Medical / Contacts+QR) with bigger numbers, (3) App Info squeezed, repeats removed, (4) latest MRI line in the QR code. Loaded after app-15.js */
(function v614(){
 if(window.__v614)return;window.__v614=1;
 const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];

 /* ---------- styles ---------- */
 const st=document.createElement('style');st.id='v614css';
 st.textContent=
 'html body .bottom-nav button[data-tab]{font-size:14px !important;font-weight:800 !important;min-height:50px !important}'
 +'html body .bottom-nav button[data-tab] .i{font-size:15px !important;line-height:1 !important;margin-bottom:2px !important}'
 /* SOS cards */
 +'#sosModal .sos-modal-wrapper{max-width:460px}'
 +'#sosModal .sos-header{padding:9px 12px}#sosModal .sos-header h2{font-size:.98rem}'
 +'.sosTabs{display:flex;gap:6px;padding:8px 10px 0}.sosTabs button{flex:1;padding:9px 4px;border:1.5px solid #cbd5e1;border-radius:9px;background:#fff;color:#334155;font-weight:800;font-size:.9rem;cursor:pointer}.sosTabs button.on{background:#dc2626;border-color:#dc2626;color:#fff}'
 +'.scard{margin:8px 10px 10px;border:1.5px solid #cbd5e1;border-radius:12px;background:#fff;padding:12px;box-shadow:0 2px 6px rgba(15,23,42,.10)}.scard[hidden]{display:none}'
 +'.sc-h{display:inline-block;font-size:.7rem;font-weight:900;letter-spacing:1px;color:#fff;background:#dc2626;border-radius:5px;padding:2px 8px;margin-bottom:8px}#sc2 .sc-h{background:#1d4ed8}'
 +'.sc-name{font-size:1.2rem;font-weight:900;color:#0f172a;line-height:1.2}.sc-sub{font-size:.88rem;color:#475569;margin:2px 0 8px}'
 +'.sc-row{display:flex;gap:10px;padding:7px 0;border-top:1px dashed #cbd5e1;font-size:.92rem;align-items:flex-start}.sc-row>span{width:84px;flex:none;color:#64748b;font-weight:700}.sc-row>b{color:#0f172a}'
 +'.sc-alert{background:#fef2f2;border:1.5px solid #fca5a5;color:#991b1b;border-radius:9px;padding:8px 10px;margin:6px 0;font-size:.9rem;line-height:1.35}'
 +'#sosLive .lrow{display:block;padding:6px 0;border-top:1px dashed #cbd5e1;font-size:.92rem;line-height:1.4}#sosLive .lrow b{color:#0f172a}#sosLive .mu{font-size:.74rem}'
 +'.sc-lab{font-size:.7rem;font-weight:900;letter-spacing:.8px;color:#64748b;margin:10px 0 4px}.sc-lab:first-of-type{margin-top:0}'
 +'.crow{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fee2e2;border:1.5px solid #fca5a5;border-radius:10px;padding:11px 12px;margin:0 0 6px;text-decoration:none;color:#7f1d1d}.crow span{font-size:.92rem;font-weight:700}.crow b{font-size:1.12rem;font-weight:900;white-space:nowrap}'
 +'.ambs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.amb{display:flex;flex-direction:column;align-items:center;background:#dc2626;color:#fff;border-radius:10px;padding:10px 4px;text-decoration:none}.amb b{font-size:1.45rem;font-weight:900;line-height:1.1}.amb small{font-size:.8rem;font-weight:700;opacity:.95}'
 +'.hid{font-size:.92rem;line-height:1.5;color:#0f172a}.hid b{font-weight:800}'
 +'#sc2 .qrwrap{display:flex;align-items:center;gap:12px;margin:10px 0 0;padding:10px 0 0;border-top:1px dashed #cbd5e1}#sc2 #sosQr{width:170px;height:170px;flex:none}#sc2 #sosQr svg{width:100%;height:100%}#sc2 .qrwrap .mu,#sc2 #sosQrTxt{display:none}#sc2 .qrwrap strong{font-size:.92rem}'
 /* App Info compact */
 +'#appInfo{padding:10px 12px !important}#appInfo h2{font-size:1rem;margin:0 0 4px}#appInfo .isec{margin:6px 0 1px !important;padding-top:4px !important;font-size:.68rem !important}#appInfo .ikv{padding:3px 0 !important;font-size:.8rem !important;gap:8px}'
 +'#appInfo .bar{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}#appInfo .bar .btn-3d{flex:1 1 44%;width:auto !important;font-size:.78rem;padding:7px 8px;min-height:0;text-align:center}'
 +'#appInfo textarea{height:56px !important;min-height:0 !important;padding:6px 8px}#appInfo label.f{margin:4px 0 0;font-size:.75rem}';
 document.head.appendChild(st);

 /* ---------- SOS card: two visiting cards ---------- */
 const W=Q('#sosModal .sos-modal-wrapper');
 if(W&&!Q('#sc1')){
  const tbl=W.querySelector('.sos-table'),qw=W.querySelector('.qrwrap');
  const tabs=document.createElement('div');tabs.className='sosTabs';
  tabs.innerHTML='<button class="on" data-c="1">1 · Medical</button><button data-c="2">2 · Contacts &amp; QR</button>';
  const c1=document.createElement('div');c1.className='scard';c1.id='sc1';
  c1.innerHTML='<span class="sc-h">MEDICAL</span><div class="sc-name">Mominah Haseeb Mirza</div><div class="sc-sub">DOB 31-07-2012 · Female</div>'
   +'<div class="sc-row"><span>Condition</span><b>S/P Craniopharyngioma resection (WHO Grade I)<br>Panhypopituitarism · Diabetes Insipidus</b></div>'
   +'<div class="sc-alert"><b>⚠ Steroid dependent.</b> Needs urgent IV Hydrocortisone in severe illness, trauma, vomiting or surgery. Check serum sodium (Na+).</div>'
   +'<div id="sosLive"></div>';
  const c2=document.createElement('div');c2.className='scard';c2.id='sc2';c2.hidden=true;
  c2.innerHTML='<span class="sc-h">CONTACTS</span>'
   +'<div class="sc-lab">PARENTS</div>'
   +'<a class="crow" href="tel:+923452104860"><span>Father</span><b>📞 +92 345 2104860</b></a>'
   +'<a class="crow" href="tel:+923338696129"><span>Mother</span><b>📞 +92 333 8696129</b></a>'
   +'<a class="crow" href="tel:+923318696222"><span>Mother 2</span><b>📞 +92 331 8696222</b></a>'
   +'<div class="sc-lab">AMBULANCE (LAHORE / PAKISTAN)</div>'
   +'<div class="ambs"><a class="amb" href="tel:1122"><b>1122</b><small>Rescue</small></a><a class="amb" href="tel:115"><b>115</b><small>Edhi</small></a><a class="amb" href="tel:1020"><b>1020</b><small>Chhipa</small></a></div>'
   +'<div class="sc-lab">HOSPITAL IDs</div><div class="hid"><b>SKMCH:</b> 001-80003273949<br><b>Surgimed:</b> 20121244</div>';
  if(qw){const t=qw.querySelector('strong');if(t)t.textContent='Scan in an emergency';c2.appendChild(qw)}
  if(tbl)tbl.replaceWith(tabs);else W.appendChild(tabs);
  tabs.after(c1);c1.after(c2);
  tabs.addEventListener('click',e=>{const b=e.target.closest('button[data-c]');if(!b)return;
   tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));c1.hidden=b.dataset.c!=='1';c2.hidden=b.dataset.c!=='2'});
  /* always open on the Medical card */
  const os=window.openSOS;if(typeof os==='function')window.openSOS=function(){const v=os.apply(this,arguments);try{tabs.querySelector('button[data-c="1"]').click()}catch(e){}return v};
 }
 /* "Latest from reports": no repeated diagnosis / hospital ID rows, medicines fall back to the usual four */
 const STATIC_MEDS='<br>• Deltacortil (Prednisolone)<br>• Thyronorm (Levothyroxine)<br>• Minirin Nasal Spray (Desmopressin)<br>• Norditropin (Somatropin)';
 const orl=window.renderSosLive;
 if(typeof orl==='function')window.renderSosLive=function(){const v=orl.apply(this,arguments);
  const e=Q('#sosLive');if(!e)return v;
  e.querySelectorAll('.lrow').forEach(r=>{const b=r.querySelector('b');if(b&&/^(Diagnosis|Hospital ID)/i.test(b.textContent.trim()))r.remove()});
  e.querySelectorAll('.lrow .mu').forEach(s=>{if(/none chosen yet/i.test(s.textContent))s.outerHTML=STATIC_MEDS});
  return v};

 /* ---------- QR: add the latest uploaded MRI ---------- */
 const oq=window.sosQrText;
 if(typeof oq==='function')window.sosQrText=function(){let o=oq.apply(this,arguments);
  try{const m=R.filter(r=>sc(r)==='mri'&&r.date).sort((a,b)=>String(b.date).localeCompare(String(a.date)))[0];
   if(m){const x=X(m)||{};let s=asc(x.i||x.k||x.h||x.s||'');if(s.length>70)s=s.slice(0,70).replace(/\s+\S*$/,'');
    const L=o.split('\n'),i=L.findIndex(l=>/^Steroid/i.test(l));
    L.splice(i<0?L.length:i+1,0,'Last MRI '+fd(m.date)+(s?': '+s:''));o=L.join('\n');
    while(o.length>450){const A=o.split('\n'),last=A[A.length-1];if(!/^(- |\+\d+ more|Medicines now)/.test(last))break;A.pop();o=A.join('\n')}}
  }catch(e){console.error(e)}
  return o};

 /* ---------- App Info: remove repeats ---------- */
 const secOf=(root,name)=>[...root.querySelectorAll('.isec')].find(e=>e.textContent.trim().toLowerCase()===name);
 const oi=window.infoHtml;
 if(typeof oi==='function')window.infoHtml=function(){
  const h=oi.apply(this,arguments);
  try{const t=document.createElement('template');t.innerHTML=h;const root=t.content.firstElementChild;if(!root)return h;
   let s=secOf(root,'patient');if(s){let n=s.nextElementSibling;s.remove();while(n&&n.classList.contains('ikv')){const x=n.nextElementSibling;n.remove();n=x}}
   s=secOf(root,'app');if(s){let n=s.nextElementSibling;s.remove();while(n&&n.classList.contains('ikv')){const x=n.nextElementSibling;n.remove();n=x}}
   root.querySelectorAll('button').forEach(b=>{if(/backup/i.test(b.textContent))b.remove()});
   return root.outerHTML}catch(e){return h}};
 const rset=window.renderSettings;
 if(typeof rset==='function')window.renderSettings=function(){const v=rset.apply(this,arguments);
  try{QA('#settings *').filter(e=>!e.children.length&&/back: .*history \d+/.test(e.textContent||'')).forEach(e=>{e.style.display='none'})}catch(e){}
  return v};
})();
