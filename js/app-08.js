/* MyHealth app - script part 8 of 8: "All Records" tab (every record in one simple table + type buttons) */
var arF='all',arQ='';
/* Buttons that are always shown, in this order. Any other type that has records is added by itself. */
const AR_FIX=['rx','mri','ct','lab','gr','xr'];
const AR_KNOWN={rx:['💊','Prescriptions'],mri:['🧲','MRI'],ct:['🩻','CT Scans'],lab:['🧪','Lab Reports'],gr:['📈','Growth Charts'],xr:['🦴','X-Rays'],eye:['👁️','Eye Reports'],eeg:['⚡','EEG'],dx:['📋','Hospital Reports'],us:['🔊','Ultrasound'],ecg:['💓','ECG'],dexa:['📏','Bone Density'],oth:['📎','Others']};
/* Words that move an "Other paper" into its own type */
const AR_KW=[['xr',/x-?ray|radiograph|bone age/i],['us',/ultrasound|sonograph/i],['ecg',/\becg\b|\bekg\b|electrocardiogram/i],['dexa',/\bdexa\b|bone densit/i]];
const arPretty=k=>String(k).replace(/[_-]+/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
const arSlug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
let arAuto={};
const SELCSS='width:100%;padding:8px 10px;margin:0 0 8px;font-size:.92rem;font-weight:600;color:#2f4a3a;background:#f2f6ee;border:1px solid #a9bcaa;border-radius:10px;box-sizing:border-box';
function arType(r){
 const s=String(r.sec||'');
 /* a brand-new section name that the app does not know yet gets its own button */
 if(s&&!SEC.some(q=>q[0]===s)&&!LEG[s]&&s!=='img'&&s!=='scan'){const k=arSlug(s);if(k){arAuto[k]=arPretty(s);return k}}
 const b=sc(r);
 if(b!=='scan')return b;
 const x=X(r),h=[r.title,r.name,x.h,x.s].join(' ');
 for(const [k,re] of AR_KW)if(re.test(h))return k;
 return 'oth';
}
const arLabel=k=>AR_KNOWN[k]?AR_KNOWN[k][1]:(arAuto[k]||(SEC.find(q=>q[0]===k)||[0,arPretty(k)])[1]);
const arIcon=k=>AR_KNOWN[k]?AR_KNOWN[k][0]:'🗂️';
function arSet(k){arF=k;arRender()}
function arRender(){
 const box=$('#arTable');if(!box)return;
 const T=R.map(r=>[r,arType(r)]),cnts={};
 T.forEach(([r,k])=>{cnts[k]=(cnts[k]||0)+1});
 const order=AR_FIX.slice();
 ['eye','eeg','dx','us','ecg','dexa'].forEach(k=>{if(cnts[k])order.push(k)});
 Object.keys(cnts).filter(k=>!order.includes(k)&&k!=='oth').sort().forEach(k=>order.push(k));
 order.push('oth');
 if(arF!=='all'&&!order.includes(arF))arF='all';
 const opt=(k,t)=>`<option value="${esc(k)}"${arF===k?' selected':''}>${t}</option>`;
 $('#arChips').innerHTML='<select id="arSel" aria-label="Choose record type" onchange="arSet(this.value)" style="'+SELCSS+';margin:0">'+opt('all','🗂️ All records ('+R.length+')')+order.map(k=>opt(k,arIcon(k)+' '+esc(arLabel(k))+' ('+(cnts[k]||0)+')')).join('')+'</select>';
 const q=(arQ||'').trim();
 const L=T.filter(([r,k])=>(arF==='all'||k===arF)&&(!q||match(r,q))).map(a=>a[0]).sort(byDate);
 $('#arBadge').textContent=L.length+' of '+R.length;
 box.innerHTML=L.length?`<table><thead><tr><th>#</th><th>Date</th><th>Report</th><th>Type</th><th>Country</th><th></th></tr></thead><tbody>${L.map((r,i)=>{const x=X(r),k=arType(r);return `<tr><td>${i+1}</td><td style="white-space:nowrap">${fd(r.date)}${dTrust(r)?'':'<div class="mu" style="color:#b45309">date not confirmed</div>'}</td><td><strong>${esc(dispTitle(r))}</strong>${x.hp?`<div class="mu">${esc(x.hp)}</div>`:''}</td><td style="white-space:nowrap">${arIcon(k)} ${esc(arLabel(k))}</td><td>${esc(cn(r)||'-')}</td><td><a class="doc-link" onclick="openRec('${esc(r.id)}')">Open</a></td></tr>`}).join('')}</tbody></table>`:`<p class="mu">${R.length?'No record here yet. New files you scan or upload appear by themselves.':(cfg.url&&cfg.pin?'No records yet. Scan or upload the first report in Reports & Meds.':'Connect online storage in Settings first.')}</p>`;
}

const SOFTCSS=`:root{--bg:#dbe6d8;--card:#eaf1e5;--border:#b8cab8}
body{background:#dbe6d8 !important}
.card{background:#eaf1e5 !important;border-color:#a9bfa9 !important;box-shadow:0 1px 3px rgba(11,26,18,.08) !important;padding:12px !important}
.card h2{margin:0 0 8px !important;padding-bottom:6px !important;font-size:1.1rem !important}
.btn-white,.dc{background:#eef4e9 !important}
input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]),select,textarea{background:#f2f6ee !important;border:1px solid #a9bcaa !important;font-weight:500 !important}
input:focus,select:focus,textarea:focus{outline:0 !important;border-color:#6f9a7d !important;box-shadow:0 0 0 2px rgba(111,154,125,.3) !important}
#arQ{padding:8px 10px !important;font-size:.9rem !important;font-weight:500 !important;width:auto !important}
#menuPanel,.nav-bar{background:#e4ede0 !important}
#menuPanel button{font-weight:700 !important}
#menuPanel button.on{background:#c9ddcc !important;color:#14532d !important}
.bar{margin:6px 0 !important;gap:8px !important}
.bar:not(.chips):not(#upChips),.analysis-selector{display:flex !important;flex-wrap:wrap !important;gap:8px !important}
.bar:not(.chips) .btn-3d,.btn-3d.span2{width:auto !important;flex:0 0 auto !important;padding:7px 12px !important;min-height:36px !important;font-size:.85rem !important}
.isec{margin:8px 0 2px !important}`;
/* ---- build the tab itself (kept here so index.html stays untouched): page, menu item, top tab, bottom tab, colours ---- */
(function arBuild(){
 if(document.getElementById('allrec'))return;
 const sec=document.createElement('section');sec.id='allrec';sec.className='page-section';
 sec.innerHTML='<div class="card"><h2>All Records <span class="badge" id="arBadge">0 of 0</span></h2>'
  +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px"><input type="search" id="arQ" placeholder="🔍 Search" oninput="arQ=this.value;arRender()" autocomplete="off" style="flex:2 1 130px;margin:0">'
  +'<div class="bar chips" id="arChips" style="flex:1 1 150px;margin:0 !important"></div></div><div class="table-wrap" id="arTable"></div></div>';
 const an=document.getElementById('analysis');if(an&&an.parentNode)an.parentNode.insertBefore(sec,an);else document.querySelector('.container').appendChild(sec);
 const put=(sel,html)=>{const ref=document.querySelector(sel);if(!ref)return;const t=document.createElement('template');t.innerHTML=html.trim();ref.parentNode.insertBefore(t.content.firstChild,ref)};
 put('#menuPanel button[data-m="analysis"]','<button data-m="allrec" onclick="menuGo(\'allrec\')">🗂️ All Records</button>');
 put('.nav-tabs button[data-target="analysis"]','<button class="btn-3d btn-white" data-target="allrec" onclick="navigateTo(\'allrec\')">🗂️ All Records</button>');
 put('.bottom-nav button[data-target="analysis"]','<button data-target="allrec" onclick="navigateTo(\'allrec\')"><span class="i">🗂️</span>Table</button>');
 const st=document.createElement('style');st.id='arCss';
 st.textContent=SOFTCSS+'.bottom-nav button:nth-child(1){background:#b45309 !important}.bottom-nav button:nth-child(2),.bottom-nav button:nth-child(4){background:#475569 !important}.bottom-nav button:nth-child(3){background:#b91c1c !important}.bottom-nav button:nth-child(5){background:#0e7490 !important}.bottom-nav button{font-size:.7rem !important}.bottom-nav button:disabled{opacity:.35}#menuBtn{display:none !important}#updBar{display:none;position:fixed;left:12px;right:12px;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:95;background:#fef3c7;color:#78350f;border:2px solid #d97706;border-radius:12px;padding:10px 12px;font-size:.9rem;font-weight:600;box-shadow:0 4px 14px rgba(0,0,0,.25);align-items:center;gap:10px;justify-content:space-between}#updBar.show{display:flex}#updBar button{flex:none;padding:8px 12px;font-size:.85rem}#mfab{display:none;position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);right:8px;z-index:100000;min-height:44px;min-width:44px;font-size:1.3rem;border-radius:12px}#mfab.show{display:block}';
 document.head.appendChild(st);
 /* bottom bar: All Records, Previous, Home (centre), Next, Menu (every other page is in the menu) */
 const nav=document.querySelector('.bottom-nav');
 if(nav)nav.innerHTML='<button data-target="allrec" onclick="navigateTo(\'allrec\')"><span class="i">🗂️</span>All Records</button>'
  +'<button id="bnPrev" onclick="goBack()"><span class="i">◀</span>Previous</button>'
  +'<button data-target="home" onclick="navigateTo(\'home\')"><span class="i">🏠</span>Home</button>'
  +'<button id="bnNext" onclick="goNext()"><span class="i">▶</span>Next</button>'
  +'<button id="bnMenu" onclick="toggleMenu(event)"><span class="i">☰</span>Menu</button>';
 /* menu button that stays on top of pop-up screens too */
 const mf=document.createElement('button');mf.id='mfab';mf.className='btn-3d btn-white';mf.setAttribute('aria-label','Menu');mf.textContent='☰';
 mf.onclick=function(e){closeOverlays();toggleMenu(e)};document.body.appendChild(mf);
 /* open the tab = draw the table; keep Previous/Next in step */
 const rs=window.renderSection;if(typeof rs==='function')window.renderSection=function(id){const v=rs.apply(this,arguments);bnState();if(id==='allrec'){try{arRender()}catch(e){console.error(e)}}return v};
 const sh=window.syncHist;if(typeof sh==='function')window.syncHist=function(){const v=sh.apply(this,arguments);mfShow();return v};
 const oa=document.querySelector('button[onclick="openAll()"]');if(oa)oa.style.display='none';
 document.querySelectorAll('#recHome p.mu').forEach(p=>{if(/Gemini sorts it/.test(p.textContent))p.style.display='none'});
 bnState();
})();
function goNext(){if(navIndex<navHistory.length-1){navIndex++;renderSection(navHistory[navIndex])}}
function bnState(){const p=document.getElementById('bnPrev'),n=document.getElementById('bnNext');if(p)p.disabled=navIndex<=0;if(n)n.disabled=navIndex>=navHistory.length-1}
const OVL=['sosModal','docModal','recModal','anFull'];
function mfShow(){const f=document.getElementById('mfab');if(f)f.classList.toggle('show',OVL.some(i=>{const e=document.getElementById(i);return e&&e.classList.contains('open')}))}
function closeOverlays(){OVL.forEach(i=>{const e=document.getElementById(i);if(e&&e.classList.contains('open'))({sosModal:closeSOS,docModal:closeDoc,recModal:closeRec,anFull:closeAnFull})[i]()});mfShow()}
/* ---- Analysis tab: one dropdown instead of a crowd of buttons (the old buttons stay hidden and keep working underneath) ---- */
(function anDrop(){
 const box=document.querySelector('.analysis-selector');if(!box||document.getElementById('anSel'))return;
 const items=[...box.querySelectorAll('button')].map(b=>{const m=/switchAnalysis\('([^']+)'/.exec(b.getAttribute('onclick')||'');return m?{t:m[1],l:b.textContent.replace(/\s+/g,' ').trim(),b}:null}).filter(Boolean);
 if(!items.length)return;
 const sel=document.createElement('select');sel.id='anSel';sel.setAttribute('aria-label','Choose analysis');
 sel.style.cssText=SELCSS+';margin-bottom:14px';
 sel.innerHTML=items.map(i=>'<option value="'+esc(i.t)+'">'+esc(i.l)+'</option>').join('');
 sel.onchange=()=>{const i=items.find(x=>x.t===sel.value);if(i)switchAnalysis(i.t,i.b)};
 box.parentNode.insertBefore(sel,box);box.style.display='none';
 const sw=window.switchAnalysis;if(typeof sw==='function')window.switchAnalysis=function(t,b){const v=sw.apply(this,arguments);sel.value=t;return v};
 try{sel.value=anCur}catch(e){}
})();
/* ---- Doctors filters and Records folders as dropdown lists ---- */
(function dropAll(){
 const rd=window.renderDoctors;
 if(typeof rd==='function')window.renderDoctors=function(){const v=rd.apply(this,arguments);try{
  const box=document.getElementById('dChips');if(box){const bs=[...box.querySelectorAll('button')];if(bs.length){
   const sel=document.createElement('select');sel.id='dSel';sel.setAttribute('aria-label','Choose doctor type');sel.style.cssText=SELCSS;
   bs.forEach(b=>{const m=/dcat='([^']*)'/.exec(b.getAttribute('onclick')||'');if(!m)return;const o=document.createElement('option');o.value=m[1];o.textContent=b.textContent.trim();if(b.classList.contains('active-tab'))o.selected=true;sel.appendChild(o)});
   sel.onchange=()=>{dcat=sel.value;renderDoctors()};box.innerHTML='';box.appendChild(sel)}}
 }catch(e){console.error(e)}return v};
 const rr=window.renderRecords;
 if(typeof rr==='function')window.renderRecords=function(){const v=rr.apply(this,arguments);try{
  const box=document.getElementById('recCats');if(box){const bs=[...box.querySelectorAll('button')];if(bs.length){
   const sel=document.createElement('select');sel.id='fSel';sel.setAttribute('aria-label','Open a folder');sel.style.cssText=SELCSS;
   sel.innerHTML='<option value="">📂 Open a folder…</option>';
   bs.forEach(b=>{const m=/openCat\('([^']*)'/.exec(b.getAttribute('onclick')||'');if(!m)return;const ic=(b.querySelector('.ci')||{}).textContent||'',nm=(b.querySelector('b')||{}).textContent||m[1],ct=(b.querySelector('small')||{}).textContent||'';const o=document.createElement('option');o.value=m[1];o.textContent=(ic+' '+nm+(ct?' ('+ct+')':'')).trim();sel.appendChild(o)});
   sel.onchange=()=>{if(sel.value)openCat(sel.value)};box.innerHTML='';box.appendChild(sel)}}
 }catch(e){console.error(e)}return v};
 try{renderDoctors()}catch(e){}try{renderRecords()}catch(e){}
})();
/* ---- Updates: the app tells you when a new version or a new Android app file is ready ---- */
const APK_URL='https://github.com/haseebmeerza/myhealthapp/releases/download/apk-latest/MyHealthApp.apk';
const RUN_API='https://api.github.com/repos/haseebmeerza/myhealthapp/actions/workflows/build-apk.yml/runs?status=success&per_page=1';
var upd={web:'',have:0,latest:0,chk:0,done:false};
function updCap(){try{const C=window.Capacitor;if(!C)return null;return (C.Plugins&&C.Plugins.App)||(typeof C.registerPlugin==='function'?C.registerPlugin('App'):null)}catch(e){return null}}
async function updCheck(manual){
 const T=Date.now();if(!manual&&T-upd.chk<600000)return;upd.chk=T;
 try{const r=await fetch('js/app-07.js?t='+T,{cache:'no-store'});const m=/APPV='(v[^']+)'/.exec(await r.text());upd.web=(m&&m[1]!==APPV)?m[1]:'';upd.done=true}catch(e){}
 try{const A=updCap();if(A&&typeof A.getInfo==='function'){const i=await A.getInfo();upd.have=parseInt(i.build,10)||0;const j=await (await fetch(RUN_API)).json();const w=j&&j.workflow_runs&&j.workflow_runs[0];upd.latest=w?parseInt(w.run_number,10)||0:0}}catch(e){}
 updShow();
 if(manual)toast(upd.web?'New version '+upd.web+' is ready':(upd.have&&upd.latest>upd.have)?'New Android app is ready to download':'You have the latest version');
}
async function updApply(){try{const rg=await navigator.serviceWorker.getRegistrations();await Promise.all(rg.map(r=>r.unregister()));const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(e){}location.reload()}
const updApkNew=()=>upd.have>0&&upd.latest>upd.have;
function updShow(){
 const b=document.getElementById('updBar');
 if(b){if(upd.web){b.innerHTML='<span>🔄 New version '+esc(upd.web)+' is ready</span><button class="btn-3d btn-teal" onclick="updApply()">Update now</button>';b.classList.add('show')}
  else if(updApkNew()){b.innerHTML='<span>📲 New Android app is ready</span><a class="btn-3d btn-teal" style="padding:8px 12px;font-size:.85rem;text-decoration:none" href="'+APK_URL+'" target="_blank" rel="noopener">Download</a>';b.classList.add('show')}
  else b.classList.remove('show')}
 const x=document.getElementById('updBox');if(x)x.innerHTML=updBoxHtml();
}
function updBoxHtml(){
 const kv=(k,v)=>'<div class="ikv"><span>'+k+'</span><b>'+v+'</b></div>';
 let h=kv('This app',esc(APPV)+' · '+esc(APPD))+(upd.web?kv('Update','🔄 '+esc(upd.web)+' is ready')+'<div class="bar"><button class="btn-3d btn-teal span2" onclick="updApply()">🔄 Update now</button></div>':kv('Update',upd.done?'✅ You have the latest version':'Not checked yet'));
 if(upd.have)h+=kv('Android app','build '+upd.have+(upd.latest?(updApkNew()?' · 📲 build '+upd.latest+' is ready':' · ✅ latest'):''));
 if(updApkNew())h+='<div class="bar"><a class="btn-3d btn-teal span2" style="text-decoration:none;text-align:center" href="'+APK_URL+'" target="_blank" rel="noopener">⬇ Download the new Android app</a></div>';
 return h;
}
(function updInit(){
 const bar=document.createElement('div');bar.id='updBar';document.body.appendChild(bar);
 const oi=window.infoHtml;if(typeof oi==='function')window.infoHtml=function(){return oi.apply(this,arguments).replace('<h2>ℹ️ App Info</h2>','<h2>ℹ️ App Info</h2><div class="isec">Updates</div><div id="updBox">'+updBoxHtml()+'</div><div class="bar"><button class="btn-3d btn-white span2" onclick="updCheck(true)">🔄 Check for updates</button><a class="btn-3d btn-white span2" style="text-decoration:none;text-align:center" href="'+APK_URL+'" target="_blank" rel="noopener">⬇ Download Android app (APK)</a></div>')};
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')updCheck()});
 setTimeout(()=>updCheck(),4000);
})();
/* refresh this table whenever records are loaded, saved or deleted */
(function(){const o=window.renderUploads;if(typeof o==='function')window.renderUploads=function(){const v=o.apply(this,arguments);try{arRender()}catch(e){console.error(e)}return v}})();
try{arRender()}catch(e){}
