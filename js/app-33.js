/* v6.35: pick doctor from the Drs list in Appointments, Home at far left, hospital tiles first, larger hospital list. Loaded by app-23.js after app-32.js */
(function(){
const Q=s=>document.querySelector(s),box=Q('#depView'),ft=Q('#ftTxt');
window.APPV='v6.35';window.APPD='01-01-2027';
if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.35');
const st=document.createElement('style');
st.textContent='.bottom-nav button[data-target="home"]{order:-1}#appts select{width:100%;margin:0 0 6px;padding:8px;border:1px solid #cfe3d5;border-radius:8px;font:inherit;background:#fff;color:#111}#apInfo{margin:0 0 6px;font-weight:700;color:#0f766e}';
document.head.appendChild(st);
if(!box)return;
/* group => name|area|phone */
const H={
'Cancer and tumour':`Shaukat Khanum Memorial Cancer Hospital|Johar Town|042-35905000
INMOL Cancer Hospital|Muslim Town|
Cancer Care Hospital & Research Centre|Raiwind Road side|
Pink Ribbon Breast Cancer Hospital||
CENUM Nuclear Medicine Centre|Mayo Hospital, Anarkali|
Nawaz Sharif Institute of Cancer Treatment & Research||`,
'Brain, kidney, heart, chest':`Punjab Institute of Neurosciences|Ferozepur Road|
Pakistan Kidney and Liver Institute (PKLI)|DHA Phase 6|
Punjab Institute of Cardiology|Jail Road|
Gulab Devi Chest Hospital|Ferozepur Road|
Punjab Institute of Mental Health|Jail Road|`,
'Children':`Children's Hospital|Ferozepur Road|042-99230901`,
'Government':`Services Hospital|Jail Road|
Jinnah Hospital|Faisal Town|
Mayo Hospital|Anarkali|
Lahore General Hospital|Ferozepur Road|
Sir Ganga Ram Hospital|Mall Road side|
Shaikh Zayed Hospital|New Muslim Town|
Said Mitha Hospital|Walled City|
Kot Khawaja Saeed Hospital|Baghbanpura side|
Nawaz Sharif Social Security Hospital|Multan Road|
Social Security Hospital|Kot Lakhpat|
Lady Willingdon Hospital (women)|Near Minar-e-Pakistan|
Lady Aitchison Hospital (women)|Anarkali|
Jinnah Burn and Reconstructive Surgery Centre|Faisal Town|
Wapda Hospital||`,
'Private and trust':`National Hospital|DHA|042-111-171-819
Doctors Hospital|Johar Town|
Shalamar Hospital|Mughalpura|042-111-205-205
Hameed Latif Hospital|Garden Town|
Fatima Memorial Hospital|Shadman|
Ittefaq Hospital|Model Town|
Surgimed Hospital|Gulberg|
Evercare Hospital|Nespak / Valencia side|
CMH Lahore|Cantt|
Omar Hospital|Johar Town|
Farooq Hospital|DHA|
Farooq Hospital|Allama Iqbal Town|
Ghurki Trust Teaching Hospital|Jallo More|
University of Lahore Teaching Hospital|Raiwind Road|
Central Park Teaching Hospital|Kahna|
Bahria International Hospital|Mohlanwal|
Mid City Hospital|Jail Road|
Ihsan Mumtaz Hospital|Johar Town|
Saira Memorial Hospital|Model Town|
Aadil Hospital|DHA|`};
const total=Object.values(H).join('\n').split('\n').length;
const url=(e,q)=>'https://www.google.com/'+e+encodeURIComponent(q+' Lahore');
const hcard=l=>{const [n,a,p]=l.split('|');return'<div class="dc g"><a class="go" target="_blank" rel="noopener" href="'+url('maps/search/?api=1&query=',n+' '+a)+'"><b>'+n+'</b><div class="ar">📍 '+(a||'Tap to find on map')+'</div></a>'
 +(p?'<a class="call" href="tel:'+p.replace(/-/g,'')+'">📞<br>Call<br>'+p+'</a>':'<a class="call no" target="_blank" rel="noopener" href="'+url('search?q=',n+' contact number')+'">🔎<br>Find number</a>')+'</div>'};
function hospitals(){box.innerHTML='<div class="back-row"><button type="button" class="btn-3d" data-k="home">← Departments</button></div><h3>Hospitals in Lahore · '+total+'</h3>'
 +Object.entries(H).map(([g,s])=>'<h3>'+g+'</h3>'+s.split('\n').map(hcard).join('')).join('')+'<p class="mu">Not every hospital in Lahore. Call before going.</p>'}
function run(){
 const h=box.querySelector('h2');if(h&&/^Hospitals ·/.test(h.textContent)){hospitals();return}
 const t=box.querySelector('.tiles');if(!t)return;
 const hp=t.querySelector('[data-k="hosp"]'),le=t.querySelector('[data-f]');
 if(hp&&le&&t.firstElementChild!==hp){t.prepend(hp,le);hp.querySelector('small').textContent=total+' saved'}}
new MutationObserver(run).observe(box,{childList:true,subtree:true});run();

/* appointments */
const form=Q('#apForm');if(!form)return;
const dr=Q('#apDr'),note=Q('#apNote');
const dept=document.createElement('select'),sel=document.createElement('select'),info=document.createElement('div');
dept.id='apDept';sel.id='apSel';info.id='apInfo';dept.setAttribute('aria-label','Department');sel.setAttribute('aria-label','Choose doctor');
dept.innerHTML='<option value="">1. Choose department</option>'+[['endo','Endocrinology'],['neuro','Brain surgeons'],['neurol','Neurology'],['onco','Oncology'],['eye','Eye'],['ortho','Orthopaedic'],['peds','Paediatrics']].map(([k,n])=>'<option value="'+k+'">'+n+'</option>').join('')+'<option value="other">Other (type name)</option>';
form.prepend(dept,sel,info);
const tick=()=>new Promise(r=>setTimeout(r,0));
let docs=[];
async function load(k){const old=box.scrollIntoView;box.scrollIntoView=()=>{};
 const home=async()=>{const b=box.querySelector('[data-k="home"]');if(b){b.click();await tick()}};
 await home();const t=box.querySelector('.tile[data-k="'+k+'"]');let a=[];
 if(t){t.click();await tick();a=[...box.querySelectorAll('.dc.g')].map(c=>{const tel=c.querySelector('a[href^="tel:"]');
  return{n:c.querySelector('b').textContent.split(' · ')[0],h:(c.querySelector('.mu')||{}).textContent||'',a:((c.querySelector('.ar')||{}).textContent||'').replace('📍 ','').replace(/^Area not published.*/,''),t:tel?tel.getAttribute('href').slice(4):''}});await home()}
 box.scrollIntoView=old;return a}
const clear=()=>{dr.value='';note.value='';info.textContent=''};
const reset=()=>{dept.value='';sel.hidden=true;dr.hidden=true;clear()};
dept.onchange=async()=>{clear();const k=dept.value;dr.hidden=k!=='other';sel.hidden=!k||k==='other';
 if(sel.hidden)return;docs=await load(k);if(dept.value!==k)return;
 sel.innerHTML='<option value="">2. Choose doctor ('+docs.length+')</option>';docs.forEach((d,i)=>sel.add(new Option(d.n+(d.a?' — '+d.a:''),i)))};
sel.onchange=()=>{const d=docs[sel.value];if(!d){clear();return}
 const text=[dept.selectedOptions[0].text,d.h,d.a&&d.a!==d.h?d.a:'',d.t].filter(Boolean).join(' · ');
 dr.value=d.n;note.value=text;info.textContent=text+'. Now add date and time.'};
Q('#apSave').addEventListener('click',()=>{if(form.hidden)reset()});
reset();
})();
