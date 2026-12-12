/* MyHealth app - script part 6 of 8 (loaded in order by index.html) */
async function dOnline(){if(!hasKey()){toast('Add your free Gemini key in Settings first');navigateTo('settings');return}
 const q=($('#dq').value||'').trim(),term=catTerm(),out=$('#dOut');out.style.display='block';out.textContent='Searching the web…';
 try{const o=await gem([{text:'Find doctors and hospitals in Lahore, Pakistan'+(term?' for: '+term:'')+(q?' matching: '+q:'')+'. Use web search across booking sites (Marham, Oladoc), hospital websites and clinic pages. For each (up to 8) give: name, specialty, hospital or clinic, area, phone and fee only if published, and the full source link on its own line. Plain English, short bullets. Fees, timings and phone numbers change often, so end with one line telling the family to confirm by phone first. Do not rank or recommend one doctor over another.'}],{temperature:0.2,maxOutputTokens:4096},[{google_search:{}}]);
  const src=[...new Map(((o.meta&&o.meta.groundingChunks)||[]).filter(c=>c.web&&c.web.uri).map(c=>[c.web.uri,c.web.title||c.web.uri])).entries()].slice(0,6);
  out.innerHTML=mdl(o.text)+(src.length?'<div class="mu" style="margin-top:8px"><b>Sources</b><br>'+src.map(([u,t])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('<br>')+'</div>':'')}catch(e){out.textContent='Could not search: '+e.message}}
const mdl=t=>md(t).replace(/(https?:\/\/[^\s<)]+[^\s<).,;])/g,'<a href="$1" target="_blank" rel="noopener">open link ↗</a>');

/* ---- start ---- */
$('#fu').onchange=e=>{addFiles(e.target.files);e.target.value=''};$('#fs').onchange=e=>{addFiles(e.target.files);e.target.value=''};
addEventListener('online',foot);addEventListener('offline',foot);
(async()=>{if(location.hash.indexOf('#setup=')===0){try{setupApply(location.hash);history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>toast('Setup loaded – you are all set'),900)}catch(e){setTimeout(()=>toast('That setup link is not valid'),900)}}
 await cfgRestore();let s={};try{s=JSON.parse(localStorage.getItem('snap')||'{}')}catch(e){}R=fixDates(s.R||[]);card=s.card||{};foot();renderUploads();
 if(cfg.url&&cfg.pin){await load();renderUploads()}})();

