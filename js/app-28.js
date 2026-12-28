/* v6.29: third backup AI (Z.ai, free) and "Test all AI keys". Order: Gemini, OpenRouter, Groq, Z.ai. Loaded by app-23.js after app-27.js */
(function(){
if(window.__v629)return;window.__v629=1;
const Q=s=>document.querySelector(s);
window.APPV='v6.29';window.APPD='28-12-2026';const ft=Q('#ftTxt');if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.29');
const P={or:['OpenRouter','https://openrouter.ai/api/v1/chat/completions','openrouter/free',()=>cfg.ork],
 gr:['Groq','https://api.groq.com/openai/v1/chat/completions','qwen/qwen3.8-27b',()=>cfg.grk],
 z:['Z.ai','https://api.z.ai/api/paas/v4/chat/completions','glm-4.6v-flash',()=>cfg.zk]};
async function send(url,key,body){const c=new AbortController(),t=setTimeout(()=>c.abort(),45000);
 try{const r=await fetch(url,{method:'POST',signal:c.signal,headers:{'content-type':'application/json',authorization:'Bearer '+key},body:JSON.stringify(body)}),j=await r.json();
  const x=String((j.choices&&j.choices[0]&&j.choices[0].message.content)||'').replace(/<think>[\s\S]*?<\/think>/g,'').trim();
  if(!x)throw new Error((j.error&&j.error.message)||'empty answer ('+r.status+')');return x}finally{clearTimeout(t)}}
async function content(parts){const c=[];
 for(const p of parts){if(p.text){c.push({type:'text',text:p.text});continue}
  const d=p.inline_data,add=u=>c.push({type:'image_url',image_url:{url:u}});
  if(d.mime_type!=='application/pdf'){add('data:'+d.mime_type+';base64,'+d.data);continue}
  const lib=await loadPdfJs(),doc=await lib.getDocument({data:Uint8Array.from(atob(d.data),x=>x.charCodeAt(0))}).promise;
  if(doc.numPages>4)throw new Error('reads PDFs up to 4 pages only');
  for(let n=1;n<=doc.numPages;n++){const g=await doc.getPage(n),v=g.getViewport({scale:1200/g.getViewport({scale:1}).width}),cv=document.createElement('canvas');cv.width=v.width;cv.height=v.height;await g.render({canvasContext:cv.getContext('2d'),viewport:v}).promise;add(cv.toDataURL('image/jpeg',.8))}}
 return c}
const prev=window.gem;
window.gem=async function(parts,gc,tools){
 try{return await prev(parts,gc,tools)}
 catch(e){if(!cfg.zk||tools)throw e;
  try{return{text:await send(P.z[1],cfg.zk,{model:P.z[2],temperature:.1,max_tokens:Math.min((gc&&gc.maxOutputTokens)||4096,4096),thinking:{type:'disabled'},messages:[{role:'user',content:await content(parts)}]}),model:'z.ai'}}
  catch(x){throw new Error(e.message+' · Z.ai backup: '+x.message)}}};
/* key is shared with other phones, like the other keys */
const pull=()=>{if(!cfg.zk&&card&&card._z){cfg.zk=card._z;sv()}};pull();
const ld=window.load;window.load=async function(){await ld();pull()};
const why=e=>/failed to fetch|networkerror/i.test(e.message)?'could not connect (internet, or blocked by the provider)':e.name==='AbortError'?'no answer in 45 seconds':e.message.slice(0,140);
async function test(out){
 const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,64);x.fillStyle='#000';x.font='28px sans-serif';x.fillText('OK',10,42);
 const url=cv.toDataURL('image/jpeg'),ask='What word is in the picture? Reply with that word only.';
 const jobs=[['Gemini',cfg.key,async()=>{const r=await fetch(GAPI+'models/'+(await gList())[0]+':generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':cfg.key},body:JSON.stringify({contents:[{role:'user',parts:[{text:ask},{inline_data:{mime_type:'image/jpeg',data:url.split(',')[1]}}]}]})}),j=await r.json();if(j.error)throw new Error(j.error.message)}],
  ...Object.values(P).map(p=>[p[0],p[3](),()=>send(p[1],p[3](),{model:p[2],max_tokens:300,messages:[{role:'user',content:[{type:'text',text:ask},{type:'image_url',image_url:{url}}]}]})])];
 out.textContent='';
 for(const [name,key,run] of jobs){const d=document.createElement('div');d.textContent='… '+name;out.appendChild(d);
  if(!key){d.textContent='➖ '+name+': no key saved';continue}
  try{await run();d.textContent='✅ '+name+': working'}catch(e){d.textContent='❌ '+name+': '+why(e)}}}
const rs=window.renderSettings;window.renderSettings=function(){const v=rs.apply(this,arguments);try{add()}catch(e){console.error(e)}return v};
function add(){const body=Q('#setBody');if(!body||Q('#zK'))return;
 const d=document.createElement('div');d.className='card';
 d.innerHTML='<h2>🔁 AI backup 3 and test</h2><label class="f">Z.ai · <a href="https://z.ai/manage-apikey/apikey-list" target="_blank" rel="noopener">get free key</a><input type="password" id="zK" autocomplete="off"></label><div class="bar"><button type="button" class="btn-3d btn-teal" id="zS">Save Z.ai key</button><button type="button" class="btn-3d btn-white" id="aiT">Test all AI keys</button></div><div id="aiTest" style="font-weight:700;line-height:1.7"></div>';
 const box=Q('.keyBox');box?box.after(d):body.prepend(d);
 d.querySelector('#zK').value=cfg.zk||'';
 d.querySelector('#zS').onclick=()=>{cfg.zk=d.querySelector('#zK').value.trim();sv();card._z=cfg.zk;pc();toast(cfg.zk?'Z.ai key saved':'Z.ai key removed')};
 d.querySelector('#aiT').onclick=()=>test(d.querySelector('#aiTest'))}
const sb=Q('#setBody');if(sb)new MutationObserver(()=>{try{add()}catch(e){console.error(e)}}).observe(sb,{childList:true});
})();
