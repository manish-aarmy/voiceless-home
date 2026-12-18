// Voiceless · Civi interactive editorial UI:
// 1. Instant EN / हिन्दी / ಕನ್ನಡ header toggle synced with app.js
// 2. Above-the-fold instant District + Scheme + RTI search suggestions
// 3. Interactive 3D isometric India district topography canvas + 3-tab verified office-level dossier
// Zero personal officer names; zero unverified pension rupee amounts.

const COPY = {
  en: {
    eyebrow: '790 INDIAN DISTRICTS · VOICE & OFFLINE READY',
    heroTitle: 'Government offices, schemes, and RTI paths — in your language.',
    heroSub: 'Find the right district office, check welfare eligibility in 30 seconds, or draft a formal RTI application without navigating broken portals. Free forever, works offline, zero login required.',
    ctaMap: 'Explore 790-District Map',
    ctaVoice: 'Ask by Voice (10 Languages)',
    m1: 'DISTRICTS MAPPED',
    m2: 'INDIAN LANGUAGES',
    m3Val: 'Office-only',
    m3: 'NO PERSONAL NAMES',
    topoKicker: '3D TOPOGRAPHY · 790 DISTRICTS',
    openMap: 'Open in 790-District Map →',
    tabOffices: 'Offices & Helplines',
    tabSchemes: 'Eligible Schemes',
    tabRti: 'RTI & Grievance',
    footLeft: 'Verified office-level directory · Offline cache ready',
    footRight: 'Source: State NIC & District Portals',
    qaKicker: 'INSTANT CIVIC ACTIONS',
    qaTitle: 'Start in one tap — zero forms, zero login',
    qa1Title: 'Check Scheme Eligibility',
    qa1Desc: 'See central & state welfare schemes with official links and documents required.',
    qa1Cta: 'Open Scheme Checker →',
    qa2Title: 'Find Your District Office',
    qa2Desc: 'Get Collectorate, DLSA legal aid, ration & pension office desks for all 790 districts.',
    qa2Cta: 'Choose District →',
    qa3Title: 'File RTI / Grievance Guide',
    qa3Desc: 'Step-by-step CPGRAMS & State RTI portals with copy-ready application templates.',
    qa3Cta: 'Open RTI Guide →',
    copyRti: 'Copy RTI Template',
    copied: 'Copied!',
    askScheme: 'Ask Civi →',
  },
  hi: {
    eyebrow: '790 भारतीय जिले · आवाज़ और ऑफलाइन सुविधा',
    heroTitle: 'सरकारी दफ्तर, योजनाएँ और RTI मार्गदर्शन — आपकी भाषा में।',
    heroSub: 'सही जिला कार्यालय खोजें, 30 सेकंड में सरकारी योजनाओं की पात्रता जाँचें, या बिना उलझे RTI आवेदन का प्रारूप तैयार करें। हमेशा निःशुल्क, ऑफलाइन काम करता है, लॉगिन की ज़रूरत नहीं।',
    ctaMap: '790 जिलों का नक्शा देखें',
    ctaVoice: 'आवाज़ से पूछें (10 भाषाएँ)',
    m1: 'जिले मानचित्रित',
    m2: 'भारतीय भाषाएँ',
    m3Val: 'केवल कार्यालय',
    m3: 'कोई निजी नाम नहीं',
    topoKicker: '3D जिला मानचित्र · 790 सत्यापित क्षेत्र · पिन चुनें',
    openMap: '790-जिला नक्शे में खोलें →',
    tabOffices: 'कार्यालय व हेल्पलाइन',
    tabSchemes: 'प्रमुख योजनाएँ',
    tabRti: 'RTI व शिकायत',
    footLeft: 'सत्यापित कार्यालय निर्देशिका · ऑफलाइन कैश तैयार',
    footRight: 'स्रोत: राज्य NIC व जिला पोर्टल',
    qaKicker: 'त्वरित नागरिक सेवाएँ',
    qaTitle: 'एक टैप में शुरू करें — बिना लॉगिन',
    qa1Title: 'योजना पात्रता जाँचें',
    qa1Desc: 'केंद्र और राज्य की कल्याण योजनाओं की आधिकारिक जानकारी और आवश्यक दस्तावेज़।',
    qa1Cta: 'योजना जाँच खोलें →',
    qa2Title: 'अपना जिला कार्यालय खोजें',
    qa2Desc: 'सभी 790 जिलों के कलेक्ट्रेट, DLSA कानूनी सहायता, राशन और पेंशन कार्यालय।',
    qa2Cta: 'जिला चुनें →',
    qa3Title: 'RTI / शिकायत मार्गदर्शन',
    qa3Desc: 'CPGRAMS और राज्य RTI पोर्टल के लिंक तथा कॉपी-तैयार आवेदन प्रारूप।',
    qa3Cta: 'RTI गाइड खोलें →',
    copyRti: 'RTI प्रारूप कॉपी करें',
    copied: 'कॉपी हो गया!',
    askScheme: 'Civi से पूछें →',
  },
  kn: {
    eyebrow: '790 ಭಾರತೀಯ ಜಿಲ್ಲೆಗಳು · ಧ್ವನಿ ಮತ್ತು ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ',
    heroTitle: 'ಸರ್ಕಾರಿ ಕಚೇರಿಗಳು, ಯೋಜನೆಗಳು ಮತ್ತು RTI ಮಾರ್ಗ — ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ.',
    heroSub: 'ಸರಿಯಾದ ಜಿಲ್ಲಾ ಕಚೇರಿ ಹುಡುಕಿ, 30 ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಯೋಜನೆ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ, ಅಥವಾ ಸರಳವಾಗಿ RTI ಅರ್ಜಿ ಸಿದ್ಧಪಡಿಸಿ. ಸಂಪೂರ್ಣ ಉಚಿತ, ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.',
    ctaMap: '790-ಜಿಲ್ಲಾ ನಕ್ಷೆ ನೋಡಿ',
    ctaVoice: 'ಧ್ವನಿಯಿಂದ ಕೇಳಿ (10 ಭಾಷೆಗಳು)',
    m1: 'ಜಿಲ್ಲೆಗಳು',
    m2: 'ಭಾರತೀಯ ಭಾಷೆಗಳು',
    m3Val: 'ಕಚೇರಿ ಮಾತ್ರ',
    m3: 'ವೈಯಕ್ತಿಕ ಹೆಸರುಗಳಿಲ್ಲ',
    topoKicker: '3D ಜಿಲ್ಲಾ ನಕ್ಷೆ · 790 ಜಿಲ್ಲೆಗಳು · ಪಿನ್ ಕ್ಲಿಕ್ ಮಾಡಿ',
    openMap: '790-ಜಿಲ್ಲಾ ನಕ್ಷೆಯಲ್ಲಿ ತೆರೆಯಿರಿ →',
    tabOffices: 'ಕಚೇರಿಗಳು ಮತ್ತು ಸಹಾಯವಾಣಿ',
    tabSchemes: 'ಅರ್ಹ ಯೋಜನೆಗಳು',
    tabRti: 'RTI ಮತ್ತು ದೂರು',
    footLeft: 'ಪರಿಶೀಲಿಸಿದ ಕಚೇರಿ ಮಾಹಿತಿ · ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ',
    footRight: 'ಮೂಲ: ರಾಜ್ಯ NIC ಮತ್ತು ಜಿಲ್ಲಾ ಪೋರ್ಟಲ್‌ಗಳು',
    qaKicker: 'ತ್ವರಿತ ನಾಗರಿಕ ಸೇವೆಗಳು',
    qaTitle: 'ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಪ್ರಾರಂಭಿಸಿ',
    qa1Title: 'ಯೋಜನೆ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
    qa1Desc: 'ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳ ಅಧಿಕೃತ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ದಾಖಲೆಗಳು.',
    qa1Cta: 'ಯೋಜನೆ ಪರಿಶೀಲಕ →',
    qa2Title: 'ನಿಮ್ಮ ಜಿಲ್ಲಾ ಕಚೇರಿ ಹುಡುಕಿ',
    qa2Desc: 'ಎಲ್ಲಾ 790 ಜಿಲ್ಲೆಗಳ ಜಿಲ್ಲಾಧಿಕಾರಿ ಕಚೇರಿ, DLSA, ರೇಷನ್ ಮತ್ತು ಪಿಂಚಣಿ ಕಚೇರಿಗಳು.',
    qa2Cta: 'ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ →',
    qa3Title: 'RTI / ದೂರು ಮಾರ್ಗದರ್ಶಿ',
    qa3Desc: 'CPGRAMS ಮತ್ತು ರಾಜ್ಯ RTI ಪೋರ್ಟಲ್‌ಗಳ ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ.',
    qa3Cta: 'RTI ಮಾರ್ಗದರ್ಶಿ →',
    copyRti: 'RTI ಮಾದರಿ ನಕಲಿಸಿ',
    copied: 'ನಕಲಿಸಲಾಗಿದೆ!',
    askScheme: 'Civi ಕೇಳಿ →',
  },
};

