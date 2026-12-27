/* v6.22: all text about 1 point bigger (root 14px to 15.3px for rem sizes, +1px for fixed px sizes). Loaded after app-23.js */
(function(){
if(window.__v622)return;window.__v622=1;
const st=document.createElement('style');st.textContent='html{font-size:15.3px !important}@media(max-width:340px){html body .bottom-nav button[data-tab]{font-size:12px !important}}';document.head.appendChild(st);
const done=new WeakSet();
function walk(list){for(const r of list){
 if(r.cssRules&&r.cssRules.length)walk(r.cssRules);
 const s=r.style;if(!s||done.has(r)||r.selectorText==='html')continue;done.add(r);
 const v=s.fontSize;if(/^[\d.]+px$/.test(v))s.setProperty('font-size',(parseFloat(v)+1)+'px',s.getPropertyPriority('font-size'))}}
function bump(){for(const sh of document.styleSheets){try{walk(sh.cssRules)}catch(e){}}}
bump();addEventListener('load',bump);
document.querySelectorAll('link[rel="stylesheet"]').forEach(l=>l.addEventListener('load',bump));
setTimeout(bump,1500);setTimeout(bump,4000);
})();
/* Home: smaller vitals, appointment reminders under them, care team moved from Drs */
(function(){
if(window.__appt)return;window.__appt=1;
const Q=s=>document.querySelector(s);
const st=document.createElement('style');
st.textContent='#recHome #vitals{padding:8px 10px !important}#recHome #vitals h2{font-size:.85rem !important;margin:0 0 4px !important}#recHome #vitals .vt{padding:3px 8px !important}#recHome #vitals .vt b{font-size:.9rem !important}#recHome #vitals .vt span,#recHome #vitals .vt small{font-size:.65rem !important}'
+'#appts input{width:100%;margin:0 0 6px;padding:8px;border:1px solid #cfe3d5;border-radius:8px;font:inherit}#appts button{padding:7px 12px;border:1px solid #16a34a;border-radius:8px;background:#dcfce7;color:#14532d;font-weight:800}#appts .ap{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:7px 0;border-top:1px solid #e2eee6}#appts .soon{color:#b91c1c}';
document.head.appendChild(st);
const box=document.createElement('div');box.className='card';box.id='appts';
box.innerHTML='<h2>📅 Appointments</h2><div id="apList"></div><button type="button" id="apNew">+ Add appointment</button><div id="apForm" hidden><input id="apDr" list="apDrs" placeholder="Doctor name" aria-label="Doctor name"><datalist id="apDrs"></datalist><input id="apDate" type="date" aria-label="Date"><input id="apTime" type="time" aria-label="Time"><input id="apNote" placeholder="Hospital or note (optional)" aria-label="Hospital or note"><button type="button" id="apSave">Save</button></div>';
const el=(t,x,c)=>{const e=document.createElement(t);e.textContent=x;if(c)e.className=c;return e};
const day=d=>Math.round((new Date(d+'T00:00')-new Date(new Date().toDateString()))/864e5);
let last='';
function draw(){
 const L=[...(card.appts||[])].sort((a,b)=>(a.d+a.t).localeCompare(b.d+b.t)),key=JSON.stringify(L)+new Date().toDateString();
 if(key===last)return;last=key;const list=box.querySelector('#apList');list.textContent='';
 if(!L.length)list.appendChild(el('p','No appointment added yet.','mu'));
 L.forEach(a=>{const n=day(a.d),r=el('div','','ap'),i=el('div',''),x=el('button','✕');
  const when=n<0?'Date passed':n===0?'TODAY':n===1?'Tomorrow':'In '+n+' days';
  i.appendChild(el('b',a.dr));i.appendChild(el('div',a.d.split('-').reverse().join('-')+(a.t?' · '+a.t:'')+(a.n?' · '+a.n:''),'mu'));i.appendChild(el('b',when,n<=1?'soon':''));
  x.type='button';x.setAttribute('aria-label','Remove appointment');
  x.onclick=()=>{if(!ready()||!confirm('Remove this appointment?'))return;card.appts=card.appts.filter(q=>q.id!==a.id);pc();draw()};
  r.appendChild(i);r.appendChild(x);list.appendChild(r)})}
const ready=()=>{if(cfg.url&&cfg.pin&&sync.s!=='ok'){toast('Not connected to the Sheet yet, try again shortly');return false}return true};
box.querySelector('#apNew').onclick=()=>{const f=box.querySelector('#apForm');f.hidden=!f.hidden;
 const names=[...document.querySelectorAll('#careTeam tbody tr td:first-child')].map(c=>c.innerText.split('\n')[0].trim());
 const dl=box.querySelector('#apDrs');dl.textContent='';[...new Set(names)].forEach(n=>{const o=document.createElement('option');o.value=n;dl.appendChild(o)})};
box.querySelector('#apSave').onclick=()=>{const v=i=>box.querySelector(i).value.trim(),dr=v('#apDr'),d=v('#apDate');
 if(!dr||!d){toast('Enter the doctor name and date');return}if(!ready())return;
 card.appts=[...(card.appts||[]),{id:Date.now(),dr,d,t:v('#apTime'),n:v('#apNote')}];pc();draw();
 box.querySelectorAll('input').forEach(i=>i.value='');box.querySelector('#apForm').hidden=true};
function place(){const home=Q('#recHome'),vit=Q('#recHome #vitals');if(!home||!vit)return;
 if(!box.isConnected)vit.after(box);
 const team=Q('#careTeam');if(team&&!home.contains(team))home.appendChild(team);draw()}
place();setInterval(place,1500);
})();
