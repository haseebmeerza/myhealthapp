/* v6.33: most-reviewed first, years of experience beside the name. Counts from public listings (Marham, oladoc) seen 31-12-2026. Loaded by app-23.js after app-30.js */
(function(){
/* name|reviews|years (blank = not published) */
const R=`Amena Moazzam Baig Mirza|729|18
Fatima Mehboob|483|43
Sadia Salman|281|15
Maliha Hameed|185|19
Uneeba Syed|185|12
Sumayya Shabbir|115|15
Warda Hameed|104|13
Sadaf Hassan|17|20
Atiya Rana|16|26
Tazeen Khalid|15|10
Maryum Arshad|1|5
Ghazala Hafeez Butt||37
Fahmeeda Farrukh Khan||30
Talat Naheed||25
Jaida Manzoor||22
Kiran Siddique Choudhry||22
Khushroo Minhas||20
Bhajat Afreen||20
Sara Ashfaq||15
Fauzia Moyeen||15
Saima Askari||14
Rozina Arshad||12
Fahmina Ashfaq||12
Shehla Tabassum||10
Shanza Ghaffar||10
Farhat Majeed||10
Sadia Nasir||8
Ifra Nasir||8
Mohammad Abid|348|32
Khawar Anwar|255|8
Ghulam Dastgir|247|28
Nasir Raza Awan|64|28
Hassan Ali Khosa|52|10
Asad Shah|50|10
Kazim Ali|49|11
Nazir Ahmed|25|10
Subhan Shahid|20|13
Mohammad Haroon Hafeez|18|15
Shoaib Pervaiz|13|7
Nauman Hasan|3|10
Asim Mahmood||42
Muhammad Irfan Sheikh||20
Nauman Ahmed||18
Laeeq-ur-Rehman||15
Abdul Hameed||9
M. Awaid Abid|577|15
Javed-ul-Hassan Chattha||45
Saad Aziz||8
Mashal Tayyab||8
Tipu Sultan||29
Imran Yasin||13
Shaila Ali||12
Shumaila Rafique||12
Hashir Amin Malik||10
Ahmad Farooq||14`;
/* top-reviewed brain surgeons missing from the first list: name|hospital */
const MORE=`Dr. Mohammad Abid|Central Park Teaching Hospital; Masood Hospital
Dr. Ghulam Dastgir|UOL Teaching Hospital; Farooq Hospital DHA
Dr. Hassan Ali Khosa|Omar Hospital, Johar Town
Dr. Asad Shah|Evercare Hospital
Dr. Kazim Ali|Video consultation
Asst. Prof. Nazir Ahmed|Farooq Hospital; Al-Shafi Hospital
Dr. Subhan Shahid|Ihsan Mumtaz Hospital; Naeem Hospital
Dr. Mohammad Haroon Hafeez|Wazir Hospital; IMC Johar Town
Dr. Shoaib Pervaiz|Ghurki Trust Hospital; HMC Hospital
Dr. Nauman Hasan|Noor Hospital, Ferozepur Road`.split('\n').map(l=>l.split('|'));
const nz=s=>String(s).toLowerCase().replace(/\(.*?\)|·.*$/g,'').replace(/\b(prof|assoc|asst|assist|dr|doctor)\b\.?/g,' ').replace(/ee/g,'i').replace(/([a-z])\1/g,'$1').replace(/\s+/g,' ').trim();
const M={};R.split('\n').forEach(l=>{const [n,r,y]=l.split('|');M[nz(n)]=[+r||0,+y||0]});
window.APPV='v6.33';window.APPD='31-12-2026';
const Q=s=>document.querySelector(s),box=Q('#depView'),ft=Q('#ftTxt');
if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.33');
if(!box)return;
const make=([n,h])=>{const d=document.createElement('div');d.className='dc';d.innerHTML='<b>'+n+'</b><div class="mu">'+h+'</div><div class="bar" style="margin:8px 0 0"><a class="btn-3d btn-teal" href="tel:03111222398">📞 0311-1222398</a><a class="btn-3d btn-white" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(n+' '+h+' Lahore')+'">📍 Map</a></div>';return d};
function run(){obs.disconnect();
 const tile=box.querySelector('.tile[data-k="neuro"] small');if(tile)tile.textContent=(parseInt(tile.textContent)+MORE.length)+' saved';
 const h=box.querySelector('h2');
 if(h){const a=[...box.querySelectorAll(':scope>.dc')],have=new Set(a.map(c=>nz(c.querySelector('b').textContent)));
  const found=/^Found/.test(h.textContent),w=found?nz((Q('#drQ')||{}).value||'').split(' '):[];
  if(found||/^Brain surgeons/.test(h.textContent))MORE.forEach(m=>{const j=nz(m.join(' ')+' brain surgeons');if(!have.has(nz(m[0]))&&w.every(x=>j.includes(x)))a.push(make(m))});
  const s=c=>M[nz(c.querySelector('b').textContent)]||[0,0];
  a.sort((x,y)=>s(y)[0]-s(x)[0]||s(y)[1]-s(x)[1]);
  let at=h;a.forEach(c=>{const b=c.querySelector('b'),[r,y]=s(c);
   if(y&&!/ yrs$/.test(b.textContent))b.textContent+=' · '+y+' yrs';
   if(r&&!c.querySelector('.rv'))b.insertAdjacentHTML('afterend','<div class="rv" style="font-weight:700;color:#b45309">★ '+r+' reviews</div>');
   at.after(c);at=c});
  h.textContent=h.textContent.replace(/\d+$/,a.length);
  if(a.length){box.querySelectorAll(':scope>p.mu').forEach(p=>{if(/^(No saved|Not in)/.test(p.textContent))p.remove()})}
  if(!box.querySelector('.ord'))h.insertAdjacentHTML('afterend','<p class="mu ord">Most patient reviews first, then most experience. Not a medical ranking.</p>')}
 obs.observe(box,{childList:true})}
const obs=new MutationObserver(run);run();
})();
