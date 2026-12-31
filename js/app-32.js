/* v6.34: clinic area on every card, tap card for location, call button in second column, hospitals with female endocrinologists. Loaded by app-23.js after app-31.js */
(function(){
const Q=s=>document.querySelector(s),box=Q('#depView'),ft=Q('#ftTxt');
window.APPV='v6.34';window.APPD='31-12-2026';
if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.34');
if(!box)return;
const AREA=[[/National Hospital|Chughtai DHA|DHA|Aadil/,'DHA'],[/PKLI/,'DHA Phase 6'],[/Shalamar/,'Mughalpura'],[/Surgimed|Gulberg/,'Gulberg'],[/Faisal Town|Jinnah Hospital/,'Faisal Town'],[/SIMS|Services Hospital|Jail Road|Diabetics Institute/,'Jail Road'],[/Mayo/,'Anarkali'],[/Lahore General|Children's|Gulab Devi|Noor Hospital|Ferozepur/,'Ferozepur Road'],[/Johar Town|Ihsan Mumtaz|Omar Hospital|Shaukat Khanum|Doctors Hospital|Iqra/,'Johar Town'],[/Model Town|Saira Memorial|Ittefaq/,'Model Town'],[/Garden Town|Hameed Latif|Masood/,'Garden Town'],[/Thokar/,'Thokar Niaz Baig'],[/Fatima Memorial|Shadman/,'Shadman'],[/^Farooq Hospital(;|$)/,'Allama Iqbal Town'],[/Ghurki/,'Jallo More'],[/Evercare/,'Nespak / Valencia side'],[/Central Park/,'Kahna'],[/UOL/,'Raiwind Road'],[/Wazir/,'Township'],[/Mohalla|Anarkali/,'Anarkali']];
/* clinics from public listings, by doctor */
const OWN=[[/Amena Moazzam/,'Garden Town, DHA'],[/Maryum Arshad/,'Raiwind, DHA'],[/Sumayya Shabbir/,'Cantt'],[/Atiya Rana/,'DHA Phase 5']];
const area=(n,h)=>{const o=OWN.find(x=>x[0].test(n));if(o)return o[1];return[...new Set(AREA.filter(x=>x[0].test(h)).map(x=>x[1]))].join(', ')};
const map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' Lahore');
/* hospital|area|female endocrinologists */
const HOSP=`Services Hospital / SIMS|Jail Road|Khadija Irfan Khawaja, Amna Rizvi, Mehwish Iftikhar, Aziz Fatima, Saira Burney
Jinnah Hospital|Faisal Town|Amna Riaz, Sadia Salman, Maliha Hameed, Sundus Rauf, Shazia Ashraf (reproductive)
Shalamar Hospital|Mughalpura|Hafeeza Naz, Fatima Baluch, Kiran Siddique Choudhry (child)
National Hospital|DHA|Amena Moazzam Baig, Hira Irfan
Surgimed Hospital|Gulberg|Hafeeza Naz, Sidrah Lodhi
Shaukat Khanum Hospital|Johar Town|Umal Azmat
Mayo Hospital|Anarkali|Sidrah Lodhi
Lahore General Hospital|Ferozepur Road|Maliha Hameed
Children's Hospital|Ferozepur Road|Sommayya Aftab (child)
Gulab Devi Hospital|Ferozepur Road|Hafiza Ammarah Sadiq
Ihsan Mumtaz Hospital|Johar Town|Sara Ashfaq
Omar Hospital|Johar Town|Shanza Ghaffar (reproductive)
Iqra Medical Complex|Johar Town|Fahmeeda Farrukh Khan
Saira Memorial Hospital|Model Town|Sadia Salman
Farooq Hospital Westwood|Thokar Niaz Baig|Shehla Tabassum
PKLI|DHA Phase 6|Hira Irfan
IMC Hospital|DHA Phase 5|Atiya Rana
Aadil Hospital|DHA|Zahra Safdar (gynaecologist)
Cavalry Hospital|Cantt|Sumayya Shabbir
Ali Fatima Hospital|Raiwind|Maryum Arshad
Najam Hospital|Call to confirm|Roohi Naz`.split('\n').map(l=>l.split('|'));
const st=document.createElement('style');
st.textContent='#depView .dc.g{display:grid;grid-template-columns:1fr 92px;gap:8px;align-items:stretch}#depView .go{display:block;color:inherit;text-decoration:none;min-width:0}#depView .ar{font-weight:800;color:#0f766e;margin:3px 0}#depView .call{display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:10px;background:#0f766e;color:#fff;text-decoration:none;font-weight:800;font-size:.75rem;text-align:center;padding:6px}#depView .call.no{background:#e5e7eb;color:#4b5563}';
document.head.appendChild(st);
function run(){
 const fem=box.querySelector('.tile[data-k="fem"]');
 if(fem){fem.removeAttribute('data-k');fem.dataset.f='1';fem.innerHTML='<i>🏥</i>Lady endocrinologist hospitals<small>'+HOSP.length+' places</small>'}
 box.querySelectorAll(':scope>.dc:not(.g)').forEach(c=>{const b=c.querySelector('b'),m=c.querySelector('.mu'),rv=c.querySelector('.rv'),tel=c.querySelector('a[href^="tel:"]');
  const n=b.textContent.split(' · ')[0],h=m.textContent,a=area(n,h),first=h.split(/[;\/]/)[0].trim();
  const go=document.createElement('a');go.className='go';go.target='_blank';go.rel='noopener';
  go.href=map(/^(Lahore|Online|DHA clinics|Video)/.test(first)?n+' '+a:first+' '+a);
  const ar=document.createElement('div');ar.className='ar';ar.textContent='📍 '+(a||'Area not published, call to ask');
  go.append(b,...(rv?[rv]:[]),ar,m);
  const call=document.createElement(tel?'a':'div');call.className='call'+(tel?'':' no');
  if(tel){call.href=tel.getAttribute('href');call.innerHTML='<span style="font-size:1.4rem">📞</span>Call<br>'+tel.getAttribute('href').slice(4)}else call.textContent='No number';
  c.classList.add('g');c.replaceChildren(go,call)})}
box.addEventListener('click',e=>{if(!e.target.closest('[data-f]'))return;
 box.innerHTML='<div class="back-row"><button type="button" class="btn-3d" data-k="home">← Departments</button></div><h3>Hospitals with lady endocrinologists · '+HOSP.length+'</h3>'
 +HOSP.map(([h,a,d])=>'<div class="dc hc"><a class="go" target="_blank" rel="noopener" href="'+map(h+' '+(a.startsWith('Call')?'':a))+'"><b>'+h+'</b><div class="ar">📍 '+a+'</div><div class="mu">'+d+'</div></a></div>').join('')
 +'<p class="mu">From public listings; confirm the doctor’s days at the hospital before going.</p>';box.scrollIntoView()});
new MutationObserver(run).observe(box,{childList:true,subtree:true});run();
})();
