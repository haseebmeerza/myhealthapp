/* v6.30: AI keys stay in the Apps Script; this phone keeps only a marker. Does nothing until the new script is deployed. */
(function(){
if(window.__v630)return;window.__v630=1;
const MARK='stored-safely-in-your-script',KEYS=['key','grk','ork','zk'],mark=k=>k==='key'?'AIza-'+MARK:MARK,isMark=v=>String(v||'').includes(MARK);
const AIURL=/^https:\/\/(generativelanguage\.googleapis\.com|api\.groq\.com|openrouter\.ai|api\.z\.ai)\//;
const net=window.fetch.bind(window);
window.fetch=async function(u,o){
 const nameOf=/googleapis/.test(u)?'key':/groq/.test(u)?'grk':/openrouter/.test(u)?'ork':'zk';
 if(typeof u!=='string'||!AIURL.test(u)||!isMark(cfg[nameOf]))return net(u,o);
 const r=await net(cfg.url,{method:'POST',signal:o&&o.signal,body:JSON.stringify({a:'ai',pin:cfg.pin,url:u,method:(o&&o.method)||'GET',body:o&&o.body})});
 const j=await r.json();
 if(j.error)throw new Error(j.error);
 return new Response(j.body,{status:j.status,headers:{'content-type':'application/json'}})};
let has=null,busy=false;const held={};
async function sync_(){
 if(busy||!cfg.url||!cfg.pin||navigator.onLine===false)return;
 const fresh=KEYS.filter(k=>cfg[k]&&!isMark(cfg[k])),gone=KEYS.filter(k=>held[k]&&!cfg[k]);
 if(has&&!fresh.length&&!gone.length)return;
 busy=true;
 try{
  if(!has)has=(await api({a:'keys'})).has;
  const set={};
  fresh.forEach(k=>{if(cfg.keysMoved||!has[k])set[k]=cfg[k]});
  gone.forEach(k=>set[k]='');
  if(Object.keys(set).length)has=(await api({a:'keys',set})).has;
  KEYS.forEach(k=>{cfg[k]=has[k]?mark(k):'';held[k]=has[k]});
  cfg.keysMoved=1;sv();
  if(typeof card==='object'&&card)['_k','_g','_o','_z'].forEach(f=>delete card[f]);
 }catch(e){has=null;clearInterval(timer);timer=setInterval(sync_,60000)} /* old script or offline */
 busy=false}
let timer=setInterval(sync_,3000);sync_();
window.APPV='v6.30';window.APPD='30-12-2026';
const ft=document.querySelector('#ftTxt');if(ft)ft.innerHTML=ft.innerHTML.replace(/v6\.\d+/,'v6.30');
})();
