/* v6.27: 5 blue shortcut tabs with scale and fade at the top of Home. Loaded after app-26.js */
(function(){
if(window.__v627)return;window.__v627=1;
const home=document.getElementById('recHome');if(!home)return;
const TABS=[['allrec','Reports'],['analysis','Analysis'],['depts','Depts'],['n','Normal'],['r','Research']];
const bar=document.createElement('div');bar.id='homeTabs';
TABS.forEach(([go,name])=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.dataset.go=go;bar.appendChild(b)});
home.prepend(bar);
let timer=0;
function reset(){clearTimeout(timer);timer=0;bar.classList.remove('has-active');[...bar.children].forEach(b=>b.classList.remove('active'))}
function open(go){if(go==='n'||go==='r'){window.__nMode=go;go='norms'}window.navigateTo(go)}
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||timer)return;
 bar.classList.add('has-active');b.classList.add('active');
 const still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 /* short wait so the scale and fade can be seen before the page opens */
 timer=setTimeout(()=>{reset();if(home.offsetParent)open(b.dataset.go)},still?0:260)});
const st=document.createElement('style');
st.textContent='#homeTabs{display:flex;gap:6px;width:100%;margin:0 0 12px}'
+'#homeTabs button{flex:1;min-width:0;margin:0;padding:12px 2px !important;border:0 !important;border-radius:10px !important;background:#2563eb !important;color:#fff !important;font:700 13px system-ui,-apple-system,sans-serif !important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .25s cubic-bezier(.25,1,.5,1),opacity .25s ease,box-shadow .25s ease}'
+'#homeTabs.has-active button{opacity:.4;transform:scale(.96)}'
+'#homeTabs.has-active button.active{opacity:1;transform:scale(1.08);box-shadow:0 6px 16px rgba(37,99,235,.3) !important}'
+'@media (max-width:389px){#homeTabs{gap:4px}#homeTabs button{font-size:12px !important}}@media (max-width:339px){#homeTabs button{font-size:10.5px !important;letter-spacing:-.2px}}'
+'@media (min-width:480px){#homeTabs{gap:10px}#homeTabs button{font-size:15px !important;padding:14px 10px !important}}'
+'@media (prefers-reduced-motion:reduce){#homeTabs button{transition:none}}';
document.head.appendChild(st);
})();
