/* MyHealth app - script part 10: v6.3 look of the supplied sample, Care = doctors only (saved list + AI search anywhere), Menu button, diagnosis on Home only. Loaded after app-09.js */
(function v62(){
 if(window.__v62)return;window.__v62=1;
 const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
 /* ---- look of the sample ---- */
 if(!Q('#sampleCss')){const l=document.createElement('link');l.id='sampleCss';l.rel='stylesheet';l.href='css/sample.css?v=63';document.head.appendChild(l)}
 /* ---- header as in the sample: name, date dd-mm-yyyy, Menu + SOS ---- */
 const br=Q('header .brand');if(br){br.innerHTML=br.innerHTML.replace('31-Jul-2012','31-07-2012');const h=br.querySelector('h1');if(h&&h.textContent.indexOf('\u{1FA7A}')<0)h.textContent='\u{1FA7A} '+h.textContent}
 const hr=Q('header .hdr-r');if(hr&&!Q('#hdrMenu'))hr.insertAdjacentHTML('afterbegin','<button id="hdrMenu" class="btn-sos-top" style="background:rgba(255,255,255,.16) !important;box-shadow:none !important" onclick="closeOverlays();navigateTo(\'settings\')">\u2630 Menu</button>');
 /* ---- Home: only the sample's Primary Diagnosis + vitals card (no SOS strip, no diagnosis cards elsewhere) ---- */
 const rh=Q('#recHome'),ayat=Q('#careAyat');
 QA('.sos-banner').forEach(b=>b.remove());
 if(rh&&!Q('#homeDx'))rh.insertAdjacentHTML('afterbegin','<div class="card" id="homeDx" style="margin-bottom:12px"><h2 style="margin:0 0 7px;font-size:1rem;display:block">&#129658; Primary Diagnosis</h2><div class="diagnosis-line">S/P Craniopharyngioma Resection (WHO Grade I)</div><h3 style="margin:8px 0 6px;font-size:.84rem;color:var(--primary-dark)">&#128200; Latest Recorded Vitals</h3><div class="vitals-row"><div class="vital-cell"><span>BP</span><strong>Not recorded</strong></div><div class="vital-cell"><span>Weight</span><strong>36.5 kg</strong></div><div class="vital-cell"><span>Height</span><strong>142 cm</strong></div></div><div class="mu" style="font-size:.66rem;margin-top:4px">Recorded: 22-06-2024 (weight/height); BP not available</div></div>');
 /* Summary: remove the old Home cards (diagnosis, vitals, key reports) that were moved there */
 QA('#allrec .card').forEach(c=>{if(/Confirmed Diagnosis|Latest Vitals|Key Reports/i.test((c.textContent||'').slice(0,60)))c.style.display='none'});
 const row=(ic,t,s,go)=>'<div class="dept-row" onclick="'+go+'"><div class="dept-left"><div class="dept-icon">'+ic+'</div><div class="dept-info"><strong>'+t+'</strong><small>'+s+'</small></div></div><div class="dept-right"><span class="dept-chev">&rsaquo;</span></div></div>';
 const st=Q('#settings');
 if(st&&!Q('#moreCard')){const c=document.createElement('div');c.className='card';c.id='moreCard';
  c.innerHTML='<h2>\u2630 Menu</h2>'+row('&#128214;','Quran verses &amp; reciters','Surah tables and audio',"navigateTo('quran')")+row('&#128190;','Backup','Download a copy of all reports',"exportBackup()");
  st.insertBefore(c,st.children[1]||null);if(ayat)c.after(ayat)}
 const back=(id,to,label)=>{const b=Q('#'+id+' .back-row button');if(b){b.textContent=label;b.setAttribute('onclick',"navigateTo('"+to+"')")}};
 back('settings','records','\u2190 Home');back('quran','settings','\u2190 Settings');
 /* App Info shows the birth date as dd-mm-yyyy too */
 const rset=window.renderSettings;if(typeof rset==='function')window.renderSettings=function(){const v=rset.apply(this,arguments);try{const a=Q('#appInfo');if(a)a.innerHTML=a.innerHTML.replace(/31-Jul-2012/g,'31-07-2012')}catch(e){}return v};
 /* ---- Care page: doctor information + available doctors list + search ---- */
 const care=Q('#care');
 const SP=typeof CAT!=='undefined'?CAT:[['all','All','']];
 const team=Q('#careTeam');
 if(care){
  care.innerHTML='<div class="card" id="drSearch"><h2>&#128269; Find a doctor</h2>'
   +'<input id="drQ" type="search" placeholder="Doctor, specialty or hospital" autocomplete="off" aria-label="Search doctors">'
   +'<div class="dr-row"><input id="drLoc" type="text" placeholder="City or country (any place)" aria-label="City or country"><select id="drSp" aria-label="Specialty">'+SP.map(c=>'<option value="'+c[0]+'">'+c[1]+'</option>').join('')+'</select></div>'
   +'<button type="button" class="btn-3d btn-teal" id="drGo">&#129302; Search available doctors</button>'
   +'<div id="drOut"></div><p class="mu dr-note">AI looks up public web pages. Fees, timings and phone numbers change, so confirm by phone first. This is a list, not a medical recommendation.</p></div>'
   +'<div id="careTeam"></div>'
   +'<div class="card"><h2>Saved doctors <span class="badge" id="drCnt">0</span></h2><div id="drList"></div></div>';
  if(team)Q('#careTeam').replaceWith(team);
 }
 const val=id=>((Q(id)||{}).value||'').trim();
 const e=s=>typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const telL=p=>p?'<a href="tel:'+e(String(p).replace(/[^+\d]/g,''))+'">'+e(p)+'</a>':'\u2014';
 const mapU=(x,city)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([x.hospital||x.name,x.name&&x.hospital?x.name:'',city].filter(Boolean).join(' ').replace(/&/g,'and'));
 const card=(x,city)=>'<div class="dc"><b>'+e(x.name)+'</b>'+(x.specialty?'<div class="mu">'+e(x.specialty)+'</div>':'')
  +'<div class="kv"><span>Where</span><b>'+(e(x.hospital)||'\u2014')+'</b><span>City</span><b>'+(e(x.area||city)||'\u2014')+'</b><span>Fee</span><b>'+(e(x.fee)||'\u2014')+'</b><span>Phone</span><b>'+telL(x.phone)+'</b></div>'
  +'<div class="bar" style="margin:10px 0 0">'+(x.phone?'<a class="btn-3d btn-teal" href="tel:'+e(String(x.phone).replace(/[^+\d]/g,''))+'">&#128222; Call</a>':'')+'<a class="btn-3d btn-white" target="_blank" rel="noopener" href="'+e(mapU(x,city))+'">&#128205; Map</a></div></div>';
 /* saved list (instant, as you type) */
 function drRender(){const list=Q('#drList');if(!list||typeof D==='undefined')return;
  const q=val('#drQ').toLowerCase(),loc=val('#drLoc').toLowerCase(),sp=val('#drSp')||'all';
  const L=D.filter(x=>{const j=JSON.stringify(x).toLowerCase();return(sp==='all'||x.sp===sp)&&(!q||j.includes(q))&&(!loc||j.includes(loc))});
  Q('#drCnt').textContent=L.length;
  list.innerHTML=L.length?L.map(x=>card({name:x.n,specialty:x.r,hospital:x.h,area:x.a,fee:x.f,phone:x.t},'Lahore')).join(''):'<p class="mu">No saved doctor matches. Tap \u201cSearch available doctors\u201d to look everywhere.</p>'}
 /* AI search anywhere (Gemini + Google Search) */
 let busy=0;
 const parse=t=>{const a=String(t||'').indexOf('['),b=String(t||'').lastIndexOf(']');if(a<0||b<a)return null;try{const j=JSON.parse(t.slice(a,b+1));return Array.isArray(j)?j.filter(x=>x&&typeof x.name==='string'&&x.name.trim()):null}catch(_){return null}};
 async function drAI(){
  if(busy)return;const out=Q('#drOut'),btn=Q('#drGo');if(!out)return;
  if(typeof hasKey==='function'&&!hasKey()){toast('Add your free Gemini key in Settings first');navigateTo('settings');return}
  const q=val('#drQ'),loc=val('#drLoc'),spv=val('#drSp')||'all',term=((SP.find(c=>c[0]===spv)||[])[2])||'';
  if(!q&&!loc&&!term){toast('Type a specialty, doctor or city first');return}
  busy=1;btn.disabled=true;out.innerHTML='<div class="dr-wait">Searching available doctors\u2026</div>';
  const ask='Find real doctors, and hospitals or clinics when no individual doctor fits, that are currently available'+(loc?' in '+loc:' anywhere in the world')+' for: '+([term,q].filter(Boolean).join(' / ')||'any specialty')+'. Use web search across hospital websites, clinic pages, official directories and doctor profiles. Return ONLY a JSON array, no markdown and no other text, of up to 10 objects with the keys: name, specialty, hospital, city, country, phone, fee. Use "" for anything that is not published. Never invent a name, phone number or fee. Do not rank or recommend one doctor over another.';
  try{
   const o=await gem([{text:ask}],{temperature:0.1,maxOutputTokens:4096},[{google_search:{}}]);
   const arr=parse(o.text);
   const src=[...new Map(((o.meta&&o.meta.groundingChunks)||[]).filter(c=>c.web&&/^https?:\/\//.test(c.web.uri||'')).map(c=>[c.web.uri,c.web.title||c.web.uri])).entries()].slice(0,5);
   const srcH=src.length?'<div class="mu" style="margin:4px 0 8px"><b>Web pages used</b><br>'+src.map(([u,t])=>'<a href="'+e(u)+'" target="_blank" rel="noopener">'+e(t)+' &#8599;</a>').join('<br>')+'</div>':'';
   if(arr&&arr.length)out.innerHTML='<h2 style="margin:6px 0 8px;font-size:.9rem">'+arr.length+' found'+(loc?' in '+e(loc):'')+'</h2>'+arr.map(x=>card({name:x.name,specialty:x.specialty,hospital:x.hospital,area:[x.city,x.country].filter(Boolean).join(', '),fee:x.fee,phone:x.phone},[x.city,x.country].filter(Boolean).join(' '))).join('')+srcH;
   else if(arr)out.innerHTML='<p class="mu">No available doctors found for this search. Try a nearby city or another specialty.</p>'+srcH;
   else out.innerHTML='<div class="ai-out">'+(typeof md==='function'?md(o.text||''):e(o.text||''))+'</div>'+srcH;
  }catch(err){out.innerHTML='<p class="mu">Could not search: '+e(err&&err.message||err)+'</p>'}
  busy=0;btn.disabled=false}
 window.renderDoctors=drRender;window.dOnline=drAI;
 if(care){['#drQ','#drLoc'].forEach(s=>{const i=Q(s);if(i){i.addEventListener('input',drRender);i.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();i.blur();drAI()}})}});
  const sp=Q('#drSp');if(sp)sp.addEventListener('change',drRender);const g=Q('#drGo');if(g)g.addEventListener('click',drAI);drRender()}
 /* ---- routing: old Doctors page is now Care; Settings and Quran highlight no tab ---- */
 const nt=window.navigateTo;window.navigateTo=function(id){return nt.call(this,id==='doctors'?'care':id)};
 const rs=window.renderSection;window.renderSection=function(id){if(id==='doctors')id='care';const v=rs.call(this,id);if(id==='settings'||id==='quran')QA('.bottom-nav button').forEach(b=>b.classList.remove('on'));if(id==='care')drRender();return v};
})();
