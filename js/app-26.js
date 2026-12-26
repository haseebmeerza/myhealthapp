/* v6.25: simple clear buttons - flat icon tiles (no gradient, no glow) and one light shadow on the button bars. Loaded after app-25.js */
(function(){
if(window.__v624)return;window.__v624=1;
const C=[['#fde4ea','#e8849b'],['#e0edff','#6f9fe8'],['#ddf5e8','#4fb583'],['#eee5ff','#9d7ad9'],['#dbf3f5','#46aab5']];
const rows='html body .dept-row,html body #record .rbtn,html body .bottom-nav button[data-tab]';
const tiles='html body .dept-row .dept-icon,html body #record .rbtn .ri,html body .bottom-nav button[data-tab] .i';
let css=rows+'{box-shadow:0 2px 4px rgba(15,60,40,.16) !important}'
+tiles+'{display:inline-flex !important;align-items:center;justify-content:center;flex:0 0 auto;border-radius:10px !important;border:1.5px solid !important;box-shadow:none !important;text-shadow:none !important;filter:none !important;opacity:1 !important}'
+'html body .dept-row .dept-icon,html body #record .rbtn .ri{width:44px !important;height:44px !important;font-size:22px !important}'
+'html body .bottom-nav button[data-tab] .i{width:34px;height:28px;margin:0 auto 2px}';
C.forEach(([bg,line],i)=>{const n=':nth-of-type(5n+'+(i+1)+')';
 css+='html body .dept-row'+n+' .dept-icon,html body #record .rbtn'+n+' .ri,html body .bottom-nav button[data-tab]'+n+' .i{background:'+bg+' !important;border-color:'+line+' !important}'});
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
})();