/* ===== v2: upload status panel + everything refreshes from the same records ===== */
let upItems=[],upRun=false,upT0=0,upT1=0,upTm=null,upVer='';
const upMS=ms=>{const t=Math.max(0,Math.floor(ms/1000));return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')};
function upRender(){const P=$('#upPanel');if(!P)return;if(!upItems.length){P.style.display='none';P.innerHTML='';return}
 const tot=upItems.length,ok=upItems.filter(i=>i.st==='ok').length,er=upItems.filter(i=>i.st==='err').length,cur=upItems.find(i=>i.st==='ai'||i.st==='save'),pct=Math.round((ok+er+(cur?(cur.st==='ai'?.35:.7):0))/tot*100),el=upMS((upRun?Date.now():upT1)-upT0);
 const title=upRun?'⏳ Saving '+Math.min(ok+er+1,tot)+' of '+tot+' · '+el:(er?'⚠ '+ok+' saved · '+er+' failed · '+el:'✅ '+ok+' of '+tot+' saved online · '+el);
 const IC={wait:'⏳',ai:'🔎',save:'☁️',ok:'✅',err:'❌'},TX={wait:'Waiting…',ai:'Reading with AI (usually 5–30 s)…',save:'Saving to Google Drive & Sheet…'};
 const last=[...upItems].reverse().find(i=>i.st==='ok');
 P.innerHTML='<div class="upt">'+esc(title)+'</div><div class="upb"><i style="width:'+(upRun?Math.max(pct,4):pct)+'%"></i></div><div class="upl">'+upItems.map(i=>'<div class="upr '+(i.st==='err'?'err':'')+'">'+IC[i.st]+' '+esc(i.name)+'<small>'+esc(i.st==='ai'||i.st==='save'?TX[i.st]+' ⏱ '+upMS(Date.now()-(i.t0||Date.now())):(TX[i.st]||i.msg))+'</small></div>').join('')+'</div>'
 +(!upRun&&ok?'<div class="mu" style="margin-top:6px">'+esc(upVer||'')+' Available now in All files, Analysis and the Emergency Card.</div>':'')
 +(upRun?'<div class="mu" style="margin-top:6px">Keep the app open until this finishes.</div>':'<div class="upa">'+(er?'<button class="btn-3d btn-teal" style="padding:6px 12px" onclick="upRetry()">Retry failed</button>':'')+(upItems.some(i=>i.st==='ok'&&i.sec==='rx')?'<button class="btn-3d btn-teal" style="padding:6px 12px" onclick="upMeds()">💊 Select active medicines'+(()=>{const n=medList().filter(m=>!m.set).length;return n?' ('+n+')':''})()+'</button>':'')+(last?'<button class="btn-3d btn-white" style="padding:6px 12px" onclick="upGo(\''+last.sec+'\')">Open folder</button>':'')+'<button class="btn-3d btn-white" style="padding:6px 12px" onclick="upClose()">Close</button></div>');
 P.style.display='block'}
function upClose(){if(!upRun){upItems=[];upVer='';upRender()}}
function upRetry(){upItems.forEach(i=>{if(i.st==='err')i.st='wait'});upRunner()}
function upGo(sec){upClose();navigateTo('records');openCat(sec)}
function addFiles(fl){fl=[...fl];if(!fl.length)return;
 if(!cfg.url||!cfg.pin){toast('Connect online storage in Settings first');navigateTo('settings');return}
 if(!upRun)upItems=[];
 fl.forEach(f=>upItems.push({f,name:f.name||'file',st:'wait',msg:'',cat:upCat}));
 if(cfg.auto!==false&&!hasKey())toast('No Gemini key yet: sorting by file name');
 upRunner()}
async function upRunner(){if(upRun)return;upRun=true;upT0=Date.now();upVer='';clearInterval(upTm);upTm=setInterval(upRender,500);upRender();
 try{let it;while((it=upItems.find(i=>i.st==='wait')))await upOne(it);if(upItems.some(i=>i.st==='ok'))await upVerify()}
 finally{upRun=false;upT1=Date.now();clearInterval(upTm);upRender();const ok=upItems.filter(i=>i.st==='ok').length,er=upItems.filter(i=>i.st==='err').length;toast(ok+' of '+upItems.length+(upItems.every(i=>i.rr)?' headings captured':' saved online')+(er?' · '+er+' failed – see the box at the top':''))}}
const upTO=p=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error('AI took longer than 2 minutes')),120000))]);
function upReread(){if(!hasKey()){toast('Add your free Gemini key in Settings first');navigateTo('settings');return}
 if(upRun){toast('Wait for the current upload to finish');return}
 const L=R.filter(r=>['rx','mri','ct','eye','eeg'].includes(sc(r))&&!X(r).h);
 if(!L.length){toast('All reports already have their headings captured');return}
 upItems=L.map(r=>({rr:r.id,name:r.title,st:'wait',msg:''}));upRunner()}
async function upRe1(it){const r=R.find(x=>x.id===it.rr);
 try{if(!r)throw new Error('Record not found');it.st='ai';it.t0=Date.now();upRender();
  const b=await getBlob(r),g=await upTO(ai(b,r.type||'image/jpeg')),x=X(r);applyAI(x,g);x.ha=1;const dm=applyDate(r,x,g);if(!String(r.title||'').trim())r.title=String(x.h||x.s||dispTitle(r)).slice(0,90);const note=pack(txt(r),x);
  it.st='save';it.t0=Date.now();upRender();await api({a:'upd',id:r.id,sec:sc(r),title:r.title,date:r.date,note});
  r.sec=sc(r);r.note=note;it.rid=r.id;it.sec=sc(r);it.st='ok';it.msg='Heading captured: '+(x.h||x.s||'not found in this file')+(x.dd?'':' · no date printed on it – set the date by hand')+dm;snap();renderUploads();await wait(1500)
 }catch(e){it.st='err';it.msg=e.message||'Failed'}
 upRender()}
