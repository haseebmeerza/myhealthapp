/* v6.32: Drs tab by department, with saved Lahore doctors. Lists from the owner's sheet and public listings, 31-12-2026. Loaded by app-23.js */
(function(){
const PH={O:'042-38900939',M:'0311-1222398',H:'042-32500989',N:'042-111-171-819',S:'042-111-205-205'};
/* name|place|phone code or number */
const DATA={
endo:`Khadija Irfan Khawaja|SIMS / Services Hospital; Punjab Medical Centre, Jail Road|042-99203402
Prof. Fatima Mehboob|Lahore|O
Fahmeeda Farrukh Khan|Chughtai DHA / Iqra Medical Complex|O
Amena Moazzam Baig Mirza|National Hospital DHA; Garden Town|N
Asst. Prof. Sumayya Shabbir|Lahore|O
Hafeeza Naz|Shalamar Hospital / Surgimed Gulberg|S
Aqeela Rashid|Lahore|O
Khushroo Minhas|Ahmad Health Care, Faisal Town|O
Sidrah Lodhi|Surgimed Gulberg / Mayo Hospital|M
Umm-e-Rubab|DHA|O
Bhajat Afreen|Lahore|O
Asst. Prof. Maliha Hameed|Lahore General / Jinnah Hospital|M
Sara Ashfaq|Ihsan Mumtaz Hospital, Johar Town|M
Hira Irfan|PKLI / National Hospital DHA|0330-8978333
Sadia Salman|Saira Memorial, Model Town / Jinnah Hospital|042-35162547
Prof. Uzma Malik|NSICT&R|
Saniya Jafri|Lahore / online|O
Sehrish|Lahore / online|O
Faiza Irfan|Lahore / online|O
Saba Shaikh|Lahore / online|O
Mehak Hanif|Lahore / online|O
Tazeen Khalid|Lahore|M
Warda Hameed|Lahore|M
Sadaf Hassan|Lahore|M
Maryum Arshad|Lahore|M
Amna Riaz|Jinnah Hospital|H
Roohi Naz|Najam Hospital|H
Assoc. Prof. Sommayya Aftab (child)|Children's Hospital|
Prof. Jaida Manzoor (child)|DHA Medical Centre / online|M
Hafiza Ammarah Sadiq|Gulab Devi Hospital|
Mehwish Iftikhar|SIMS / Services Hospital|
Amna Rizvi|SIMS / Services Hospital|
Aziz Fatima|SIMS / Services Hospital|
Saira Burney|SIMS / Services Hospital|
Uneeba Syed|Lahore / online|
Ghazala Hafeez Butt|Lahore|
Sundus Rauf|Jinnah Hospital|
Fatima Baluch|Shalamar Hospital|S
Saima Askari|Online|M
Shehla Tabassum|Farooq Hospital, Thokar Niaz Baig|
Shanza Ghaffar (reproductive)|Omar Hospital, Johar Town|M
Sadia Nasir|DHA clinics|O
Atiya Rana|Lahore|M
Asst. Prof. Fahmina Ashfaq|Lahore|M
Prof. Talat Naheed|Lahore|M
Fauzia Moyeen|Lahore|M
Asst. Prof. Rozina Arshad|Lahore|M
Ifra Nasir|Lahore|M
Farhat Majeed|Lahore|M
Kiran Siddique Choudhry (child)|Shalamar Hospital / Prime Health|S
Zahra Safdar (reproductive)|Aadil Hospital DHA|
Prof. Shazia Ashraf (reproductive)|Jinnah Hospital|
Waqas Shafiq|Shaukat Khanum, Johar Town|
Umal Azmat|Shaukat Khanum, Johar Town|
Asad Saeed|Shaukat Khanum, Johar Town|
Syed Abbas Raza|National Hospital DHA|
Muhammad Murtaza Shafqat|Lahore|
Gulshad Hasan|Lahore|
Muhammad Aleem|Lahore|
Ali Jawa|Lahore|
Asst. Prof. Naveed Shehzad Ahmad|Diabetics Institute of Pakistan, Jail Road|
Khurshid Ahmad Khan|Doctors Hospital, Johar Town|`,
neuro:`Prof. Shahzad Shams|Mayo Hospital (KEMU)|
Azam Niaz|Mayo Hospital|
Assoc. Prof. Muhammad Hammad Nasir|Mayo Hospital|
Assoc. Prof. Waqas Mehdi|Mayo Hospital|
Adeeb ul Hassan|Mayo Hospital|
Prof. Fauzia Sajjad|Jinnah Hospital|
Assoc. Prof. Muhammad Irfan Sheikh|Doctors Hospital|
Nauman Ahmed|Ittefaq Hospital, Model Town|
Assoc. Prof. Laeeq-ur-Rehman|Farooq Hospital DHA|
Khawar Anwar|Farooq Hospital|
Prof. Asim Mahmood|Lahore Care Hospital|
Prof. Sabir Hussain Bhatti|Lahore|
Adil Aziz Khan|Lahore|
Prof. Nasir Raza Awan|Lahore|
Muhammad Yasir Mukhtar|Lahore|
Abdul Hameed|Aadil Hospital / Doctors Hospital|
Omair Afzal Ali|Lahore|`,
neurol:`Asst. Prof. Shaila Ali (child)|Hameed Latif Hospital|
Shumaila Rafique (child)|Hameed Latif Hospital|
Natasha Ghani (child)|Hameed Latif Hospital|
Tipu Sultan (child)|Johar Town|
Imran Yasin (child)|Lahore|
Muhammad Akbar Malik (child)|Lahore|
Areeba Wasim (child)|Garden Town|
Muhammad Azeem Ashfaq (child)|National Hospital DHA|
Zia-ur-Rahman (child)|Lahore|
Asst. Prof. Javeria Raza Alvi (child)|Lahore|
Arshad Mehmood (child)|Lahore|
Assoc. Prof. Rashid Imran|Hameed Latif Hospital|
Hashir Amin Malik|Omar Hospital / Doctors Hospital|`,
onco:`Asst. Prof. Syed Nasir Abbas Bukhari (child)|Lahore|
Saadia Anwar (child)|Lahore|
Shazia Riaz (child)|Lahore|
Zeeshan Ahmed Khan Niazi|Lahore|
Ahmad Farooq (radiation)|Lahore|
Zain Tayyab Abbas|Lahore|
Fareeha Sheikh|Johar Town|
Misbah Masood (radiation)|Johar Town|
Syed Ali Shazif Baqari|Lahore|`,
eye:`Prof. Samina Jahangir|Johar Town|
Prof. Mohammad Arshad Mahmood|Johar Town|
Prof. Huma Kayani Saigol|Gulberg|
Prof. Muhammad Hammad Ayub|Hameed Latif Hospital|
Assoc. Prof. Muhammad Ali Haider|Gulberg|
Asst. Prof. Nabeel Iqbal|Hameed Latif Hospital|
Asst. Prof. Adeel Randhawa|Gulberg|
Khurram Nafees|Hameed Latif Hospital|
M. Awaid Abid|Hameed Latif Hospital|
Saad Aziz|Surgimed, Gulberg|
Muhammad Hassaan Ali|Doctors Hospital|
Usama Javaid|Doctors Hospital|
Mashal Tayyab|Doctors Hospital|
Javed-ul-Hassan Chattha|Lahore|
Fizzah Farooq|Lahore|`,
ortho:`Prof. M. Tariq Sohail|Doctors Hospital|
Prof. Amer Aziz|Lahore|
Prof. Naeem Ahmad|Ghurki Trust Hospital|
Prof. Syed Muhammad Awais|Lahore|
Prof. Safdar Ali Khan|Fatima Memorial Hospital|
Assoc. Prof. Sohail Arif|Fatima Memorial Hospital|
Assoc. Prof. Muhammad Bilal Raza|Lahore|
Faheem Mubashir Farooqi|Lahore|
Asma Akram|Lahore|
Naghmi Shirin|Lahore|
Afzal Hussain|Lahore|
Hassan Mahmud Syed|Lahore|
Imran Manzoor|Shalamar Hospital|`,
peds:`Prof. Jaida Manzoor (child endocrine)|Children's Hospital / DHA|M
Kiran Siddique Choudhry (child endocrine)|Shalamar Hospital|S`,
ent:'',
hosp:`Children's Hospital|Ferozepur Road|042-99230901
National Hospital|DHA Phase 1|N
Shaukat Khanum Hospital|Johar Town|
Services Hospital|Jail Road|
Jinnah Hospital|Faisal Town|
Mayo Hospital|Anarkali|
Lahore General Hospital|Ferozepur Road|
Doctors Hospital|Johar Town|
Shalamar Hospital|Mughalpura|S
Hameed Latif Hospital|Garden Town|
Fatima Memorial Hospital|Shadman|`};
const DEPT=[['endo','🦋','Endocrinology'],['neuro','🧠','Brain surgeons'],['neurol','⚡','Neurology'],['onco','🎗️','Oncology'],['eye','👁️','Eye'],['ortho','🦴','Orthopaedic'],['peds','🧒','Paediatrics'],['ent','👂','ENT'],['hosp','🏥','Hospitals'],['lab','🧪','Labs & scans']];
window.APPV='v6.32';window.APPD='31-12-2026';
const Q=s=>document.querySelector(s),care=Q('#care'),out=Q('#drOut'),ft=Q('#ftTxt');
if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.32');
const g0=window.gem;if(g0)window.gem=function(p,c,t){const x=p&&p[0]&&p[0].text||'';
 if(x.startsWith('Find real doctors')){p=[{text:x.replace('of up to 10 objects','of up to 40 objects, covering all areas, public and private hospitals,')}];c=Object.assign({},c,{maxOutputTokens:8192})}
 return g0.call(this,p,c,t)};
if(!care||!out)return;
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const row=(l,sp)=>{const [n,h,p]=l.split('|');return{sp,n:/^(Prof|Assoc|Asst)|Hospital/.test(n)?n:'Dr. '+n,h,t:PH[p]||p||''}};
const list=k=>{const a=(DATA[k]||'').split('\n').filter(Boolean).map(l=>row(l,k));
 (typeof D!=='undefined'?D:[]).forEach(x=>{if(x.sp===k&&!a.some(y=>nz(y.n)===nz(x.n)))a.unshift({sp:k,n:x.n,h:x.h,t:x.t})});return a};
const nz=s=>String(s).toLowerCase().replace(/\b(prof|assoc|asst|assist|dr|doctor)\b\.?/g,' ').replace(/ee/g,'i').replace(/([a-z])\1/g,'$1').trim();
const name=k=>(DEPT.find(d=>d[0]===k)||[,,''])[2];
const card=x=>'<div class="dc"><b>'+esc(x.n)+'</b><div class="mu">'+esc(x.h)+'</div><div class="bar" style="margin:8px 0 0">'
 +(x.t?'<a class="btn-3d btn-teal" href="tel:'+x.t.replace(/[^+\d]/g,'')+'">📞 '+esc(x.t)+'</a>':'')
 +'<a class="btn-3d btn-white" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(x.n+' '+x.h+' Lahore')+'">📍 Map</a></div></div>';
const box=document.createElement('div');box.id='depView';
Q('#drSearch').after(box);box.after(out);
const saved=Q('#drList');if(saved)saved.parentElement.classList.add('mh-old');
const st=document.createElement('style');
st.textContent='#care .mh-old,#care #femEnt{display:none!important}#depView .tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}#depView .tile{border:1px solid #99f6e4;background:#f0fdfa;color:#134e4a;border-radius:12px;padding:14px 10px;font-weight:800;text-align:left;cursor:pointer}#depView .tile i{font-style:normal;font-size:1.6rem;display:block}#depView .tile small{display:block;font-weight:600;color:#0f766e}';
document.head.appendChild(st);
let cur='';
function home(){cur='';box.innerHTML='<div class="tiles">'+DEPT.map(d=>{const n=d[0]==='lab'?0:list(d[0]).length;
 return'<button type="button" class="tile" data-k="'+d[0]+'"><i>'+d[1]+'</i>'+d[2]+'<small>'+(d[0]==='lab'?'Rates and labs':n?n+' saved':'Search online')+'</small></button>'}).join('')
 +'<button type="button" class="tile" data-k="fem"><i>👩‍⚕️</i>Female doctors<small>With details</small></button></div>'}
function show(k){cur=k;out.innerHTML='';const a=list(k);
 box.innerHTML='<div class="back-row"><button type="button" class="btn-3d" data-k="home">← Departments</button></div><h2>'+name(k)+' · '+a.length+'</h2>'
 +(a.length?a.map(card).join(''):'<p class="mu">No saved names yet. Search online below.</p>')
 +'<button type="button" class="btn-3d btn-teal" data-k="net">🔍 Search more online</button><p class="mu">From public listings; confirm doctor, days and number by phone.</p>';box.scrollIntoView()}
box.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b)return;const k=b.dataset.k,sp=Q('#drSp'),q=Q('#drQ');
 if(k==='home'){out.innerHTML='';if(sp)sp.value='all';home()}
 else if(k==='fem'){if(window.__fem)__fem(true)}
 else if(k==='lab'){const l=Q('.x-seg [data-t="l"]');if(l)l.click()}
 else if(k==='net'){if(sp)sp.value=cur;if(q)q.value='';const go=Q('[aria-label="Search online"]');if(go){go.click();out.scrollIntoView()}}
 else{if(sp)sp.value=k;show(k)}});
care.addEventListener('input',e=>{if(e.target.id!=='drQ')return;const w=nz(e.target.value).split(/\s+/).filter(Boolean);if(!w.length){home();return}
 const seen={},a=DEPT.flatMap(d=>list(d[0])).filter(x=>{const j=nz(x.n+' '+x.h+' '+name(x.sp));if(seen[nz(x.n)]||!w.every(v=>j.includes(v)))return false;return seen[nz(x.n)]=1});
 cur='';box.innerHTML='<h2>Found · '+a.length+'</h2>'+(a.map(card).join('')||'<p class="mu">Not in the saved list. Tap 🔍 to search online.</p>')});
care.addEventListener('change',e=>{if(e.target.id==='drSp'){if(DATA[e.target.value]!==undefined)show(e.target.value);else home()}});
home();
})();
