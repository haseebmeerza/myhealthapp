/* v6.38: one doctor box in Appointments: the list stays, typing filters it. Loaded by app-23.js after app-35.js */
(function(){
const Q=s=>document.querySelector(s),dr=Q('#apDr'),sel=Q('#apSel'),dept=Q('#apDept'),dl=Q('#apDrs'),ft=Q('#ftTxt');
window.APPV='v6.38';window.APPD='02-01-2027';
if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.38');
if(!dr||!sel||!dept||!dl)return;
const other=dept.querySelector('option[value="other"]');if(other)other.remove();
dept.options[0].text='All departments';
const st=document.createElement('style');
st.textContent='#appts #apSel{display:none!important}#apList2{max-height:260px;overflow-y:auto;border:1px solid #cfe3d5;border-radius:8px;margin:-2px 0 6px;background:#fff}#appts #apList2 button{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid #e2eee6;border-radius:0;background:#fff;color:#111;font-weight:700;padding:9px}#apList2 small{display:block;font-weight:400;color:#0f766e}';
document.head.appendChild(st);
const list=document.createElement('div');list.id='apList2';list.hidden=true;dr.after(list);
dr.removeAttribute('list');dr.placeholder='Doctor: tap for list or type name';dr.setAttribute('aria-label','Doctor');
const nz=s=>String(s).toLowerCase().replace(/\b(prof|assoc|asst|dr)\b\.?/g,' ').replace(/ee/g,'i').replace(/([a-z])\1/g,'$1');
function items(){
 if(dept.value)return[...sel.options].filter(o=>o.value!=='').map(o=>{const [n,a]=o.text.split(' — ');return{n,a:a||'',i:o.value}});
 return[...dl.options].map(o=>({n:o.value,a:o.text===o.value?'':o.text}))}
let picked=false;
function draw(all){
 const w=all?[]:nz(dr.value).split(/\s+/).filter(Boolean),L=items().filter(d=>{const j=nz(d.n+' '+d.a);return w.every(x=>j.includes(x))});
 list.textContent='';
 L.forEach(d=>{const b=document.createElement('button');b.type='button';b.textContent=d.n;
  if(d.a){const s=document.createElement('small');s.textContent=d.a;b.appendChild(s)}
  b.onclick=()=>{picked=true;if(d.i!==undefined){sel.value=d.i;sel.onchange()}else{dr.value=d.n;dr.dispatchEvent(new Event('input'))}list.hidden=true;picked=false};
  list.appendChild(b)});
 if(!L.length){const p=document.createElement('div');p.style.padding='9px';p.textContent=items().length?'Not in the list. The typed name will be saved.':'Loading list…';list.appendChild(p)}}
const open=all=>{list.hidden=false;draw(all)};
dr.addEventListener('focus',()=>open(true));
dr.addEventListener('click',()=>open(true));
dr.addEventListener('input',()=>{if(picked)return;const note=Q('#apNote'),info=Q('#apInfo');
 if(!items().some(d=>d.n===dr.value)){if(note)note.value='';if(info)info.textContent=''}open(false)});
const refresh=()=>{if(!list.hidden)draw(!dr.value)};
new MutationObserver(refresh).observe(dl,{childList:true});
new MutationObserver(()=>{if(dept.value)open(true)}).observe(sel,{childList:true});
dept.addEventListener('change',()=>{dr.value='';if(!dept.value)open(true);else list.hidden=true});
document.addEventListener('click',e=>{if(e.isTrusted&&e.target!==dr&&e.target!==dept&&!list.contains(e.target))list.hidden=true});
const save=Q('#apSave');if(save)save.addEventListener('click',()=>{list.hidden=true});
})();