async function upOne(it){if(it.rr)return upRe1(it);const f=it.f;
 try{if(f.size>25*1024*1024)throw new Error('File is bigger than 25 MB – compress or split it');
  let type=f.type||(/\.pdf$/i.test(f.name)?'application/pdf':'image/jpeg'),g={},warn='';
  if(cfg.auto!==false&&hasKey()){it.st='ai';it.t0=Date.now();upRender();try{g=await upTO(ai(f,type))}catch(e){warn=' (AI could not read it: '+(e.message||'error')+'; sorted by file name)'}}
  it.st='save';it.t0=Date.now();upRender();
  const aiSec=SEC.some(s=>s[0]===g.section)?g.section:null,sec=aiSec||it.cat||guess(f.name)||'scan',x={};it.how=aiSec?' – sorted by AI':(it.cat?' – the folder you were in':' – sorted by file name');applyAI(x,g);if(!warn&&cfg.auto!==false&&hasKey())x.ha=1;if(!x.c&&gcn(f.name))x.c=gcn(f.name);
  if(okDate(g.date)){x.rd=g.date;x.dd=1}else x.nd=1;
  const r={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),sec,title:String(g.heading||g.title||'').trim().slice(0,90)||f.name.replace(/\.[^.]+$/,''),date:okDate(g.date)?g.date:'',note:pack((g.summary||'')+(g.meds&&!x.m?' | Medicines (AI-read, check the original): '+g.meds:''),x),type,name:f.name,thumb:''};
  let data,blob=f;
  if(type==='application/pdf')data=await b64(f);else{try{const full=await img(f,2400,.9);data=full.split(',')[1];r.thumb=await img(f,260,.6);r.type=type='image/jpeg';blob=await (await fetch(full)).blob()}catch(e){data=await b64(f)}}
  let j;try{j=await api({a:'add',...r,data})}catch(e){if(r.date)throw e;j=await api({a:'add',...r,date:new Date().toISOString().slice(0,10),data})}if(!j.fid)throw new Error('The server did not confirm the file');
  r.fid=j.fid;try{await tx('readwrite',s=>s.put({fid:r.fid,blob}))}catch(e){}
  R.push(r);it.rid=r.id;it.sec=sec;it.st='ok';it.msg='Saved in “'+sn(sec)+'”'+it.how+(r.title?' · title: '+r.title:'')+warn;
  snap();sync={s:'ok',t:nowT()};foot();renderUploads()
 }catch(e){it.st='err';it.msg=e.message||'Failed'}
 upRender()}
async function upVerify(){try{const j=await api({a:'list'}),L=j.recs||[],ids=new Set(L.map(x=>x.id));
  upItems.forEach(i=>{if(i.st==='ok'&&!ids.has(i.rid)){i.st='err';i.msg='Not found on the server after saving – tap Retry'}});
  R=fixDates(L);snap();sync={s:'ok',t:nowT()};upVer='Checked on the server · '+L.length+' records in total.';foot();renderUploads()
 }catch(e){upVer='Saved, but the server could not be re-checked ('+e.message+').'}}
addEventListener('beforeunload',e=>{if(upRun){e.preventDefault();e.returnValue=''}});

