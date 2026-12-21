/* v6.17: Search shows Search only, SOS "Mobile" labels, second backup AI (Groq). Loaded after app-18.js */
(function(){
if(window.__v617)return;window.__v617=1;
/* 1. Analysis stays under Record. The copy on Search is kept in app-18.js: set true to show it again */
const SHOW_SEARCH_ANALYSIS=false;
if(!SHOW_SEARCH_ANALYSIS){const s=document.createElement('style');s.textContent='#srch .an-top{display:none !important}';document.head.appendChild(s)}
/* 2. SOS contacts */
document.querySelectorAll('#sc2 a.crow span').forEach(e=>{if(/^Mother/.test(e.textContent))e.textContent='Mobile'});
/* 3. AI chain: Gemini, then OpenRouter (app-18), then Groq */
let model='';
async function pick(){if(model)return model;
 try{const j=await(await fetch('https://api.groq.com/openai/v1/models',{headers:{authorization:'Bearer '+cfg.grk}})).json();
  model=(j.data||[]).map(m=>m.id).filter(n=>/^qwen\/qwen3\.[6-9]/.test(n)).sort().pop()||''}catch(e){}
 return model||'qwen/qwen3.8-27b'}
async function groq(parts,gc){
 const c=[];let n=0;
 const add=u=>{if(++n>3)throw new Error('Groq reads up to 3 pages only');c.push({type:'image_url',image_url:{url:u}})};
 for(const p of parts){
  if(p.text){c.push({type:'text',text:p.text});continue}
  const d=p.inline_data;
  if(d.mime_type!=='application/pdf'){add('data:'+d.mime_type+';base64,'+d.data);continue}
  const lib=await loadPdfJs(),doc=await lib.getDocument({data:Uint8Array.from(atob(d.data),x=>x.charCodeAt(0))}).promise;
  if(doc.numPages>3)throw new Error('Groq reads PDFs up to 3 pages only');
  for(let i=1;i<=doc.numPages;i++){const g=await doc.getPage(i),v=g.getViewport({scale:1200/g.getViewport({scale:1}).width}),cv=document.createElement('canvas');cv.width=v.width;cv.height=v.height;await g.render({canvasContext:cv.getContext('2d'),viewport:v}).promise;add(cv.toDataURL('image/jpeg',.8))}
 }
 const body={model:await pick(),temperature:.1,max_completion_tokens:Math.min(gc.maxOutputTokens||4096,4096),messages:[{role:'user',content:c}]};
 const send=b=>fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+cfg.grk},body:JSON.stringify(b)});
 let r=await send({...body,reasoning_effort:'none'});if(r.status===400)r=await send(body);
 const j=await r.json(),t=String((j.choices&&j.choices[0]&&j.choices[0].message.content)||'').replace(/<think>[\s\S]*?<\/think>/g,'').trim();
 if(!t)throw new Error((j.error&&j.error.message)||'empty answer');
 return{text:t,model:'groq'}}
const first=window.gem;
window.gem=async function(parts,gc,tools){
 try{return await first(parts,gc,tools)}
 catch(e){if(!cfg.grk||tools)throw e;
  try{return await groq(parts,gc||{})}catch(x){throw new Error(e.message+' · Groq backup: '+x.message)}}};
/* key box in Settings, shared with other phones like the other keys */
const pull=()=>{if(!cfg.grk&&card&&card._g){cfg.grk=card._g;sv()}};pull();
const ld=window.load;window.load=async function(){await ld();pull()};
const rs=window.renderSettings;window.renderSettings=function(){rs();const f=document.querySelector('#setBody .card');if(!f)return;
 f.insertAdjacentHTML('afterend','<div class="card"><h2>Backup AI 1: Groq (free)</h2><p class="mu">Used automatically when Gemini is not available. Get a key at <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a></p><input type="password" id="grK" placeholder="gsk_…" autocomplete="off" style="width:100%"><div class="bar"><button class="btn-3d btn-teal" id="grS">Save Groq key</button></div></div>');
 const i=document.querySelector('#grK');i.value=cfg.grk||'';
 document.querySelector('#grS').onclick=()=>{cfg.grk=i.value.trim();sv();card._g=cfg.grk;pc();toast(cfg.grk?'Groq backup saved':'Groq backup removed')}};
})();
