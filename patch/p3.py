import re
p='index.html';s=open(p,encoding='utf-8').read()
def rep(o,n):
    global s
    assert s.count(o)==1,(o[:70],s.count(o)); s=s.replace(o,n)

# 1. instant scroll everywhere (no jerk)
s=s.replace("window.scrollTo({top:0,behavior:'smooth'})","window.scrollTo(0,0)")

# 2. medicine selection card inside the Prescription folder
rep('''      <div class="statc" data-cat="rx" style="display:none"><div class="card">
      <h2>Medication & Hormone Replacement Table''','''      <div class="statc" data-cat="rx" style="display:none"><div class="card" id="medSel"></div></div>
      <div class="statc" data-cat="rx" style="display:none"><div class="card">
      <h2>Medication & Hormone Replacement Table''')
rep("document.querySelectorAll('.statc').forEach(e=>e.style.display=(cat&&e.dataset.cat===upCat)?'':'none');",
    "document.querySelectorAll('.statc').forEach(e=>e.style.display=(cat&&e.dataset.cat===upCat)?'':'none');if(cat&&upCat==='rx')renderMedSel();")

# 3. QR text with active medicines
a=s.index('function sosQrText(){'); b=s.index('function fillSosQr()')
s=s[:a]+r'''function sosQrText(){const c=card||{},P=['SOS Mominah Haseeb Mirza','Craniopharyngioma',c.blood?'Blood '+asc(c.blood):'','Father '+(ph(c.fphone)||'+923452104860'),'Mother '+(ph(c.mphone)||'+923338696129'),'Steroid dependent',c.allergies?'Allergy '+asc(c.allergies):''].filter(Boolean),LIM=330;let o='';P.forEach(l=>{const t=o?o+'\n'+l:l;if(t.length<=LIM)o=t});
 const ms=medList().filter(m=>m.act);if(ms.length){let t=o+'\nMedicines now:',n=0;for(const m of ms){let d=String(m.d||'').replace(/\s+/g,' ').trim();if(d.length>26)d=d.slice(0,26).replace(/\s+\S*$/,'');const l='- '+asc([m.n,d].filter(Boolean).join(' '));if((t+'\n'+l).length>LIM-12)break;t+='\n'+l;n++}if(n)o=t+(n<ms.length?'\n+'+(ms.length-n)+' more (see app)':'')}
 return o}
'''+s[b:]

# 4. medicine helpers (after fillSosQr)
rep("function fillSosQr(){const t=sosQrText();$('#sosQr').innerHTML=qrSvg(t);$('#sosQrTxt').textContent=t}",
r'''function fillSosQr(){const t=sosQrText();$('#sosQr').innerHTML=qrSvg(t);$('#sosQrTxt').textContent=t}
/* ---- medicines: Active / Inactive choice, saved with the card so every phone sees it ---- */
const mk=n=>String(n||'').toLowerCase().replace(/\s+/g,' ').trim();let _ml=[];
function medList(){const RX=R.filter(r=>sc(r)==='rx').sort(byDate),top=RX[0],d=new Set(((top&&X(top).m)||[]).map(i=>mk(i.n))),seen=new Map(),ms=(card&&card._ms)||{};
 RX.forEach(r=>(X(r).m||[]).forEach(i=>{const k=mk(i.n);if(k&&!seen.has(k))seen.set(k,{...i,k,date:r.date,id:r.id,hd:dispTitle(r)})}));
 return[...seen.values()].map(i=>({...i,set:i.k in ms,act:i.k in ms?!!ms[i.k]:d.has(i.k)}))}
function medSet(i,v){const m=_ml[i];if(!m)return;card._ms=card._ms||{};card._ms[m.k]=v?1:0;pc();renderMedSel();renderSosLive()}
function medAll(v){card._ms=card._ms||{};medList().forEach(m=>{card._ms[m.k]=v?1:0});pc();renderMedSel();renderSosLive()}
function renderMedSel(){const e=$('#medSel');if(!e)return;_ml=medList();const n=_ml.filter(m=>m.act).length,kv=(k,v)=>v?`<span>${k}</span><b>${esc(v)}</b>`:'';
 e.innerHTML=`<h2>💊 Current medicines <span class="badge">${n} active · ${_ml.length-n} inactive</span></h2><p class="mu" style="margin-top:0">Choose what she takes now. Active medicines go to the Emergency Card and its QR code. Every medicine stays in the prescription list.</p>`
 +(_ml.length?`<div class="bar"><button class="btn-3d btn-white" onclick="medAll(1)">All active</button><button class="btn-3d btn-white" onclick="medAll(0)">All inactive</button></div>`+_ml.map((m,i)=>`<div class="dc"><b>${esc(m.n)}</b>${m.set?'':' <span class="badge">not chosen</span>'}<div class="kv">${kv('Formula',m.f)}${kv('Dose',m.d)}${kv('Used for',m.u)}${kv('Prescribed',fd(m.date)+(m.hd?' · '+m.hd:''))}</div><div class="bar"><button class="btn-3d ${m.act?'btn-teal':'btn-white'}" onclick="medSet(${i},1)">${m.act?'✔ ':''}Active</button><button class="btn-3d ${m.act?'btn-white':'btn-red'}" onclick="medSet(${i},0)">${m.act?'':'✔ '}Inactive</button></div></div>`).join(''):'<p class="mu">No medicines read yet. Upload a prescription here, or use “Capture headings from all reports” in Analysis.</p>')}
function upMeds(){upClose();navigateTo('records');openCat('rx');setTimeout(()=>{const e=$('#medSel');if(e)e.scrollIntoView({block:'start'})},80)}''')

