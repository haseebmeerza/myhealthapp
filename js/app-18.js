/* v6.16: AI quota fix + backup AI, duplicate report check, Analysis by department. Loaded after app-17.js */
(function(){
if(window.__v616)return;window.__v616=1;
const Q=s=>document.querySelector(s);
/* 1. AI: Flash-Lite first (much bigger free limit), skip used-up models until Google resets, then backup */
const day=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/Los_Angeles'});
const used=()=>{try{const j=JSON.parse(localStorage.getItem('mh_ex'));if(j.d===day())return j}catch(e){}return{d:day(),m:[]}};
const spend=m=>{const u=used();u.m.push(m);try{localStorage.setItem('mh_ex',JSON.stringify(u))}catch(e){}};
async function backup(parts,gc){
 const c=[];
 for(const p of parts){
  if(p.text){c.push({type:'text',text:p.text});continue}
  const d=p.inline_data,add=u=>c.push({type:'image_url',image_url:{url:u}});
  if(d.mime_type!=='application/pdf'){add('data:'+d.mime_type+';base64,'+d.data);continue}
  const lib=await loadPdfJs(),doc=await lib.getDocument({data:Uint8Array.from(atob(d.data),x=>x.charCodeAt(0))}).promise;
  if(doc.numPages>4)throw new Error('Backup AI reads PDFs up to 4 pages only');
  for(let n=1;n<=doc.numPages;n++){const g=await doc.getPage(n),v=g.getViewport({scale:1400/g.getViewport({scale:1}).width}),cv=document.createElement('canvas');cv.width=v.width;cv.height=v.height;await g.render({canvasContext:cv.getContext('2d'),viewport:v}).promise;add(cv.toDataURL('image/jpeg',.85))}
 }
 const r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+cfg.ork},body:JSON.stringify({model:'openrouter/free',temperature:.1,max_tokens:gc.maxOutputTokens||4096,messages:[{role:'user',content:c}]})}),j=await r.json();
 const t=j.choices&&j.choices[0]&&j.choices[0].message.content;
 if(!t)throw new Error('Backup AI: '+((j.error&&j.error.message)||'empty answer'));
 return{text:t,model:'openrouter'}}
window.gem=async function(parts,gc,tools){
 if(parts.some(p=>p.text===PROMPT))parts=parts.map(p=>p.text===PROMPT?{text:PROMPT+' Also give "doc_no": the report, lab, accession, order or invoice number printed for THIS document (never the patient MR, hospital, phone or ID card number); empty string if none.'}:p);
 let last='';
 try{
  const lite=m=>/lite/.test(m)?0:1,L=[...await gList()].sort((a,b)=>lite(a)-lite(b)||parseFloat(b.slice(7))-parseFloat(a.slice(7)));
  if(tools){const s='gemini-2.5-flash-lite',i=L.indexOf(s);if(i>=0)L.splice(i,1);L.unshift(s)}
  const skip=used().m,key=m=>m+(tools?'+web':'');
  for(const m of L.filter(m=>!skip.includes(key(m))).slice(0,8)){
   for(let t=0;t<2;t++){
    const r=await fetch(GAPI+'models/'+m+':generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':cfg.key},body:JSON.stringify({contents:[{role:'user',parts}],generationConfig:gc,...(tools?{tools}:{})})}),j=await r.json();
    if(!j.error){const c=(j.candidates||[])[0];if(c&&c.content&&(c.content.parts||[]).length)return{text:c.content.parts.map(p=>p.text||'').join(''),meta:c.groundingMetadata,model:m};last='Gemini sent an empty answer';break}
    const e=j.error,all=JSON.stringify(e);last=e.message||'Gemini error';
    if(/API.?key/i.test(last))throw new Error('The Gemini key is not valid. Check it in Settings.');
    if(e.code===429){const w=(last.match(/retry in ([\d.]+)s/i)||[])[1],daily=/per.?day|limit: 0\b/i.test(all);
     if(!daily&&!t&&w&&+w<=40){await wait((+w+1)*1000);continue}
     if(daily)spend(key(m))}
    break}
  }
  if(!last||/quota|429|rate.?limit/i.test(last))last='Gemini free limit is used up. It resets about 1 pm Pakistan time (12 noon UAE).';
 }catch(e){last=e.message}
 if(cfg.ork&&!tools)return backup(parts,gc);
 throw new Error(last)};
