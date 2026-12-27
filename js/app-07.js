/* MyHealth app - script part 7 of 8 (loaded in order by index.html) */
/* Emergency Card follows the newest reports (manual edits win) */
const CF=[['blood','Blood group','b'],['weight','Weight (kg)','w'],['allergies','Allergies','a'],['hid','Hospital ID','m'],['dx','Diagnosis','d']];let cardSrc={};
var cardTr={};
function cardFromRecs(){const L=[...R,...(window.__noHomeVit?[]:[SV])].sort(byTrust);let ch=false;cardSrc={};cardTr={};
 CF.forEach(([f,,k])=>{const wdOf=q=>k==='w'?(X(q).e.wd||''):'',eff=q=>wdOf(q)||q.date||'',tr=q=>wdOf(q)?1:dTrust(q),r=L.filter(q=>{const e=X(q).e;return e&&e[k]}).sort((a,b)=>(tr(b)-tr(a))||eff(b).localeCompare(eff(a)))[0],v=(card.man&&card.man[f])||(r?X(r).e[k]:'');if(r){cardSrc[f]=eff(r);cardTr[f]=tr(r)}if(v&&card[f]!==v){card[f]=v;ch=true}});
 if(ch){snap();if(cfg.url&&cfg.pin&&sync.s==='ok')pc()}return ch}
function renderSosLive(){const e=$('#sosLive');if(!e)return;const ms=medList().filter(m=>m.act);
 e.innerHTML=CF.map(([f,l])=>{const v=card[f],m=card.man&&card.man[f];return '<div class="lrow"><b>'+esc(l)+':</b> '+(v?esc(v):'<span class="mu">not in reports yet</span>')+(m?' <span class="mu">(edited by you)</span>':cardSrc[f]?' <span class="mu">· report '+esc(fd(cardSrc[f]))+(cardTr[f]?'':' (date not confirmed)')+'</span>':'')+' <a class="doc-link" onclick="editCardField(\''+f+'\')">✎</a></div>'}).join('')
 +'<div class="lrow"><b>Current medicines:</b> <a class="doc-link" onclick="closeSOS();navigateTo(\'records\');openCat(\'rx\')">✎ choose</a>'+(ms.length?'<br>'+ms.map(i=>'• '+esc([i.n,i.d].filter(Boolean).join(' – '))).join('<br>'):' <span class="mu">none chosen yet</span>')+'</div>'
 +'<div class="lrow"><button class="btn-3d btn-white" style="padding:5px 10px;font-size:.8rem" onclick="cardUpdateBtn()">🔄 Update from reports</button></div>'}
function editCardField(f){const c=CF.find(q=>q[0]===f),v=prompt(c[1]+' (leave empty to follow the reports again)',card[f]||'');if(v===null)return;card.man=card.man||{};const t=v.trim();if(t)card.man[f]=t;else{delete card.man[f];card[f]=''}cardFromRecs();snap();pc();renderSosLive();fillSosQr()}
function cardUpdateBtn(){cardFromRecs();renderSosLive();fillSosQr();toast('Emergency card checked against '+R.length+' reports')}

const dispTitle=r=>{const x=X(r);if(sc(r)==='rx')return 'Prescription';return String(x.h||r.title||'').trim()||String(r.name||'').replace(/\.[^.]+$/,'').trim()||(sn(sc(r))+' – '+fd(r.date))};
var autoTried=new Set(),autoT=null;
function autoHeads(){if(upRun||!cfg.url||!cfg.pin||!hasKey()||cfg.auto===false||sync.s!=='ok'||navigator.onLine===false)return;
 const L=R.filter(r=>((!X(r).h&&!X(r).ha)||sc(r)==='lab'&&!X(r).t&&!X(r).tq)&&!autoTried.has(r.id)).slice(0,5);if(!L.length)return;
 L.forEach(r=>autoTried.add(r.id));upItems=L.map(r=>({rr:r.id,name:dispTitle(r),st:'wait',msg:''}));upRunner()}
function liveRefresh(){clearTimeout(autoT);autoT=setTimeout(autoHeads,2500);try{foot();cardFromRecs();renderLive();renderSosLive();const a=$('#anCount');if(a)a.textContent=R.length;if($('#sosModal').classList.contains('open'))fillSosQr()}catch(e){console.error(e)}}
document.addEventListener('visibilitychange',async()=>{if(document.visibilityState==='visible'&&!upRun&&cfg.url&&cfg.pin&&Date.now()-(upT1||0)>20000){await load();renderUploads()}});

/* ===== v3.6: phone back button = one screen back. The app closes only from Home (press back twice) ===== */
var histDepth=0,navIgnore=0,atBase=false,baseT=null,navReady=false,guarded=false,capOn=false,lastBack=0;
function menuOpen(){const p=document.getElementById('menuPanel');return !!(p&&p.classList.contains('open'))}
function navLayers(){let n=0;['sosModal','docModal','recModal','anFull'].forEach(i=>{const e=document.getElementById(i);if(e&&e.classList.contains('open'))n++});if(menuOpen())n++;if(navHistory[navIndex]==='records'&&(upCat||allView))n++;return n+Math.max(0,navIndex)}
function syncHist(){if(!navReady)return;
 if(!guarded){guarded=true;history.pushState({g:1},'')}
 if(atBase){history.pushState({g:1},'');atBase=false;clearTimeout(baseT)}
 const t=navLayers();
 if(t>histDepth){for(let i=histDepth;i<t;i++)history.pushState({d:i+1},'');histDepth=t}
 else if(t<histDepth){navIgnore++;history.go(-(histDepth-t));histDepth=t}}
