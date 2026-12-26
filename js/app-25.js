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
