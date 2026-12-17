/* MyHealth app - script part 11: v6.5 simple record lists, prescription summary (item-wise, date-wise), Active/Inactive popup, no duplicate cards. Loaded after app-10.js */
(function v65(){
 if(window.__v65)return;window.__v65=1;
 const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
 const st=document.createElement('style');st.textContent=
  '#medModal{position:fixed;inset:0;bottom:0;background:rgba(15,23,42,.5);z-index:9000;display:none;align-items:flex-end}#medModal.open{display:flex}'
  +'.mm-box{background:#fff;width:100%;max-height:78vh;overflow:auto;border-radius:16px 16px 0 0;padding:12px 12px 70px}'
  +'.mm-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}.mm-head b{font-size:15px}.mm-head button{border:0;background:#eaf4ff;border-radius:8px;font-size:16px;padding:4px 10px}'
  +'.mm-sub{font-size:13px;color:#64748b;margin-bottom:8px}.mm-bar{display:flex;gap:8px;margin-bottom:8px}.mm-bar button{flex:1;border:1px solid #cbd5e1;background:#eaf4ff;border-radius:8px;padding:7px;font-size:13px;font-weight:700}'
  +'.mm-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-top:1px solid #e2e8f0}.mm-n{min-width:0;flex:1}.mm-n b{display:block;font-size:14px}.mm-n small{display:block;font-size:12px;color:#64748b}'
  +'.mm-seg{display:flex;flex:none}.mm-seg button{border:1px solid #cbd5e1;background:#fff;padding:6px 10px;font-size:13px;font-weight:700;color:#475569}.mm-seg button:first-child{border-radius:8px 0 0 8px}.mm-seg button:last-child{border-radius:0 8px 8px 0;border-left:0}'
  +'.mm-seg button.on{background:#0f766e;border-color:#0f766e;color:#fff}.mm-seg button.off{background:#b91c1c;border-color:#b91c1c;color:#fff}'
  +'.rxs td.act{color:#15803d;font-weight:700}.rxs td.ina{color:#b91c1c;font-weight:700}';
 document.head.appendChild(st);
 /* ---- Home: remove the duplicate "Recently added" list (All Records has it); keep the date warning ---- */
 const rc=Q('#recRecentCard');
 if(rc){const dc=Q('#dateChk'),stub=document.createElement('div');stub.id='recRecent';stub.style.display='none';
  const wrap=document.createElement('div');if(dc)wrap.appendChild(dc);wrap.appendChild(stub);rc.replaceWith(wrap)}
 /* ---- simple list: Date | Report | Open (no test names, medicine names or raw text mixed in) ---- */
 window.recTable=function(L,showSec){
  return '<table><thead><tr><th>Date</th><th>Report</th><th></th></tr></thead><tbody>'+L.map(r=>{const x=X(r),sub=[showSec?sn(sc(r)):'',x.hp||'',cn(r)||''].filter(Boolean).join(' \u00b7 ');
   return '<tr><td style="white-space:nowrap">'+fd(r.date)+(dTrust(r)?'':'<div class="mu" style="color:#b45309">date not confirmed</div>')+'</td><td><strong>'+esc(dispTitle(r))+'</strong>'+(sub?'<div class="mu">'+esc(sub)+'</div>':'')+'</td><td><a class="doc-link" onclick="openRec(\''+esc(r.id)+'\')">Open</a></td></tr>'}).join('')+'</tbody></table>'};
 /* ---- prescription matrix: medicine rows x prescription-date columns ---- */
 function rxMatrix(){
  const RX=R.filter(r=>sc(r)==='rx'&&(X(r).m||[]).length).sort((a,b)=>!a.date?1:!b.date?-1:(b.date.localeCompare(a.date)||String(a.id).localeCompare(String(b.id))));
  if(!RX.length)return '<p class="mu">No prescription has been read yet. Upload a prescription and its medicines appear here.</p>';
  const G=new Map();
  RX.forEach(r=>X(r).m.forEach(i=>{const k=mk(i.n);if(!k)return;if(!G.has(k))G.set(k,{k,n:i.n,f:'',u:'',C:new Map()});const g=G.get(k);if(!g.f&&i.f)g.f=i.f;if(!g.u&&i.u)g.u=i.u;if(!g.C.has(r.id))g.C.set(r.id,i.d||'\u2714')}));
  const act=new Map(medList().map(m=>[m.k,m.act])),rows=[...G.values()].sort((a,b)=>(act.get(b.k)?1:0)-(act.get(a.k)?1:0)||a.n.localeCompare(b.n));
  return '<div class="table-wrap"><table class="rxs"><thead><tr><th>Medicine</th><th>Formula</th><th>Used for</th><th>Now</th>'+RX.map(r=>'<th style="white-space:nowrap;text-align:center;min-width:90px">'+fd(r.date)+(dTrust(r)?'':' <span style="color:#b45309">\u26a0</span>')+'</th>').join('')+'</tr></thead><tbody>'
   +rows.map(g=>'<tr><td><b>'+esc(g.n)+'</b></td><td>'+(esc(g.f)||'\u2014')+'</td><td>'+(esc(g.u)||'\u2014')+'</td><td class="'+(act.get(g.k)?'act':'ina')+'">'+(act.get(g.k)?'Active':'Inactive')+'</td>'+RX.map(r=>'<td style="text-align:center">'+(g.C.has(r.id)?esc(g.C.get(r.id)):'\u2014')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
 window.openRxSummary=function(){
  let p=Q('#panel-rxsum');if(!p){p=document.createElement('div');p.id='panel-rxsum';p.style.display='none';document.body.appendChild(p)}
  p.innerHTML=rxMatrix();const prev=window.anCur;openAnFull('rxsum');window.anCur=prev;const t=Q('#anfTitle');if(t)t.textContent='\ud83d\udc8a Prescription summary \u00b7 medicine-wise, date-wise'};
 /* ---- Active / Inactive popup ---- */
 let medOpen=false;
 if(!Q('#medModal'))document.body.insertAdjacentHTML('beforeend','<div id="medModal"><div class="mm-box"><div class="mm-head"><b>\ud83d\udc8a Current medicines</b><button type="button" onclick="medClose()" aria-label="Close">\u2715</button></div><div class="mm-sub" id="mmSub"></div><div class="mm-bar"><button type="button" onclick="medAll(1)">All active</button><button type="button" onclick="medAll(0)">All inactive</button></div><div id="mmList"></div><button type="button" class="btn-3d btn-teal" style="width:100%;margin-top:10px" onclick="medClose()">Done</button></div></div>');
 function medFill(){const L=_ml||[];const n=L.filter(m=>m.act).length;Q('#mmSub').textContent=n+' active \u00b7 '+(L.length-n)+' inactive. Active medicines go to the Emergency Card and QR code.';
  Q('#mmList').innerHTML=L.length?L.map((m,i)=>'<div class="mm-row"><div class="mm-n"><b>'+esc(m.n)+'</b><small>'+esc([m.d,m.f].filter(Boolean).join(' \u00b7 ')||'\u2014')+'</small></div><div class="mm-seg"><button type="button" class="'+(m.act?'on':'')+'" onclick="medSet('+i+',1)">Active</button><button type="button" class="'+(m.act?'':'off')+'" onclick="medSet('+i+',0)">Inactive</button></div></div>').join(''):'<p class="mu">No medicines read yet. Upload a prescription.</p>'}
 window.medPop=function(){medOpen=true;Q('#medModal').classList.add('open');renderMedSel();syncHist()};
 window.medClose=function(){medOpen=false;Q('#medModal').classList.remove('open');syncHist()};
 const nl=window.navLayers;window.navLayers=function(){return nl()+(medOpen?1:0)};
 const nb=window.navBack;window.navBack=function(){if(medOpen){medClose();return}nb()};
 window.renderMedSel=function(){const e=Q('#medSel');_ml=medList();if(e){const n=_ml.filter(m=>m.act).length;
  e.innerHTML='<h2>\ud83d\udc8a Current medicines <span class="badge">'+n+' active \u00b7 '+(_ml.length-n)+' inactive</span></h2>'+(_ml.length?'<div class="bar"><button type="button" class="btn-3d btn-teal" onclick="medPop()">Choose active / inactive</button></div>':'<p class="mu">No medicines read yet. Upload a prescription.</p>')}
  if(medOpen)medFill()};
 /* ---- folder page: Summary button, no hint line, no static table ---- */
 QA('.statc[data-cat="rx"]').forEach(w=>{if(!w.querySelector('#medSel'))w.remove()});
 const rr=window.renderRecords;window.renderRecords=function(){const v=rr.apply(this,arguments);try{if(upCat){const a=Q('#catAn'),h=Q('#catHint');if(h)h.style.display='none';if(a){a.textContent='\ud83d\udcca Summary';if(upCat==='rx'){a.style.display='';a.onclick=window.openRxSummary}}}}catch(e){}return v};
 /* ---- Analysis tab: only real item-wise, date-wise tables (static sample tables hidden) ---- */
 const lv=window.renderLive;
 function post(){QA('.analysis-panel').forEach(p=>{if(!p.querySelector('.live-an'))return;[...p.children].forEach(c=>{if(c.tagName==='H3'||c.classList.contains('table-wrap'))c.style.display='none'})});
  const m=Q('#live-meds');if(m){const n=R.filter(r=>sc(r)==='rx'&&(X(r).m||[]).length).length;m.innerHTML=liveH('Prescriptions \u2013 medicine-wise, date-wise',n)+rxMatrix()}}
 window.renderLive=function(){const v=lv.apply(this,arguments);try{post()}catch(e){}return v};
 try{post()}catch(e){}
})();
