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
 const chip=(k,t)=>`<button class="btn-3d ${arF===k?'btn-teal active-tab':'btn-white'}" style="padding:7px 12px;font-size:.82rem" data-k="${esc(k)}" onclick="arSet(this.dataset.k)">${t}</button>`;
 $('#arChips').innerHTML=chip('all','All ('+R.length+')')+order.map(k=>chip(k,arIcon(k)+' '+esc(arLabel(k))+' ('+(cnts[k]||0)+')')).join('');
 const q=(arQ||'').trim();
 const L=T.filter(([r,k])=>(arF==='all'||k===arF)&&(!q||match(r,q))).map(a=>a[0]).sort(byDate);
 $('#arBadge').textContent=L.length+' of '+R.length;
 box.innerHTML=L.length?`<table><thead><tr><th>#</th><th>Date</th><th>Report</th><th>Type</th><th>Country</th><th></th></tr></thead><tbody>${L.map((r,i)=>{const x=X(r),k=arType(r);return `<tr><td>${i+1}</td><td style="white-space:nowrap">${fd(r.date)}${dTrust(r)?'':'<div class="mu" style="color:#b45309">date not confirmed</div>'}</td><td><strong>${esc(dispTitle(r))}</strong>${x.hp?`<div class="mu">${esc(x.hp)}</div>`:''}</td><td style="white-space:nowrap">${arIcon(k)} ${esc(arLabel(k))}</td><td>${esc(cn(r)||'-')}</td><td><a class="doc-link" onclick="openRec('${esc(r.id)}')">Open</a></td></tr>`}).join('')}</tbody></table>`:`<p class="mu">${R.length?'No record here yet. New files you scan or upload appear by themselves.':(cfg.url&&cfg.pin?'No records yet. Scan or upload the first report in Reports & Meds.':'Connect online storage in Settings first.')}</p>`;
}

/* ---- build the tab itself (kept here so index.html stays untouched): page, menu item, top tab, bottom tab, colours ---- */
(function arBuild(){
 if(document.getElementById('allrec'))return;
 const sec=document.createElement('section');sec.id='allrec';sec.className='page-section';
 sec.innerHTML='<div class="card"><h2>All Records <span class="badge" id="arBadge">0 of 0</span></h2>'
  +'<p class="mu" style="margin-top:0">Every report in one table. Tap a button to see one type, or search any word. Tap Open to view the file.</p>'
  +'<input type="search" id="arQ" placeholder="🔍 Search test, medicine, hospital, date…" oninput="arQ=this.value;arRender()" autocomplete="off">'
  +'<div class="bar chips" id="arChips"></div><div class="table-wrap" id="arTable"></div></div>';
 const an=document.getElementById('analysis');if(an&&an.parentNode)an.parentNode.insertBefore(sec,an);else document.querySelector('.container').appendChild(sec);
 const put=(sel,html)=>{const ref=document.querySelector(sel);if(!ref)return;const t=document.createElement('template');t.innerHTML=html.trim();ref.parentNode.insertBefore(t.content.firstChild,ref)};
 put('#menuPanel button[data-m="analysis"]','<button data-m="allrec" onclick="menuGo(\'allrec\')">🗂️ All Records</button>');
 put('.nav-tabs button[data-target="analysis"]','<button class="btn-3d btn-white" data-target="allrec" onclick="navigateTo(\'allrec\')">🗂️ All Records</button>');
 put('.bottom-nav button[data-target="analysis"]','<button data-target="allrec" onclick="navigateTo(\'allrec\')"><span class="i">🗂️</span>Table</button>');
 const st=document.createElement('style');st.id='arCss';
 st.textContent='.bottom-nav button:nth-child(3){background:#b45309 !important}.bottom-nav button:nth-child(4){background:#b0563a !important}.bottom-nav button:nth-child(5){background:#4361c2 !important}.bottom-nav button:nth-child(6){background:#8240b5 !important}.bottom-nav button:nth-child(7){background:#0e7490 !important}';
 document.head.appendChild(st);
 /* open the tab = draw the table */
 const rs=window.renderSection;if(typeof rs==='function')window.renderSection=function(id){const v=rs.apply(this,arguments);if(id==='allrec'){try{arRender()}catch(e){console.error(e)}}return v};
})();
/* ---- Analysis tab: one dropdown instead of a crowd of buttons (the old buttons stay hidden and keep working underneath) ---- */
(function anDrop(){
 const box=document.querySelector('.analysis-selector');if(!box||document.getElementById('anSel'))return;
 const items=[...box.querySelectorAll('button')].map(b=>{const m=/switchAnalysis\('([^']+)'/.exec(b.getAttribute('onclick')||'');return m?{t:m[1],l:b.textContent.replace(/\s+/g,' ').trim(),b}:null}).filter(Boolean);
 if(!items.length)return;
 const sel=document.createElement('select');sel.id='anSel';sel.setAttribute('aria-label','Choose analysis');
 sel.style.cssText='width:100%;padding:12px 14px;margin:0 0 14px;font-size:1rem;font-weight:600;color:#14532d;background:#fff;border:2px solid #3b8556;border-radius:10px;box-sizing:border-box';
 sel.innerHTML=items.map(i=>'<option value="'+esc(i.t)+'">'+esc(i.l)+'</option>').join('');
 sel.onchange=()=>{const i=items.find(x=>x.t===sel.value);if(i)switchAnalysis(i.t,i.b)};
 box.parentNode.insertBefore(sel,box);box.style.display='none';
 const sw=window.switchAnalysis;if(typeof sw==='function')window.switchAnalysis=function(t,b){const v=sw.apply(this,arguments);sel.value=t;return v};
 try{sel.value=anCur}catch(e){}
})();
/* refresh this table whenever records are loaded, saved or deleted */
(function(){const o=window.renderUploads;if(typeof o==='function')window.renderUploads=function(){const v=o.apply(this,arguments);try{arRender()}catch(e){console.error(e)}return v}})();
try{arRender()}catch(e){}
