/* v6.23: Settings tidy - backup AI keys in one closed box, phone setup closed, record count not repeated. Loaded after app-24.js */
(function(){
if(window.__v623)return;window.__v623=1;
const Q=s=>document.querySelector(s);
const fold=(title,cls)=>{const d=document.createElement('details');d.className='card '+cls;d.innerHTML='<summary style="font-weight:800;cursor:pointer">'+title+'</summary>';return d};
function tidy(){
 const g=Q('#grK'),o=Q('#orK');
 if(g&&o&&!Q('.keyBox')){
  const gc=g.closest('.card'),oc=o.closest('.card');
  const box=fold('🔑 Backup AI keys ('+[cfg.grk,cfg.ork].filter(Boolean).length+' of 2 saved)','keyBox');
  [['Groq',g,'https://console.groq.com/keys'],['OpenRouter',o,'https://openrouter.ai/keys']].forEach(([n,i,u])=>{
   const l=document.createElement('label');l.className='f';l.innerHTML=n+' · <a href="'+u+'" target="_blank" rel="noopener">get free key</a>';l.appendChild(i);box.appendChild(l)});
  const b=document.createElement('button');b.className='btn-3d btn-teal';b.textContent='Save keys';
  b.onclick=()=>{cfg.grk=g.value.trim();cfg.ork=o.value.trim();sv();card._g=cfg.grk;card._o=cfg.ork;pc();toast('Backup keys saved');box.querySelector('summary').textContent='🔑 Backup AI keys ('+[cfg.grk,cfg.ork].filter(Boolean).length+' of 2 saved)'};
  box.appendChild(b);gc.before(box);gc.remove();oc.remove()}
 const s=Q('#s_code');
 if(s&&!Q('.phoneBox')){const c=s.closest('.card'),box=fold('📱 Set up another phone','phoneBox');
  const h=c.querySelector('h2');if(h)h.remove();while(c.firstChild)box.appendChild(c.firstChild);c.replaceWith(box)}
 const body=Q('#setBody');if(!body)return;
 const w=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let t;
 while((t=w.nextNode()))if(/Connected · \d+ records · /.test(t.nodeValue))t.nodeValue=t.nodeValue.replace(/· \d+ records /,'')}
const rs=window.renderSettings;window.renderSettings=function(){const v=rs.apply(this,arguments);try{tidy()}catch(e){console.error(e)}return v};
const body=Q('#setBody');if(body)new MutationObserver(()=>{try{tidy()}catch(e){console.error(e)}}).observe(body,{childList:true,subtree:true});
})();
/* Bottom bar: small icons; the tapped button grows a little and turns light green, the others fade */
(function(){
if(window.__navPick)return;window.__navPick=1;
const N='html body .bottom-nav.bottom-nav.bottom-nav',B=N+' button[data-tab]';
const st=document.createElement('style');
st.textContent=B+'{background:#fff !important;color:#14532d !important;border:1px solid #cfe3d5 !important;transform:none !important;transition:transform .2s,opacity .2s}'
+B+' .i{width:26px !important;height:26px !important;border-radius:8px !important;box-shadow:inset 0 0 0 20px #15803d !important}'
+B+' .i svg{width:16px !important;height:16px !important}'
+N+'.sel button[data-tab]{opacity:.55 !important}'
+N+'.sel button[data-tab].pick{opacity:1 !important;transform:scale(1.08) !important;background:#dcfce7 !important;border-color:#16a34a !important}';
document.head.appendChild(st);
const clear=n=>{n.classList.remove('sel');n.querySelectorAll('.pick').forEach(x=>x.classList.remove('pick'))};
document.addEventListener('click',e=>{const b=e.target.closest('.bottom-nav button[data-tab]');if(!b)return;
 const n=b.closest('.bottom-nav'),on=!b.classList.contains('pick');clear(n);if(on){b.classList.add('pick');n.classList.add('sel')}},true);
/* leaving the picked page another way (back button, menu) removes the fade */
new MutationObserver(m=>m.forEach(r=>{const t=r.target;if(t.matches('.bottom-nav button[data-tab].on:not(.pick)')&&!String(r.oldValue).split(' ').includes('on')){const n=t.closest('.bottom-nav');if(n.querySelector('.pick'))clear(n)}})).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
})();
