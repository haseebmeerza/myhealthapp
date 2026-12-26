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