# 5. SOS card live list shows active medicines
rep("const rx=R.filter(r=>sc(r)==='rx').sort(byDate)[0],ms=rx?(X(rx).m||[]):[];\n e.innerHTML=","const ms=medList().filter(m=>m.act);\n e.innerHTML=")
rep("+(ms.length?'<div class=\"lrow\"><b>Latest prescription ('+esc(fd(rx.date))+'):</b><br>'+ms.map(i=>'• '+esc([i.n,i.d].filter(Boolean).join(' – '))).join('<br>')+'</div>':'')",
    "+'<div class=\"lrow\"><b>Current medicines:</b> <a class=\"doc-link\" onclick=\"closeSOS();navigateTo(\\'records\\');openCat(\\'rx\\')\">✎ choose</a>'+(ms.length?'<br>'+ms.map(i=>'• '+esc([i.n,i.d].filter(Boolean).join(' – '))).join('<br>'):' <span class=\"mu\">none chosen yet</span>')+'</div>'")

# 6. Analysis medicines table uses the same choice
rep("act=new Set(((top&&X(top).m)||[]).map(i=>i.n.toLowerCase())),seen=new Map();","act=new Set(medList().filter(i=>i.act).map(i=>i.k)),seen=new Map();")
rep("act.has(i.n.toLowerCase())","act.has(mk(i.n))")
rep("<p class=\"mu\">Active = listed in the newest uploaded prescription. Read by AI","<p class=\"mu\">Active / Inactive is chosen in Reports &amp; Meds → Prescription. Read by AI")

# 7. upload panel button
rep("+(last?'<button class=\"btn-3d btn-white\" style=\"padding:6px 12px\" onclick=\"upGo(",
    "+(upItems.some(i=>i.st==='ok'&&i.sec==='rx')?'<button class=\"btn-3d btn-teal\" style=\"padding:6px 12px\" onclick=\"upMeds()\">💊 Select active medicines'+(()=>{const n=medList().filter(m=>!m.set).length;return n?' ('+n+')':''})()+'</button>':'')+(last?'<button class=\"btn-3d btn-white\" style=\"padding:6px 12px\" onclick=\"upGo(")

# 8. bigger QR
i=s.rindex('</style>'); s=s[:i]+"  .qrwrap svg { width: 150px; height: 150px; }\n"+s[i:]
open(p,'w',encoding='utf-8').write(s); print('ok')
