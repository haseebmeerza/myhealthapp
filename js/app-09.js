/* MyHealth app - script part 9 of 9: v6.0 mobile layout. 4 tabs: Home (departments), Summary, AI Analysis, Care. Loaded after app-08.js */
(function v6(){
 if(window.__v6)return;window.__v6=1;
 const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
 const TAB={records:'home',allrec:'summary',analysis:'analysis',care:'care',doctors:'care',quran:'care',settings:'care'};
 const nav=Q('.bottom-nav');
 /* ---- header: name, birth date, SOS pill (menu is gone: Care tab holds the extra pages) ---- */
 const br=Q('header .brand');if(br)br.innerHTML='<h1>Mominah Haseeb Mirza</h1><span>DOB: 31-Jul-2012 • Female • <b id="hdrCnt">'+(typeof R!=='undefined'?R.length:0)+'</b> reports</span>';
 const hr=Q('header .hdr-r');if(hr)hr.innerHTML='<button class="btn-sos-top" onclick="openSOS()">🚨 SOS</button><button id="menuBtn" aria-hidden="true" style="display:none"></button>';
 /* ---- bottom bar ---- */
 if(nav)nav.innerHTML=[['home','🏠','Home',"navigateTo('records')"],['summary','📊','Summary',"navigateTo('allrec')"],['analysis','🧠','AI Analysis',"navigateTo('analysis')"],['care','🩺','Care',"navigateTo('care')"]]
  .map(([t,i,l,f])=>'<button data-tab="'+t+'" onclick="closeOverlays();'+f+'"><span class="i">'+i+'</span>'+l+'</button>').join('');
 function setTab(id){const t=TAB[id]||'';QA('.bottom-nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t))}
 /* "home" now means the departments page */
 const nt=window.navigateTo;window.navigateTo=function(id){return nt.call(this,id==='home'?'records':id)};
 const rs=window.renderSection;window.renderSection=function(id){if(id==='home')id='records';const v=rs.call(this,id);setTab(id);return v};
 /* ---- move the old Home cards: summary cards go under the Summary table, verse goes to Care ---- */
 const oldHome=Q('#home'),ayat=oldHome&&oldHome.querySelector('.ayat-banner');
 const snap=oldHome?[...oldHome.querySelectorAll(':scope > .card')]:[];
 const allrec=Q('#allrec');if(allrec)snap.forEach(c=>allrec.appendChild(c));
 /* ---- Care page ---- */
 const care=document.createElement('section');care.id='care';care.className='page-section';
 const row=(ic,t,s,go)=>'<div class="dept-row" onclick="'+go+'"><div class="dept-left"><div class="dept-icon">'+ic+'</div><div class="dept-info"><strong>'+t+'</strong><small>'+s+'</small></div></div><div class="dept-right"><span class="dept-chev">›</span></div></div>';
 care.innerHTML='<div id="careTeam"></div><div class="card" id="careAyat"><h2>📖 Ayat of Shifa (Healing)</h2></div>'
  +'<div class="card care-links"><h2>More</h2>'+row('🔎','Find a doctor in Lahore','Search saved doctors and hospitals',"navigateTo('doctors')")+row('📖','Quran verses &amp; reciters','Surah tables and audio',"navigateTo('quran')")+row('⚙️','Online storage &amp; App info','Google Sheet, updates, details',"navigateTo('settings')")+'</div>'
  +'<div class="card"><h2>💾 Backup</h2><p class="mu" style="margin-top:0">Save a copy of all reports on your phone.</p><button class="btn-3d btn-teal" style="width:100%" onclick="exportBackup()">⬇️ Download Backup (.json)</button></div>';
 (Q('.container')||document.body).appendChild(care);
 if(ayat)Q('#careAyat').appendChild(ayat);
 const team=QA('#doctors .card').find(c=>/care team/i.test((c.textContent||'').slice(0,40)));
 if(team)Q('#careTeam').appendChild(team);
 if(oldHome)oldHome.classList.remove('active');
 /* back button on the pages opened from Care */
 ['doctors','quran','settings'].forEach(id=>{const s=document.getElementById(id);if(s&&!s.querySelector('.back-row')){const d=document.createElement('div');d.className='back-row';d.innerHTML='<button class="btn-3d" onclick="navigateTo(\'care\')">← Care</button>';s.insertBefore(d,s.firstChild)}});
 /* ---- Home page: SOS strip, Add New Record, search, department rows ---- */
 const rh=Q('#recHome');
 if(rh&&!Q('#v6hero')){
  const top=document.createElement('div');top.id='v6hero';
  top.innerHTML='<div class="sos-banner" onclick="openSOS()"><div class="sos-banner-top"><span>⚠️ CRANIOPHARYNGIOMA</span><span>SOS CARD →</span></div><p>WHO Grade I • Urgent <b>IV Hydrocortisone</b> needed if fever, vomiting, or surgery. Tap for emergency card &amp; calls.</p></div>'
   +'<div class="add-hero"><div class="add-hero-top"><div class="add-hero-ico">📷</div><div><strong>Add New Record</strong><small>Scan or upload a report — it is sorted by itself</small></div></div>'
   +'<div class="add-hero-btns"><label for="fs">📷 Scan</label><label for="fu">⬆ Upload</label><button class="span-all" onclick="syncNow()">🔄 Sync with Google Sheet</button></div></div>';
  rh.insertBefore(top,rh.firstChild);
  const oldCard=rh.querySelector(':scope > .card');if(oldCard&&oldCard.querySelector('#upBadge'))oldCard.style.display='none';
  const sh=document.createElement('div');sh.className='sec-head';sh.innerHTML='<h2>📂 Departments</h2><span id="v6cnt"></span>';
  const cats=Q('#recCats');if(cats)cats.parentNode.insertBefore(sh,cats);
 }
 function deptRows(){const box=Q('#recCats');if(!box||typeof CATS==='undefined')return;box.className='dept-list';
  box.innerHTML=CATS.map(([k,i,n])=>{let c=0,last='';try{c=cnt(k);const L=R.filter(r=>sc(r)===k).sort(byDate);if(L[0])last=' • '+fd(L[0].date)}catch(e){}
   return '<div class="dept-row" onclick="openCat(\''+k+'\')"><div class="dept-left"><div class="dept-icon">'+i+'</div><div class="dept-info"><strong>'+esc(n)+'</strong><small>'+c+' file'+(c==1?'':'s')+last+'</small></div></div><div class="dept-right"><span class="dept-count">'+c+'</span><span class="dept-chev">›</span></div></div>'}).join('');
  const t=Q('#v6cnt');if(t)t.textContent=(typeof R!=='undefined'?R.length:0)+' Reports';
  QA('#recCat button[onclick="closeCat()"],#recAll button[onclick="closeCat()"]').forEach(b=>{b.textContent='← Home'})}
 const rr=window.renderRecords;if(typeof rr==='function')window.renderRecords=function(){const v=rr.apply(this,arguments);try{deptRows()}catch(e){console.error(e)}return v};
 /* ---- Summary + Analysis: swipeable pills instead of dropdowns ---- */
 function arPills(){const sel=Q('#arSel'),box=Q('#arChips');if(!sel||!box)return;let p=Q('#arPills');if(!p){p=document.createElement('div');p.id='arPills';p.style.cssText='display:flex;gap:6px';box.appendChild(p)}
  p.innerHTML=[...sel.options].map(o=>'<button class="pill'+(o.selected?' on':'')+'" onclick="arSet(\''+o.value+'\')">'+o.textContent+'</button>').join('')}
 const ar=window.arRender;if(typeof ar==='function')window.arRender=function(){const v=ar.apply(this,arguments);try{arPills()}catch(e){console.error(e)}return v};
 /* ---- start on Home ---- */
 try{navHistory=['records'];navIndex=0}catch(e){}
 try{renderRecords();arRender()}catch(e){console.error(e)}
 renderSection('records');
})();