/* auto-reading tries each old record once a day, not on every app start */
const tried=()=>{try{const j=JSON.parse(localStorage.getItem('mh_at'));if(j.d===day())return j.i}catch(e){}return[]};
tried().forEach(i=>autoTried.add(i));
const ah=window.autoHeads;window.autoHeads=function(){ah();try{localStorage.setItem('mh_at',JSON.stringify({d:day(),i:[...autoTried]}))}catch(e){}};
/* backup key: Settings box, shared with other phones like the Gemini key */
const pull=()=>{if(!cfg.ork&&card&&card._o){cfg.ork=card._o;sv()}};pull();
const ld=window.load;window.load=async function(){await ld();pull()};
const rs0=window.renderSettings;window.renderSettings=function(){rs0();const f=Q('#setBody .card');if(!f)return;
 f.insertAdjacentHTML('afterend','<div class="card"><h2>Backup AI (free)</h2><p class="mu">Used only when the Gemini limit ends. Get a key at <a href="https://openrouter.ai/keys" target="_blank" rel="noopener">openrouter.ai/keys</a></p><input type="password" id="orK" placeholder="sk-or-…" autocomplete="off" style="width:100%"><div class="bar"><button class="btn-3d btn-teal" id="orS">Save backup key</button></div></div>');
 Q('#orK').value=cfg.ork||'';Q('#orS').onclick=()=>{cfg.ork=Q('#orK').value.trim();sv();card._o=cfg.ork;pc();toast(cfg.ork?'Backup AI saved':'Backup AI removed')}};
/* 2. Duplicate reports: same file, or same date + same document number / same results */
const nz=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'');
const set=(a,f)=>new Set((a||[]).map(f));
const alike=(a,b)=>a.size&&b.size&&[...a].filter(v=>b.has(v)).length/Math.max(a.size,b.size)>=.8;
function same(a,b){ /* a,b = {sec,d,x} */
 if(a.sec!==b.sec)return'';const x=a.x,y=b.x,n=nz(x.no),m=nz(y.no);
 if(n&&m&&n!==m)return'';
 if(!a.d||a.d!==b.d)return'';
 const why=n.length>3&&n===m?'same number '+x.no+' and date':'same date and results';
 if(x.t&&y.t)return alike(set(x.t,t=>nz(t.n)+t.v),set(y.t,t=>nz(t.n)+t.v))?why:'';
 if(x.m&&y.m)return alike(set(x.m,t=>nz(t.n)+nz(t.d)),set(y.m,t=>nz(t.n)+nz(t.d)))?why:'';
 const k=['i','f','k'].filter(k=>x[k]&&y[k]);
 return k.length&&k.every(k=>nz(x[k])===nz(y[k]))&&nz(x.h)===nz(y.h)?why:''}
