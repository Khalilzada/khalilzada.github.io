/* =====================================================================
   WEBSITE ASSISTANT for Polad Khalilzade
   A free, built-in assistant: it answers from the knowledge written
   below (no account, no cost, no data sent anywhere).
   To change or add answers, edit the KNOWLEDGE list below on GitHub.
   ===================================================================== */
(function () {
  if (window.__pkAsk) return; window.__pkAsk = true;

  var LINKEDIN = 'https://www.linkedin.com/in/polad-khalilzade/';

  /* ---------- KNOWLEDGE: keywords -> answer ----------
     k = words that trigger the answer (any language, lower case)
     a = the answer (you can use **bold**, [text](link) and new lines)
     s = suggested next questions                                   */
  var KNOWLEDGE = [
    { k: ['hello', 'hi', 'hey', 'bonjour', 'salut', 'hallo', 'привет', 'здравствуйте', 'salam', 'merhaba', 'hola', 'good morning'],
      a: 'Hello! 👋 I am Polad’s website assistant. Ask me about his experience, his services, Enhanced Oil Recovery (EOR) and polymer flooding, or how to contact him.',
      s: ['Who is Polad?', 'How can Polad help my field?', 'What is polymer flooding?'] },
    { k: ['who', 'about', 'polad', 'yourself', 'introduce', 'background', 'profile', 'qui est', 'кто', 'kimdir', 'haqqında'],
      a: '**Polad Khalilzade** is a Project & Process Engineer with **5+ years of international experience** in oil & gas, energy and low-carbon technologies.\n\nHe currently works as a **Project Engineer at SNF** (Oil & Gas / EOR), focusing on **polymer injection facilities for Enhanced Oil Recovery**. Before that he worked with Harbour Energy, Wintershall Dea, Technip Energies, ENGIE Lab CRIGEN and CNRS, in France, Germany, the Netherlands and Norway.',
      s: ['Show his experience', 'What services does he offer?', 'How do I contact him?'] },
    { k: ['experience', 'career', 'worked', 'companies', 'jobs', 'cv', 'resume', 'expérience', 'erfahrung', 'опыт', 'təcrübə', 'deneyim'],
      a: 'Career overview:\n• **SNF** – Project Engineer, Oil & Gas / EOR (current)\n• **Harbour Energy**, Hamburg – Process Project Engineer (from Sept 2024)\n• **Wintershall Dea** – Process Project Engineer, SPEAD graduate programme, Germany / Netherlands / Norway (2023–2024)\n• **Technip Energies**, Lyon – Process Engineer Consultant (2022)\n• **ENGIE Lab CRIGEN**, Paris – Process Research Engineer Intern (2021–2022)\n• **CNRS**, Strasbourg – Process Research Engineer Intern (2020)',
      s: ['What does he do at SNF?', 'What is his education?', 'Which software does he use?'] },
    { k: ['snf', 'current', 'now', 'today', 'present', 'actuellement'],
      a: 'At **SNF**, a world leader in water-soluble polymers, Polad works as a **Project Engineer in the Oil & Gas / EOR team**. His work covers polymer injection units: process data and P&IDs, supplier offers and technical coordination, schedule and budget follow-up, and support of polymer injection projects for oil operators.',
      s: ['What is a polymer injection unit?', 'How can Polad help my field?'] },
    { k: ['harbour'], a: 'At **Harbour Energy** (Hamburg) Polad worked as Process Project Engineer: design of a TEG gas-dehydration unit and its PFD, Aspen HYSYS simulation of gas-processing units, optimisation/revamp scenarios and equipment sizing.', s: ['Show his experience'] },
    { k: ['wintershall', 'dea', 'spead', 'norway', 'netherlands'], a: 'At **Wintershall Dea** Polad completed the 2-year **SPEAD graduate programme** with assignments in 4 locations (Germany, Netherlands, Norway). He wrote Scopes of Work and Bases of Design, contributed to CCS, inspection, LDAR, energy-management and allocation projects, and worked as Plant Engineer with onsite and offshore inspections.', s: ['Show his experience'] },
    { k: ['technip'], a: 'At **Technip Energies** (Lyon) Polad was a Process Engineer Consultant: process design and documentation, PFD/P&ID review and mark-up, and Scope of Work for FEED and EPC phases.', s: ['Show his experience'] },
    { k: ['engie', 'crigen', 'hydrogen', 'h2'], a: 'At **ENGIE Lab CRIGEN** (Paris) Polad studied H₂ separation technologies for biomass/waste-to-hydrogen processes, selected the most suitable one and modelled the process chain with Aspen Plus and Aspen Custom Modeler.', s: ['Show his experience'] },
    { k: ['cnrs', 'methanation', 'power-to-gas', 'power to gas'], a: 'At **CNRS** (Strasbourg, remote) Polad worked on Power-to-Gas: methane production from CO₂ hydrogenation, simulated in Aspen Plus.', s: ['Show his experience'] },
    { k: ['education', 'study', 'studied', 'degree', 'university', 'master', 'bachelor', 'ifp', 'ufaz', 'school', 'diploma', 'formation', 'études', 'studium', 'образование', 'təhsil', 'eğitim'],
      a: '🎓 **M.Sc. Processes and Polymers – IFP School**, Paris (2020–2022), sponsored by a TotalEnergies scholarship.\n🎓 **B.Sc. Chemical Engineering – French-Azerbaijani University (UFAZ)** (2016–2020), double degree with the University of Strasbourg and Azerbaijan State Oil and Industry University.',
      s: ['Which languages does he speak?', 'Show his experience'] },
    { k: ['language', 'languages', 'speak', 'english', 'french', 'german', 'russian', 'azerbaijani', 'langue', 'sprache', 'язык', 'dil'],
      a: 'Polad speaks **Azerbaijani** (native), **English** (C1), **Russian** (C1), **German** (B2) and **French** (A2). He has worked in France, Germany, the Netherlands and Norway.',
      s: ['How do I contact him?'] },
    { k: ['skill', 'skills', 'software', 'hysys', 'aspen', 'python', 'power bi', 'tools', 'simulation', 'compétences', 'навыки', 'bacarıq'],
      a: 'Main skills and tools:\n• Aspen HYSYS and Aspen Plus process simulation\n• Equipment design and sizing\n• PFD / P&ID preparation, reading and mark-up\n• Scope of Work, Basis of Design, process narratives\n• Polymer injection facilities and EOR project engineering\n• Python, Power BI, MS Office',
      s: ['Certificates?', 'What services does he offer?'] },
    { k: ['certificate', 'certificates', 'certification', 'bosiet', 'petroskills', 'training', 'award'],
      a: 'Certificates: **Offshore Safety Training (BOSIET)**, **Gas Conditioning and Processing – G4 (PetroSkills)**, **Subsea Awareness Course (SUT)**. Awards: TotalEnergies scholarship (2020), UNISTRA summer school (2016), Best Teamwork award in the CanSat competition.',
      s: ['Show his experience'] },
    { k: ['publication', 'paper', 'published', 'research', 'article scientifique'],
      a: 'Publication: *Behaviour of thermal properties of AgCu1-xFexS compounds under non-isothermal conditions* – International Journal of Modern Physics B (2019). [Open the publication](https://www.worldscientific.com/doi/10.1142/S0217979219503399)',
      s: ['What is his education?'] },
    { k: ['service', 'services', 'help', 'offer', 'support', 'consult', 'hire', 'work with', 'collaborate', 'project', 'my field', 'aide', 'hilfe', 'помощь', 'kömək', 'yardım'],
      a: 'Polad can support your team with:\n• **EOR / polymer flooding screening** – is it a fit for your field?\n• **Polymer injection unit concept & design** – process data, P&IDs, sizing, layout\n• **Surface facilities** – water supply, utilities, integration with existing plant\n• **Pilot follow-up** – injection performance, reporting, troubleshooting\n• **Project engineering** – SoW, BoD, suppliers, schedule and budget\n\nEvery field is different, so the best first step is a short call. 👉 [Go to contact form](#contact)',
      s: ['How do I contact him?', 'Is polymer flooding right for my field?'] },
    { k: ['contact', 'email', 'mail', 'reach', 'call', 'meeting', 'appointment', 'phone', 'linkedin', 'talk', 'joindre', 'kontakt', 'связаться', 'əlaqə', 'iletişim'],
      a: 'You can reach Polad through the **contact form** on this page 👉 [Go to contact](#contact) or on **LinkedIn** 👉 [linkedin.com/in/polad-khalilzade](' + LINKEDIN + ').\n\nTell him briefly about your field or project, and he will come back to you.',
      s: ['What services does he offer?'] },
    { k: ['location', 'where', 'based', 'country', 'city', 'travel', 'remote', 'où', 'wo', 'где', 'harada', 'nerede'],
      a: 'Polad works in **France** with SNF and has international experience in Germany, the Netherlands and Norway. He works with partners worldwide – please use the [contact form](#contact) to discuss your project.',
      s: ['How do I contact him?'] },
    { k: ['eor', 'enhanced oil recovery', 'tertiary', 'récupération assistée', 'tertiär', 'мун', 'нефтеотдач'],
      a: '**Enhanced Oil Recovery (EOR)** means methods used after (or alongside) natural depletion and waterflooding to produce oil that would otherwise stay in the reservoir.\n\nMain families:\n• **Chemical** – polymer, surfactant, alkaline\n• **Gas** – CO₂, hydrocarbon gas, nitrogen\n• **Thermal** – steam, in-situ combustion\n\nPolymer flooding is one of the most widely applied chemical methods because it can often reuse existing waterflood infrastructure.',
      s: ['What is polymer flooding?', 'Is polymer flooding right for my field?'] },
    { k: ['polymer', 'flooding', 'polymer flood', 'how does', 'works', 'polymère', 'polymer flut', 'полимер', 'polimer'],
      a: '**Polymer flooding** adds a small amount of water-soluble polymer to the injection water. The water becomes more viscous, so instead of “fingering” through the oil and reaching producers early, it advances as a more stable front and contacts more of the reservoir.\n\nResult: better **sweep efficiency**, often with less water produced per barrel of oil. The actual benefit is field-specific and must be confirmed by lab work, simulation and usually a pilot.',
      s: ['What is the mobility ratio?', 'What is a polymer injection unit?', 'Is polymer flooding right for my field?'] },
    { k: ['mobility', 'ratio', 'viscous fingering', 'fingering', 'sweep'],
      a: 'The **mobility ratio** compares how easily the injected fluid moves with how easily the oil moves. When water moves much more easily than oil (high mobility ratio), it creates “fingers” and bypasses oil. Making the water more viscous with polymer lowers this ratio and gives a more even displacement front.',
      s: ['What is polymer flooding?'] },
    { k: ['suitable', 'right for', 'candidate', 'screening', 'criteria', 'my reservoir', 'feasible', 'feasibility', 'applicable', 'conditions', 'temperature', 'salinity', 'permeability'],
      a: 'Whether polymer flooding fits a field depends on several factors, for example:\n• Reservoir **temperature** and **water salinity/hardness** (affect polymer choice and stability)\n• **Permeability** and heterogeneity (injectivity, sweep improvement)\n• **Oil viscosity** and current waterflood performance\n• **Water source and quality**, available space and logistics (onshore vs offshore)\n\nA proper answer needs your data and a screening study. 👉 [Share your field data via the contact form](#contact)',
      s: ['How can Polad help my field?', 'What is a polymer injection unit?'] },
    { k: ['unit', 'skid', 'facility', 'facilities', 'equipment', 'piu', 'injection unit', 'surface', 'design', 'dissolution', 'pump', 'pumps'],
      a: 'A **polymer injection unit** prepares and injects the polymer solution. Typical steps:\n1. Polymer **powder storage and handling**\n2. **Dispersion and dissolution** in water\n3. **Maturation** (hydration) in tanks\n4. **Dosing / injection pumps** for each well\n5. **Instrumentation & control** for flow, concentration and pressure\n\nGood design protects the polymer from shear, oxygen and other degradation – and fits the available footprint, especially offshore.',
      s: ['What about offshore?', 'What is polymer degradation?'] },
    { k: ['offshore', 'platform', 'fpso', 'seawater', 'sea'],
      a: 'Offshore polymer flooding is possible but brings extra constraints: **limited space and weight**, polymer **logistics**, and often **seawater** as the water source. Compact, modular or containerised units and careful layout help – projects often start with a pilot on a few wells. Polad has hands-on offshore experience (BOSIET certified).',
      s: ['How can Polad help my field?'] },
    { k: ['degradation', 'shear', 'oxygen', 'viscosity loss', 'stability'],
      a: 'Polymer solutions can lose viscosity through **mechanical** degradation (high shear in valves, pumps, chokes), **chemical** degradation (oxygen, iron and other species in the water) and **thermal** degradation (high temperature). Equipment selection, low-shear design, oxygen control and the right polymer chemistry keep the delivered viscosity close to the design value.',
      s: ['What is a polymer injection unit?'] },
    { k: ['pilot', 'test', 'trial'],
      a: 'An **EOR pilot** answers specific questions before full-field investment: injectivity, polymer propagation, producer response and facility operability. Clear baselines, monitoring and sampling plans – and a well-designed temporary or modular unit – make the pilot informative.',
      s: ['How can Polad help my field?'] },
    { k: ['cost', 'price', 'economics', 'budget', 'how much', 'roi', 'capex', 'opex', 'prix', 'kosten', 'цена', 'qiymət', 'fiyat'],
      a: 'The economics of polymer flooding depend on incremental oil, polymer consumption, facility CAPEX/OPEX, logistics and the oil price. There is no single number – a screening study with your data gives a first estimate. 👉 [Contact Polad to discuss your case](#contact)',
      s: ['Is polymer flooding right for my field?'] },
    { k: ['water cut', 'declining', 'decline', 'mature field', 'production drop', 'increase production', 'more oil', 'boost'],
      a: 'Rising water cut and declining production are typical signs of a mature waterflood where much oil is still in place. EOR – often **polymer flooding** – can improve sweep and help produce more from existing wells and facilities. A diagnosis of the field comes first. 👉 [Discuss your field](#contact)',
      s: ['What is polymer flooding?', 'How can Polad help my field?'] },
    { k: ['blog', 'post', 'posts', 'article', 'articles', 'read', 'news', 'write'],
      a: '__BLOG__', s: ['What services does he offer?'] },
    { k: ['thank', 'thanks', 'merci', 'danke', 'спасибо', 'təşəkkür', 'sağ ol', 'teşekkür', 'gracias'],
      a: 'You’re welcome! 😊 If you want to discuss a project, use the [contact form](#contact).', s: [] },
    { k: ['bye', 'goodbye', 'au revoir', 'tschüss', 'пока', 'sağ ol'],
      a: 'Goodbye, and thanks for visiting! 👋', s: [] }
  ];
  var START = ['Who is Polad?', 'What services does he offer?', 'What is polymer flooding?', 'How do I contact him?'];

  /* ---------- engine ---------- */
  function norm(s) { return ' ' + String(s).toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/\s+/g, ' ') + ' '; }
  var GENERIC = ['about', 'who', 'now', 'today', 'current', 'present', 'help', 'support', 'project', 'works', 'how does', 'design', 'read', 'write', 'post', 'where', 'sea', 'test', 'call', 'talk', 'unit', 'surface', 'equipment', 'conditions', 'school', 'tools', 'offer', 'news', 'boost', 'more oil'];
  function score(q, k) { var n = norm(q), s = 0; k.forEach(function (w) { var ww = ' ' + w + ' ', g = GENERIC.indexOf(w) > -1; if (n.indexOf(ww) > -1) s += g ? 1 : 2 + w.split(' ').length; else if (!g && w.length > 4 && n.indexOf(w) > -1) s += 1; }); return s; }
  function posts() { return (window.BLOG_POSTS || []).filter(function (p) { return p && p.title && p.published !== false; }); }
  function slug(p) { return p.id || String(p.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function blogAnswer() {
    var P = posts().slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')); });
    if (!P.length) return 'Polad’s blog is coming soon – check back later!';
    return 'Latest posts on Polad’s blog:\n' + P.slice(0, 4).map(function (p) { return '• [' + p.title + '](#blog=' + slug(p) + ')'; }).join('\n') + '\n\n👉 [See all posts](#blogpk)';
  }
  function relatedPost(q) {
    var words = norm(q).trim().split(' ').filter(function (w) { return w.length > 4; }); if (!words.length) return null;
    var best = null, bs = 0;
    posts().forEach(function (p) { var txt = norm(p.title + ' ' + (p.summary || '') + ' ' + (p.tags || []).join(' ')); var s = 0; words.forEach(function (w) { if (txt.indexOf(w) > -1) s++; }); if (s > bs) { bs = s; best = p; } });
    return bs >= 1 ? best : null;
  }
  function answer(q) {
    var best = null, bs = 0;
    KNOWLEDGE.forEach(function (it) { var s = score(q, it.k); if (s > bs) { bs = s; best = it; } });
    var rp = relatedPost(q), txt, sug;
    if (best && bs >= 2) { txt = best.a === '__BLOG__' ? blogAnswer() : best.a; sug = best.s; }
    else if (rp) { txt = 'This post on Polad’s blog may help: [' + rp.title + '](#blog=' + slug(rp) + ')'; sug = START; rp = null; }
    else { txt = 'Good question! I’m a simple assistant and don’t have a ready answer for that. Polad will be happy to answer personally – 👉 [send him a message](#contact) or connect on [LinkedIn](' + LINKEDIN + ').'; sug = START; }
    if (rp && best && best.a !== '__BLOG__') txt += '\n\n📝 Related post: [' + rp.title + '](#blog=' + slug(rp) + ')';
    return { text: txt, sug: sug || [] };
  }

  /* ---------- UI ---------- */
  var css = `
#pkA-btn{position:fixed;right:22px;bottom:22px;z-index:8500;width:62px;height:62px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(135deg,var(--acc,#3fe0c5),var(--acc2,#2aa9e0));color:#04211d;box-shadow:0 14px 34px -10px #3fe0c5aa;display:grid;place-items:center;transition:transform .25s}
#pkA-btn:hover{transform:scale(1.07)}
#pkA-btn svg{width:28px;height:28px}
#pkA-btn:before{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid var(--acc,#3fe0c5);opacity:.6;animation:pkAp 2.4s infinite}
@keyframes pkAp{0%{transform:scale(.9);opacity:.7}100%{transform:scale(1.35);opacity:0}}
#pkA-tip{position:fixed;right:96px;bottom:36px;z-index:8500;background:#0a1a2c;border:1px solid var(--line,#1d3650);color:#eef5fb;padding:9px 14px;border-radius:12px;font-size:14px;box-shadow:0 10px 30px #0008;animation:pkAt .5s 1.2s both}
@keyframes pkAt{from{opacity:0;transform:translateX(10px)}}
#pkA{position:fixed;right:22px;bottom:96px;z-index:8600;width:min(390px,calc(100vw - 24px));height:min(600px,calc(100vh - 120px));background:#0a1a2c;border:1px solid var(--line,#1d3650);border-radius:22px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 30px 80px -20px #000c;color:#eef5fb;font-size:15px}
#pkA.open{display:flex;animation:pkAo .3s cubic-bezier(.2,.7,.2,1)}
@keyframes pkAo{from{opacity:0;transform:translateY(16px) scale(.97)}}
#pkA .h{display:flex;align-items:center;gap:12px;padding:16px 18px;background:linear-gradient(135deg,#0f2b3a,#0a1a2c);border-bottom:1px solid var(--line,#1d3650)}
#pkA .av{width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,var(--acc,#3fe0c5),var(--acc2,#2aa9e0));display:grid;place-items:center;font-weight:800;color:#04211d;flex-shrink:0}
#pkA .h b{display:block;font-size:15px}#pkA .h small{color:var(--mut,#93a9bf);font-size:12px;display:flex;align-items:center;gap:6px}
#pkA .h small:before{content:"";width:7px;height:7px;border-radius:50%;background:#3fe08a}
#pkA .h button{margin-left:auto;background:none;border:1px solid #2b4762;color:#eef5fb;border-radius:10px;width:34px;height:34px;cursor:pointer;font-size:15px}
#pkA .m{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px}
#pkA .b{max-width:86%;padding:10px 14px;border-radius:16px;line-height:1.55;white-space:pre-line;animation:pkAm .3s}
@keyframes pkAm{from{opacity:0;transform:translateY(6px)}}
#pkA .b.bot{background:#0e2136;border:1px solid var(--line,#1d3650);border-bottom-left-radius:4px;align-self:flex-start}
#pkA .b.me{background:var(--acc,#3fe0c5);color:#04211d;border-bottom-right-radius:4px;align-self:flex-end;font-weight:600}
#pkA .b a{color:var(--acc,#3fe0c5);text-decoration:underline}
#pkA .chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start}
#pkA .chips button{background:none;border:1px solid #2f6f73;color:var(--acc,#3fe0c5);border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer}
#pkA .chips button:hover{background:#3fe0c51a}
#pkA .dots{display:inline-flex;gap:4px}#pkA .dots i{width:7px;height:7px;border-radius:50%;background:var(--mut,#93a9bf);animation:pkAd 1s infinite}
#pkA .dots i:nth-child(2){animation-delay:.15s}#pkA .dots i:nth-child(3){animation-delay:.3s}
@keyframes pkAd{50%{transform:translateY(-4px);opacity:.4}}
#pkA form{display:flex;gap:8px;padding:12px;border-top:1px solid var(--line,#1d3650);background:#081626}
#pkA input{flex:1;min-width:0;background:#0e2136;border:1px solid #2b4762;border-radius:999px;padding:11px 16px;color:#eef5fb;font:inherit}
#pkA input:focus{outline:none;border-color:var(--acc,#3fe0c5)}
#pkA form button{width:44px;height:44px;border-radius:50%;border:0;background:var(--acc,#3fe0c5);color:#04211d;cursor:pointer;font-size:18px;font-weight:800;flex-shrink:0}
#pkA .ft{font-size:11px;color:var(--mut,#93a9bf);text-align:center;padding:0 12px 10px;background:#081626}
@media(max-width:520px){#pkA{right:12px;bottom:88px}#pkA-btn{right:14px;bottom:14px}#pkA-tip{display:none}}
@media(prefers-reduced-motion:reduce){#pkA *,#pkA,#pkA-btn:before{animation:none!important}}
`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var btn = document.createElement('button'); btn.id = 'pkA-btn'; btn.type = 'button'; btn.setAttribute('aria-label', 'Open assistant');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>';
  var tip = document.createElement('div'); tip.id = 'pkA-tip'; tip.textContent = 'Questions? Ask me 👋';
  var box = document.createElement('div'); box.id = 'pkA'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Website assistant');
  box.innerHTML = '<div class="h"><div class="av">PK</div><div><b>Polad’s Assistant</b><small>Online · replies instantly</small></div><button type="button" id="pkA-x" aria-label="Close">✕</button></div>' +
    '<div class="m" id="pkA-m" aria-live="polite"></div><form id="pkA-f"><input id="pkA-i" placeholder="Type your question…" aria-label="Your question" maxlength="400" autocomplete="off"><button type="submit" aria-label="Send">➤</button></form>' +
    '<div class="ft">Automated assistant · general information only, not engineering advice</div>';
  document.body.appendChild(btn); document.body.appendChild(tip); document.body.appendChild(box);
  setTimeout(function () { if (tip.parentNode) tip.remove(); }, 9000);

  var M = document.getElementById('pkA-m'), I = document.getElementById('pkA-i'), started = false, busy = false;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/\[(.+?)\]\(((?:https?:\/\/|#)[^\s)]+)\)/g, function (_, t, u) { return '<a href="' + u + '"' + (u[0] === '#' ? '' : ' target="_blank" rel="noopener"') + '>' + t + '</a>'; }); }
  function add(text, who) { var d = document.createElement('div'); d.className = 'b ' + who; d.innerHTML = who === 'me' ? esc(text) : fmt(text); M.appendChild(d); M.scrollTop = M.scrollHeight; return d; }
  function chips(list) { var old = M.querySelector('.chips:last-child'); if (!list || !list.length) return; var c = document.createElement('div'); c.className = 'chips'; c.innerHTML = list.map(function (s) { return '<button type="button">' + esc(s) + '</button>'; }).join(''); M.appendChild(c); M.scrollTop = M.scrollHeight; }
  function ask(q) {
    q = String(q || '').trim(); if (!q || busy) return; busy = true;
    M.querySelectorAll('.chips').forEach(function (c) { c.remove(); });
    add(q, 'me'); I.value = '';
    var typing = add('', 'bot'); typing.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
    var cfg = window.PK_ASSISTANT || {};
    var done = function (r) { typing.innerHTML = fmt(r.text); chips(r.sug); busy = false; M.scrollTop = M.scrollHeight; };
    if (cfg.endpoint) {   /* optional: connect a real AI service later */
      fetch(cfg.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: q }) })
        .then(function (r) { return r.json(); }).then(function (j) { done({ text: j.reply || answer(q).text, sug: [] }); })
        .catch(function () { done(answer(q)); });
    } else setTimeout(function () { done(answer(q)); }, 500 + Math.min(900, q.length * 15));
  }
  function openBox() {
    box.classList.add('open'); if (tip.parentNode) tip.remove();
    if (!started) { started = true; add('Hi! 👋 I’m Polad’s assistant. Ask me about his experience, services, EOR and polymer flooding – or how to get in touch.', 'bot'); chips(START); }
    setTimeout(function () { I.focus(); }, 50);
  }
  btn.addEventListener('click', function () { box.classList.contains('open') ? box.classList.remove('open') : openBox(); });
  document.getElementById('pkA-x').addEventListener('click', function () { box.classList.remove('open'); btn.focus(); });
  document.getElementById('pkA-f').addEventListener('submit', function (e) { e.preventDefault(); ask(I.value); });
  M.addEventListener('click', function (e) {
    var c = e.target.closest('.chips button'); if (c) return ask(c.textContent);
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    var h = a.getAttribute('href');
    if (h.indexOf('#blog=') === 0 && window.pkBlogOpen) { e.preventDefault(); window.pkBlogOpen(decodeURIComponent(h.slice(6))); }
    if (window.innerWidth < 700) box.classList.remove('open');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open') && !document.querySelector('#pkbR.open')) box.classList.remove('open'); });
})();
