/* MyHealth app - script part 12: v6.6 compact screens: no instruction lines, short button names, light flat buttons (css/light.css). Loaded after app-11.js */
(function v66(){
 if(window.__v66)return;window.__v66=1;
 const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
 if(!Q('#lightCss')){const l=document.createElement('link');l.id='lightCss';l.rel='stylesheet';l.href='css/light.css?v=66';document.head.appendChild(l)}
 const INS=/^(Scan or upload any paper|Choose which clinical|One row for every report|Everything you scan|Choose what she takes|AI looks up public web pages)/i;
 function clean(){
  const an=Q('#analysis');
  if(an){const b=an.querySelector('.card > h2 .badge');if(b)b.style.display='none';const p=an.querySelector('.card > p');if(p)p.style.display='none';
   const lab=(s,t)=>{const x=an.querySelector(s);if(x)x.textContent=t};
   lab('[onclick*="upReread"]','\ud83d\udd04 Capture headings');lab('[onclick*="openAnFull"]','\u26f6 Full screen');lab('[onclick*="aiExplain"]','\ud83e\udd16 Explain with Gemini')}
  QA('#recHome p.mu,#analysis p.mu,#recCat p.mu,#allrec p.mu,#care p.mu').forEach(p=>{if(INS.test((p.textContent||'').trim()))p.style.display='none'});
  const dn=Q('.dr-note');if(dn)dn.textContent='Confirm fees and timings by phone.'}
 ['renderSection','renderRecords','renderLive'].forEach(n=>{const f=window[n];if(typeof f==='function')window[n]=function(){const v=f.apply(this,arguments);try{clean()}catch(e){}return v}});
 try{clean()}catch(e){}
})();