const view=r=>{const x=X(r);return{sec:sc(r),d:x.nd?'':r.date,x}};
const aa=window.applyAI;window.applyAI=function(x,g){aa(x,g);if(g&&g.doc_no)x.no=String(g.doc_no).trim().slice(0,40)};
const sha=async f=>{try{return[...new Uint8Array(await crypto.subtle.digest('SHA-256',await f.arrayBuffer()))].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,32)}catch(e){return''}};
function isDup(it,r,why){it.dup=1;it.st='ok';it.rid=r.id;it.sec=sc(r);it.msg='Already saved ('+why+'): '+dispTitle(r)+', '+fd(view(r).d)+'. Not added again.'}
const one=window.upOne;
window.upOne=async function(it){if(it.rr)return one(it);const f=it.f;
 try{if(f.size>25*1024*1024)throw new Error('File is bigger than 25 MB – compress or split it');
  it.dup=0;const hs=await sha(f),old=hs&&!it.force&&R.find(r=>X(r).hs===hs);
  if(old){isDup(it,old,'same file');return upRender()}
  let type=f.type||(/\.pdf$/i.test(f.name)?'application/pdf':'image/jpeg'),g={},warn='';
  const on=cfg.auto!==false&&hasKey();
  if(on){it.st='ai';it.t0=Date.now();upRender();try{g=await upTO(ai(f,type))}catch(e){warn=' (AI could not read it: '+(e.message||'error')+'; sorted by file name)'}}
  const aiSec=SEC.some(s=>s[0]===g.section)?g.section:null,sec=aiSec||it.cat||guess(f.name)||'scan',x={};
  it.how=aiSec?' – sorted by AI':(it.cat?' – the folder you were in':' – sorted by file name');applyAI(x,g);if(!warn&&on)x.ha=1;if(!x.c&&gcn(f.name))x.c=gcn(f.name);
  if(okDate(g.date)){x.rd=g.date;x.dd=1}else x.nd=1;if(hs)x.hs=hs;
  if(!it.force)for(const o of R){const why=same({sec,d:x.nd?'':g.date,x},view(o));if(why){isDup(it,o,why);return upRender()}}
  it.st='save';it.t0=Date.now();upRender();
  const r={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),sec,title:String(g.heading||g.title||'').trim().slice(0,90)||f.name.replace(/\.[^.]+$/,''),date:okDate(g.date)?g.date:'',note:pack((g.summary||'')+(g.meds&&!x.m?' | Medicines (AI-read, check the original): '+g.meds:''),x),type,name:f.name,thumb:''};
  let data,blob=f;
  if(type==='application/pdf')data=await b64(f);else{try{const full=await img(f,2400,.9);data=full.split(',')[1];r.thumb=await img(f,260,.6);r.type=type='image/jpeg';blob=await(await fetch(full)).blob()}catch(e){data=await b64(f)}}
  let j;try{j=await api({a:'add',...r,data})}catch(e){if(r.date)throw e;j=await api({a:'add',...r,date:new Date().toISOString().slice(0,10),data})}if(!j.fid)throw new Error('The server did not confirm the file');
  r.fid=j.fid;try{await tx('readwrite',s=>s.put({fid:r.fid,blob}))}catch(e){}
  R.push(r);it.rid=r.id;it.sec=sec;it.st='ok';it.msg='Saved in “'+sn(sec)+'”'+it.how+(r.title?' · title: '+r.title:'')+warn;
  snap();sync={s:'ok',t:nowT()};foot();renderUploads()
 }catch(e){it.st='err';it.msg=e.message||'Failed'}
 upRender()};
const ur=window.upRender;window.upRender=function(){ur();const P=Q('#upPanel'),n=upItems.filter(i=>i.dup).length;if(!P||!n||upRun)return;
 const t=P.querySelector('.upt');if(t)t.textContent='⚠ '+n+' duplicate'+(n>1?'s':'')+' skipped · '+upItems.filter(i=>i.st==='ok'&&!i.dup).length+' saved';
 const b=document.createElement('button');b.className='btn-3d btn-white';b.textContent='Not a duplicate? Add anyway';
 b.onclick=()=>{upItems.forEach(i=>{if(i.dup){i.dup=0;i.force=1;i.st='wait'}});upRunner()};P.appendChild(b)};
