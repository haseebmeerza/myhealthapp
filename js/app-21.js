/* v6.19: Normal ranges and Research are two separate Record buttons, topic lists look like the Departments page, bigger bolder text. Loaded after app-20.js */
(function(){
if(window.__v619)return;window.__v619=1;
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
const KEYS={n:['growth','bp','thyroid','cortisol','sodium','gh','puberty','sugar','bone','labs'],r:['mri','weight','eyes','brain','latest','homeo']};
const SUB={growth:'Height, weight and BMI vs her age',bp:'Blood pressure limits for teens',thyroid:'TSH and Free T4',cortisol:'Adrenal hormone and sick-day care',sodium:'Sodium, thirst and diabetes insipidus',gh:'IGF-1 and growth hormone',puberty:'Puberty hormones and periods',sugar:'Sugar, cholesterol and liver',bone:'Calcium and vitamin D',labs:'All her lab tests vs normal',
 mri:'Recurrence, scans and new drugs',weight:'Hypothalamic obesity and new treatment',eyes:'Vision checks',brain:'Sleep, memory and school',latest:'Newest studies 2025–2026',homeo:'What homeopathy can and cannot give'};
/* Record: two separate buttons instead of one */
QA('#record .rbtn[data-nr]').forEach(b=>b.remove());
const rc=Q('#record .card');
if(rc&&!Q('#record .rbtn[data-nm]'))rc.insertAdjacentHTML('beforeend',
 '<button class="rbtn" data-nm="n" onclick="__nMode=\'n\';navigateTo(\'norms\')"><span class="ri">📏</span><span>Normal ranges<small>Her values vs normal for her age</small></span></button>'
+'<button class="rbtn" data-nm="r" onclick="__nMode=\'r\';navigateTo(\'norms\')"><span class="ri">🔬</span><span>Research<small>Latest studies, new treatments, homeopathy</small></span></button>');
/* topic list in the Departments style */
function tidy(){const s=Q('#norms'),g=s&&s.querySelector('.ncats');if(!g)return;
 const m=window.__nMode==='r'?'r':'n',by={};
 [...g.children].forEach(b=>{const k=(b.getAttribute('onclick').match(/'(.*)'/)||[])[1];if(k)by[k]=b});
 const rows=KEYS[m].filter(k=>by[k]).map(k=>{const b=by[k];
  return '<div class="dept-row" onclick="'+b.getAttribute('onclick')+'"><div class="dept-left"><div class="dept-icon">'+b.children[0].textContent+'</div><div class="dept-info"><strong>'+b.children[1].textContent+'</strong><small>'+(SUB[k]||'')+'</small></div></div><div class="dept-right"><span class="dept-chev">›</span></div></div>'}).join('');
 const h=s.querySelector('h2');if(h)h.textContent=m==='r'?'Research':'Normal ranges';
 g.outerHTML='<div class="dept-list">'+rows+'</div>'}
const rs=window.renderSection;
window.renderSection=function(id){const v=rs.apply(this,arguments);if(id==='norms')tidy();return v};
const nc=window.__nCat;
window.__nCat=function(k){nc(k);if(!k)tidy()};
/* bigger, bolder text */
const st=document.createElement('style');
st.textContent='#norms h2{font-size:1.15rem}#norms li{font-size:1rem;font-weight:500;color:#0f172a;line-height:1.45}#norms .nb{font-size:.9rem;font-weight:600;color:#334155}#norms td,#norms th{font-size:.95rem}#norms td small,#norms .nt{font-size:.84rem;font-weight:600;color:#475569}#norms .nh{font-size:1.05rem}#norms .tag{font-size:.8rem}#norms .hm{font-size:1rem}#norms .dept-info strong{font-size:1.05rem}#norms .dept-info small{font-size:.86rem;font-weight:600;color:#475569}#norms .dept-icon{font-size:1.4rem}#record .rbtn small{font-size:.86rem;font-weight:600}';
document.head.appendChild(st);
})();
