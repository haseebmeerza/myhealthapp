/* MyHealth app - script part 3 of 8 (loaded in order by index.html) */
/* AI = Google Gemini (free key from aistudio.google.com/app/apikey). The model is chosen automatically from what the key can use. */
const KEYRE=/^(AIza|AQ\.)[A-Za-z0-9._\-]{20,}$/,hasKey=()=>KEYRE.test(cfg.key||''),wait=ms=>new Promise(r=>setTimeout(r,ms));let gl=null;
const GAPI='https://generativelanguage.googleapis.com/v1beta/';
async function gList(){if(gl)return gl;let j;try{const r=await fetch(GAPI+'models?pageSize=200',{headers:{'x-goog-api-key':cfg.key}});j=await r.json()}catch(e){throw new Error('No internet, or Google could not be reached')}
if(j.error)throw new Error(/API key|API_KEY/i.test(JSON.stringify(j.error))?'The Gemini key is not valid. Copy it again from aistudio.google.com/app/apikey':(j.error.message||'Gemini error'));
const ver=n=>parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/)||[0,0])[1]),ok=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace('models/','')).filter(n=>/^gemini-\d+(\.\d+)?-flash(-lite)?$/.test(n));
ok.sort((a,b)=>(/lite/.test(a)-/lite/.test(b))||ver(b)-ver(a));if(!ok.length)ok.push('gemini-3.8-flash','gemini-3.5-flash-lite','gemini-2.5-flash');
if(cfg.gm&&ok.includes(cfg.gm)){ok.splice(ok.indexOf(cfg.gm),1);ok.unshift(cfg.gm)}return gl=ok}
async function gem(parts,gc,tools){const list=await gList();let last='';
for(let i=0;i<list.length&&i<4;i++){const m=list[i];
for(let t=0;t<2;t++){let j;try{const r=await fetch(GAPI+'models/'+m+':generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':cfg.key},body:JSON.stringify({contents:[{role:'user',parts}],generationConfig:gc,...(tools?{tools}:{})})});j=await r.json()}catch(e){throw new Error('No internet, or Google could not be reached')}
if(!j.error){const c=(j.candidates||[])[0];if(!c||!c.content||!(c.content.parts||[]).length){last=(j.promptFeedback&&j.promptFeedback.blockReason)||'Gemini sent an empty answer';break}if(cfg.gm!==m){cfg.gm=m;sv()}return{text:c.content.parts.map(p=>p.text||'').join(''),meta:c.groundingMetadata,model:m}}
const e=j.error,msg=e.message||'Gemini error';last=msg;if(e.code===400&&/API key/i.test(msg))throw new Error('The Gemini key is not valid. Check it in Settings.');
if(e.code===429){const d=(msg.match(/retry in ([\d.]+)s/i)||[])[1];if(t===0&&d&&+d<=40&&!/per.?day/i.test(JSON.stringify(e))){await wait((+d+1)*1000);continue}last='Free limit reached for now ('+m+'). Wait a minute, or try again after midnight Pacific time.'}break}}
throw new Error(last||'Gemini could not answer')}
async function ai(f,type){const part=type==='application/pdf'?{inline_data:{mime_type:'application/pdf',data:await b64(f)}}:{inline_data:{mime_type:'image/jpeg',data:(await img(f,1600,.85)).split(',')[1]}};
const o=await gem([part,{text:PROMPT}],{responseMimeType:'application/json',temperature:0.1,maxOutputTokens:8192}),m=o.text.match(/\{[\s\S]*\}/);if(!m)throw new Error('AI did not return readable details');return JSON.parse(m[0])}
const snap=()=>{try{let j=JSON.stringify({R,card});if(j.length>1500000)j=JSON.stringify({R:R.map(r=>({...r,thumb:''})),card});localStorage.setItem('snap',j)}catch(e){try{localStorage.removeItem('snap')}catch(x){}}};
async function load(){try{const j=await api({a:'list'});R=fixDates(j.recs||[]);card=j.card||{};if(!hasKey()&&KEYRE.test(card._k||'')){cfg.key=card._k;sv()}if(hasKey()&&card._k!==cfg.key){card._k=cfg.key;pc()}sync={s:'ok',t:nowT()};snap()}catch(e){sync.s='off';let s={};try{s=JSON.parse(localStorage.getItem('snap')||'{}')}catch(x){}R=fixDates(s.R||[]);card=s.card||{};if(cfg.url)toast('Could not reach online storage – showing the last saved copy')}foot()}
async function pc(){snap();try{await api({a:'card',card})}catch(e){toast('Saved on this phone only: '+e.message)}}
const DOTC={g:'#22c55e',y:'#f59e0b',r:'#ef4444'};
function connState(){const net=navigator.onLine!==false,hasS=!!(cfg.url&&cfg.pin),ai=hasKey(),st=!hasS?'none':!net?'off':sync.s;
 const rows=[['Internet',net?'g':'r',net?'Online':'Offline'],
  ['Google Sheet & Drive',st==='ok'?'g':st==='wait'?'y':'r',st==='ok'?'Connected · '+R.length+' records · synced '+sync.t:st==='wait'?'Connecting…':st==='none'?'Not set up · add server link & PIN in Settings':'Cannot reach the server · showing last saved copy'],
  ['Gemini AI',ai?'g':'y',ai?'Key added':'Key missing · AI sorting & research are off']];
 let lvl,label;
 if(!net||st==='off'||st==='none'){lvl='r';label='No connection'+(!net?' · offline':st==='none'?' · storage not set up':' · server unreachable')}
 else if(st==='wait'||!ai){lvl='y';label='Partly connected'+(st==='wait'?' · connecting…':' · Gemini key missing')}
 else{lvl='g';label='Connected'}
 return{lvl,label,rows}}
