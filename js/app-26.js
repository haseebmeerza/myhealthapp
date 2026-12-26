/* v6.24: raised buttons (soft shadow) and coloured tiles behind the same icons. Loaded after app-25.js */
(function(){
if(window.__v624)return;window.__v624=1;
const C=[['#ffd1dc','#f48ba6'],['#cfe3ff','#78aef5'],['#c9f2dc','#62cc98'],['#e6d6ff','#ae8bee'],['#c5f0f2','#58c3cc']];
const sh='0 1px 2px rgba(15,60,40,.14),0 5px 12px rgba(15,60,40,.16)';
let css='html body .dept-row,html body #record .rbtn,html body .bottom-nav button[data-tab]{box-shadow:'+sh+' !important}'
+'html body .dept-row:active,html body #record .rbtn:active,html body .bottom-nav button[data-tab]:active{transform:translateY(1px);box-shadow:0 1px 3px rgba(15,60,40,.2) !important}'
+'html body .bottom-nav{box-shadow:0 -5px 16px rgba(15,60,40,.18) !important}'
+'html body .dept-row .dept-icon,html body #record .rbtn .ri,html body .bottom-nav button[data-tab] .i{display:inline-flex !important;align-items:center;justify-content:center;flex:0 0 auto;border-radius:11px !important;border:1px solid rgba(255,255,255,.85) !important;box-shadow:inset 0 2px 3px rgba(255,255,255,.75),inset 0 -2px 4px rgba(0,0,0,.1),0 2px 5px rgba(15,60,40,.2) !important}'
+'html body .dept-row .dept-icon,html body #record .rbtn .ri{width:2.8rem !important;height:2.8rem !important}'
+'html body .bottom-nav button[data-tab] .i{width:2.1rem;height:1.9rem;margin:0 auto 2px}';
C.forEach(([a,b],i)=>{const n=':nth-of-type(5n+'+(i+1)+')',bg='{background:linear-gradient(145deg,'+a+','+b+') !important}';
 css+='html body .dept-row'+n+' .dept-icon,html body #record .rbtn'+n+' .ri,html body .bottom-nav button[data-tab]'+n+' .i'+bg});
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
})();
