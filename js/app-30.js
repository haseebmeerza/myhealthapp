/* v6.31: Lahore endocrinologist directory for Drs search (public listings seen 31-12-2026). Loaded by app-23.js */
(function(){
window.DRDIR=[
['Khadija Irfan Khawaja','Services Hospital / SIMS; Punjab Medical Centre, Jail Road','042-99203402'],
['Waqas Shafiq','Shaukat Khanum Hospital, Johar Town',''],
['Umal Azmat','Shaukat Khanum Hospital, Johar Town',''],
['Asad Saeed','Shaukat Khanum Hospital, Johar Town',''],
['Syed Abbas Raza','National Hospital, DHA; Shaukat Khanum',''],
['Warda Hameed','Lahore',''],
['Roohi Naz','Najam Hospital',''],
['Fauzia Moyeen','Lahore',''],
['Fahmeeda Farrukh Khan','Lahore',''],
['Amna Riaz','Jinnah Hospital',''],
['Fatima Mehboob','Lahore',''],
['Muhammad Murtaza Shafqat','Lahore',''],
['Hafeeza Naz','Surgimed Hospital, Gulberg',''],
['Gulshad Hasan','Lahore',''],
['Muhammad Aleem','Lahore',''],
['Ali Jawa','Lahore',''],
['Amna Rizvi','Shadman / Jail Road',''],
['Mehwish Iftikhar','Shadman / Jail Road',''],
['Naveed Shehzad Ahmad','Diabetics Institute of Pakistan, Jail Road',''],
['Khurshid Ahmad Khan','Doctors Hospital, Johar Town','']
].map(d=>({n:'Dr. '+d[0],r:'Endocrinologist',h:d[1],a:'Lahore',f:'',t:d[2]}));
window.APPV='v6.31';window.APPD='31-12-2026';
const ft=document.querySelector('#ftTxt');if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.31');
const Q=x=>document.querySelector(x),list=Q('#drList');
/* wider AI search: up to 40 results instead of 10 */
const g0=window.gem;if(g0)window.gem=function(parts,cfg,tools){const t=parts&&parts[0]&&parts[0].text||'';
 if(t.startsWith('Find real doctors')){parts=[{text:t.replace('of up to 10 objects','of up to 40 objects, covering all areas of the city, public and private hospitals, and spelling variants of names (Khadija/Khadeeja),')}];cfg=Object.assign({},cfg,{maxOutputTokens:8192})}
 return g0.call(this,parts,cfg,tools)};
if(!list)return;
const nz=s=>String(s).toLowerCase().replace(/\b(prof|assoc|asst|assist|dr|doctor)\b\.?/g,' ').replace(/ee/g,'i').replace(/([a-z])\1/g,'$1');
const box=document.createElement('div');box.className='card';list.parentElement.after(box);
function draw(){const q=(Q('#drQ')||{}).value||'',w=nz(q).split(/\s+/).filter(Boolean),
 L=DRDIR.filter(x=>{const j=nz(JSON.stringify(x));return w.every(a=>j.includes(a))}),u=encodeURIComponent((q.trim()||'endocrinologist')+' Lahore');
 box.innerHTML='<h2>Endocrinologists, Lahore <span class="badge">'+L.length+'</span></h2>'
 +L.map(x=>'<div class="dc"><b>'+x.n+'</b><div class="mu">'+x.h+'</div>'+(x.t?'<a href="tel:'+x.t.replace(/-/g,'')+'">'+x.t+'</a> · ':'')+'<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(x.n+' '+x.h+' Lahore')+'">Map</a></div>').join('')
 +'<p class="mu">From public listings, 31-12-2026; not complete. Confirm by phone.</p><div class="bar"><a class="btn-3d btn-white" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+u+'">All on Google Maps</a><a class="btn-3d btn-white" target="_blank" rel="noopener" href="https://www.google.com/search?q='+u+'">Search Google</a></div>'}
document.addEventListener('input',e=>{if(e.target.id==='drQ')draw()});draw();
})();
