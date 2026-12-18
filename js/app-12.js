/* MyHealth app - script part 12: v6.7 (v6.6 +)  compact screens: no instruction lines, short button names, light flat buttons (css/light.css). Loaded after app-11.js */
(function v66(){
 if(window.__v66)return;window.__v66=1;
 const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
 if(!Q('#lightCss')){const l=document.createElement('link');l.id='lightCss';l.rel='stylesheet';l.href='css/light.css?v=67';document.head.appendChild(l)}
 const INS=/^(Scan or upload any paper|Choose which clinical|One row for every report|Everything you scan|Choose what she takes|AI looks up public web pages)/i;
 function clean(){
  const an=Q('#analysis');
  if(an){const b=an.querySelector('.card > h2 .badge');if(b)b.style.display='none';const p=an.querySelector('.card > p');if(p)p.style.display='none';
   const lab=(s,t)=>{const x=an.querySelector(s);if(x)x.textContent=t};
   lab('[onclick*="upReread"]','🔄 Headings');lab('[onclick*="openAnFull"]','⛶ Full screen');lab('[onclick*="aiExplain"]','🤖 Explain')}
  QA('#recHome p.mu,#analysis p.mu,#recCat p.mu,#allrec p.mu,#care p.mu').forEach(p=>{if(INS.test((p.textContent||'').trim()))p.style.display='none'});
  const dn=Q('.dr-note');if(dn)dn.textContent='Confirm fees and timings by phone.'}
 ['renderSection','renderRecords','renderLive'].forEach(n=>{const f=window[n];if(typeof f==='function')window[n]=function(){const v=f.apply(this,arguments);try{clean()}catch(e){}return v}});
 try{clean()}catch(e){}
})();

/* v6.7: new departments (Diagnosis & Treatment, X-Rays), and a guard so closing a report never jumps to another tab */
(function v67(){
 if(window.__v67)return;window.__v67=1;
 try{
  if(!SEC.some(s=>s[0]==='dt'))SEC.unshift(['dt','Diagnosis & Treatment']);
  if(!SEC.some(s=>s[0]==='xr'))SEC.splice(Math.max(0,SEC.findIndex(s=>s[0]==='eye')),0,['xr','X-Rays']);
  if(!CATS.some(c=>c[0]==='dt'))CATS.unshift(['dt','\u{1FA7A}','Diagnosis & Treatment','']);
  if(!CATS.some(c=>c[0]==='xr'))CATS.splice(Math.max(0,CATS.findIndex(c=>c[0]==='eye')),0,['xr','\u{1F9B4}','X-Rays','']);
  AR_KNOWN.dt=['\u{1FA7A}','Diagnosis & Treatment'];if(!AR_FIX.includes('dt'))AR_FIX.unshift('dt');
 }catch(e){console.error(e)}
 /* papers kept in "Other Papers" that are clearly an X-ray or a diagnosis/treatment paper show in those departments */
 const sc0=window.sc;
 window.sc=function(r){const k=sc0(r);if(k!=='scan')return k;const t=(r.title||'')+' '+(r.name||'');
  if(/x-?\s?ray|radiograph|bone age/i.test(t))return 'xr';
  if(/diagnos|treatment|radiotherap|radiation therapy|chemo/i.test(t))return 'dt';
  return k};
 /* closing a report / pop-up must stay on the same tab: ignore a stray "back" that arrives right after a close */
 let ovT=0;
 ['closeRec','closeDoc','closeSOS','closeAnFull'].forEach(n=>{const f=window[n];if(typeof f==='function')window[n]=function(){ovT=Date.now();return f.apply(this,arguments)}});
 const gb=window.goBack;if(typeof gb==='function')window.goBack=function(){if(Date.now()-ovT<1500)return;return gb.apply(this,arguments)};
 try{renderRecords();arRender()}catch(e){console.error(e)}
})();