const DISTRICTS = [
  {
    id: 'bengaluru',
    code: 572,
    stateCode: 29,
    label: 'Bengaluru Urban, KA',
    short: 'BENGALURU',
    officesCount: 18,
    gridX: 0.44,
    gridY: 0.80,
    offices: [
      { title: 'Office of the Deputy Commissioner', meta: 'Kandaya Bhavan, KG Road · Mon–Sat 10:00–17:30', val: '080-22211292', href: 'tel:08022211292' },
      { title: 'District Legal Services Authority (DLSA)', meta: 'City Civil Court Complex · Free legal aid desk', val: '080-22234111', href: 'tel:08022234111' },
      { title: 'Karnataka Women & Citizen Helpline', meta: '24×7 Toll-Free District Desk · Multilingual', val: '181 / 1902', href: 'tel:181' },
    ],
    schemes: [
      { title: 'IGNOAPS Old-Age Pension (NSAP)', meta: 'Central + State social security pension · Confirm current criteria at Taluk office', query: 'old age pension eligibility in Bengaluru Urban' },
      { title: 'Ayushman Bharat — Arogya Karnataka', meta: 'Cashless hospital cover for eligible households · Official NHA portal', query: 'Ayushman Bharat hospital scheme in Bengaluru Urban' },
      { title: 'NFSA / Anna Bhagya Ration Card', meta: 'Food & Civil Supplies department · Apply or update via Ahara Karnataka', query: 'ration card office in Bengaluru Urban' },
    ],
    rti: [
      { title: 'Karnataka RTI Online Portal', meta: 'File under RTI Act 2005 with Public Information Officer (PIO)', action: 'url', url: 'https://rtionline.karnataka.gov.in/' },
      { title: 'CPGRAMS Central Grievance Portal', meta: 'Trackable public grievance with DARPG escalation', action: 'url', url: 'https://pgportal.gov.in/' },
      { title: 'Draft Formal RTI Application (Office of DC)', meta: 'Ready-to-paste Section 6(1) RTI template — no lawyer needed', action: 'copy', template: 'To: The Public Information Officer (PIO), Office of the Deputy Commissioner, Bengaluru Urban District, Kandaya Bhavan, KG Road, Bengaluru.\nSubject: Application under Section 6(1) of the Right to Information Act, 2005.\nSir/Madam, Please provide the status and certified copies of action taken regarding [describe civic issue / application number].' },
    ],
  },
  {
    id: 'patna',
    code: 230,
    stateCode: 10,
    label: 'Patna, BR',
    short: 'PATNA',
    officesCount: 22,
    gridX: 0.84,
    gridY: 0.46,
    offices: [
      { title: 'Office of the District Magistrate & Collector', meta: 'Collectorate Campus, Gandhi Maidan · Mon–Sat', val: '0612-2219810', href: 'tel:06122219810' },
      { title: 'Bihar Public Grievance Redressal (RTPS)', meta: 'Lok Shikayat Nivaran Kendra · District Desk', val: '1800-345-6284', href: 'tel:18003456284' },
      { title: 'District Legal Services Authority (DLSA)', meta: 'Civil Court Campus, Patna · Free legal aid', val: '15100 / 112', href: 'tel:15100' },
    ],
    schemes: [
      { title: 'PM-KISAN Samman Nidhi', meta: 'Direct income support for eligible landholding farmer families', query: 'PM KISAN scheme in Patna' },
      { title: 'IGNOAPS / Bihar Social Security Pension', meta: 'Old-age & widow pension desk · Confirm current criteria at Block/RTPS office', query: 'old age pension in Patna' },
      { title: 'NFSA Bihar Ration Card (EPDS)', meta: 'Apply or add family members via RTPS Bihar portal', query: 'ration card office in Patna' },
    ],
    rti: [
      { title: 'Bihar Jaankari RTI Call Centre & Portal', meta: 'File RTI requests for Bihar district departments', action: 'url', url: 'https://jaankari.bihar.gov.in/' },
      { title: 'CPGRAMS Central Grievance Portal', meta: 'National grievance portal (DARPG)', action: 'url', url: 'https://pgportal.gov.in/' },
      { title: 'Draft Formal RTI Application (Collectorate)', meta: 'Ready-to-paste Section 6(1) RTI template for Patna', action: 'copy', template: 'To: The Public Information Officer (PIO), Office of the District Magistrate, Patna Collectorate, Bihar.\nSubject: Application under Section 6(1) of the Right to Information Act, 2005.\nSir/Madam, Please provide certified status details regarding [describe civic issue / RTPS receipt number].' },
    ],
  },
  {
    id: 'pune',
    code: 521,
    stateCode: 27,
    label: 'Pune, MH',
    short: 'PUNE',
    officesCount: 19,
    gridX: 0.16,
    gridY: 0.40,
    offices: [
      { title: 'Office of the District Collector, Pune', meta: 'New Collectorate Building, Station Road · Mon–Fri', val: '020-26114949', href: 'tel:02026114949' },
      { title: 'Aaple Sarkar Grievance & Citizen Desk', meta: 'Maharashtra State Citizen Services Portal', val: '1800-120-8040', href: 'tel:18001208040' },
      { title: 'District Legal Services Authority (DLSA)', meta: 'Shivajinagar District Court · Free legal aid', val: '15100 / 181', href: 'tel:15100' },
    ],
    schemes: [
      { title: 'Mahatma Jyotirao Phule Jan Arogya + PM-JAY', meta: 'Cashless secondary & tertiary hospital care in Maharashtra', query: 'hospital health scheme in Pune' },
      { title: 'Sanjay Gandhi Niradhar & IGNOAPS Pension', meta: 'Confirm current eligibility & documents at Tehsildar Setu desk', query: 'old age pension in Pune' },
      { title: 'Maharashtra Ration Card (Mahafood)', meta: 'Food, Civil Supplies & Consumer Protection portal', query: 'ration card in Pune' },
    ],
    rti: [
      { title: 'Maharashtra RTI Online Portal', meta: 'File online RTI with Maharashtra state & district PIOs', action: 'url', url: 'https://rtionline.maharashtra.gov.in/' },
      { title: 'CPGRAMS Central Grievance Portal', meta: 'Escalate unresolved central/state grievances', action: 'url', url: 'https://pgportal.gov.in/' },
      { title: 'Draft Formal RTI Application (Collectorate)', meta: 'Ready-to-paste Section 6(1) RTI template for Pune', action: 'copy', template: 'To: The Public Information Officer (PIO), Office of the District Collector, Pune, Maharashtra.\nSubject: Application under Section 6(1) of the Right to Information Act, 2005.\nSir/Madam, Please provide the current status and certified records regarding [describe civic issue / application ID].' },
    ],
  },
  {
    id: 'lucknow',
    code: 157,
    stateCode: 9,
    label: 'Lucknow, UP',
    short: 'LUCKNOW',
    officesCount: 20,
    gridX: 0.44,
    gridY: 0.12,
    offices: [
      { title: 'Office of the District Magistrate, Lucknow', meta: 'Collectorate, Qaiserbagh · Mon–Sat 10:00–17:00', val: '0522-2629876', href: 'tel:05222629876' },
      { title: 'UP CM Helpline & Jansunwai (IGRS)', meta: '24×7 Toll-Free Grievance Tracking Desk', val: '1076', href: 'tel:1076' },
      { title: 'Women Power Line & Legal Aid Desk', meta: '24×7 Toll-Free UP Helpline', val: '1090 / 181', href: 'tel:1090' },
    ],
    schemes: [
      { title: 'UP Old-Age Pension (SSPY / IGNOAPS)', meta: 'Social Welfare Department · Confirm current criteria at Tehsil/CSC desk', query: 'old age pension in Lucknow' },
      { title: 'Ayushman Bharat PM-JAY (UP)', meta: 'Check empanelled hospitals & card eligibility', query: 'Ayushman Bharat in Lucknow' },
      { title: 'UP NFSA Ration Card (FCS)', meta: 'Food & Civil Supplies department portal', query: 'ration card in Lucknow' },
    ],
    rti: [
      { title: 'Uttar Pradesh RTI Online Portal', meta: 'Submit RTI online to UP state & district PIOs', action: 'url', url: 'https://rtionline.up.gov.in/' },
      { title: 'Jansunwai — UP IGRS Portal', meta: 'Integrated Grievance Redressal System', action: 'url', url: 'https://jansunwai.up.nic.in/' },
      { title: 'Draft Formal RTI Application (DM Office)', meta: 'Ready-to-paste Section 6(1) RTI template for Lucknow', action: 'copy', template: 'To: The Public Information Officer (PIO), Office of the District Magistrate, Lucknow Collectorate, Uttar Pradesh.\nSubject: Application under Section 6(1) of the Right to Information Act, 2005.\nSir/Madam, Please provide certified information regarding [describe civic issue / IGRS number].' },
    ],
  },
];

