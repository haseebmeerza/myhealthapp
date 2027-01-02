/* v6.36: corrected hospital links, more Hameed Latif doctors, type a doctor name in Appointments. Checked 02-01-2027. Loaded by app-23.js after app-33.js */
(function(){
const Q=s=>document.querySelector(s),box=Q('#depView'),care=Q('#care'),ft=Q('#ftTxt');
window.APPV='v6.36';window.APPD='02-01-2027';
if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.36');
if(!box||!care)return;
const HL='042-38900939';
/* corrected or added: name, hospital text, area, phone, years */
const FIX=[
['Dr. Amna Riaz','Omar Hospital, Jail Road & Johar Town (Mon–Fri 4–6 pm); Gulab Devi Hospital; also listed at Jinnah Hospital','Jail Road, Johar Town, Ferozepur Road','042-111-111-127',17],
['Dr. Sajeel Ijaz','Hameed Latif Hospital','Garden Town',HL,0],
['Assoc. Prof. Fawad Ahmad Randhawa','Hameed Latif Hospital','Garden Town',HL,0],
['Assoc. Prof. Fowad Shahzad Warraich','Hameed Latif Hospital','Garden Town',HL,0],
['Prof. M. Uthman Ahmad','Hameed Latif Hospital','Garden Town',HL,0],
['Prof. Jaida Manzoor (child)','Hameed Latif Hospital; DHA Medical Centre','Garden Town, DHA',HL,22]];
/* extra lady doctors for the hospital list */
const LADY={'Omar Hospital':'Amna Riaz','Gulab Devi Hospital':'Amna Riaz','Hameed Latif Hospital':'Jaida Manzoor (child)'};
/* areas for the lady endocrinologist hospital list (app-32 was overwriting them) */
const AR=Object.fromEntries('Services Hospital / SIMS:Jail Road|Jinnah Hospital:Faisal Town|Shalamar Hospital:Mughalpura|National Hospital:DHA|Surgimed Hospital:Gulberg|Shaukat Khanum Hospital:Johar Town|Mayo Hospital:Anarkali|Lahore General Hospital:Ferozepur Road|Children\'s Hospital:Ferozepur Road|Gulab Devi Hospital:Ferozepur Road|Ihsan Mumtaz Hospital:Johar Town|Omar Hospital:Jail Road, Johar Town|Iqra Medical Complex:Johar Town|Saira Memorial Hospital:Model Town|Farooq Hospital Westwood:Thokar Niaz Baig|PKLI:DHA Phase 6|IMC Hospital:DHA Phase 5|Aadil Hospital:DHA|Cavalry Hospital:Cantt|Ali Fatima Hospital:Raiwind|Hameed Latif Hospital:Garden Town'.split('|').map(x=>x.split(':')));
const nz=s=>String(s).toLowerCase().split(' · ')[0].replace(/\(.*?\)/g,'').replace(/\b(prof|assoc|asst|dr)\b\.?/g,'').replace(/\s+/g,' ').trim();
const map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+' Lahore');
const set=(el,t)=>{if(el&&el.textContent!==t)el.textContent=t};
function fix(c,[n,h,a,p,y]){if(c.dataset.fx||!c.classList.contains('g'))return;c.dataset.fx=1;
 set(c.querySelector('.mu'),h);set(c.querySelector('.ar'),'📍 '+a);
 const b=c.querySelector('b');if(y)set(b,b.textContent.split(' · ')[0]+' · '+y+' yrs');
 c.querySelector('.go').href=map(h.split(/[;,(]/)[0]+' '+a.split(',')[0]);
 const old=c.querySelector('.call'),call=document.createElement('a');call.className='call';call.href='tel:'+p.replace(/-/g,'');call.innerHTML='📞<br>Call<br>'+p;old.replaceWith(call)}
const raw=([n,h,a,p])=>{const d=document.createElement('div');d.className='dc';d.innerHTML='<b>'+n+'</b><div class="mu">'+h+'</div><div class="bar"><a href="tel:'+p.replace(/-/g,'')+'">'+p+'</a></div>';return d};
function run(){
 const h=box.querySelector('h2');
 if(h){const have=new Map([...box.querySelectorAll(':scope>.dc')].map(c=>[nz(c.querySelector('b').textContent),c]));
  const found=/^Found/.test(h.textContent),w=found?((Q('#drQ')||{}).value||'').toLowerCase().replace(/\b(dr|prof)\b\.?/g,'').split(/\s+/).filter(Boolean):[];
  FIX.forEach(f=>{const c=have.get(nz(f[0]));if(c)fix(c,f);
   else if(/^Endocrinology/.test(h.textContent)||(found&&w.every(x=>(f[0]+' '+f[1]+' '+f[2]+' endocrinology').toLowerCase().includes(x))))box.insertBefore(raw(f),box.querySelector('button[data-k="net"]'))})}
 const lady=[...box.querySelectorAll('.hc')];
 if(lady.length){Object.entries(LADY).forEach(([hos,doc])=>{let c=lady.find(x=>x.querySelector('b').textContent===hos);
   if(!c){if(box.querySelector('[data-add="'+hos+'"]'))return;c=document.createElement('div');c.className='dc hc';c.dataset.add=hos;c.innerHTML='<a class="go" target="_blank" rel="noopener" href="'+map(hos)+'"><b>'+hos+'</b><div class="ar">📍 Garden Town</div><div class="mu">'+doc+'</div></a>';lady[lady.length-1].after(c);return}
   const m=c.querySelector('.mu');if(!m.textContent.includes(doc))m.textContent=doc+', '+m.textContent});
  box.querySelectorAll('.hc').forEach(c=>{const n=c.querySelector('b').textContent,ar=c.querySelector('.ar'),no=c.querySelector('.call.no');
   if(AR[n]){set(ar,'📍 '+AR[n]);const go=c.querySelector('a.go'),u=map(n+' '+AR[n]);if(go&&go.href!==u)go.href=u}
   if(no&&no.tagName!=='A'){const a=document.createElement('a');a.className='call no';a.target='_blank';a.rel='noopener';a.href='https://www.google.com/search?q='+encodeURIComponent(n+' Lahore contact number');a.innerHTML='🔎<br>Find number';no.replaceWith(a)}});
  const t=box.querySelector('h3');if(t)set(t,t.textContent.replace(/\d+$/,box.querySelectorAll('.hc').length))}}
new MutationObserver(run).observe(box,{childList:true,subtree:true});run();

/* appointments: type any listed doctor's name */
const dr=Q('#apDr'),dl=Q('#apDrs'),note=Q('#apNote'),info=Q('#apInfo'),dept=Q('#apDept'),nu=Q('#apNew'),save=Q('#apSave');
if(!dr||!dl||!dept)return;
const show=()=>{dr.hidden=false};dr.placeholder='Or type doctor name';dr.setAttribute('autocomplete','off');show();
dept.addEventListener('change',show);if(save)save.addEventListener('click',show);
const tick=()=>new Promise(r=>setTimeout(r,0)),all=new Map();let busy;
function harvest(){return busy=busy||(async()=>{const old=box.scrollIntoView;box.scrollIntoView=()=>{};
 const home=async()=>{const b=box.querySelector('[data-k="home"]');if(b){b.click();await tick()}};
 for(const k of ['endo','neuro','neurol','onco','eye','ortho','peds']){await home();const t=box.querySelector('.tile[data-k="'+k+'"]');if(!t)continue;t.click();await tick();
  box.querySelectorAll(':scope>.dc.g').forEach(c=>{const tel=c.querySelector('a[href^="tel:"]'),n=c.querySelector('b').textContent.split(' · ')[0];
   all.set(n,[c.querySelector('.mu').textContent,c.querySelector('.ar').textContent.replace('📍 ','').replace(/^Area not published.*/,''),tel?tel.getAttribute('href').slice(4):''])})}
 await home();box.scrollIntoView=old;
 const have=new Set([...dl.options].map(o=>o.value));all.forEach((v,n)=>{if(!have.has(n))dl.appendChild(new Option(v[0],n))})})()}
if(nu)nu.addEventListener('click',harvest);
dr.addEventListener('focus',harvest);
dr.addEventListener('input',async()=>{await harvest();const d=all.get(dr.value);if(!d)return;const text=d.filter(Boolean).join(' · ');note.value=text;if(info)info.textContent=text+'. Now add date and time.'});
})();
