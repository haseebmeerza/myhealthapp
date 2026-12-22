/* v6.18: "Normal ranges & research" moves from Search / Drs to Record, split by topic, with latest studies and a homeopathy page. Loaded after app-19.js */
(function(){
if(window.__v618)return;window.__v618=1;
const Q=s=>document.querySelector(s),QA=s=>[...document.querySelectorAll(s)];
/* ---- entry points: Record gets the button, Search and Drs lose it ---- */
const rc=Q('#record .card');
if(rc&&!Q('#record .rbtn[data-nr]'))rc.insertAdjacentHTML('beforeend','<button class="rbtn" data-nr="1" onclick="navigateTo(\'norms\')"><span class="ri">📏</span><span>Normal ranges &amp; research<small>By topic · latest studies · homeopathy</small></span></button>');
const sn=Q('#srNorm');if(sn)sn.remove();
QA('#care .dept-row').forEach(e=>{if(/Normal ranges/.test(e.textContent))e.remove()});
/* ---- content ---- */
const SRC="General information from published guidelines and studies, to discuss with her doctors. It is not a diagnosis or a treatment plan.";
const C=[
{k:"growth",i:"📏",n:"Growth",col:"#e0f2fe",live:["growth"],
 normal:["Height and weight are judged on CDC girls’ charts: normal is the 3rd–97th percentile for her age.","Parents’ heights matter too. A hand X-ray (bone age) shows how much growth is left."],
 guide:["Measure height and weight every 3–6 months on the same scale and keep the Growth Chart up to date.","A slowing growth speed, or height falling across percentile lines, should be reviewed by the endocrinologist.","Too much hydrocortisone, untreated growth-hormone or thyroid deficiency can each slow growth, so doses are tuned against growth and blood tests."],
 ask:["Is her growth speed still good for her bone age?"]},
{k:"bp",i:"❤️",n:"Blood pressure",col:"#fee2e2",live:["bp"],
 guide:["From age 13 the adult-style limits apply: normal is below 120/80 (AAP 2017).","Weight gain after hypothalamic injury can raise blood pressure, so measure it at every visit, with the right cuff size."],
 ask:["Should she have 24-hour BP monitoring if readings are often high?"]},
{k:"thyroid",i:"🦋",n:"Thyroid",col:"#ede9fe",live:[/^(TSH|Free T4)/],
 normal:["Free T4 about 0.8–1.8 ng/dL. TSH about 0.5–4.5 mIU/L in healthy people."],
 guide:["After pituitary or hypothalamic damage the thyroid is under-driven from the brain (central hypothyroidism). TSH then stays low or ‘normal’ and cannot be trusted.","Doctors adjust levothyroxine by Free T4, aiming for the upper half of the normal range, checked 6 weeks after any dose change and every 6–12 months when stable.","If cortisol is also low, cortisol replacement must be in place before thyroid tablets are started or raised."],
 ask:["Is her Free T4 in the upper half of normal on the current dose?"]},
{k:"cortisol",i:"🛡️",n:"Cortisol (adrenal)",col:"#dcfce7",live:[/^Cortisol/],
 normal:["Morning cortisol below about 3 µg/dL suggests adrenal failure; above about 15 µg/dL makes it unlikely; in between needs a stimulation test."],
 guide:["Hydrocortisone replacement in children is usually around 8–10 mg per m² of body surface a day, split into 2–3 doses. The doctor sets her exact dose.","Never stop it suddenly. Fever, vomiting, injury or surgery need a higher ‘stress dose’, and an injection if she cannot keep tablets down.","Too much causes weight gain and slow growth; too little causes tiredness, low sugar and low sodium.","Keep the SOS card and a steroid emergency card with her. UK children’s guideline: stress-dose hydrocortisone is given for any surgery until the adrenal axis is proven normal."],
 study:["2025 TALENT review: modified-release hydrocortisone is being considered to help adherence and avoid over-treatment."],
 ask:["What is her sick-day plan, and does she have an injection kit?"]},
{k:"sodium",i:"💧",n:"Sodium & water (DI)",col:"#cffafe",live:[/^(Sodium|Potassium)/],
 normal:["Sodium 135–145 mmol/L; potassium 3.5–5.1 mmol/L."],
 guide:["Diabetes insipidus (DI) means the body cannot hold water: very large urine volumes, night-time urination, strong thirst. Desmopressin treats it.","Too much desmopressin or too much drinking can make sodium dangerously low; too little desmopressin makes it high. Sodium is checked after every dose change.","Hypothalamic damage can switch off thirst. If so, doctors set a fixed daily fluid plan and weigh her regularly.","Same-day call to the doctor if sodium is below 130 or above 150. Hospital for confusion, seizure, or very drowsy."],
 ask:["Does she feel thirst normally? What is her daily fluid plan?"]},
{k:"gh",i:"🌱",n:"Growth hormone",col:"#f0fdf4",live:[/^IGF/],
 normal:["IGF-1 should sit between −2 and +2 SDS for her age and puberty stage (use the lab’s own range).","With several other pituitary deficiencies and a low IGF-1, growth-hormone deficiency is usually accepted without a stimulation test."],
 guide:["Studies do not show that growth hormone makes the tumour come back. In the KIGS database (1,038 patients) recurrence was 11.7% with no effect of dose or start time; a systematic review found no difference with or without treatment (about 61% vs 58%).","Older practice waited 1–5 years of stable MRI first; many teams now start once the tumour is stable on MRI.","Dose is adjusted by IGF-1. Benefits: growth, bone strength, body fat, energy."],
 study:["2026, Frontiers in Endocrinology: after craniopharyngioma surgery, children on about half the usual dose grew as well as comparison children; height score rose from −2.25 to −1.51 in a year and no recurrence occurred during treatment (small study)."],
 ask:["Is she on growth hormone? If not, is her MRI stable enough to start?"]},
{k:"puberty",i:"🌸",n:"Puberty & hormones",col:"#fce7f3",live:[/^Prolactin/],
 normal:["Breast development normally starts at 8–13 and periods follow after about 2–2.5 years. None by 13 needs tests.","Prolactin about 3–25 ng/mL (can be mildly high after hypothalamic injury)."],
 guide:["Tests: LH, FSH, estradiol, prolactin. In pituitary damage LH and FSH are low and puberty has to be started with medicine.","Puberty induction is usually considered from about 11 years in girls, individualised by age, bone age and growth, because starting oestrogen early can end growth sooner.","Usual method: low-dose oestrogen increased slowly over 2–3 years, progesterone added later for periods. It protects bones and helps growth of breasts, mood and confidence."],
 study:["2025 TALENT review and a 2026 cohort both delay sex steroids while height-focused growth hormone is running, then start induction on an individual plan."],
 ask:["Has puberty started on its own? Do LH, FSH and estradiol need repeating?"]},
{k:"weight",i:"⚖️",n:"Weight & hypothalamus",col:"#e0e7ff",live:["growth"],
 normal:["Healthy BMI for her age is below the 85th percentile; 85th–95th is overweight, above 95th is obesity."],
 guide:["Hypothalamic obesity affects roughly 4 in 10 survivors: strong hunger, fast weight gain, low energy use. It is caused by the injury, not by willpower.","Care: fixed meal times and food routines, adapted exercise, good sleep, correct hormone doses (over-treatment adds weight), and checking sugar, fats and liver yearly.","Medicines such as metformin or GLP-1 types (semaglutide, liraglutide) may help selected patients. Setmelanotide is the first medicine made for this condition."],
 study:["19 March 2026: US FDA approved setmelanotide for acquired hypothalamic obesity from age 4. Phase 3 TRANSCEND (142 patients): BMI fell 15.8% at 52 weeks vs a 2.6% rise on placebo (NEJM 2026;395:138–50). Side effects include skin darkening, nausea and injection-site reactions; mood is monitored.","2026 paediatric review (J Pediatr Endocrinol Metab): combine nutrition, activity, sleep and neuropsychology support, with GLP-1 drugs for selected patients."],
 ask:["Is setmelanotide or a GLP-1 medicine an option for her, and is it available and affordable in Pakistan? (I could not confirm availability.)"]},
{k:"sugar",i:"🩸",n:"Sugar, fats & liver",col:"#e7e5e4",live:[/^(Fasting glucose|HbA1c|Total cholesterol|LDL|HDL|Triglycerides|ALT|AST)/],
 normal:["Fasting glucose 70–99 mg/dL (100–125 pre-diabetes, 126+ diabetes). HbA1c below 5.7%.","Teen targets: total cholesterol below 170, LDL below 110, HDL above 45, triglycerides below 90 mg/dL."],
 guide:["Check fasting glucose or HbA1c, cholesterol and liver enzymes (ALT) at least yearly, sooner if weight is rising. Fatty liver is common with hypothalamic obesity.","Steroid doses and weight gain raise sugar; growth hormone can raise it a little."],
 ask:["When were her last fasting sugar, lipids and ALT, and are they due?"]},
{k:"bone",i:"🦴",n:"Bones & vitamin D",col:"#f1f5f9",live:[/^(Calcium|Vitamin D)/],
 normal:["Calcium 8.5–10.5 mg/dL. Vitamin D 30–100 ng/mL (20–29 low, below 20 deficient).","Teens need about 1,300 mg calcium and 600 IU vitamin D a day from food and sun."],
 guide:["Bones are at risk from low oestrogen, steroids, low growth hormone and low vitamin D. A bone-density (DXA) scan is considered if puberty is late or vitamin D has been low for long.","Walking and weight-bearing activity, calcium-rich food and sunlight all help. Vitamin D doses are set by the doctor from the blood level."],
 ask:["Does she need a DXA scan, and what vitamin D dose is right?"]},
{k:"mri",i:"🧲",n:"MRI & tumour",col:"#ccfbf1",live:["mri"],
 guide:["No international consensus exists on exact scan dates. Common practice: a first MRI soon after surgery, repeats every 3–6 months in the first years, then yearly. The same protocol and the same centre makes size comparable. The Due Test tab shows what is due now.","Recurrence after complete removal is reported at about 8–30%, overall about 50% in children’s series, so long follow-up is needed.","Ask for the histology report: adamantinomatous (CTNNB1) is the usual childhood type; papillary (BRAF V600E) is under 2% in children but responds to BRAF/MEK drugs."],
 study:["Aug 2026, Biomedicines: modern reviews stress hypothalamus-sparing surgery, proton radiotherapy for residual tumour, and lifelong MRI surveillance. Trials: binimetinib (MEK inhibitor, CONNECT2108) and tocilizumab (IL-6 blocker, CONNECT1905) for recurrent adamantinomatous tumours; tovorafenib (pan-RAF, NCT05465174).","Aug 2026, Neuro-Oncology Practice: rare radiation-induced pontine glioma in children after craniopharyngioma radiotherapy, one reason targeted drugs that avoid radiation are being tested.","Dec 2025, Frontiers in Endocrinology: BRAF/MEK drugs give durable shrinkage in more than 90% of papillary tumours (adult data).","These drugs are trials, not routine treatment. Ask the neuro-oncologist only if a scan ever shows growth."],
 ask:["Is there any remnant on the first MRI after surgery?","Which type is the tumour on the histology report?"]},
{k:"eyes",i:"👁️",n:"Eyes & vision",col:"#e0f2fe",
 guide:["The optic nerves lie next to the tumour. Visual acuity, colour vision and visual fields should be checked at baseline, then yearly, or at once if she notices any change.","An OCT scan of the optic-nerve fibre layer, where available, can show slow damage early.","Urgent: new blurred or double vision, loss of side vision, or headache with vomiting."],
 ask:["Date of her last visual-field test?"]},
{k:"brain",i:"🧠",n:"Sleep, mind & school",col:"#fae8ff",
 guide:["Hypothalamic injury can disturb sleep (very sleepy by day, awake at night), body temperature and mood. Regular sleep times matter; the doctor may suggest melatonin.","Memory, attention and speed of work can be affected. A neuropsychology assessment gives a clear base and a school support plan (extra time, rest breaks).","Watch for low mood or anxiety; some obesity medicines need mood monitoring."],
 study:["Neuropsychological and quality-of-life outcomes are now included in all the new craniopharyngioma drug trials."],
 ask:["Can she have a neuropsychology assessment and a school letter?"]},
{k:"labs",i:"🧪",n:"All blood tests",col:"#fff1f2",live:["labs"]},
{k:"latest",i:"📰",n:"Latest studies",col:"#eef2ff",special:"latest"},
{k:"homeo",i:"🌿",n:"Homeopathy",col:"#ecfccb",special:"homeo"}
];
const LATEST=[
["Mar 2026","Setmelanotide approved by the US FDA for acquired hypothalamic obesity (age 4+). In TRANSCEND BMI fell 15.8% vs +2.6% on placebo. First medicine made for obesity after craniopharyngioma."],
["Aug 2026","Biomedicines review of paediatric craniopharyngioma: recurrence about 50% so lifelong surveillance; proton radiotherapy and endoscopic, hypothalamus-sparing surgery; trials of binimetinib (CONNECT2108) and tocilizumab (CONNECT1905)."],
["Aug 2026","Neuro-Oncology Practice: radiation-induced pontine glioma after craniopharyngioma radiotherapy in children, rare but serious. Tovorafenib, binimetinib and tocilizumab are being tested to avoid radiation."],
["2026","Paediatric hypothalamic obesity review: diet, activity, sleep and neuropsychology support, GLP-1 drugs for selected patients, setmelanotide as first disease-specific drug."],
["2026","Frontiers in Endocrinology: growth hormone at about half the usual dose after craniopharyngioma, good growth, no recurrence during treatment (small cohort)."],
["Dec 2025","Frontiers editorial: BRAF + MEK inhibitors give lasting responses in over 90% of papillary craniopharyngioma, so BRAF V600E testing now guides care."],
["2025","Chinese paediatric guideline (Cancer Letters): BRAF V600E testing, selective use of the endoscopic nose route, endocrine and quality-of-life care."],
["2025","TALENT review of transition-age care: puberty induction from about 11 in girls, individualised; long-acting growth hormone and modified-release hydrocortisone."],
["Ongoing","Proton therapy trial (NCT02792582, updated Sep 2026) for incompletely removed tumours. A proton series reported 5-year progression-free survival of 93.6%, but 95% had hormone deficiencies afterwards."],
["For Pakistan","Consensus guidelines for craniopharyngioma care in low- and middle-income countries exist and are worth asking her team about."]];
const HOMEO=[
["Ruta 6C + Calcarea phosphorica 3X (Banerji protocol)","Brain tumours (studied in glioma)","Lab studies report cell death in brain-cancer cells. Clinical reports come from the clinic that developed it; no controlled trial; none in craniopharyngioma."],
["Calendula ointment","Skin burns from radiotherapy","One trial of 254 patients showed benefit (Cochrane 2009). Only relevant if she ever has radiotherapy."],
["Traumeel S mouthwash","Mouth sores from chemotherapy","One small trial (32 patients) showed benefit. Only relevant if she ever has chemotherapy."],
["Calcarea carbonica","Children with slow growth, weight gain, feeling cold and tired","Named in homeopathic books. No trial found."],
["Baryta carbonica","Slow development and learning","Named in homeopathic books. No trial found."],
["Calcarea phosphorica","Growth and bones in teens","Named in homeopathic books. No trial found."],
["Conium maculatum","Hard glandular swellings, dizziness","Named in homeopathic books. No trial found. The plant is hemlock: use only high dilutions, never the mother tincture."]];
const L=a=>a&&a.length?'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'';
const H=(t,a)=>a&&a.length?'<div class="nh">'+t+'</div>'+L(a):'';
let cards={},cur=null;
const ay=()=>{const d=Date.parse(((window.cfg&&/^\d{4}-\d\d-\d\d$/.test(cfg.dob||''))?cfg.dob:'2012-07-31')),a=(Date.now()-d)/31557600000;return Math.floor(a)+'y '+Math.floor((a-Math.floor(a))*12)+'m'};
function labCard(re,title){const t=document.createElement('div');t.innerHTML=cards.labs||'';const rows=QA?[...t.querySelectorAll('tbody tr')].filter(r=>re.test((r.cells[0]||{}).textContent||'')):[],hd=t.querySelector('thead');
 return '<div class="card"><h2 style="margin-top:0">'+title+'</h2>'+(rows.length?'<div class="table-wrap"><table>'+(hd?hd.outerHTML:'')+'<tbody>'+rows.map(r=>r.outerHTML).join('')+'</tbody></table></div>':'<p class="mu" style="margin:0">Not in her reports yet. When a report with this test is uploaded it appears here.</p>')+'</div>'}
function live(c){return (c.live||[]).map(x=>x==='growth'?cards.growth:x==='bp'?cards.bp:x==='mri'?cards.mri:x==='labs'?cards.labs:labCard(x,'Her reports')).join('')}
function latest(){return '<div class="card"><h2 style="margin-top:0">📰 Latest studies and news</h2><p class="nb">Newest first. Trials listed are not routine treatment.</p><ul>'+LATEST.map(x=>'<li><span class="tag">'+x[0]+'</span>'+x[1]+'</li>').join('')+'</ul><div class="nb">Searched 22-12-2026: journals (NEJM, Biomedicines, Neuro-Oncology Practice, Frontiers in Endocrinology, Reviews in Endocrine &amp; Metabolic Disorders), FDA announcements, ClinicalTrials.gov.</div></div>'}
function homeo(){
 return '<div class="card"><h2 style="margin-top:0">🌿 Homeopathy: what it can and cannot give</h2>'
 +'<div class="nh">Plain summary</div><ul><li>No study shows that homeopathy shrinks a craniopharyngioma, stops it returning, or replaces her hormone medicines.</li><li>The best reviews find no effect beyond placebo. They also found no serious side effects or clashes with normal treatment in the studies done.</li><li>Used only as an add-on for comfort and well-being, and never instead of or before proper care, it is a family choice.</li></ul>'
 +'<div class="nh">What the studies found</div><ul>'
 +'<li><span class="tag">Cochrane 2009</span>8 trials in cancer patients: only calendula ointment (radiotherapy skin) and Traumeel S mouthwash (chemotherapy mouth sores) helped. “No convincing evidence” for anything else.</li>'
 +'<li><span class="tag">2022 review</span>Five databases searched (J Cancer Res Clin Oncol): no evidence in cancer care higher than placebo.</li>'
 +'<li><span class="tag">Lab 2020</span>A review of cell and animal studies reports effects on cancer-cell division and death. These are laboratory results, not proof in patients.</li></ul>'
 +'<div class="nh">Medicines named by homeopaths</div>'+HOMEO.map(r=>'<div class="hm"><b>'+r[0]+'</b><div><span class="tag">Used for</span>'+r[1]+'</div><div><span class="tag">Evidence</span>'+r[2]+'</div></div>').join('')
 +'<div class="nb">A registered homeopath picks the medicine and potency for the person, so treat this as a list to discuss, not a prescription.</div>'
 +'<div class="nh" style="color:#b91c1c">Safety rules</div><div class="warn"><ul>'
 +'<li><b>Never stop, lower or swap</b> hydrocortisone, levothyroxine, desmopressin or growth hormone. Sugar pills and dilutions contain no hormone. Stopping cortisol can cause a life-threatening adrenal crisis.</li>'
 +'<li>Keep every MRI, eye and blood-test date set by her doctors.</li>'
 +'<li>Tell the endocrinologist and neurosurgeon what she takes, and tell the homeopath her diagnosis and all medicines.</li>'
 +'<li>Use high dilutions (6C or higher) from a licensed maker. Avoid mother tinctures (marked Ø) and herbal drops: they can hold real plant poisons.</li>'
 +'<li>Choose a practitioner registered with the National Council for Homoeopathy (Pakistan).</li>'
 +'<li>Liquid drops are alcohol-based and pills are sugar-based; count this if her sugar or weight is being controlled.</li>'
 +'<li>Vomiting, bad headache, vision change, extreme thirst or passing huge urine, or being very drowsy: go to hospital first.</li></ul></div>'
 +'<div class="nh">Questions for the homeopath</div>'+L(["What do you expect it to help, and how will we know in 3 months?","Is every medicine safe alongside her hormone tablets?","Will you work with her endocrinologist?"])
 +'<div class="nb">Sources: Cochrane Database Syst Rev 2009 CD004845; J Cancer Res Clin Oncol 2022 (systematic review of homeopathy in cancer care); Homeopathy journal 2020 (experimental cancer models).</div></div>'}
function panel(c){
 if(c.special==='latest')return latest();
 if(c.special==='homeo')return homeo();
 return live(c)+'<div class="card"><h2 style="margin-top:0">'+c.i+' '+c.n+'</h2>'+H('Normal for her age',c.normal)+H('What international guidelines say',c.guide)+H('Latest studies',c.study)+H('Ask her doctor',c.ask)+'<div class="nb" style="margin-top:8px">'+SRC+'</div></div>'}
function draw(){const s=Q('#norms');if(!s)return;
 const back='<div class="back-row"><button class="btn-3d" onclick="'+(cur?'__nCat(null)':'navigateTo(\'record\')')+'">← '+(cur?'Topics':'Record')+'</button></div>';
 if(!cur){s.innerHTML=back+'<h2>Normal ranges &amp; research</h2><p class="nb" style="margin:0 0 8px">Mominah · age '+ay()+'. Pick a topic.</p><div class="ncats">'+C.map(c=>'<button style="background:'+c.col+'" onclick="__nCat(\''+c.k+'\')"><span>'+c.i+'</span><span>'+c.n+'</span></button>').join('')+'</div>';return}
 const c=C.find(x=>x.k===cur);s.innerHTML=back+panel(c)}
window.__nCat=k=>{cur=k;draw();window.scrollTo(0,0)};
const st=document.createElement('style');st.textContent='#norms .ncats{display:grid;grid-template-columns:1fr 1fr;gap:8px}#norms .ncats button{display:flex;align-items:center;gap:8px;text-align:left;border:1px solid #cbd5e1;border-radius:8px;padding:10px;font-size:.85rem;font-weight:600;color:#0f172a;min-height:46px;box-shadow:0 1px 2px rgba(0,0,0,.08)}#norms .nh{font-size:.9rem;font-weight:700;margin:12px 0 2px;color:#0f766e}#norms .tag{display:inline-block;font-size:.7rem;font-weight:600;background:#e2e8f0;border-radius:4px;padding:1px 6px;margin-right:6px}#norms .warn{background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:6px 8px}#norms .warn ul{margin:0}#norms td{vertical-align:top}#norms .hm{border-top:1px solid #e2e8f0;padding:8px 0;font-size:.88rem}#norms .hm div{margin-top:3px}';document.head.appendChild(st);
const rs=window.renderSection;
window.renderSection=function(id){const v=rs.apply(this,arguments);
 if(id==='norms'){const s=Q('#norms'),k=[...s.children];cards={growth:k[0]&&k[0].outerHTML,bp:k[1]&&k[1].outerHTML,labs:k[2]&&k[2].outerHTML,mri:k[3]&&k[3].outerHTML};cur=null;draw();
  QA('.bottom-nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab==='record'))}
 return v};
})();