/* analysis tables filled from uploaded reports */
const LIVE=[['mri','MRI','🧲'],['ct','CT Scan','🩻'],['eye','Eye','👁️'],['eeg','EEG','⚡']];
const liveH=(t,n)=>'<h3 style="margin-top:0;color:#15803d">📥 '+t+' <span class="badge">'+n+'</span></h3>';
function renderLive(){
 const LB={mri:['Scan Date','Study'],ct:['Scan Date','CT Study'],eye:['Date','Modality / report'],eeg:['Date','Modality / report']};
 LIVE.forEach(([k,n])=>{const e=$('#live-'+k);if(!e)return;const L=R.filter(r=>sc(r)===k).sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  e.innerHTML=liveH('From your uploaded '+n+' reports (date-wise)',L.length)+(L.length?'<div class="table-wrap"><table><thead><tr><th>'+LB[k][0]+'</th><th>'+LB[k][1]+'</th><th>Key measurements &amp; findings</th><th>Clinical interpretation</th><th>Country</th><th></th></tr></thead><tbody>'+L.map(r=>{const x=X(r),fnd=[x.k?'<b>'+esc(x.k)+'</b>':'',x.f?esc(x.f):''].filter(Boolean).join('<br>')||(x.i?'':(txt(r)?esc(txt(r).slice(0,300)):'<span class="mu">Not read yet – tap “Capture headings from all reports”.</span>'));return '<tr><td style="white-space:nowrap">'+fd(r.date)+'</td><td><b>'+esc(x.h||x.s||dispTitle(r))+'</b>'+(x.hp?'<div class="mu">'+esc(x.hp)+'</div>':'')+(x.h&&x.s&&x.s!==x.h?'<div class="mu">'+esc(x.s)+'</div>':'')+'</td><td>'+(fnd||'—')+'</td><td>'+(x.i?esc(x.i):'—')+'</td><td>'+esc(cn(r)||'—')+'</td><td><a class="doc-link" onclick="openRec(\''+esc(r.id)+'\')">Open</a></td></tr>'}).join('')+'</tbody></table></div>':'<p class="mu">No '+n+' report uploaded yet. Upload it in Medical Records → '+n+'; it appears here automatically.</p>');});
 const gl=$('#live-gr');if(gl){const GR=R.filter(r=>sc(r)==='gr').sort(byDate),pend=R.filter(r=>!X(r).gq).length,lk=(id,t)=>'<a class="doc-link" onclick="openRec(\''+esc(id)+'\')">'+t+'</a>',
   P=[...R,...(window.__noHomeVit?[]:[SV])].map(r=>{const e=X(r).e||{};return (e.w||e.ht)?{r,d:e.wd||e.hd||r.date||'',w:e.w||'',ht:e.ht||''}:null}).filter(Boolean).sort((a,b)=>!a.d?1:!b.d?-1:b.d.localeCompare(a.d)),
   rows=P.map(o=>'<tr><td style="white-space:nowrap">'+fd(o.d)+'</td><td>'+(o.w?esc(o.w)+' kg':'—')+'</td><td>'+(o.ht?esc(o.ht)+' cm':'—')+'</td><td>'+(o.r===SV?'Home screen – Latest Vitals':esc(dispTitle(o.r)))+'</td><td>'+(o.r===SV?'':lk(o.r.id,'Open'))+'</td></tr>').join('');
  gl.innerHTML=liveH('Growth – height &amp; weight, date-wise',P.length)+'<p class="mu" style="margin-top:0">One row for every report that shows a height or weight (newest first). The date is the date the measurement is dated, otherwise the report date.</p>'+(pend?'<div class="bar"><button class="btn-3d btn-teal" onclick="readGrowth()">📈 Read '+pend+' report'+(pend==1?'':'s')+' for height &amp; weight</button></div>':'')+(rows?'<div class="table-wrap"><table><thead><tr><th>Date</th><th>Weight</th><th>Height</th><th>Report</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>':'<p class="mu">No height or weight read yet – tap the button above.</p>')+'<h3 style="color:#15803d">📈 Growth chart files <span class="badge">'+GR.length+'</span></h3>'+(GR.length?'<div class="table-wrap"><table><thead><tr><th>Date</th><th>Chart</th><th>What it shows</th><th></th></tr></thead><tbody>'+GR.map(r=>{const x=X(r);return '<tr><td style="white-space:nowrap">'+fd(r.date)+'</td><td><b>'+esc(dispTitle(r))+'</b></td><td>'+esc([x.k,x.i].filter(Boolean).join(' · ')||txt(r).slice(0,160)||'—')+'</td><td>'+lk(r.id,'Open')+'</td></tr>'}).join('')+'</tbody></table></div>':'<p class="mu">No growth chart uploaded yet. Upload it in Medical Records → Growth Chart.</p>')}
 const lb=$('#live-lab');if(lb){const LR=R.filter(r=>sc(r)==='lab'),todo=LR.filter(r=>!X(r).t&&!X(r).tq).length,G=new Map(),pend=[],RC=[];
  LR.forEach(r=>{const x=X(r);if(!(x.t&&x.t.length)){pend.push(r);return}RC.push(r);x.t.forEach(i=>{const k=i.n.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();if(!G.has(k))G.set(k,{n:i.n,C:new Map()});const c=G.get(k).C;if(!c.has(r.id))c.set(r.id,[]);c.get(r.id).push(i)})});
  RC.sort((a,b)=>!a.date?1:!b.date?-1:(b.date.localeCompare(a.date)||String(a.id).localeCompare(String(b.id))));
  const bg=f=>f==='H'?'background:#fee2e2;':f==='L'?'background:#fef3c7;':'',
   fl=f=>f==='H'?' <b style="color:#b91c1c">▲</b>':f==='L'?' <b style="color:#b45309">▼</b>':'',
   hd=RC.map(r=>'<th style="white-space:nowrap;text-align:center;min-width:96px">'+fd(r.date)+(dTrust(r)?'':' <span title="date not confirmed" style="color:#b45309">⚠</span>')+'<div style="font-weight:600;font-size:.68rem;text-transform:none;opacity:.9">'+esc(String(X(r).h||dispTitle(r)).slice(0,22))+'</div><div><a class="doc-link" style="font-weight:700" onclick="openRec(\''+esc(r.id)+'\')">Open</a></div></th>').join(''),
   rows=[...G.values()].sort((a,b)=>a.n.localeCompare(b.n)).map(g=>'<tr><td style="position:sticky;left:0;background:var(--card);z-index:1;font-weight:700;min-width:110px">'+esc(g.n)+'</td>'+RC.map(r=>{const v=g.C.get(r.id);return v?'<td style="text-align:center;white-space:nowrap;'+(v.length===1?bg(v[0].f):'')+'">'+v.map(i=>esc(i.v)+fl(i.f)).join(' / ')+'</td>':'<td class="mu" style="text-align:center">—</td>'}).join('')+'</tr>').join('');
  lb.innerHTML=liveH('Lab results – one row per test, one column per report',LR.length)+'<p class="mu" style="margin-top:0">Newest report on the left. Every report has its own column, even when two reports have the same date. Dates are the dates printed on the reports. ▲ = high, ▼ = low against the report’s own range. New lab reports add a new column automatically. The test names and the date row stay in view while you scroll.</p>'+(todo?'<div class="bar"><button class="btn-3d btn-teal" onclick="readLabs()">🧪 Read '+todo+' lab report'+(todo==1?'':'s')+' with AI</button></div>':'')+(rows?'<div class="table-wrap"><table><thead><tr><th style="position:sticky;left:0;z-index:3">Test</th>'+hd+'</tr></thead><tbody>'+rows+'</tbody></table></div>':'<p class="mu">'+(LR.length?'No test results read yet – tap the button above.':'No lab report uploaded yet. Upload it in Medical Records → Lab Reports; it appears here automatically.')+'</p>')+(pend.length&&rows?'<p class="mu">Not read yet: '+pend.map(r=>esc(dispTitle(r))+' ('+fd(r.date)+')').join('; ')+'</p>':'')}
 const m=$('#live-meds');if(!m)return;const RX=R.filter(r=>sc(r)==='rx').sort(byTrust),top=RX[0],act=new Set(medList().filter(i=>i.act).map(i=>i.k)),seen=new Map();
 RX.forEach(r=>{(X(r).m||[]).forEach(i=>{const k=i.n.toLowerCase();if(!seen.has(k))seen.set(k,{...i,date:r.date,id:r.id,hd:dispTitle(r)})})});
 const lnk=(id,t)=>'<a class="doc-link" onclick="openRec(\''+esc(id)+'\')">'+t+'</a>';
 const RXs=[...RX].reverse();
 m.innerHTML=liveH('Uploaded prescriptions (date-wise)',RX.length)+'<div class="table-wrap"><table><thead><tr><th>Date</th><th>Prescription</th><th>Medicines in it</th><th>Country</th><th></th></tr></thead><tbody>'+(RXs.length?RXs.map(r=>{const x=X(r),ms=(x.m||[]).map(i=>esc([i.n,i.d].filter(Boolean).join(' – '))).join('<br>');return '<tr><td style="white-space:nowrap">'+fd(r.date)+'</td><td><b>'+esc(x.h||dispTitle(r))+'</b>'+(x.hp?'<div class="mu">'+esc(x.hp)+'</div>':'')+'</td><td>'+(ms||'<span class="mu">Not read yet – tap “Capture headings from all reports”.</span>')+'</td><td>'+esc(cn(r)||'—')+'</td><td>'+lnk(r.id,'Open')+'</td></tr>'}).join(''):'<tr><td colspan="5" class="mu">No prescription uploaded yet. Upload it in Medical Records → Prescription.</td></tr>')+'</tbody></table></div>'
 +'<h3 style="color:#15803d">💊 All medicines from your prescriptions <span class="badge">'+seen.size+'</span></h3><div class="table-wrap"><table><thead><tr><th>Medicine</th><th>Formula</th><th>Dosage</th><th>Status</th><th>Used for</th><th>Last prescribed (report)</th></tr></thead><tbody>'+(seen.size?[...seen.values()].map(i=>'<tr><td><b>'+esc(i.n)+'</b></td><td>'+esc(i.f||'—')+'</td><td>'+esc(i.d||'—')+'</td><td>'+(act.has(mk(i.n))?'<b style="color:#15803d">Active</b>':'Inactive')+'</td><td>'+esc(i.u||'—')+'</td><td style="white-space:nowrap">'+lnk(i.id,fd(i.date))+'<div class="mu">'+esc(i.hd||'')+'</div></td></tr>').join(''):'<tr><td colspan="6" class="mu">No medicines read yet.</td></tr>')+'</tbody></table></div><p class="mu">Active / Inactive is chosen in Reports &amp; Meds → Prescription. Read by AI – always check the original paper.</p>'}