const SUGGESTIONS = [
  { type: 'district', id: 'bengaluru', title: 'Bengaluru Urban, Karnataka', sub: '18 verified offices · Kandaya Bhavan, DLSA, Schemes', tag: 'District' },
  { type: 'district', id: 'patna', title: 'Patna, Bihar', sub: '22 verified offices · Collectorate, RTPS, Schemes', tag: 'District' },
  { type: 'district', id: 'pune', title: 'Pune, Maharashtra', sub: '19 verified offices · Collectorate, Aaple Sarkar', tag: 'District' },
  { type: 'district', id: 'lucknow', title: 'Lucknow, Uttar Pradesh', sub: '20 verified offices · DM Office, Jansunwai 1076', tag: 'District' },
  { type: 'scheme', query: 'old age pension eligibility IGNOAPS', title: 'IGNOAPS Old-Age Pension Eligibility', sub: 'National Social Assistance Programme · Documents & office desk', tag: 'Scheme' },
  { type: 'scheme', query: 'ration card new application NFSA', title: 'Ration Card (NFSA) — New / Update', sub: 'Food & Civil Supplies office + state portal links', tag: 'Scheme' },
  { type: 'scheme', query: 'Ayushman Bharat PM-JAY hospital eligibility', title: 'Ayushman Bharat PM-JAY Health Cover', sub: 'Cashless hospital care · Official NHA eligibility', tag: 'Scheme' },
  { type: 'scheme', query: 'PM-KISAN farmer scheme eligibility', title: 'PM-KISAN Samman Nidhi', sub: 'Landholding farmer families · Official pmkisan.gov.in', tag: 'Scheme' },
  { type: 'rti', query: 'how to file RTI or CPGRAMS complaint', title: 'File RTI Application / CPGRAMS Grievance', sub: 'Step-by-step official portals + Section 6(1) draft', tag: 'RTI / Grievance' },
  { type: 'rti', query: 'women helpline 181 police emergency 112', title: 'Emergency Helplines (112, 181, 1098)', sub: '24×7 toll-free national & district helplines', tag: 'Helpline' },
];

