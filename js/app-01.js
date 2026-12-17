/* MyHealth app - script part 1 of 8 (loaded in order by index.html) */
  // Navigation History Stack (Prev / Next support)
  let navHistory = ['home'];
  let navIndex = 0;

  function renderSection(sectionId) {
    if (typeof closeMenu === 'function') closeMenu();
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    const target = document.getElementById(sectionId);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-tabs .btn-3d').forEach(btn => {
      btn.classList.toggle('active-tab', btn.getAttribute('data-target') === sectionId);
    });

    if (sectionId === 'records') { upCat = null; allView = false; renderRecords(); }
    if (sectionId === 'settings') renderSettings();
    if (sectionId === 'doctors') renderDoctors();
    if (sectionId === 'analysis') liveRefresh();
    document.querySelectorAll('.bottom-nav button').forEach(b => b.classList.toggle('on', b.dataset.target === sectionId));
    window.scrollTo(0, 0);
    syncHist();
  }

  function navigateTo(sectionId) {
    if (navHistory[navIndex] === sectionId) { if (sectionId === 'records') renderSection('records'); return; }
    navHistory = navHistory.slice(0, navIndex + 1);
    navHistory.push(sectionId);
    navIndex++;
    renderSection(sectionId);
  }

  function goBack() {
    if (navIndex > 0) {
      navIndex--;
      renderSection(navHistory[navIndex]);
    }
  }

  // SOS Modal
  function openSOS() { cardFromRecs(); renderSosLive(); fillSosQr(); document.getElementById('sosModal').classList.add('open'); syncHist(); }
  function closeSOS() { document.getElementById('sosModal').classList.remove('open'); syncHist(); }

  // Document Viewer Modal
  function openDoc(title, content) {
    document.getElementById('docModalTitle').textContent = title;
    document.getElementById('docModalBody').innerHTML = '<p>' + content + '</p><p style="font-size:0.8rem; color:#64748b;">Patient: Mominah Haseeb Mirza • Archive Record Synced</p>';
    document.getElementById('docModal').classList.add('open'); syncHist();
  }
  function closeDoc() { document.getElementById('docModal').classList.remove('open'); syncHist(); }

  // Report Analysis Category Switcher
  function switchAnalysis(type, btnEl) {
    document.querySelectorAll('.analysis-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('panel-' + type).classList.add('active');

    document.querySelectorAll('.analysis-selector .btn-3d').forEach(b => {
      b.classList.remove('btn-teal', 'active-tab');
      b.classList.add('btn-white');
    });
    btnEl.classList.remove('btn-white');
    btnEl.classList.add('btn-teal', 'active-tab');
    anCur = type;
    openAnFull(type);
  }


  // JSON Backup Export
  function exportBackup() {
    const data = {
      patient: "Mominah Haseeb Mirza",
      dob: "31-Jul-2012",
      version: "v3.2",
      files_synced: R.length,
      records_online: R.map(r => ({ id: r.id, section: r.sec, title: r.title, date: r.date, file: r.name })),
      hospital_ids_pk: { SKMCH: "001-80003273949", Surgimed: "20121244" },
      contacts: { father: "+923452104860", mother: ["+923338696129", "+923318696222"] }
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = "Mominah_PHR_Backup_v3.2.json";
    a.click();
    URL.revokeObjectURL(url);
  }


/* ===== MyHealth App: online storage (Google Sheet + Drive) and Gemini AI ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fd=d=>{const m=/^(\d{4})-(\d\d)-(\d\d)/.exec(d||'');return m?m[3]+'-'+m[2]+'-'+m[1]:'No date'}; /* dd-mm-yyyy */
const SEC=[['rx','Prescription'],['lab','Lab Reports'],['mri','MRI'],['ct','CT Scan'],['eye','Eye (OCT / Visual Fields)'],['eeg','EEG'],['dx','Hospital Rpt & Certificate'],['gr','Growth Chart'],['scan','Other Papers']];
const sn=id=>(SEC.find(s=>s[0]===id)||[0,id])[1];
const TAG='\n§§',COUNTRIES=['UAE','Pakistan','Other'],LEG={first:'dx',treat:'dx',uae:'scan',pk:'scan',o1:'scan',o2:'scan',o3:'scan'};
let cfg={name:'Mominah Haseeb Mirza',dx:'',dob:'',key:'',url:'',pin:'',auto:true,names:{},...(()=>{try{return JSON.parse(localStorage.getItem('cfg')||'{}')}catch(e){return {}}})()};
const sv=()=>{const j=JSON.stringify(cfg);try{localStorage.setItem('cfg',j)}catch(e){try{localStorage.removeItem('snap');localStorage.setItem('cfg',j)}catch(x){}}cfgBackup();cfgCookie()};
let R=[],card={},U={},sync={s:'wait',t:''},upCat=null,allView=false,sel=new Set(),curRec=null;
const nowT=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>t.style.display='none',4200)}
let pjs=null;
