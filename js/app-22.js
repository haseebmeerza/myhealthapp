/* v6.20: Drs tab gets "Female doctors, Lahore" (researched 25-12-2026 from Marham, oladoc, hospital websites). Loaded after app-21.js */
(function(){
if(window.__v620)return;window.__v620=1;
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const care=Q('#care');if(!care)return;
const e=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MH='0311-1222398',MH2='042-34500888',OD='042-38900939',NH='042-111-171-819';
/* d: [name, role, where, fee, phone, profile link, note] */
const G=[
{k:'pe',i:'🧒',n:'Paediatric endocrinologists',s:'Best match for age 14: pituitary, growth, puberty',L:[
 ['Prof. Dr. Jaida Manzoor','Paediatric endocrinologist, FCPS. Head of Paediatric Endocrinology and Diabetes, The Children’s Hospital, Lahore. 18+ years.','National Hospital, DHA Phase 1 (Mon, Tue, Wed, Fri 8–9 pm) · Hameed Latif Hospital, Garden Town','Rs 3,500 (DHA Medical Centre listing)',NH,'https://nationalhospital.org/Doctors/Details/33','Hospital desk number from the National Hospital website.'],
 ['Assoc. Prof. Dr. Sommayya Aftab','Paediatric endocrinologist. The Children’s Hospital and Institute of Child Health. Trained as clinical fellow at Great Ormond Street Hospital, London.','The Children’s Hospital, Ferozepur Road','Hospital OPD fee','042-99230901','https://www.researchgate.net/profile/Sommayya-Aftab','Hospital number from oladoc; booking line '+OD+' (9 am–11 pm).'],
 ['Dr. Kiran Siddique Choudhry','Paediatrician and paediatric endocrinologist. American Board diplomate in paediatrics and paediatric endocrinology. 22 years.','DHA, Lahore','Ask when booking',OD,'https://oladoc.com/pakistan/lahore/dha/pediatric-endocrinologist','oladoc booking line.']]},
{k:'ea',i:'🦋',n:'Endocrinologists (adult and all ages)',s:'Thyroid, cortisol, diabetes, weight, hormones',L:[
 ['Dr. Amena Moazzam Baig','Endocrinologist. MBBS, MRCP, FCPS (Endocrinology), FRCP. 18 years, 729 reviews.','National Hospital, DHA (Rs 4,000) · Dr. Amena Endocrinology Clinic, Garden Town (Rs 3,500)','Rs 3,500–4,000',MH,'https://www.marham.pk/doctors/lahore/endocrinologist/dr-amena-moazzam-baig','Marham booking line. DHA visits can also be booked at National Hospital: '+NH+'.'],
 ['Dr. Sadia Salman','Endocrinologist. FCPS (Medicine), FCPS (Endocrinology). 15 years, 281 reviews.','Saira Memorial Hospital, Model Town · video','Rs 4,000',MH,'https://www.marham.pk/online-consultation/endocrinologist/lahore/dr-sadia-salman-1731','Marham booking line.'],
 ['Asst. Prof. Dr. Maliha Hameed','Endocrinologist. FCPS (Endocrinology). Obesity, thyroid, PCOS. 19 years, 185 reviews.','Video consultation','Rs 4,000',MH,'https://www.marham.pk/online-consultation/endocrinologist/lahore/asst-prof-dr-maliha-hameed-513','Marham booking line.'],
 ['Asst. Prof. Dr. Uneeba Syed','Endocrinologist. FCPS (Endocrinology). 12 years, 184 reviews.','Video consultation','Rs 2,500',MH,'https://www.marham.pk/online-consultation/endocrinologist/lahore/asst-prof-dr-uneeba-syed-38582','Marham booking line.'],
 ['Dr. Maryum Arshad','Endocrinologist. FCPS (Endocrinology and Diabetes). 5 years.','Akhtar Saeed private clinics, DHA (Rs 3,000) · Ali Fatima Hospital, Raiwind (Rs 2,500) · video (Rs 2,000)','Rs 2,000–3,000',MH,'https://www.marham.pk/online-consultation/endocrinologist/lahore/dr-maryum-arshad-73313','Marham booking line.'],
 ['Dr. Sadaf Hassan','Endocrinologist and medical specialist. FCPS (Medicine), endocrine fellow. 20 years.','Video consultation','Rs 4,000',MH,'https://www.marham.pk/online-consultation/medical-specialist/lahore/dr-sadaf-hassan-19029','Marham booking line.'],
 ['Dr. Warda Hameed','Endocrinologist and internal medicine. FCPS (Medicine), MRCP (UK). 13 years, 104 reviews.','Video consultation','Rs 3,000',MH,'https://www.marham.pk/online-consultation/endocrinologist/lahore/dr-warda-hameed-33834','Marham booking line.'],
 ['Dr. Aqeela Rashid','Endocrinologist and internal medicine. Hormones, obesity and short stature listed.','Faisal Hospital, Faisal Town · Evercare Hospital','Ask when booking',OD,'https://oladoc.com/pakistan/lahore/h/faisal-hospital/10/s/endocrinologist','oladoc booking line.'],
 ['Dr. Fahmeeda Farrukh Khan','Endocrinologist.','Johar Town · DHA · Faisal Town · video','Ask when booking',OD,'https://oladoc.com/pakistan/lahore/endocrinologist','oladoc booking line.'],
 ['Dr. Sumayya Shabbir','Endocrinologist, diabetologist and internal medicine. FCPS (Medicine). 15 years.','Cavalry Hospital, Cantt','Rs 3,000',MH,'https://www.marham.pk/doctors/lahore/internal-medicine/dr-sumayya-shabbir','Marham booking line.'],
 ['Prof. Dr. Fatima Mehboob','Endocrinologist, hepatologist and gastroenterologist. 43 years, 483 reviews.','Dr. Fatima Mehboob Clinic, LDA · video','Rs 4,000',MH,'https://www.marham.pk/online-consultation/hepatologist/lahore/prof-dr-fatima-mehboob-16187','Marham booking line.']]},
{k:'ns',i:'🧠',n:'Neurosurgeons (female)',s:'Pituitary and skull-base tumour surgery',L:[
 ['Dr. Anam Fatima','Neurosurgeon. FCPS (Neurosurgery), neuro-oncology fellow at Shaukat Khanum, UK training fellow at Queen Elizabeth Hospital Birmingham. Lists craniopharyngioma. 10 years.','Lahore (choose location when booking)','Ask when booking',MH,'https://www.marham.pk/doctors/lahore/neuro-surgeon/dr-anam-fatima','Marham booking line.'],
 ['Prof. Dr. Fauzia Sajjad','Neurosurgeon, MBBS, FCPS. Head of Neurosurgery, Allama Iqbal Medical College. Endoscopic pituitary, brain and spine surgery; paediatric hydrocephalus.','Allama Iqbal Medical College / Jinnah Hospital','Public hospital OPD','','https://aimc.edu.pk/department-of-neurosurgery/','No phone found. Ask at the hospital OPD desk.'],
 ['Dr. Najla Aleem','Neurosurgeon. Brain tumour surgery.','Raiwind Road area','Ask when booking',MH,'https://www.marham.pk/doctors/lahore/neuro-surgeon/area-raiwand-road','Marham booking line.'],
 ['Dr. Zainab Sarwar','Neurosurgeon and spinal surgeon. MS (Neurosurgery). 9 years, 4.6 stars from 131 reviews.','Lahore','Ask when booking',OD,'https://oladoc.com/pakistan/lahore/neuro-surgeon','oladoc booking line.'],
 ['Dr. Seemal Bukhari','Neurosurgeon. Lists brain tumour and pituitary gland tumour.','Lahore','Ask when booking',OD,'https://oladoc.com/pakistan/lahore/dr/neurosurgeon/seemal-bukhari/2801644','oladoc booking line.']]},
{k:'on',i:'🎗️',n:'Paediatric oncology',s:'Child cancer and tumour specialist',L:[
 ['Dr. Shazia Riaz','Paediatric oncologist and haematologist. American Board diplomate in paediatric haematology-oncology. 22 years.','Doctors Hospital, Johar Town','Ask when booking',MH2,'https://www.marham.pk/doctors/lahore/pediatric-oncologist-hematologist/dr-shazia-riaz','Only female paediatric oncologist listed in Lahore. Marham line.']]},
{k:'ey',i:'👁️',n:'Eye specialists (female)',s:'Visual fields, OCT, children’s eyes',L:[
 ['Prof. Dr. Samina Jahangir','Eye specialist. MBBS, FCPS, MD (USA), retina and oculoplastic fellowships. Offers 3D OCT and visual field testing. 35 years.','Al Noor Eye Centre','Ask when booking',MH2,'https://www.marham.pk/doctors/lahore/eye-specialist/prof-dr-samina-jahangir','Marham line.'],
 ['Asst. Prof. Dr. Asma Mushtaq','Paediatric ophthalmologist and eye surgeon.','Lahore','Ask when booking',OD,'https://oladoc.com/pakistan/lahore/pediatric-ophthalmologist','oladoc booking line.'],
 ['Dr. Madiha Tariq','Paediatric ophthalmologist.','Lahore','Ask when booking',OD,'https://oladoc.com/pakistan/lahore/pediatric-ophthalmologist','oladoc booking line.'],
 ['Dr. Ashal Kaiser Pal','Paediatric ophthalmologist and eye surgeon. FRCS (UK), paediatric ophthalmology fellowship.','Lahore','Rs 3,500 (listed)',OD,'https://oladoc.com/pakistan/lahore/pediatric-eye-specialist','oladoc booking line.']]},
{k:'pn',i:'⚡',n:'Paediatric neurologists (female)',s:'Headaches, seizures, sleep, development',L:[
 ['Asst. Prof. Dr. Shaila Ali','Paediatric neurologist. FCPS (Paediatric Medicine), FCPS (Paediatric Neurology). 12 years.','Hameed Latif Hospital · New Garden Town','Rs 3,000–4,000',OD,'https://oladoc.com/pakistan/lahore/h/hameed-latif-hospital/54/s/pediatric-neurologist','oladoc booking line.'],
 ['Dr. Shumaila Rafique','Paediatric neurologist. FCPS (Neurology). 10 years, 98% satisfaction.','Hameed Latif Hospital (Mon and Thu, 5–6 pm)','Ask when booking',OD,'https://oladoc.com/pakistan/lahore/dr/pediatric-neurologist/shumaila-rafique/359122','oladoc booking line.'],
 ['Dr. Natasha Ghani','Paediatric neurologist. FCPS (Paediatric Neurology), MRCPCH. 19 years.','Salam Medical Complex, Garden Town · Hameed Latif Hospital','Rs 1,500',OD,'https://healthwire.pk/doctors/lahore/pediatric-neuro-physician/female','oladoc booking line.'],
 ['Dr. Areeba Wasim','Paediatric neurologist. FCPS (Paediatric Neurology).','Garden Town','Rs 2,000',OD,'https://oladoc.com/pakistan/lahore/garden-town/pediatric-neurologist','oladoc booking line.']]},
{k:'dt',i:'🥗',n:'Dietitians (female)',s:'Weight and hunger plan',L:[
 ['Ms. Maria Nadeem Khan','Dietitian and paediatric nutritionist. M.Sc. Nutrition, PGD Dietetics. 12 years. Weight loss and picky eating in children.','Rainbow Obesity and Eating Disorder Centre · video','Ask when booking',OD,'https://oladoc.com/pakistan/lahore/dr/dietitian/maria-nadeem-khan/183092','oladoc booking line.']]}
];
const HOSP=[['National Hospital, DHA Phase 1',NH,'National Hospital & Medical Centre, DHA Lahore'],['The Children’s Hospital, Ferozepur Road','042-99230901','The Children’s Hospital Ferozepur Road Lahore'],['Marham booking helpline',MH,''],['Marham booking line (Lahore)',MH2,''],['oladoc booking helpline (9 am–11 pm)',OD,'']];
const tel=p=>String(p).replace(/[^+\d]/g,'');
const card=d=>'<div class="dc"><b>'+e(d[0])+'</b><div class="mu">'+e(d[1])+'</div><div class="kv"><span>Where</span><b>'+e(d[2])+'</b><span>Fee</span><b>'+e(d[3])+'</b><span>Phone</span><b>'+(d[4]?'<a href="tel:'+tel(d[4])+'">'+e(d[4])+'</a>':'—')+'</b></div>'
 +(d[6]?'<div class="mu" style="margin-top:4px">'+e(d[6])+'</div>':'')
 +'<div class="bar" style="margin:10px 0 0">'+(d[4]?'<a class="btn-3d btn-teal" href="tel:'+tel(d[4])+'">&#128222; Call</a>':'')+'<a class="btn-3d btn-white" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(d[2].split('·')[0].split('(')[0]+' Lahore')+'">&#128205; Map</a>'+(d[5]?'<a class="btn-3d btn-white" target="_blank" rel="noopener" href="'+e(d[5])+'">Profile &#8599;</a>':'')+'</div></div>';
/* view inside the Drs page */
const v=document.createElement('div');v.id='femView';v.style.display='none';care.appendChild(v);
const row=(ic,t,s,on)=>'<div class="dept-row" onclick="'+on+'"><div class="dept-left"><div class="dept-icon">'+ic+'</div><div class="dept-info"><strong>'+t+'</strong><small>'+s+'</small></div></div><div class="dept-right"><span class="dept-chev">›</span></div></div>';
function show(k){
 const h=[...care.children].filter(x=>x!==v);
 if(k===false){v.style.display='none';h.forEach(x=>x.style.display='');window.scrollTo(0,0);return}
 h.forEach(x=>x.style.display='none');v.style.display='';
 const back='<div class="back-row"><button class="btn-3d" onclick="__fem('+(k&&k!==true?'true':'false')+')">← '+(k&&k!==true?'Female doctors':'Drs')+'</button></div>';
 if(k===true||k===undefined){
  v.innerHTML=back+'<h2>👩‍⚕️ Female doctors · Lahore</h2><p class="nb" style="margin:0 0 8px">Researched 25-12-2026. For a girl aged 14 with a pituitary-area tumour, start with paediatric endocrinology.</p><div class="dept-list">'+G.map(g=>row(g.i,g.n,g.s+' · '+g.L.length,'__fem(\''+g.k+'\')')).join('')+row('☎️','Hospital and booking lines','National Hospital, Children’s Hospital, Marham, oladoc','__fem(\'hl\')')+'</div>'
  +'<p class="mu nb" style="margin-top:10px">Individual doctors do not publish private numbers. The numbers are hospital desks or booking lines (Marham, oladoc). Say “female doctor, name” when you book, and confirm days, fee and place by phone. This is a list from public pages, not a recommendation.</p>';return}
 if(k==='hl'){v.innerHTML=back+'<h2>☎️ Hospital and booking lines</h2>'+HOSP.map(x=>card([x[0],'Appointments and information',x[2]||'Lahore','',x[1],'','']).replace(/<div class="kv">.*?<\/div>/,'<div class="kv"><span>Phone</span><b><a href="tel:'+tel(x[1])+'">'+e(x[1])+'</a></b></div>')).join('');window.scrollTo(0,0);return}
 const g=G.find(x=>x.k===k);v.innerHTML=back+'<h2>'+g.i+' '+g.n+'</h2>'+g.L.map(card).join('');window.scrollTo(0,0)}
window.__fem=k=>show(k===undefined?true:k);
/* entry row at the top of the Drs page */
const ent=document.createElement('div');ent.className='dept-list';ent.id='femEnt';
ent.innerHTML=row('👩‍⚕️','Female doctors · Lahore','Endocrinologists and other specialists, with contacts','__fem(true)');
care.insertBefore(ent,care.firstChild);
const st=document.createElement('style');st.textContent='#femView h2{font-size:1.15rem}#femView .mu{font-size:.92rem;font-weight:500;color:#334155}#femView .dc b{font-size:1.02rem}#femView .kv{font-size:.92rem}#femView .nb{font-size:.9rem;font-weight:600;color:#334155}';document.head.appendChild(st);
})();
