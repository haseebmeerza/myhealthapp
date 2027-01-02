/* v6.37: more eye specialists and neurologists with details; every doctor card can call. Marham public listings seen 02-01-2027. Loaded by app-23.js after app-34.js */
(function(){
const Q=s=>document.querySelector(s),box=Q('#depView'),ft=Q('#ftTxt'),HP='0311-1222398';
window.APPV='v6.37';window.APPD='02-01-2027';
if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.37');
if(!box)return;
/* name|years|reviews|qualification|clinics ; "=" marks a doctor already in the earlier list */
const DATA={
eye:['Eye',`Prof. Muhammad Suhail Sarwar|43|421|MBBS, MS Ophthalmology|Suhail Eye Hospital, DHA; Suhail Oculab, Shadman
=Javed-ul-Hassan Chattha|45|366|FCPS, MCPS, DOMS|HMC Hospital, Guldasht Town; Dr. Man Polyclinic, DHA Phase 8
Prof. Syed Abdullah Mazhar|16|110|FCPS, FRCS; glaucoma, LASIK|MedCure Hospital, Johar Town; Al-Shafi Hospital, Allama Iqbal Town
Major (R) Assad Zaman Khan|25|102|FCPS; cataract, glaucoma|Vision Pakistan, Shadman
Amna Rizwan|10|93|FCPS Vitreo-retina|AMT Centre, DHA Phase 4; Wahdat Clinic, Wahdat Road
Brig (R) Abdul Rafe|35|72|MCPS, FCPS|Health Care Hospital, Bedian Road
Samraan Asim|10|64|MS Ophthalmology|Online video consultation
=Asst. Prof. Adeel Randhawa|17|56|MCPS, FCPS; retina|Oculus Eye Care, DHA Phase 4
=Prof. Samina Jahangir|36|45|FCPS, MD; retina|Al Noor Eye Center, PCSIR Phase 2
Sidra Zafar|14|40|FCPS; cornea, glaucoma|AMT Centre, DHA Phase 4; International Eye Hospital, Gulberg; Bahria International Hospital
Hafiz Waqar Ahmad Ghauri|11|33|FCPS; cataract, glaucoma|Saira Memorial Hospital, Model Town
Madiha Tariq|6|26|FCPS; children's eyes, squint|Dr. Khalid Clinic, Gulberg
Fatima Mehmood|10|23|FCPS, MRCS|Online video consultation
Khalil|32|20|FCPS|New Iqra Medical Complex, Johar Town
Muzzammil Saboor|10|17|MCPS Ophthalmology|Online video consultation
Shireen Shafqat|7|15|FCPS|Online video consultation
Muhammad Abdullah|8|14|FCPS; diabetic retina|VisionX Eye Clinic, Khayaban-e-Jinnah
Waqas Asghar|16|7|FCPS, FICO|Online video consultation
Muhammad Usama Rahim|13|2|FCPS; retina|Online video consultation
Asst. Prof. Irum Abbas|12|1|FCPS; children's eyes, glaucoma|Aziz Eye Centre, Garden Town
Rizwana Tehseen|24|1|Diploma Ophthalmology|Online video consultation
Sheikh Mohammad Anwar|36|0|FRCS; LASIK|Kanan Clinic, GOR 1`],
neurol:['Neurology',`Prof. Sajjad Naseer|30|2684|FCPS, MRCP, FAAN|Neauro Diagnostic Centre, Thokar Niaz Baig
Tabinda Batool|10|725|MBBS; stroke, headache|Online video consultation
Abubakar Siddique|17|440|FCPS, CRCP|Farooq Hospital, Thokar Niaz Baig
=Hashir Amin Malik|10|142|MD Neurology|Saira Memorial, Model Town; HMC, Guldasht Town; Mansoorah Hospital, Mustafa Town
Muhammad Ahmar|7|117|MD; stroke, epilepsy|New Iqra Medical Complex, Johar Town; Ahmar Brain Clinic, Wapda Town; Noor al Shifa, Shahdara
Muhammad Imran|10|113|FCPS Neurology|Omar Hospital, Jail Road; Doctors Hospital, Johar Town
Syed Raza Hussain|8|88|FCPS, FEBN|GK Institute, Paragon City; Farooq Hospital DHA
Muhammad Wajahat Gohar Qureshi|9|51|MD Neurology|IDC Clinic, Jail Road; Shalamar Hospital, Mughalpura
Saman Rauf|4|40|FCPS|Online video consultation
Qamar Gul|6|9|MRCP; SCE Neurology|Diip House, Kot Lakhpat
Khalid Jamil Akhtar|0|0||
Assoc. Prof. Buland Akhtar|0|0||
Athar Iqbal|0|0||
Ammar Yasir|0|0||
Asst. Prof. Gauhar Mahmood Azeem|0|0||
Asst. Prof. Ayesha Aslam|0|0||`]};
const nz=s=>String(s).toLowerCase().split(' · ')[0].replace(/\(.*?\)/g,'').replace(/-/g,' ').replace(/\b(prof|assoc|asst|dr)\b\.?/g,'').replace(/\s+/g,' ').trim();
const map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' Lahore');
const items=k=>DATA[k][1].split('\n').map(l=>{const old=l[0]==='=',[n,y,r,q,c]=l.replace(/^=/,'').split('|');
 return{old,n:/^(Prof|Assoc|Asst|Major|Brig)/.test(n)?n:'Dr. '+n,y:+y,r:+r,q,c,k}});
const call=()=>'<a class="call" href="tel:'+HP.replace(/-/g,'')+'"><span style="font-size:1.4rem">📞</span>Helpline<br>'+HP+'</a>';
function card(d){const e=document.createElement('div');e.className='dc g';e.dataset.x=1;
 const first=d.c?d.c.split(';')[0]:'',online=/^Online/.test(first),area=online?'Online':d.c?[...new Set(d.c.split(';').map(x=>x.split(',').pop().trim()))].join(', '):'Call to ask for clinic';
 e.innerHTML='<a class="go" target="_blank" rel="noopener" href="'+map(first&&!online?first:d.n)+'"><b>'+d.n+(d.y?' · '+d.y+' yrs':'')+'</b>'+(d.r?'<div class="rv" style="font-weight:700;color:#b45309">★ '+d.r+' reviews</div>':'')+'<div class="ar">📍 '+area+'</div><div class="mu">'+[d.q,d.c].filter(Boolean).join(' • ')+'</div></a>'+call();return e}
const st=document.createElement('style');
st.textContent='#depView.srt{display:flex;flex-direction:column}#depView.srt>*{order:10000000}#depView.srt>.back-row,#depView.srt>h2,#depView.srt>.ord{order:0}';
document.head.appendChild(st);
function run(){
 Object.keys(DATA).forEach(k=>{const s=box.querySelector('.tile[data-k="'+k+'"] small');if(s&&!s.dataset.n){s.dataset.n=1;s.textContent=(parseInt(s.textContent)+items(k).filter(d=>!d.old).length)+' saved'}});
 const h=box.querySelector('h2');box.classList.toggle('srt',!!h);if(!h)return;
 const found=/^Found/.test(h.textContent),w=found?((Q('#drQ')||{}).value||'').toLowerCase().replace(/\b(dr|prof)\b\.?/g,'').split(/\s+/).filter(Boolean):[];
 const have=new Map([...box.querySelectorAll(':scope>.dc')].map(c=>[nz(c.querySelector('b').textContent),c]));
 Object.keys(DATA).forEach(k=>{const title=DATA[k][0];if(!found&&!h.textContent.startsWith(title))return;
  items(k).forEach(d=>{const c=have.get(nz(d.n));
   if(c){if(!c.dataset.x&&c.classList.contains('g'))c.replaceWith(card(d))}
   else if(!found||w.every(x=>(d.n+' '+d.c+' '+d.q+' '+title).toLowerCase().includes(x)))box.insertBefore(card(d),box.querySelector('button[data-k="net"]'))})});
 box.querySelectorAll(':scope>.dc').forEach(c=>{const no=c.querySelector('.call.no');if(no)no.outerHTML=call();
  const rv=c.querySelector('.rv'),y=/(\d+) yrs$/.exec(c.querySelector('b').textContent),o=String(1000000-(rv?parseInt(rv.textContent.replace(/\D/g,'')):0)*100-(y?+y[1]:0));
  if(c.style.order!==o)c.style.order=o})}
new MutationObserver(run).observe(box,{childList:true,subtree:true});run();
})();
