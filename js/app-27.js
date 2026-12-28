/* v6.28: browser icon, Home active medicines + Hospital IDs, Drs: one-line doctor search + Lahore labs with rates, Gemini model fix. Loaded by app-23.js after app-26.js */
(function(){
if(window.__v628)return;window.__v628=1;
const Q=s=>document.querySelector(s),E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
if(!Q('link[rel="icon"]'))document.head.insertAdjacentHTML('beforeend','<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">');
window.APPV='v6.28';window.APPD='28-12-2026';const ft=Q('#ftTxt');if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.28');

/* the update notice reads app-07.js: never offer a number that is not newer than this one */
const us=window.updShow;if(us){window.updShow=function(){if(upd.web&&parseFloat(upd.web.slice(1))<=parseFloat(window.APPV.slice(1)))upd.web='';return us()};updShow()}

/* Gemini: Google retired 2.5 Flash/Pro; free keys use 3.5 Flash-Lite and get no web search */
const gl0=window.gList;window.gList=async function(){const L=(await gl0()).filter(m=>!/^gemini-2\.5-(flash|pro)$/.test(m)),d='gemini-3.5-flash-lite';return[d,...L.filter(m=>m!==d)]};
const gm0=window.gem;window.gem=async function(p,c,t){try{return await gm0(p,c,t)}catch(e){if(t&&!/key is not valid|internet|fetch/i.test(e.message))throw new Error('Google does not allow web search on this free Gemini key. Use the saved list, or the Google button.');throw e}};

const st=document.createElement('style');st.textContent='#homeMeds h2,#homeIds h2{font-size:.9rem;margin:0 0 4px}#homeMeds .mr{display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-top:1px solid #e2eee6;font-size:.88rem}#homeMeds .mr span{color:#475569;text-align:right}'
+'.x-seg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 8px}.x-btn,.x-seg button{padding:8px 10px;border:1px solid #86b99a;border-radius:8px;background:#fff;color:#14532d;font-weight:800;text-decoration:none;display:inline-block}.x-seg button.on{background:#15803d;color:#fff}'
+'#drSearch .x-line{display:flex;gap:6px;align-items:center;margin:0 0 8px}#drSearch .x-line>*{margin:0 !important;min-width:0;height:40px}#drSearch #drQ{flex:1 1 50%}#drSearch #drSp{flex:0 1 36%}#drSearch #drGo{flex:0 0 44px;width:44px !important;padding:0 !important}'
+'#labView input{width:100%;margin:0 0 8px}#labView table{width:100%;font-size:.8rem}#labView td,#labView th{padding:5px 3px !important;text-align:left}#labView th{font-size:.7rem !important}#drSearch #drGo{background:#15803d !important;opacity:1 !important}.x-acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}';
document.head.appendChild(st);

/* Home */
const meds=document.createElement('div');meds.className='card';meds.id='homeMeds';
const ids=document.createElement('div');ids.className='card';ids.id='homeIds';
meds.addEventListener('click',e=>{if(e.target.closest('button')){navigateTo('records');openCat('rx')}});
let last='';
function home(){const v=Q('#recHome #vitals');if(!v)return;
 if(!meds.isConnected)v.after(meds);
 const L=medList().filter(m=>m.act),k=JSON.stringify(L.map(m=>[m.n,m.d]));
 if(k!==last){last=k;meds.innerHTML='<h2>💊 Active medicines ('+L.length+')</h2>'+(L.map(m=>'<div class="mr"><b>'+E(m.n)+'</b><span>'+E(m.d||'')+'</span></div>').join('')||'<p class="mu">None marked Active yet.</p>')+'<button type="button" class="x-btn">Change in Prescriptions</button>'}
 const h=Q('#sc2 .hid');
 if(h){ /* move Hospital IDs off the Contacts side: to Home and the Medical side */
  const lab=h.previousElementSibling;ids.innerHTML='<h2>🏥 Hospital IDs</h2><div class="hid">'+h.innerHTML+'</div>';meds.after(ids);
  const c1=Q('#sc1');if(c1){if(lab)c1.appendChild(lab);c1.appendChild(h)}else{if(lab)lab.remove();h.remove()}}}

/* Labs: public listings checked 28-12-2026. [name, why, where, phone, site] */
const LABS=[
['Shaukat Khanum Laboratory','CAP accredited (Lahore lab). Home sampling 03111-756000.','7A Block R-3, Johar Town; centres on Jail Road, Liberty and city-wide','042-111-756-756','https://shaukatkhanum.org.pk'],
['Chughtai Lab','CAP accredited central lab, open 24/7. Hormones incl. IGF-1, home sampling.','7 Jail Road, Gulberg; many branches','03-111-456-789','https://chughtailab.com'],
['Aga Khan University Hospital Lab','CAP accredited laboratories (main lab in Karachi).','89-H Jail Road; Emporium Mall, Johar Town','021-111-911-911','https://hospitals.aku.edu/pakistan'],
['Excel Labs','Long-running pathology and radiology lab.','Services Hospital (Jail Road); Model Town; Lahore General Hospital; Karim Market','042-35418304',''],
['Al Nasar Lab & Diagnostic Centre','Publishes full rate list; MRI and CT on site. Home sampling 0309-1166944.','31-E Maulana Shaukat Ali Road, Johar Town','0300-0341944','https://alnasarlab.com/lab-test-prices-in-lahore/'],
['Al-Khidmat Diagnostic Centre','Low-cost option (e.g. listed TSH Rs 600, cortisol Rs 1,200).','Lahore','','']];
/* [test, Chughtai, Al Nasar (list 8-12-2026), earlier / other listing] */
const RATES=[['TSH',2000,1750,'Chughtai 1,700'],['Free T4',0,2500,''],['FT3+FT4+TSH',6500,0,'Chughtai 5,000'],['Cortisol AM',3000,2500,'Chughtai 2,500 · Excel 2,100'],['IGF-1',9900,0,''],['Serum electrolytes',1700,1500,'Chughtai 1,500'],['Sodium',0,600,''],['Urine electrolytes',0,1600,''],['Prolactin',0,2300,''],['LH',0,2300,''],['FSH',0,2300,'Chughtai 2,200'],['CBC',900,850,''],['HbA1c',0,2100,''],['Vitamin D',0,4000,''],['LFT',2200,2100,'Chughtai 2,000'],['MRI pituitary',0,15000,''],['MRI brain (pituitary protocol)',0,18000,''],['MRI contrast (extra)',0,5500,''],['MRI brain with contrast',15000,19500,'Chughtai: InstaCare 12-2025'],['Wrist X-ray (bone age)',0,1700,''],['DEXA scan',0,8000,'']];
const rs=n=>n?n.toLocaleString('en-PK'):'—',g=q=>'https://www.google.com/search?q='+encodeURIComponent(q);
const link=(h,t,ext)=>'<a class="x-btn" href="'+E(h)+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+t+'</a>';
function labs(){const q=Q('#labQ').value.trim().toLowerCase();
 let L=LABS.filter(x=>x.join(' ').toLowerCase().includes(q)),R2=RATES.filter(r=>r[0].toLowerCase().includes(q));
 if(q&&R2.length&&R2.length<RATES.length)L=LABS;if(q&&!R2.length)R2=RATES;
 Q('#labOut').innerHTML='<h2>Test rates (Rs)</h2><div class="table-wrap"><table><thead><tr><th>Test</th><th>Chughtai</th><th>Al Nasar</th><th>Avg</th><th>Earlier / other</th></tr></thead><tbody>'
 +R2.map(r=>{const a=[r[1],r[2]].filter(Boolean);return'<tr><td><b>'+r[0]+'</b></td><td>'+rs(r[1])+'</td><td>'+rs(r[2])+'</td><td><b>'+rs(Math.round(a.reduce((s,n)=>s+n,0)/a.length))+'</b></td><td class="mu">'+r[3]+'</td></tr>'}).join('')
 +'</tbody></table></div><p class="mu">Public prices seen on 28-12-2026, before discounts. Confirm on the phone.</p><h2>Labs in Lahore</h2>'
 +(L.map(x=>'<div class="dc"><b>'+E(x[0])+'</b><div class="mu">'+E(x[1])+'</div><div>'+E(x[2])+'</div><div class="x-acts">'+(x[3]?link('tel:'+x[3].replace(/\D/g,''),'📞 '+x[3]):'')+link(g(x[0]+' Lahore map'),'📍 Map',1)+(x[4]?link(x[4],'Website',1):'')+'</div></div>').join('')||'<p class="mu">No lab matches.</p>')
 +'<p class="mu">Order is by published accreditation and services, not an official ranking.</p>'+link(g((q||'best lab')+' Lahore test price'),'Search Google',1)}

/* Drs */
function drs(){const box=Q('#drSearch'),inp=Q('#drQ');if(!box||!inp)return;
 const sp=Q('#drSp'),loc=Q('#drLoc'),go0=Q('#drGo'),find=window.dOnline,q=inp.cloneNode(true),go=go0.cloneNode(true);
 inp.replaceWith(q);go0.remove();go.textContent='🔍';go.setAttribute('aria-label','Search online');q.placeholder='Find a doctor';
 const line=document.createElement('div');line.className='x-line';box.querySelector('h2').after(line);
 line.append(q,sp,go);loc.parentElement.style.display='none';
 const run=()=>{loc.value='Lahore';find();loc.value=''}; /* search reads the city at once */
 go.addEventListener('click',run);q.addEventListener('input',()=>renderDoctors());q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();q.blur();run()}});
 const out=Q('#drOut');new MutationObserver(()=>{if(/Could not search/.test(out.textContent)&&!out.querySelector('a.x-btn'))out.insertAdjacentHTML('beforeend',link(g([q.value,sp.value!=='all'?sp.selectedOptions[0].text:'','doctor Lahore'].join(' ')),'Search on Google',1))}).observe(out,{childList:true,subtree:true});
 const care=Q('#care'),seg=document.createElement('div');seg.className='x-seg';
 seg.innerHTML='<button type="button" class="on" data-t="d">🩺 Find doctor</button><button type="button" data-t="l">🧪 Find lab</button>';
 const lv=document.createElement('div');lv.className='card';lv.id='labView';lv.hidden=true;
 lv.innerHTML='<input id="labQ" type="search" placeholder="Find a lab or test (TSH, MRI…)" aria-label="Search labs and tests"><div id="labOut"></div>';
 care.prepend(seg);care.append(lv);
 const hidden=new Map();
 seg.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const lab=b.dataset.t==='l';
  seg.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
  if(lab){if(window.__fem)__fem(false);[...care.children].forEach(c=>{if(c!==seg&&c!==lv){if(!hidden.has(c))hidden.set(c,c.style.display);c.style.display='none'}});labs()}
  else{hidden.forEach((d,c)=>c.style.display=d);hidden.clear()}
  lv.hidden=!lab});
 lv.querySelector('#labQ').addEventListener('input',labs)}
drs();home();setInterval(home,1500);
})();