let activeDistrictIdx = 0;
let activeTab = 'offices';
let currentLang = 'en';
let animPhase = 0;
let pinBoxes = [];

const $ = s => document.querySelector(s);

function tUi(key) {
  const pack = COPY[currentLang] || COPY.en;
  return pack[key] || COPY.en[key] || '';
}

function syncLangUI(langCode) {
  currentLang = COPY[langCode] ? langCode : 'en';
  document.querySelectorAll('.lang-seg').forEach(btn => {
    const isActive = btn.dataset.quickLang === langCode;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
  document.querySelectorAll('[data-ui]').forEach(el => {
    const k = el.dataset.ui;
    if (k === 'heroTitle' && !COPY[langCode]) return;
    const val = tUi(k);
    if (val) el.textContent = val;
  });
  renderDossier();
}

function renderDossier() {
  const d = DISTRICTS[activeDistrictIdx];
  const jump = $('#topoMapJump');
  if (jump) jump.href = 'https://map.voiceless.in/#d=' + d.code;

  document.querySelectorAll('.dpill').forEach((btn, i) => {
    const active = i === activeDistrictIdx;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.ctab').forEach(btn => {
    const active = btn.dataset.ctab === activeTab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const list = $('#dossierList');
  if (!list) return;
  list.textContent = '';

  if (activeTab === 'offices') {
    for (const o of d.offices) {
      const row = document.createElement('div');
      row.className = 'd-row';
      row.innerHTML = '<div class="d-info"><div class="d-title"></div><div class="d-meta"></div></div><a class="d-val"></a>';
      row.querySelector('.d-title').textContent = o.title;
      row.querySelector('.d-meta').textContent = o.meta;
      const a = row.querySelector('.d-val');
      a.textContent = o.val;
      a.href = o.href;
      list.append(row);
    }
  } else if (activeTab === 'schemes') {
    for (const s of d.schemes) {
      const row = document.createElement('div');
      row.className = 'd-row';
      row.innerHTML = '<div class="d-info"><div class="d-title"></div><div class="d-meta"></div></div><button type="button" class="d-action"></button>';
      row.querySelector('.d-title').textContent = s.title;
      row.querySelector('.d-meta').textContent = s.meta;
      const b = row.querySelector('.d-action');
      b.textContent = tUi('askScheme');
      b.onclick = () => triggerQuery(s.query);
      list.append(row);
    }
  } else {
    for (const r of d.rti) {
      const row = document.createElement('div');
      row.className = 'd-row';
      if (r.action === 'url') {
        row.innerHTML = '<div class="d-info"><div class="d-title"></div><div class="d-meta"></div></div><a class="d-action" target="_blank" rel="noopener noreferrer">Open Portal ↗</a>';
        row.querySelector('.d-title').textContent = r.title;
        row.querySelector('.d-meta').textContent = r.meta;
        row.querySelector('.d-action').href = r.url;
      } else {
        row.innerHTML = '<div class="d-info"><div class="d-title"></div><div class="d-meta"></div></div><button type="button" class="d-action"></button>';
        row.querySelector('.d-title').textContent = r.title;
        row.querySelector('.d-meta').textContent = r.meta;
        const b = row.querySelector('.d-action');
        b.textContent = tUi('copyRti');
        b.onclick = async () => {
          try { await navigator.clipboard.writeText(r.template); } catch { }
          b.textContent = tUi('copied');
          setTimeout(() => { b.textContent = tUi('copyRti'); }, 1800);
        };
      }
      list.append(row);
    }
  }
}

function triggerQuery(text) {
  const input = $('#q');
  const form = $('#ask');
  if (input && form) {
    input.value = text;
    hideSuggest();
    form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    setTimeout(() => {
      const ans = $('#answer');
      if (ans && !ans.hidden) ans.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 150);
  }
}

// ---------------- Instant Search Suggestions ----------------
let suggestActive = -1;
function hideSuggest() {
  const box = $('#instantSuggest');
  if (box) { box.hidden = true; box.textContent = ''; }
  suggestActive = -1;
}

function renderSuggest(query) {
  const box = $('#instantSuggest');
  if (!box) return;
  const q = (query || '').trim().toLowerCase();
  const matches = q
    ? SUGGESTIONS.filter(s => (s.title + ' ' + s.sub + ' ' + s.tag + ' ' + (s.query || '')).toLowerCase().includes(q)).slice(0, 6)
    : SUGGESTIONS.slice(0, 5);

  if (!matches.length) { hideSuggest(); return; }
  box.textContent = '';
  matches.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'suggest-item' + (idx === suggestActive ? ' active' : '');
    const tagCls = item.type === 'scheme' ? 'scheme' : item.type === 'rti' ? 'rti' : '';
    btn.innerHTML = '<span class="suggest-main"><span class="suggest-title"></span><span class="suggest-sub"></span></span><span class="suggest-tag ' + tagCls + '"></span>';
    btn.querySelector('.suggest-title').textContent = item.title;
    btn.querySelector('.suggest-sub').textContent = item.sub;
    btn.querySelector('.suggest-tag').textContent = item.tag;
    btn.onmousedown = e => e.preventDefault();
    btn.onclick = () => {
      if (item.type === 'district') {
        const dIdx = DISTRICTS.findIndex(x => x.id === item.id);
        if (dIdx >= 0) {
          activeDistrictIdx = dIdx;
          renderDossier();
          const d = DISTRICTS[dIdx];
          if (window.VH && window.VH.setDistrict) {
            window.VH.setDistrict({ code: d.code, name: d.label.split(',')[0], state: d.label.split(',')[1].trim(), state_code: d.stateCode });
          }
        }
        hideSuggest();
      } else {
        triggerQuery(item.query);
      }
    };
    box.append(btn);
  });
  box.hidden = false;
}

// ---------------- 3D Isometric Topography Canvas ----------------
function drawTopo() {
  const canvas = $('#civicMapCanvas');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = Math.round(rect.width);
  const H = Math.round(rect.height);
  if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
    canvas.width = W * dpr;
    canvas.height = H * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  const project = (u, v) => {
    const cx = W * 0.5;
    const cy = H * 0.14;
    const spanX = Math.min(W * 0.44, 240);
    const spanY = H * 0.40;
    const x = cx + (u - v) * spanX;
    const y = cy + (u + v) * spanY;
    return [x, y];
  };

  const corners = [project(0, 0), project(1, 0), project(1, 1), project(0, 1)];
  ctx.save();
  ctx.beginPath();
  corners.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = 'rgba(255, 252, 245, 0.55)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(180, 165, 140, 0.55)';
  ctx.lineWidth = 1;
  ctx.stroke();

  const steps = 10;
  ctx.strokeStyle = 'rgba(176, 162, 138, 0.36)';
  ctx.lineWidth = 0.85;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const [x1, y1] = project(t, 0);
    const [x2, y2] = project(t, 1);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();

    const [x3, y3] = project(0, t);
    const [x4, y4] = project(1, t);
    ctx.beginPath(); ctx.moveTo(x3, y3); ctx.lineTo(x4, y4); ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(22, 38, 70, 0.08)';
  ctx.lineWidth = 1;
  for (let r = 1; r <= 3; r++) {
    const [cx, cy] = project(0.5, 0.5);
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 42, r * 20, -0.15, 0, Math.PI * 2);
    ctx.stroke();
  }

  pinBoxes = [];
  const order = DISTRICTS.map((_, i) => i).sort((a, b) => (a === activeDistrictIdx ? 1 : b === activeDistrictIdx ? -1 : 0));
  for (const idx of order) {
    const d = DISTRICTS[idx];
    const isAct = idx === activeDistrictIdx;
    const [px, py] = project(d.gridX, d.gridY);
    const stemH = isAct ? 36 : 24;

    if (isAct) {
      const pulse = (animPhase % 1);
      ctx.beginPath();
      ctx.ellipse(px, py, 8 + pulse * 16, 4 + pulse * 8, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(196, 77, 41, ' + Math.max(0, 0.55 - pulse * 0.55) + ')';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.ellipse(px, py, isAct ? 10 : 6, isAct ? 5 : 3, 0, 0, Math.PI * 2);
    ctx.strokeStyle = isAct ? '#C44D29' : 'rgba(22, 38, 70, 0.35)';
    ctx.lineWidth = isAct ? 1.5 : 1;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, py - stemH);
    ctx.strokeStyle = isAct ? '#C44D29' : '#4E5D78';
    ctx.lineWidth = isAct ? 2 : 1.25;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(px, py - stemH, isAct ? 4.5 : 3, 0, Math.PI * 2);
    ctx.fillStyle = isAct ? '#C44D29' : '#162646';
    ctx.fill();

    const text = d.short + ' · ' + d.officesCount + ' OFFICES';
    ctx.font = '600 10.5px "IBM Plex Mono", ui-monospace, monospace';
    const tw = ctx.measureText(text).width;
    const bw = tw + 16;
    const bh = 22;
    const bx = Math.max(8, Math.min(W - bw - 8, px - bw / 2));
    const by = Math.max(6, py - stemH - bh - 7);

    ctx.fillStyle = isAct ? '#162646' : 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = isAct ? '#162646' : '#D5CCB9';
    ctx.lineWidth = 1;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(bx, by, bw, bh, 5);
    else ctx.rect(bx, by, bw, bh);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isAct ? '#FFFFFF' : '#162646';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + 8, by + bh / 2 + 0.5);

    pinBoxes.push({ idx, x: bx - 4, y: by - 4, w: bw + 8, h: bh + stemH + 14 });
  }
  ctx.restore();
}

function startTopoLoop() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  drawTopo();
  if (reduced) return;
  let rafId = 0;
  const tick = () => {
    animPhase += 0.012;
    drawTopo();
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);
  window.addEventListener('resize', drawTopo, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(rafId);
    else rafId = requestAnimationFrame(tick);
  });
}