function navBack(){if(menuOpen()){closeMenu();return}
 const m=['recModal','docModal','sosModal','anFull'].find(i=>document.getElementById(i).classList.contains('open'));
 if(m){({recModal:closeRec,docModal:closeDoc,sosModal:closeSOS,anFull:closeAnFull})[m]();return}
 if(navHistory[navIndex]==='records'&&(upCat||allView)){closeCat();return}
 if(navIndex>0)goBack()}
addEventListener('popstate',()=>{if(!navReady)return;if(navIgnore>0){navIgnore--;return}
 if(histDepth>0){histDepth--;navBack();syncHist();return}
 atBase=true;toast('Press back again to exit');clearTimeout(baseT);baseT=setTimeout(()=>{if(atBase){history.pushState({g:1},'');atBase=false}},2200)});
/* Phone back button, two layers that never fight each other:
   1) Browser history (always on): if the app does nothing special, Android walks back through the history entries pushed above.
   2) Android plugin listener (when found): handles the press itself, then syncHist() tidies the history entries. */
var backMode='browser history',APPV='v6.27',APPD='27-12-2026'; /* BUMP APPV + APPD ON EVERY CHANGE */
function histInit(){try{history.replaceState({b:1},'');navReady=true;document.addEventListener('click',()=>{if(navReady&&!guarded){guarded=true;history.pushState({g:1},'')}},true)}catch(e){}}
/* ===== Analysis full-screen popup, landscape ===== */
var anCur='mri',anFlipped=false;
function anTitle(t){const b=document.querySelector('.analysis-selector button[onclick*="\''+t+'\'"]');return b?b.textContent.replace(/\s+/g,' ').trim():'Analysis'}
function openAnFull(t){t=t||anCur;const p=document.getElementById('panel-'+t);if(!p)return;anCur=t;const c=p.cloneNode(true);c.removeAttribute('id');c.className='anf-inner';c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
 document.getElementById('anfTitle').textContent=anTitle(t);const bd=document.getElementById('anfBody');bd.innerHTML='';bd.appendChild(c);bd.scrollTop=0;bd.scrollLeft=0;
 document.getElementById('anFull').classList.add('open');try{const o=screen.orientation;if(o&&o.lock)o.lock('landscape').catch(()=>{})}catch(e){}anFit();setTimeout(anFit,300);syncHist()}
function anFit(){const f=document.getElementById('anFull');if(!f||!f.classList.contains('open'))return;const land=innerWidth>innerHeight;f.classList.toggle('rot',!land&&!anFlipped);f.classList.toggle('rot2',!land&&anFlipped)}
function anfFlip(){anFlipped=!anFlipped;anFit()}
function closeAnFull(){const f=document.getElementById('anFull');if(!f||!f.classList.contains('open'))return;f.classList.remove('open','rot','rot2');document.getElementById('anfBody').innerHTML='';try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}syncHist()}
addEventListener('resize',anFit);addEventListener('orientationchange',()=>setTimeout(anFit,200));
function exitApp(){try{const A=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(A&&A.exitApp){A.exitApp();return}}catch(e){}try{navigator.app&&navigator.app.exitApp&&navigator.app.exitApp()}catch(e){}}
/* The Android app asks this on every back press: 'handled' = I went back / showed the hint, 'exit' = close the app (second press on Home) */
window.__appBack=function(src){if(src==='native')backMode='native hook';if(navLayers()>0){navBack();return 'handled'}if(Date.now()-lastBack<2200)return 'exit';lastBack=Date.now();toast('Press back again to exit');return 'handled'};
var lastCall=0;
function androidBack(){const n=Date.now();if(n-lastCall<150)return;lastCall=n;if(window.__appBack()==='exit')exitApp()}
try{const C=window.Capacitor;let A=C&&C.Plugins&&C.Plugins.App;if(!A&&C&&typeof C.registerPlugin==='function')A=C.registerPlugin('App');
 if(A&&typeof A.addListener==='function')Promise.resolve(A.addListener('backButton',androidBack)).then(()=>{backMode='Android plugin'}).catch(()=>{});
 else if(C&&typeof C.addListener==='function'){C.addListener('App','backButton',androidBack);backMode='Android plugin'}
 else if(C&&typeof C.nativeCallback==='function'){C.nativeCallback('App','addListener',{eventName:'backButton'},androidBack);backMode='Android plugin'}}catch(e){}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

  try{renderSection('home')}catch(e){try{__errs.push('init: '+e.message)}catch(_){}}
  histInit();
  {const f=document.getElementById('ftTxt');if(f)f.innerHTML='App '+APPV+' · by <b>Haseeb Mirza</b> · <a href="tel:+971507256801">+971507256801</a>'}
/* v5.2: All Records tab, dropdowns, bottom bar, menu button, soft colours and update notices live in js/app-08.js (loaded after every other script has run) */
(function(){
 /* v6.8: styles and layers are all requested at once (in order), then the page is shown - no flash of the old screen */
 [['fixCss','fixes'],['sampleCss','sample'],['lightCss','light']].forEach(([id,n])=>{if(!document.getElementById(id)){const l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href='css/'+n+'.css?v=68';document.head.appendChild(l)}});
 const show=()=>document.documentElement.classList.add('mh-ready'),L=['app-08','app-09','app-10','app-11','app-12','app-13','app-14','app-15','app-16','app-17','app-18','app-19','app-20','app-21','app-22','app-23','app-24','app-25','app-26','app-27'];
 L.forEach((f,i)=>{const s=document.createElement('script');s.src='js/'+f+'.js?v=627';s.async=false;if(i===L.length-1){s.onload=show;s.onerror=show}document.body.appendChild(s)});
 setTimeout(show,2500);
})();