/* 3. Search screen: Analysis button, one button per department, values only */
const sr=Q('#srch');if(!sr)return;
const st=document.createElement('style');st.textContent='.an-top,.an-dp{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0}.an-top button,.an-dp button{padding:9px 6px;border:1.5px solid #86b99a;border-radius:9px;background:#fff;color:#14532d;font-weight:800;text-align:left}.an-top button{text-align:center}#srch button.on{background:#15803d;color:#fff}#srch.an .sr-in,#srch.an #srOut,#srch.an #srNorm,#srch:not(.an) #srAn{display:none}#srAn td{vertical-align:top}#srAn td.hl{color:#b91c1c;font-weight:700}';document.head.appendChild(st);
sr.insertAdjacentHTML('afterbegin','<div class="an-top"><button type="button" data-v="s" class="on">🔍 Search</button><button type="button" data-v="a">📊 Analysis</button></div>');
sr.insertAdjacentHTML('beforeend','<div id="srAn"></div>');
let cur='lab';
const dt=r=>view(r).d,newest=(a,b)=>(dt(b)||'').localeCompare(dt(a)||''),when=r=>'<a class="doc-link" onclick="openRec(\''+esc(r.id)+'\')">'+(dt(r)?fd(dt(r)):'No date')+'</a>';
const table=(h,rows)=>rows.length?'<div class="table-wrap"><table><thead><tr>'+h.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>':'<p class="mu">No values in this department yet.</p>';
function values(k){
 const L=R.filter(r=>sc(r)===k).sort(newest);
 if(k==='lab'){const M=new Map();L.forEach(r=>(X(r).t||[]).forEach(t=>{const n=nz(t.n);if(!M.has(n))M.set(n,[]);M.get(n).push({...t,r})}));
  return table(['Test','Latest','Earlier'],[...M.values()].map(a=>'<tr><td><b>'+esc(a[0].n)+'</b></td><td class="'+(/[HL]/.test(a[0].f)?'hl':'')+'">'+esc(a[0].v)+(a[0].f==='H'?' ↑':a[0].f==='L'?' ↓':'')+'<br>'+when(a[0].r)+'</td><td>'+(a.slice(1,4).map(t=>esc(t.v)+' ('+fd(dt(t.r))+')').join('<br>')||'—')+'</td></tr>'))}
 if(k==='rx')return table(['Medicine','Dose','Status'],medList().map(m=>'<tr><td><b>'+esc(m.n)+'</b><br>'+esc(m.f||'')+'</td><td>'+esc(m.d||'—')+'<br>'+fd(m.date)+'</td><td>'+(m.act?'Active':'Inactive')+'</td></tr>'));
 if(k==='gr')return table(['Date','Weight','Height'],R.filter(r=>{const e=X(r).e;return e&&(e.w||e.ht)}).map(r=>({r,e:X(r).e,d:X(r).e.wd||X(r).e.hd||dt(r)||''})).sort((a,b)=>b.d.localeCompare(a.d)).map(o=>'<tr><td>'+(o.d?fd(o.d):'No date')+'</td><td>'+(o.e.w?esc(o.e.w)+' kg':'—')+'</td><td>'+(o.e.ht?esc(o.e.ht)+' cm':'—')+'</td></tr>'));
 return table(['Date','Values','Result'],L.map(r=>{const x=X(r);return'<tr><td style="white-space:nowrap">'+when(r)+'</td><td>'+esc(x.k||'—')+'</td><td>'+esc(x.i||x.f||txt(r).slice(0,200)||'Not read yet')+'</td></tr>'}))}
function draw(){
 const pairs=[];R.forEach((a,i)=>R.slice(i+1).forEach(b=>{const p=view(a),q=view(b),why=p.x.hs&&p.x.hs===q.x.hs?'same file':same(p,q);if(why)pairs.push('<tr><td>'+when(a)+' '+esc(dispTitle(a))+'</td><td>'+when(b)+' '+esc(dispTitle(b))+'</td><td>'+esc(why)+'</td></tr>')}));
 Q('#srAn').innerHTML='<div class="an-dp">'+CATS.map(c=>'<button type="button" data-k="'+c[0]+'" class="'+(c[0]===cur?'on':'')+'">'+c[1]+' '+esc(c[2])+' ('+R.filter(r=>sc(r)===c[0]).length+')</button>').join('')+'<button type="button" data-k="dup" class="'+(cur==='dup'?'on':'')+'">⧉ Duplicates ('+pairs.length+')</button></div>'+(cur==='dup'?table(['Report','Looks like','Why'],pairs):values(cur))}
sr.addEventListener('click',e=>{const v=e.target.closest('[data-v]'),k=e.target.closest('[data-k]');
 if(v){sr.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',b===v));sr.classList.toggle('an',v.dataset.v==='a');if(v.dataset.v==='a')draw()}
 if(k){cur=k.dataset.k;draw()}});
})();
