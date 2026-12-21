/* MyHealth app - script part 17: v6.15  (1) Home button in the centre (2) enlarge any report (3) latest vitals on Home (4) departments moved under Record. Loaded after app-16.js */
(function v615(){
 if(window.__v615)return;window.__v615=1;
 const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
 const nav=Q('.bottom-nav'),box=Q('.container')||document.body,rh=Q('#recHome');
 const st=document.createElement('style');st.id='v615css';
 st.textContent='#vitals{padding:10px 12px !important}#vitals h2{font-size:1rem !important;margin:0 0 8px}.vgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.vt{border:1px solid #cfe3d6;border-radius:9px;background:#eaf4ff;padding:7px 6px;min-width:0;cursor:pointer}.vt span{display:block;font-size:.72rem;color:#475569;font-weight:700}.vt b{display:block;font-size:1.02rem;color:#0f172a;line-height:1.25;overflow-wrap:anywhere}.vt small{display:block;font-size:.68rem;color:#64748b}.vt.hl b{color:#b91c1c}'
 +'.zbtn{display:block;width:100%;margin:0 0 8px;padding:9px;border:1.5px solid #86b99a;border-radius:9px;background:#fff;color:#14532d;font-weight:800;cursor:pointer}#pv img,#pv canvas{cursor:zoom-in}'
 +'#zv{position:fixed;inset:0;z-index:2147483000;background:#111827;display:none;flex-direction:column}#zv.open{display:flex}#zv .zbar{display:flex;gap:6px;padding:calc(6px + env(safe-area-inset-top,0px)) 6px 6px;background:#fff}#zv .zbar button{flex:1;padding:10px 4px;border:1.5px solid #86b99a;border-radius:9px;background:#fff;color:#14532d;font-weight:800;font-size:1rem}#zvBody{flex:1;overflow:auto;touch-action:pan-x pan-y;overscroll-behavior:contain}#zvIn{width:100%}#zvIn>*{display:block;width:100%;height:auto;margin:0 0 6px}#zvIn p{color:#fff;text-align:center;padding:20px}';
 document.head.appendChild(st);

 /* ---- 1. Home in the centre ---- */
 function centre(){if(!nav)return;['record','search','home','care','due'].forEach(t=>{const b=nav.querySelector('button[data-tab="'+t+'"]');if(b)nav.appendChild(b)})}
 centre();
 const hb=nav&&nav.querySelector('button[data-tab="home"]');
 if(hb)hb.setAttribute('onclick',"closeOverlays();goHome()");
 let fromDept=false;
 window.goHome=function(){fromDept=false;upCat=null;allView=false;renderRecords();navigateTo('records');syncHist();window.scrollTo(0,0)};

 /* ---- 4. Departments page, opened from Record ---- */
 const dp=document.createElement('section');dp.id='depts';dp.className='page-section';
 dp.innerHTML='<div class="back-row"><button class="btn-3d" onclick="navigateTo(\'record\')">← Record</button></div>';
 box.appendChild(dp);
 const head=Q('#v6cnt')&&Q('#v6cnt').closest('.sec-head'),cats=Q('#recCats');
 if(head)dp.appendChild(head);if(cats)dp.appendChild(cats);
 const rc=Q('#record .card');
 if(rc)rc.insertAdjacentHTML('beforeend','<button class="rbtn" onclick="navigateTo(\'depts\')"><span class="ri">📂</span><span>Departments<small>Reports by department</small></span></button>');
 const oc=window.openCat;
 window.openCat=function(k){if(Q('#depts.active')){fromDept=true;upCat=null;allView=false;navigateTo('records')}else fromDept=false;
  oc(k);QA('#recCat button[onclick="closeCat()"]').forEach(b=>b.textContent=fromDept?'← Departments':'← Home');
  if(fromDept)QA('.bottom-nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab==='record'))};
 const cc=window.closeCat;
 window.closeCat=function(){const back=fromDept&&upCat;fromDept=false;cc();if(back)goBack()};

 /* ---- 3. Latest vitals on Home (date = date printed on the report) ---- */
 const vc=document.createElement('div');vc.className='card';vc.id='vitals';
 const num=v=>parseFloat(String(v==null?'':v).replace(/,/g,''));
 function latest(get){let best=null;
  [...R,...(window.__noHomeVit?[]:[SV])].forEach(r=>{const h=get(r,X(r)||{});if(!h||!h.v)return;
   h.d=h.d||r.date||'';h.ok=h.own||r===SV||dTrust(r)?1:0;h.id=r.id;
   if(!best||h.ok>best.ok||(h.ok===best.ok&&h.d>best.d))best=h});return best}
 const lab=re=>latest((r,x)=>{const t=(x.t||[]).find(t=>re.test(String(t.n||'').trim()));return t&&{v:t.v,f:t.f}});
 function renderVitals(){
  const w=latest((r,x)=>x.e&&x.e.w&&{v:x.e.w,d:x.e.wd,own:!!x.e.wd}),h=latest((r,x)=>x.e&&x.e.ht&&{v:x.e.ht,d:x.e.hd,own:!!x.e.hd});
  const L=[['Weight',w,' kg'],['Height',h,' cm']];
  if(w&&h&&num(h.v)>50)L.push(['BMI',{v:(num(w.v)/Math.pow(num(h.v)/100,2)).toFixed(1),d:w.d<h.d?w.d:h.d,ok:w.ok&&h.ok,id:w.id},'']);
  L.push(['Blood pressure',lab(/^(blood pressure|b\.?p\.?)\b/i),''],['Sodium',lab(/^(serum\s)?sodium|^na\b|^na\+/i),''],['Free T4',lab(/free\s*t4|\bft4\b|free thyroxine/i),''],['IGF-1',lab(/\bigf/i),'']);
  const h2=L.filter(i=>i[1]).map(([n,i,u])=>'<div class="vt'+(i.f==='H'||i.f==='L'?' hl':'')+'" data-id="'+esc(i.id)+'"><span>'+n+'</span><b>'+esc(i.v)+u+(i.f==='H'?' ↑':i.f==='L'?' ↓':'')+'</b><small>'+(i.d?esc(fd(i.d)):'no date')+(i.ok?'':' ⚠')+'</small></div>').join('');
  vc.innerHTML='<h2>❤️ Latest vitals</h2><div class="vgrid">'+h2+'</div>'}
 vc.addEventListener('click',e=>{const t=e.target.closest('.vt');if(t)openRec(t.dataset.id)});
 if(rh){const hero=Q('#v6hero'),sos=hero&&hero.querySelector('.sos-banner');if(sos)sos.after(vc);else rh.insertBefore(vc,rh.firstChild)}
 const rr=window.renderRecords;
 window.renderRecords=function(){const v=rr.apply(this,arguments);try{renderVitals();if(cats)cats.style.display=''}catch(e){console.error(e)}return v};

 /* ---- 2. Enlarge any report: full screen, + / -, pinch, double tap ---- */
 const zv=document.createElement('div');zv.id='zv';
 zv.innerHTML='<div class="zbar"><button data-z="out" aria-label="Smaller">−</button><button data-z="in" aria-label="Larger">+</button><button data-z="fit">Fit</button><button data-z="close">✕ Close</button></div><div id="zvBody"><div id="zvIn"></div></div>';
 document.body.appendChild(zv);
 const body=Q('#zvBody'),inner=Q('#zvIn');let z=1,job=0;
 function setZ(n,cx,cy){n=Math.min(6,Math.max(1,n));cx=cx==null?body.clientWidth/2:cx;cy=cy==null?body.clientHeight/2:cy;const k=n/z;
  const l=(body.scrollLeft+cx)*k-cx,t=(body.scrollTop+cy)*k-cy;z=n;inner.style.width=(z*100)+'%';body.scrollLeft=l;body.scrollTop=t}
 window.closeZv=function(){if(!zv.classList.contains('open'))return;job++;zv.classList.remove('open');inner.innerHTML='';syncHist()};
 async function openZv(){const r=R.find(x=>x.id===curRec);if(!r)return;const me=++job;
  zv.classList.add('open');z=1;inner.style.width='100%';inner.innerHTML='<p>Loading…</p>';syncHist();
  try{const b=await getBlob(r);if(me!==job)return;
   if(r.type!=='application/pdf'){const i=new Image();i.alt='';i.src=U[r.fid]||(U[r.fid]=URL.createObjectURL(b));inner.innerHTML='';inner.appendChild(i);return}
   const lib=await loadPdfJs(),doc=await lib.getDocument({data:new Uint8Array(await b.arrayBuffer())}).promise;if(me!==job)return;inner.innerHTML='';
   for(let n=1;n<=Math.min(doc.numPages,15);n++){const pg=await doc.getPage(n),w=pg.getViewport({scale:1}).width,vp=pg.getViewport({scale:1800/w}),cv=document.createElement('canvas');
    cv.width=vp.width;cv.height=vp.height;if(me!==job)return;inner.appendChild(cv);await pg.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise}
  }catch(e){if(me===job)inner.innerHTML='<p>Could not open: '+esc(e.message)+'</p>'}}
 zv.addEventListener('click',e=>{const b=e.target.closest('button[data-z]');if(!b)return;const a=b.dataset.z;if(a==='close')closeZv();else setZ(a==='in'?z*1.4:a==='out'?z/1.4:1)});
 let pinch=0,z0=1,tap=0;
 const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 body.addEventListener('touchstart',e=>{if(e.touches.length===2){pinch=dist(e.touches);z0=z}},{passive:true});
 body.addEventListener('touchmove',e=>{if(e.touches.length===2&&pinch){e.preventDefault();const r=body.getBoundingClientRect();
  setZ(z0*dist(e.touches)/pinch,(e.touches[0].clientX+e.touches[1].clientX)/2-r.left,(e.touches[0].clientY+e.touches[1].clientY)/2-r.top)}},{passive:false});
 body.addEventListener('touchend',e=>{if(e.touches.length<2)pinch=0},{passive:true});
 body.addEventListener('click',e=>{const n=Date.now();if(n-tap<320){const r=body.getBoundingClientRect();setZ(z>1?1:2.5,e.clientX-r.left,e.clientY-r.top);tap=0}else tap=n});
 const rb=Q('#recBody');
 rb.addEventListener('click',e=>{if(e.target.closest('.zbtn')||e.target.closest('#pv img,#pv canvas'))openZv()});
 const or=window.openRec;
 window.openRec=function(id){const p=or.apply(this,arguments);const pv=Q('#pv');
  if(pv&&curRec===id&&!rb.querySelector('.zbtn'))pv.insertAdjacentHTML('beforebegin','<button type="button" class="zbtn">🔍 Enlarge report</button>');return p};
 /* phone back button and bottom bar close the enlarged view first */
 const nl=window.navLayers,nb=window.navBack,co=window.closeOverlays;
 window.navLayers=function(){return nl()+(zv.classList.contains('open')?1:0)};
 window.navBack=function(){if(zv.classList.contains('open'))closeZv();else nb()};
 window.closeOverlays=function(){closeZv();co()};

 /* analysis full screen: A- / A+ */
 const bar=Q('#anFull .anf-bar span');let az=1;
 if(bar)[['A+',1.2],['A−',1/1.2]].forEach(([t,k])=>{const b=document.createElement('button');b.className='btn-3d btn-white';b.textContent=t;
  b.onclick=()=>{az=Math.min(2.5,Math.max(.8,az*k));const i=Q('#anfBody .anf-inner');if(i)i.style.zoom=az};bar.insertBefore(b,bar.firstChild)});
 const oa=window.openAnFull;window.openAnFull=function(){az=1;return oa.apply(this,arguments)};

 /* tab highlight */
 const rs=window.renderSection;
 window.renderSection=function(id){const v=rs.apply(this,arguments);
  if(id==='depts'){renderRecords();QA('.bottom-nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab==='record'))}return v};
 renderRecords();
})();
