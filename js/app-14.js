/* MyHealth app - script part 14: v6.11  Norms page: height/weight/BMI (CDC girls), blood pressure, major labs vs normal ranges for her age, and what research says on craniopharyngioma. Opened from Drs > More, or from the empty Search page. Loaded after app-13.js */
(function v611(){
 if(window.__v611)return;window.__v611=1;
 const Q=s=>document.querySelector(s),box=Q('.container')||document.body;
 if(Q('#norms'))return;
 const DOB=/^\d{4}-\d\d-\d\d$/.test((window.cfg&&cfg.dob)||'')?cfg.dob:'2012-07-31';
 const ageAt=d=>(Date.parse(d)-Date.parse(DOB))/31557600000;
 const ay=a=>Math.floor(a)+'y '+Math.floor((a-Math.floor(a))*12)+'m';
 const iso=d=>/^\d{4}-\d\d-\d\d/.test(d||'')?String(d).slice(0,10):'';
 /* CDC 2000 growth charts, girls: age(y), then L,M,S for height(cm), weight(kg), BMI */
 const G=[[10.0,0.2847,138.2112,0.0487,-0.8469,33.0639,0.1959,-2.1713,16.8623,0.1371],[10.5,0.4692,141.0397,0.0498,-0.8079,35.1918,0.1996,-2.1007,17.161,0.1408],[11.0,0.7443,144.2609,0.0505,-0.7874,37.3909,0.202,-2.0452,17.4691,0.1439],[11.5,1.0625,147.8424,0.0502,-0.7869,39.6191,0.2028,-2.0038,17.7836,0.1464],[12.0,1.303,151.4866,0.0486,-0.8076,41.828,0.2023,-1.9755,18.1015,0.1484],[12.5,1.3582,154.7555,0.0462,-0.8503,43.9661,0.2004,-1.9595,18.42,0.1498],[13.0,1.243,157.3437,0.0439,-0.9155,45.9837,0.1974,-1.955,18.7364,0.1507],[13.5,1.077,159.2075,0.0421,-1.0031,47.8366,0.1933,-1.9611,19.0481,0.1512],[14.0,0.9566,160.4777,0.041,-1.1116,49.4908,0.1886,-1.9771,19.3526,0.1513],[14.5,0.9025,161.3268,0.0404,-1.238,50.9254,0.1833,-2.002,19.6475,0.151],[15.0,0.8956,161.898,0.0401,-1.3765,52.1357,0.1779,-2.0349,19.9306,0.1505],[15.5,0.9134,162.2908,0.0399,-1.5182,53.1333,0.1728,-2.0745,20.1998,0.1498],[16.0,0.9411,162.569,0.0398,-1.6512,53.9454,0.1681,-2.1192,20.4533,0.1491],[16.5,0.971,162.7719,0.0398,-1.7622,54.6122,0.1644,-2.167,20.6891,0.1483],[17.0,0.9995,162.9238,0.0397,-1.8381,55.1822,0.1618,-2.2157,20.9058,0.1477],[17.5,1.0251,163.0402,0.0397,-1.869,55.7062,0.1604,-2.2624,21.1016,0.1473],[18.0,1.0476,163.1308,0.0397,-1.8509,56.2297,0.1604,-2.3037,21.2753,0.1473],[18.5,1.0669,163.2022,0.0397,-1.788,56.7803,0.1614,-2.336,21.4255,0.1477],[19.0,1.0833,163.259,0.0397,-1.6933,57.3518,0.1631,-2.3557,21.5508,0.1487],[19.5,1.0972,163.3045,0.0396,-1.5895,57.8833,0.1651,-2.359,21.6501,0.1505],[20.0,1.108,163.3383,0.0396,-1.5134,58.219,0.1666,-2.3428,21.7219,0.1532]];
 const lms=(a,k)=>{const p=Math.max(0,Math.min(20,(a-10)*2)),i=Math.floor(p),f=p-i,x=G[i],y=G[Math.min(20,i+1)];return [0,1,2].map(j=>x[k+j]+(y[k+j]-x[k+j])*f)};
 const zOf=(v,a,k)=>{const [L,M,S]=lms(a,k);return Math.abs(L)<1e-6?Math.log(v/M)/S:(Math.pow(v/M,L)-1)/(L*S)};
 const atZ=(z,a,k)=>{const [L,M,S]=lms(a,k);return Math.abs(L)<1e-6?M*Math.exp(S*z):M*Math.pow(1+L*S*z,1/L)};
 const cdf=z=>{const t=1/(1+0.2316419*Math.abs(z)),d=0.3989423*Math.exp(-z*z/2),p=d*t*(0.3193815+t*(-0.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
 const pc=(v,a,k)=>Math.round(cdf(zOf(v,a,k))*1000)/10;
 const ord=n=>{const r=Math.round(n),s=r%100>=11&&r%100<=13?'th':({1:'st',2:'nd',3:'rd'}[r%10]||'th');return r+s};
 /* major labs: label, name pattern, low, high, unit, note, unit fixer */
 const LAB=[
  ['Sodium',/^(serum )?sodium|^na\b/i,135,145,'mmol/L','Out of range can mean a diabetes insipidus problem'],
  ['Potassium',/potassium|^k\b/i,3.5,5.1,'mmol/L'],
  ['Calcium',/^(serum |total )?calcium/i,8.5,10.5,'mg/dL','',v=>v<5?v*4.008:v],
  ['Fasting glucose',/glucose|sugar|^fbs|^fbg|^rbs/i,70,99,'mg/dL','100–125 pre-diabetes · 126+ diabetes (fasting)',v=>v<30?v*18:v],
  ['HbA1c',/hba1c|a1c|glycated|glycosylated/i,4,5.6,'%','5.7–6.4 pre-diabetes · 6.5+ diabetes'],
  ['TSH',/^tsh|thyroid stimulating/i,0.5,4.5,'mIU/L','Not reliable after pituitary surgery: judge by Free T4'],
  ['Free T4',/free t4|^ft4|^t4 free|free thyroxine/i,0.8,1.8,'ng/dL','On treatment it should sit in the upper half of normal'],
  ['Cortisol (morning)',/cortisol/i,6,23,'µg/dL','Below 3 suggests adrenal insufficiency',v=>v>100?v/27.6:v],
  ['Prolactin',/prolactin/i,3,25,'ng/mL'],
  ['IGF-1',/igf/i,null,null,'','Use the lab’s age range: stay between −2 and +2 SDS'],
  ['Vitamin D',/vitamin d|25.?oh/i,30,100,'ng/mL','20–29 low · below 20 deficient'],
  ['Hemoglobin',/^h(a)?emoglobin|^hb\b|^hgb/i,12,16,'g/dL','',v=>v>40?v/10:v],
  ['WBC',/^wbc|white blood|^tlc/i,4.5,13,'×10³/µL'],
  ['Platelets',/platelet|^plt/i,150,450,'×10³/µL'],
  ['Creatinine',/creatinine/i,0.5,1.0,'mg/dL','',v=>v>15?v/88.4:v],
  ['ALT',/^alt\b|sgpt|alanine/i,7,35,'U/L'],
  ['AST',/^ast\b|sgot|aspartate/i,10,40,'U/L'],
  ['Total cholesterol',/total cholesterol|^cholesterol$/i,null,170,'mg/dL','Child target below 170 · 200+ high',v=>v<15?v*38.67:v],
  ['LDL',/^ldl/i,null,110,'mg/dL','Child target below 110 · 130+ high',v=>v<15?v*38.67:v],
  ['HDL',/^hdl/i,45,null,'mg/dL','Child target above 45',v=>v<5?v*38.67:v],
  ['Triglycerides',/triglycerid|^tg\b/i,null,90,'mg/dL','Teen target below 90 · 130+ high',v=>v<12?v*88.57:v]
 ];
 const num=s=>{const m=String(s==null?'':s).replace(/,/g,'').match(/-?\d+(\.\d+)?/);return m?parseFloat(m[0]):NaN};
 const sec=document.createElement('section');sec.id='norms';sec.className='page-section';box.appendChild(sec);
 const st=document.createElement('style');
 st.textContent='#norms h2{font-size:1rem;margin:14px 0 6px}#norms table{width:100%}#norms td small,#norms .nt{display:block;font-size:.72rem;color:#64748b;font-weight:400}#norms .ok{color:#15803d;font-weight:700}#norms .hi{color:#b91c1c;font-weight:700}#norms .lo{color:#b45309;font-weight:700}#norms ul{margin:4px 0 8px;padding-left:18px}#norms li{margin:4px 0;font-size:.9rem}#norms .nb{font-size:.78rem;color:#64748b}';
 document.head.appendChild(st);
 function recs(){return [...R,...(typeof SV!=='undefined'&&!window.__noHomeVit?[SV]:[])]}
 function latestVit(k,dk){let best=null;recs().forEach(q=>{const e=(X(q)||{}).e||{},v=num(e[k]),d=iso(e[dk]||q.date);if(isFinite(v)&&d&&(!best||d>=best.d))best={v,d}});return best}
 function growth(){
  const now=new Date().toISOString().slice(0,10),an=ageAt(now),h=latestVit('ht','hd'),w=latestVit('w','wd'),rows=[];
  const mo=d=>Math.round((Date.parse(now)-Date.parse(d))/2629800000);
  const lab=(p,lo,hi)=>p<lo?['lo','Below normal']:p>hi?['hi','Above normal']:['ok','Normal'];
  const cell=(b,u,k,lo,hi,fn)=>{if(!b)return ['<td>—</td>','<td>—</td>','']; const a=ageAt(b.d),p=pc(b.v,a,k),r=fn(p);
   return ['<td><b>'+b.v+u+'</b><small>'+fd(b.d)+' · '+ay(a)+'</small></td>','<td class="'+r[0]+'">'+r[1]+'<small>'+ord(p)+' percentile then</small></td>',mo(b.d)>6?'<div class="nb">Last measured '+mo(b.d)+' months ago: add a new reading.</div>':'']};
  const hc=cell(h,' cm',1,3,97,p=>lab(p,3,97)),wc=cell(w,' kg',4,3,97,p=>lab(p,3,97));
  const rg=(k,z1,z2,u,d)=>d(atZ(z1,an,k))+'–'+d(atZ(z2,an,k))+u;
  rows.push('<tr><td>Height</td>'+hc[0]+'<td>'+rg(1,-1.8808,1.8808,' cm',x=>Math.round(x))+'<small>middle '+Math.round(atZ(0,an,1))+'</small></td>'+hc[1]+'</tr>');
  rows.push('<tr><td>Weight</td>'+wc[0]+'<td>'+rg(4,-1.8808,1.8808,' kg',x=>Math.round(x*10)/10)+'<small>middle '+(Math.round(atZ(0,an,4)*10)/10)+'</small></td>'+wc[1]+'</tr>');
  if(h&&w){const bd=h.d>w.d?h.d:w.d,a=ageAt(bd),bmi=Math.round(w.v/Math.pow(h.v/100,2)*10)/10,p=pc(bmi,a,7),r=p<5?['lo','Underweight']:p<85?['ok','Healthy']:p<95?['hi','Overweight']:['hi','Obesity range'];
   rows.push('<tr><td>BMI</td><td><b>'+bmi+'</b><small>from latest height + weight</small></td><td>'+(Math.round(atZ(-1.645,an,7)*10)/10)+'–'+(Math.round(atZ(1.0364,an,7)*10)/10)+'<small>5th–85th percentile</small></td><td class="'+r[0]+'">'+r[1]+'<small>'+ord(p)+' percentile</small></td></tr>')}
  return '<div class="card"><h2 style="margin-top:0">Growth · girl, now '+ay(an)+'</h2><div class="table-wrap"><table><thead><tr><th></th><th>Her latest</th><th>Normal now</th><th>Status</th></tr></thead><tbody>'+rows.join('')+'</tbody></table></div>'+(hc[2]||wc[2])+'<div class="nb">CDC growth charts. Normal = 3rd–97th percentile. Parents’ heights also matter.</div></div>'}
 function bp(){
  let b=null;R.forEach(r=>{const d=iso(r.date);((X(r)||{}).t||[]).forEach(t=>{if(/blood pressure|^bp\b/i.test(t.n||'')){const m=String(t.v||'').match(/(\d{2,3})\s*[\/-]\s*(\d{2,3})/);if(m&&d&&(!b||d>=b.d))b={d,s:+m[1],l:+m[2],v:t.v}}})});
  const cat=b?(b.s>=140||b.l>=90?['hi','Stage 2 high']:b.s>=130||b.l>=80?['hi','Stage 1 high']:b.s>=120?['lo','Elevated']:['ok','Normal']):null;
  return '<div class="card"><h2 style="margin-top:0">Blood pressure · age 13+</h2><div class="table-wrap"><table><tbody><tr><td class="ok">Normal</td><td>below 120 / 80</td></tr><tr><td class="lo">Elevated</td><td>120–129 / below 80</td></tr><tr><td class="hi">Stage 1 high</td><td>130–139 / 80–89</td></tr><tr><td class="hi">Stage 2 high</td><td>140 / 90 or more</td></tr></tbody></table></div>'
   +(b?'<p style="margin:8px 0 0"><b>Her latest: '+esc(b.v)+'</b> ('+fd(b.d)+') · <span class="'+cat[0]+'">'+cat[1]+'</span></p>':'<p class="nb" style="margin:8px 0 0">No blood pressure in the reports yet.</p>')+'<div class="nb">AAP 2017 guideline. Weight gain after hypothalamic injury can raise BP, so check it regularly.</div></div>'}
 function labs(){
  const got=[],miss=[];
  LAB.forEach(([name,re,lo,hi,u,note,fx])=>{let b=null;
   R.forEach(r=>{const d=iso(r.date);((X(r)||{}).t||[]).forEach(t=>{if(re.test(String(t.n||'').trim())&&d&&(!b||d>=b.d))b={d,t,id:r.id}})});
   if(!b){miss.push(name);return}
   let v=num(b.t.v),s,c;if(isFinite(v)&&fx)v=fx(v);
   if(lo==null&&hi==null||!isFinite(v)){c=b.t.f==='H'?'hi':b.t.f==='L'?'lo':'';s=b.t.f==='H'?'High':b.t.f==='L'?'Low':'Check lab range'}
   else if(lo!=null&&v<lo){c='lo';s='Low'}else if(hi!=null&&v>hi){c='hi';s='High'}else{c='ok';s='Normal'}
   const rg=lo==null&&hi==null?'lab range':lo==null?'below '+hi:hi==null?'above '+lo:lo+'–'+hi;
   got.push('<tr><td><a class="doc-link" onclick="__nSrch(\''+esc(name.replace(/ \(.*/,''))+'\')">'+esc(name)+'</a></td><td>'+rg+' <small>'+esc(u)+'</small>'+(note?'<small>'+esc(note)+'</small>':'')+'</td><td><b>'+esc(b.t.v)+'</b><small>'+fd(b.d)+'</small></td><td class="'+c+'">'+s+'</td></tr>')});
  return '<div class="card"><h2 style="margin-top:0">Lab tests · teen girl</h2>'+(got.length?'<div class="table-wrap"><table><thead><tr><th>Test (tap for all dates)</th><th>Normal</th><th>Her latest</th><th>Status</th></tr></thead><tbody>'+got.join('')+'</tbody></table></div>':'<p class="mu">No matching lab results in the reports yet.</p>')
   +(miss.length?'<div class="nb" style="margin-top:6px">Not in reports yet: '+miss.join(', ')+'</div>':'')+'<div class="nb">General ranges. Where the lab printed its own range on the report, that range wins.</div></div>'}
 function mri(){
  const L=R.filter(r=>sc(r)==='mri'&&iso(r.date)).sort((a,b)=>iso(b.date)<iso(a.date)?-1:1),r=L[0];
  let t='';if(r){const x=X(r)||{};t=String(x.i||x.f||x.k||'').trim().slice(0,320)}
  return '<div class="card"><h2 style="margin-top:0">Craniopharyngioma: recurrence and care</h2>'
  +(r?'<p style="margin:0 0 6px"><b>Latest MRI in the app:</b> '+fd(r.date)+' · <a class="doc-link" onclick="openRec(\''+esc(r.id)+'\')">Open report</a>'+(t?'<small class="nt">'+esc(t)+'</small>':'')+'</p>':'<p class="nb" style="margin:0 0 6px">No dated MRI in the app yet.</p>')
  +'<b>Chance of the tumour coming back (studies)</b><ul>'
  +'<li>Mostly depends on how much tumour was removed and whether radiotherapy was given.</li>'
  +'<li>Complete removal: about 10–20% recurrence. Partial removal alone: about 50%. Partial removal plus radiotherapy: about 20–30%.</li>'
  +'<li>Child and teen series: tumour-free about 85% at 5 years, 72% at 10 and 70% at 15 years; survival about 95% at 15 years.</li>'
  +'<li>In one child series, radiotherapy for a recurrence kept about 9 in 10 controlled for 5 years.</li>'
  +'<li>Her own chance cannot be given from the app: it needs the operation note (how much removed), the first MRI after surgery (any remnant?) and whether radiotherapy was done. A remnant raises the risk.</li></ul>'
  +'<b>What research suggests (to discuss with her doctors)</b><ul>'
  +'<li>Regular follow-up MRI with the same protocol each time, so size can be compared date by date; also regular eye (visual field) checks.</li>'
  +'<li>Lifelong hormone care: after treatment roughly 8 in 10 or more need thyroid, cortisol and desmopressin (DI) replacement, and about 6 in 10 need growth hormone; some need puberty support. Never skip or stop cortisol without the doctor.</li>'
  +'<li>Hypothalamic obesity affects about 4 in 10 survivors: watch weight, appetite, sleep, sugar and cholesterol. Diet and activity first; newer medicines (GLP-1 type, melanocortin type) are being studied.</li>'
  +'<li>Bone health (calcium, vitamin D, puberty hormones), heart health, school and memory support.</li></ul>'
  +'<b>Go to a doctor or hospital quickly for</b><ul><li>New headache with vomiting, or any change in vision.</li><li>Very high thirst and urine, or very drowsy/unwell/vomiting (possible cortisol or sodium problem).</li></ul>'
  +'<div class="nb">Sources: pooled surgery reviews, endoscopic-surgery meta-analysis (PMC12346602), long-term child cohort (PMC11661029), UK paediatric guideline, 2025 endocrine review. General information, not a diagnosis.</div></div>'}
 function draw(){sec.innerHTML=growth()+bp()+labs()+mri()}
 window.__nSrch=n=>{navigateTo('srch');setTimeout(()=>{const i=Q('#srQ');if(i){i.value=n;i.dispatchEvent(new Event('input'))}},80)};
 /* entry points: Drs > More, and the empty Search page */
 const lnk=Q('#care .care-links h2');
 if(lnk)lnk.insertAdjacentHTML('afterend','<div class="dept-row" onclick="navigateTo(\'norms\')"><div class="dept-left"><div class="dept-icon">📏</div><div class="dept-info"><strong>Normal ranges &amp; research</strong><small>Height, weight, BP, labs vs her age</small></div></div><div class="dept-right"><span class="dept-chev">›</span></div></div>');
 const sr=Q('#srch');
 if(sr){const e=document.createElement('div');e.id='srNorm';e.style.marginTop='8px';e.innerHTML='<div class="dept-row" onclick="navigateTo(\'norms\')"><div class="dept-left"><div class="dept-icon">📏</div><div class="dept-info"><strong>Normal ranges &amp; research</strong><small>Compare her reports with normal for her age</small></div></div><div class="dept-right"><span class="dept-chev">›</span></div></div>';sr.appendChild(e);
  const sy=()=>{const i=Q('#srQ');e.style.display=i&&i.value.trim()?'none':'block'};sy();
  Q('#srQ').addEventListener('input',sy);Q('#srX').addEventListener('click',()=>setTimeout(sy,0));window.__srSync=sy}
 const rs=window.renderSection;
 window.renderSection=function(id){const v=rs.apply(this,arguments);if(id==='norms')draw();if(id==='srch'&&window.__srSync)window.__srSync();return v};
})();
