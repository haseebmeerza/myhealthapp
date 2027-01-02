/* v6.21: Record page order = Departments (top, capitals, own colour, total reports), Summary, Analysis, then the others. Loaded after app-22.js */
(function(){
if(window.__v621)return;window.__v621=1;
const Q=s=>document.querySelector(s);
const card=Q('#record .card');if(!card)return;
const by=go=>card.querySelector('.rbtn[onclick*="\''+go+'\'"]');
const dep=by('depts');
if(dep){dep.id='depBtn';
 dep.innerHTML='<span class="ri">📂</span><span><span class="dt">All departments reports</span><small id="depTotal"></small></span>';}
[dep,by('allrec'),by('analysis'),card.querySelector('.rbtn[data-nm="n"]'),card.querySelector('.rbtn[data-nm="r"]')]
 .forEach(b=>{if(b)card.appendChild(b)});
/* same total at the bottom of the Departments page */
const cats=Q('#recCats');let foot=null;
if(cats){foot=document.createElement('div');foot.id='depFoot';cats.after(foot)}
function total(){const t='Total reports: '+(typeof R!=='undefined'?R.length:0),a=Q('#depTotal');
 if(a&&a.textContent!==t)a.textContent=t;if(foot)foot.textContent=t}
['renderRecords','renderLive','renderSection'].forEach(n=>{const f=window[n];if(typeof f==='function')window[n]=function(){const v=f.apply(this,arguments);try{total()}catch(e){console.error(e)}return v}});
const st=document.createElement('style');
st.textContent='#record #depBtn{background:#14532d !important;border-color:#14532d !important;color:#fff !important}'
+'#record #depBtn .dt{display:block;text-transform:uppercase;color:#fff !important}#record #depBtn small{display:block;color:#d1fae5 !important;font-weight:700}'
+'#depFoot{margin:10px 0;padding:11px;border-radius:9px;background:#14532d;color:#fff;text-align:center;font-weight:800;text-transform:uppercase}';
document.head.appendChild(st);
total();
})();
/* v6.28 layer: loaded after every other script */
(function(){const go=()=>['app-27.js?v=628','app-28.js?v=629','app-29.js?v=630','app-30.js?v=631','app-31.js?v=633','app-32.js?v=634','app-33.js?v=635','app-34.js?v=636','app-35.js?v=637','app-36.js?v=638'].forEach(f=>{const s=document.createElement('script');s.src='js/'+f;s.async=false;document.body.appendChild(s)});document.readyState==='complete'?go():addEventListener('load',go)})();