function initCiviUI() {
  document.querySelectorAll('.lang-seg').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.quickLang;
      if (window.VH && window.VH.setLang) window.VH.setLang(code);
      else syncLangUI(code);
    });
  });

  window.addEventListener('vh:lang', e => {
    syncLangUI(e.detail?.lang || 'en');
  });

  document.querySelectorAll('.dpill').forEach((btn, i) => {
    btn.addEventListener('click', () => {
      activeDistrictIdx = i;
      renderDossier();
      drawTopo();
    });
  });
  document.querySelectorAll('.ctab').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.ctab;
      renderDossier();
    });
  });

  const canvas = $('#civicMapCanvas');
  if (canvas) {
    canvas.addEventListener('click', e => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      for (const p of [...pinBoxes].reverse()) {
        if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) {
          activeDistrictIdx = p.idx;
          renderDossier();
          drawTopo();
          break;
        }
      }
    });
  }

  const qInput = $('#q');
  if (qInput) {
    qInput.addEventListener('focus', () => renderSuggest(qInput.value));
    qInput.addEventListener('input', () => { suggestActive = -1; renderSuggest(qInput.value); });
    qInput.addEventListener('blur', () => setTimeout(hideSuggest, 140));
    qInput.addEventListener('keydown', e => {
      const box = $('#instantSuggest');
      if (!box || box.hidden) return;
      const items = [...box.querySelectorAll('.suggest-item')];
      if (!items.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        suggestActive = (suggestActive + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle('active', i === suggestActive));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        suggestActive = (suggestActive - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle('active', i === suggestActive));
      } else if (e.key === 'Enter' && suggestActive >= 0) {
        e.preventDefault();
        items[suggestActive].click();
      } else if (e.key === 'Escape') {
        hideSuggest();
      }
    });
  }

  const qaDist = $('#qaDistrictBtn');
  if (qaDist) qaDist.addEventListener('click', () => $('#distBtn')?.click());
  const qaRti = $('#qaRtiBtn');
  if (qaRti) qaRti.addEventListener('click', () => document.querySelector('.tile[data-tile="complaint"]')?.click());

  syncLangUI(document.documentElement.lang || 'en');
  setTimeout(() => syncLangUI(document.documentElement.lang || 'en'), 120);
  renderDossier();
  startTopoLoop();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initCiviUI);
else initCiviUI();