const connRows=s=>s.rows.map(r=>`<div class="ikv"><span><i class="cdot" style="background:${DOTC[r[1]]}"></i>${esc(r[0])}</span><b>${esc(r[2])}</b></div>`).join('');
function foot(){const s=connState(),e=$('#liveStatus');if(e)e.innerHTML='<span class="status-dot" style="background:'+DOTC[s.lvl]+'"></span>'+esc(s.label);
 const hc=$('#hdrCnt');if(hc)hc.textContent=R.length;
 const ic=$('#infoConn');if(ic)ic.innerHTML=connRows(s);
 const ms=$('#menuStat');if(ms)ms.innerHTML='<i class="cdot" style="background:'+DOTC[s.lvl]+'"></i>'+esc(s.label);
 const cs=$('#infoConnSum');if(cs)cs.textContent=s.label}
/* ---- header menu ---- */
function openMenu(){foot();const cur=navHistory[navIndex];document.querySelectorAll('#menuPanel button[data-m]').forEach(b=>b.classList.toggle('on',b.dataset.m===cur));$('#menuPanel').classList.add('open');$('#menuBack').classList.add('open');$('#menuBtn').setAttribute('aria-expanded','true');syncHist()}
function closeMenu(){const p=$('#menuPanel');if(!p)return;const was=p.classList.contains('open');p.classList.remove('open');$('#menuBack').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');if(was)syncHist()}
function toggleMenu(ev){if(ev)ev.stopPropagation();$('#menuPanel').classList.contains('open')?closeMenu():openMenu()}
function menuGo(id){closeMenu();if(id==='info'){navigateTo('settings');setTimeout(()=>{const e=$('#appInfo');if(e)e.scrollIntoView({block:'start'})},60)}else navigateTo(id)}
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
/* ---- App Info (Settings): category boxes with editable details, saved online with the card ---- */
const infoStore=()=>{if(!card._info||typeof card._info!=='object')card._info={};const I=card._info;if(!I.t||typeof I.t!=='object')I.t={};return I};
function infoRange(){const d=R.map(r=>(r.date||'').slice(0,10)).filter(x=>/^\d{4}-\d\d-\d\d$/.test(x)).sort();return d.length?fd(d[0])+' to '+fd(d[d.length-1]):'No dated records yet'}
function infoHtml(){const I=infoStore(),t=I.t.all??Object.values(I.t).filter(Boolean).join('\n'),kv=(k,v)=>`<div class="ikv"><span>${esc(k)}</span><b>${esc(v)}</b></div>`,h=x=>`<div class="isec">${x}</div>`;
 return `<div class="card" id="appInfo"><h2>ℹ️ App Info</h2>${h('Patient')}${kv('Born · gender','31-Jul-2012 · Female')}${kv('Diagnosis',cfg.dx||'Craniopharyngioma')}${h('Records')}${kv('Reports · in Drive',R.length+' · '+R.filter(r=>r.fid).length)}${kv('Coverage',infoRange())}${h('Connection')}<div id="infoConn"></div>${h('App')}${kv('Version',APPV+' · '+APPD)}<label class="f">Details<textarea id="it_all" placeholder="Write any details here…">${esc(t)}</textarea></label><div class="bar"><button class="btn-3d btn-teal" onclick="infoSave()">Save details</button><button class="btn-3d btn-white" onclick="exportBackup()">⬇️ Backup (JSON)</button></div></div>`}
function infoSave(){const I=infoStore(),e=$('#it_all');if(!e)return;I.t={all:e.value.trim().slice(0,6000)};pc();toast('Details saved')}

/* ---- uploads ---- */
const CATS=[['rx','💊','Prescription','meds'],['lab','🧪','Lab Reports','lab'],['mri','🧲','MRI','mri'],['ct','🩻','CT Scan','ct'],['eye','👁️','Eye (OCT / Visual Fields)','eye'],['eeg','⚡','EEG','eeg'],['dx','📋','Hospital Rpt & Certificate',''],['gr','📈','Growth Chart','gr'],['scan','📎','Other Papers','']];
const catOf=k=>CATS.find(c=>c[0]===k),cnt=k=>R.filter(r=>sc(r)===k).length,byDate=(a,b)=>(b.date||'').localeCompare(a.date||''),byTrust=(a,b)=>(dTrust(b)-dTrust(a))||byDate(a,b);
/* ===== REPORT DATE RULE: the date printed on the document is the only real date. Upload / scan / phone-file dates are never used. =====
   x.rd = date printed on the document, x.dd = 1 read from the document by AI / 2 typed by you, x.nd = no date on the document, x.dq = AI checked, none printed */
const okDate=d=>/^\d{4}-\d\d-\d\d$/.test(d||'')&&d>='2012-07-31'&&d<=new Date(Date.now()+864e5).toISOString().slice(0,10);
function dTrust(r){return X(r).dd?1:0}
const SV={id:'home-vitals',sec:'dx',title:'Home vitals (22-Jun-2024)',date:'2024-06-22',note:pack('',{dd:1,rd:'2024-06-22',e:{w:'36.5',wd:'2024-06-22',ht:'142',hd:'2024-06-22'}})};
function fixDates(L){(L||[]).forEach(r=>{const x=X(r);if(x.rd&&okDate(x.rd))r.date=x.rd;else if(x.nd&&!x.rd)r.date=''});return L}
function applyDate(r,x,g){if(x.dd===2||!g)return '';const d=String(g.date||'').trim();if(okDate(d)){const o=r.date;x.rd=d;x.dd=1;delete x.nd;delete x.dq;r.date=d;return o&&o!==d?' · date '+fd(o)+' → '+fd(d):''}if(!x.dd)x.dq=1;return ''}
function readLabs(){if(upRun){toast('Wait – the AI is still working');return}if(!hasKey()){toast('Add your free Gemini key in Settings first');return}const L=R.filter(r=>sc(r)==='lab'&&!X(r).t&&!X(r).tq);if(!L.length){toast('All lab reports are read');return}upItems=L.map(r=>({rr:r.id,name:dispTitle(r),st:'wait',msg:''}));upRunner()}
function readGrowth(){if(upRun){toast('Wait – the AI is still working');return}if(!hasKey()){toast('Add your free Gemini key in Settings first');return}const L=R.filter(r=>!X(r).gq);if(!L.length){toast('All reports are read');return}upItems=L.map(r=>({rr:r.id,name:dispTitle(r),st:'wait',msg:''}));upRunner()}
function verifyDates(){if(upRun){toast('Wait – the AI is still working');return}if(!hasKey()){toast('Add your free Gemini key in Settings first');return}const L=R.filter(r=>!dTrust(r)&&!X(r).dq);if(!L.length){toast('Nothing to verify');return}upItems=L.map(r=>({rr:r.id,name:dispTitle(r),st:'wait',msg:''}));upRunner()}
function recTable(L,showSec){return `<table><thead><tr><th>Date</th><th>Title</th>${showSec?'<th>Folder</th>':''}<th>Country</th><th></th></tr></thead><tbody>${L.map(r=>`<tr><td style="white-space:nowrap">${fd(r.date)}${dTrust(r)?'':'<div class="mu" style="color:#b45309">date not confirmed</div>'}</td><td><strong>${esc(dispTitle(r))}</strong><div class="mu">${esc([(X(r).h&&X(r).h!==dispTitle(r))?X(r).h:'',X(r).hp||''].filter(Boolean).join(' · '))}</div><div class="mu">${esc(txt(r).slice(0,90))}</div></td>${showSec?`<td>${esc(sn(sc(r)))}</td>`:''}<td>${esc(cn(r))||'—'}</td><td><a class="doc-link" onclick="openRec('${esc(r.id)}')">Open</a></td></tr>`).join('')}</tbody></table>`}
function openCat(k){upCat=k;allView=false;renderRecords();window.scrollTo(0,0);syncHist()}
function closeCat(){upCat=null;allView=false;renderRecords();window.scrollTo(0,0);syncHist()}
function gotoAnalysis(id){navigateTo('analysis');const b=document.querySelector(`.analysis-selector button[onclick*="'${id}'"]`);if(b)switchAnalysis(id,b)}
function renderRecords(){
 $('#upBadge').textContent=R.length+' online';
 const home=!upCat&&!allView,cat=!!upCat&&!allView;$('#recHome').style.display=home?'':'none';$('#recCat').style.display=cat?'':'none';$('#recAll').style.display=allView?'':'none';
 document.querySelectorAll('.statc').forEach(e=>e.style.display=(cat&&e.dataset.cat===upCat)?'':'none');if(cat&&upCat==='rx')renderMedSel();
 if(home){
  $('#allCnt').textContent=R.length;
  $('#recCats').innerHTML=CATS.map(([k,i,n])=>`<button class="btn-3d cat ${k==='rx'?'btn-teal span2':'btn-white'}" onclick="openCat('${k}')"><span class="ci">${i}</span><span class="ct"><b>${esc(n)}</b><small>${cnt(k)} file${cnt(k)==1?'':'s'}</small></span></button>`).join('');
  const un=R.filter(r=>!dTrust(r)&&!X(r).dq).length,nn=R.filter(r=>!dTrust(r)&&X(r).dq).length;
  $('#dateChk').innerHTML=(un||nn)?`<div class="ai-out" style="margin:0 0 10px">⚠ Report dates must be the date printed on each document (not the upload date).${un?` <b>${un}</b> report${un==1?'':'s'} not confirmed yet.`:''}${nn?` <b>${nn}</b> show no printed date – open each and set the date by hand.`:''}${un?'<div class="bar"><button class="btn-3d btn-teal" onclick="verifyDates()">🗓 Verify report dates with AI</button></div>':''}</div>`:'';
  const L=[...R].sort(byDate).slice(0,6);
  $('#recRecent').innerHTML=L.length?recTable(L,true):`<p class="mu">${cfg.url&&cfg.pin?'No files yet. Scan or upload the first report above.':'Connect online storage in Settings first.'}</p>`;
  homeSearch();
 }else if(cat){
  const c=catOf(upCat),L=R.filter(r=>sc(r)===upCat).sort(byDate);
  $('#catHead').innerHTML=`${c[1]} ${esc(c[2])} <span class="badge">${L.length} file${L.length==1?'':'s'}</span>`;
  $('#catHint').textContent='Everything you scan or upload here is saved in the “'+c[2]+'” folder.';
  const an=$('#catAn');an.style.display=c[3]?'':'none';an.onclick=()=>gotoAnalysis(c[3]);
  $('#catList').innerHTML=L.length?recTable(L,false):'<p class="mu">No files in this folder yet. Scan or upload one above.</p>';
 }else renderAll()}
function renderUploads(){renderRecords();liveRefresh()}

/* ---- all files in one table (search, filter, delete one or many) ---- */
function openAll(){allView=true;upCat=null;sel=new Set();$('#allQ').value='';$('#allF').value='';renderRecords();window.scrollTo(0,0);syncHist()}
