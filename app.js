const D = window.KARNALA_DATA;
const Q = D.quadrats, S = D.species, T = D.trees, P = D.pooled, C = D.correlations;
const GC = { 1: '#28553d', 2: '#416b79', 3: '#b77736', 4: '#9d5355' };

let lang = 'en';
let selectedQ = null;
let selectedGroup = 0;
let activeMetric = 'den';
let activeCorr = 0;
const charts = {};
let lenis = null;

const MARATHI_SPECIES = {
  'Tectona grandis': 'साग (Saag)',
  'Mangifera indica': 'आंबा (Amba)',
  'Terminalia elliptica': 'ऐन (Ain)',
  'Miliusa tomentosa': 'हुंब (Humb)',
  'Lannea coromandelica': 'शेमत (Shemat)',
  'Grewia tiliifolia': 'धामण (Dhaman)',
  'Lagerstroemia microcarpa': 'नाना (Nana)',
  'Neolamarckia cadamba': 'कदंब (Kadam)',
  'Terminalia bellirica': 'बेहडा (Behda)',
  'Pongamia pinnata': 'करंज (Karanj)',
  'Terminalia alata': 'ऐन / सादडा (Ain)',
  'Erythrina variegata': 'पांगारा (Pangara)',
  'Syzygium cumini': 'जांभूळ (Jambhul)',
  'Garcinia indica': 'कोकम (Kokum)',
  'Ceiba pentandra': 'पांढरी सावर (Savar)',
  'Aegle marmelos': 'बेल (Bel)',
  'Anogeissus latifolia': 'धावडा (Dhavada)',
  'Careya arborea': 'कुंभी (Kumbhi)',
  'Ficus benghalensis': 'वड (Vad)',
  'Ficus racemosa': 'उंबर (Umbar)',
  'Saraca asoca': 'सीता अशोक (Ashoka)',
  'Bauhinia racemosa': 'आपटा (Apta)',
  'Schleichera oleosa': 'कुसुम (Kusum)',
  'Sterculia urens': 'कडाय / कळई (Karaya)'
};

const I18N = {
  en: {
    brandTitle: 'Karnala Bird Sanctuary',
    brandSub: 'Raigad, Maharashtra · Sahyadri Ecological Atlas',
    contextHeading: 'Site context',
    dlRaw: 'Raw dataset (.xlsx)',
    dlReportSoon: 'Report (coming soon)',
    tabRaw: 'Raw dataset viewer',
    rawHeading: 'Raw Combined Dataset Viewer & CSV Converter',
    rawSub: 'Inspect every sheet of the original Karnala_Combined_Data.xlsx directly in your browser, convert any sheet to CSV, or download the raw Excel workbook.',
    rawSheetLabel: 'Sheet:',
    convertCsv: 'Convert sheet to CSV',
    dlRawBtn: 'Download raw .xlsx',
    heroBadge: 'Panvel, Raigad District, Maharashtra · Sahyadri Western Ghats (12.11 km²)',
    heroTitle: 'Karnala Bird Sanctuary Field Atlas',
    heroDesc: 'A field record from the foothills of Karnala Fort. Explore 24 survey plots, 258 measured trees, and 36 species alongside canopy structure and microclimate observations.',
    ctaExplore: 'Explore the atlas',
    ctaRaw: 'Inspect raw dataset',
    h1Title: 'A forest below the fort',
    h1Desc: "Karnala lies beneath Pandu's Tower on a historic Konkan trade route. It became Maharashtra's first bird sanctuary in 1968.",
    h2Title: 'The Western Ghats canopy',
    h2Desc: 'Teak, mango, ain, humb, dhaman, and kadam shape a moist deciduous forest that shelters resident and migratory birds.',
    h3Title: 'How the survey was made',
    h3Desc: 'Four teams measured trees in 24 plots, mapped each plot with GPS, and recorded heat and surface temperatures.',
    tabOverview: 'GIS map & overview',
    tabStructure: 'Stand structure',
    tabIvi: 'Phytosociology & IVI',
    tabClimate: 'Microclimate & correlations',
    tabInventory: 'Tree inventory (258)',
    mapHeading: 'Where the 24 plots were measured',
    mapSub: 'Switch map layers or select a plot to see its trees, diversity, and temperature.',
    compareHeading: 'Compare the 24 plots',
    compareSub: 'Choose a measure to see how the four groups differ.',
    compareLabel: 'Compare by:',
    dbhHeading: 'Tree diameter (cm)',
    dbhSub: 'How the 258 measured trees are spread across diameter classes.',
    heightHeading: 'Tree height (m)',
    heightSub: 'The vertical structure of the surveyed canopy.',
    iviHeading: 'Top 15 Species by Sanctuary-Level IVI',
    iviSub: 'Stacked Importance Value Index (Relative Density + Relative Frequency + Relative Dominance).',
    countHeading: 'Top 15 Species by Stem Abundance (N)',
    countSub: 'Pooled individual counts across all 24 quadrats.',
    iviTableHeading: 'Consolidated Sanctuary-Level Phytosociological Table (36 Species)',
    climateHeading: 'Air, heat stress, and surface temperature',
    climateSub: 'Temperature readings across all 24 plots.',
    corrHeading: 'Vegetation–Microclimate Relationship Explorer',
    corrLabel: 'Relationship:',
    corrTableHeading: 'Pearson (r) & Spearman (ρ) Summary',
    corrTableSub: 'Quantitative correlation matrix across all n = 24 quadrats.',
    invHeading: 'Consolidated Tree Inventory (258 Individual Trees)',
    invSub: 'Search by scientific name, local Marathi name, or quadrat ID (e.g. G1-Q3, Tectona, Saag).',
    exportCsv: 'Export filtered CSV',
    colSci: 'Scientific Name',
    colLocal: 'Local / Marathi Name',
    colPat: 'Pattern',
    colVeg: 'Vegetation',
    colClim: 'Microclimate',
    footerText: 'Karnala Bird Sanctuary Consolidated Ecological Atlas · BS in Analytics & Sustainability Studies (2024–28), TISS Mumbai · Raigad, Maharashtra',
    kpis: ['Sampled Quadrats (0.24 ha)', 'Enumerated Trees (N)', 'Tree Species Richness (S)', 'Stand Density (trees/ha)', "Pooled Shannon (H') · 1-D", 'Mean Air Temp · WBGT'],
    allGroups: 'All 4 Groups',
    allQuadrats: 'All 24 Quadrats',
    dbhNote: '<strong>Interpretation:</strong> 73.3% of all trees (189 stems) fall below 30 cm DBH, indicating active natural regeneration, anchored by 37 mature veteran trees (>50 cm DBH, 14.3%) driving basal area.',
    heightNote: '<strong>Interpretation:</strong> Nearly two-thirds of trees (63.2%) occupy the 5–10 m mid-canopy layer, while 12 emergent trees (>15 m) provide upper-canopy habitat for Karnala’s resident and migratory birds.',
    iviNote: '<strong>Phytosociological Synthesis:</strong> <em>Tectona grandis</em> (Saag, IVI = 68.71) leads in abundance (N = 98) and frequency (70.8%), while <em>Mangifera indica</em> (Amba, IVI = 50.59) dominates basal area (37.23% RDo). Whitford’s A/F ratio confirms contagious (clumped) distribution across microhabitats.',
    climateNote: '<strong>Microclimate Synthesis:</strong> Ambient air temperature (mean 32.58 °C) and WBGT (28.91 °C) covary closely across quadrats, while shaded forest-floor surface temperature (29.58 °C) averages 3.0 °C cooler than air temperature.',
    metricNotes: {
      den: '<strong>Density:</strong> Averages 1,075 trees/ha (range 400 in G1-Q1/Q2 to 1,700 in G1-Q3/G4-Q3). Group 4 holds the densest regenerating pole stands.',
      bah: '<strong>Basal Area:</strong> Right-skewed (mean 159.44 m²/ha) due to veteran <em>Mangifera indica</em> and <em>Miliusa tomentosa</em> trunks in Group 2 (G2-Q6).',
      dbh: '<strong>Mean DBH:</strong> Averages 28.39 cm across 258 trees, contrasting young sapling plots (G1-Q2: 3.84 cm) with relic mature stands (G2-Q6: 139.75 cm).',
      h: '<strong>Mean Height:</strong> Averages 8.36 m, tallest in Group 3 sheltered valley plots (up to 13.38 m in G3-Q5).',
      shannon: "<strong>Shannon H':</strong> Quadrat diversity ranges from 0.429 (G2-Q4) to 1.992 (G4-Q6), while pooled sanctuary H' reaches 2.581 due to high spatial turnover.",
      simpson: '<strong>Simpson 1-D:</strong> 20 of 24 quadrats exceed 0.50 (peaking at 0.852 in G4-Q6), showing balanced coexistence outside Teak/Ain-dominated patches.',
      T: '<strong>Air Temperature:</strong> Ranges from 28.4 °C (G1-Q1) to 38.5 °C (G4-Q4), reflecting diurnal progression and canopy gap exposure.',
      W: '<strong>WBGT:</strong> Averages 28.91 °C (3.7 °C below dry-bulb air temp), demonstrating radiative heat shielding by the Sahyadri canopy.',
      sf: '<strong>Surface Temp:</strong> Drops to 24.75 °C over shaded leaf litter (G4-Q1) and rises to 33.73 °C in sunlit gaps (G4-Q3).'
    }
  },
  mr: {
    brandTitle: 'कर्नाळा पक्षी अभयारण्य',
    brandSub: 'रायगड, महाराष्ट्र · सह्याद्री पर्यावरणीय ॲटलस',
    contextHeading: 'स्थळ संदर्भ',
    dlRaw: 'मूळ डेटा (.xlsx)',
    dlReportSoon: 'अहवाल (लवकरच)',
    tabRaw: 'मूळ डेटा पहा',
    rawHeading: 'मूळ एकत्रित डेटा संच (Excel Viewer आणि CSV रूपांतरण)',
    rawSub: 'मूळ Karnala_Combined_Data.xlsx मधील सर्व शीट्स थेट ब्राउझरमध्ये पहा, कोणत्याही शीटचे CSV मध्ये रूपांतर करा किंवा मूळ Excel फाईल डाउनलोड करा.',
    rawSheetLabel: 'शीट निवडा:',
    convertCsv: 'CSV मध्ये रूपांतरित करा',
    dlRawBtn: 'मूळ .xlsx डाउनलोड करा',
    heroBadge: 'पनवेल, जिल्हा रायगड, महाराष्ट्र · सह्याद्री पश्चिम घाट (१२.११ चौ. किमी)',
    heroTitle: 'कर्नाळा पक्षी अभयारण्य: वन क्षेत्रीय ॲटलस',
    heroDesc: 'कर्नाळा किल्ल्याच्या पायथ्याशी केलेल्या क्षेत्रीय अभ्यासाची नोंद. २४ नमुना क्षेत्रे, २५८ मोजलेली झाडे आणि ३६ प्रजातींसह वनरचना व सूक्ष्महवामान पाहा.',
    ctaExplore: 'पर्यावरणीय ॲटलस पहा',
    ctaRaw: 'मूळ डेटा संच पहा',
    h1Title: 'कर्नाळा किल्ला आणि रायगडचा वारसा',
    h1Desc: '१२५ फूट उंच पांडूचा बुरूज (बेसॉल्ट सुळका) असलेला कर्नाळा किल्ला छत्रपती शिवाजी महाराजांच्या काळात कोकण–बोरघाट मार्गाचे रक्षण करत होता; १९६८ मध्ये हे महाराष्ट्राचे पहिले पक्षी अभयारण्य घोषित झाले.',
    h2Title: 'पश्चिम घाटातील पानझडी वनसंपदा',
    h2Desc: 'साग, जुने आंबा वृक्ष, ऐन, हुंब, धामण आणि कदंब यांनी समृद्ध असलेले हे सह्याद्रीचे जंगल १५० हून अधिक स्थानिक व स्थलांतरित पक्ष्यांचे आश्रयस्थान आहे.',
    h3Title: '२४-चौरस क्षेत्रीय सर्वेक्षण (गट १ ते ४)',
    h3Desc: 'WGS84 GPS नकाशा, वृक्षांचा व्यास (DBH) व उंची मोजमाप, IVI वनस्पती समाजशास्त्र, WBGT उष्णता निर्देशांक आणि FLIR थर्मल इमेजरी यांचा एकत्रित अभ्यास.',
    tabOverview: 'नकाशा आणि आढावा',
    tabStructure: 'वृक्ष रचना',
    tabIvi: 'वनस्पती समाजशास्त्र (IVI)',
    tabClimate: 'सूक्ष्महवामान आणि सहसंबंध',
    tabInventory: 'वृक्ष यादी (२५८)',
    mapHeading: 'एकत्रित २४ चौरसांचे भौगोलिक वितरण (GIS नकाशा)',
    mapSub: 'उपग्रह (Satellite), भूप्रदेश (Topo) आणि रस्ता नकाशा यामध्ये बदला. स्थानिक वृक्ष रचना व तापमान पाहण्यासाठी कोणत्याही बिंदूवर क्लिक करा.',
    compareHeading: 'सर्व २४ चौरसांची तुलनात्मक पाहणी',
    compareSub: 'गट १ ते ४ मधील वृक्ष घनता, विविधता किंवा तापमानाची तुलना करण्यासाठी घटक निवडा.',
    compareLabel: 'तुलनेचा घटक:',
    dbhHeading: 'बुंध्याचा व्यास (DBH) वर्गीकरण (सेमी)',
    dbhSub: 'सर्व २५८ वृक्षांच्या व्यासाचे वितरण.',
    heightHeading: 'वृक्षांची उंची वर्गीकरण (मीटर)',
    heightSub: 'अभयारण्यातील वनछत्राची उभी रचना.',
    iviHeading: 'IVI नुसार प्रमुख १५ वृक्ष प्रजाती',
    iviSub: 'महत्त्व मूल्य निर्देशांक (सापेक्ष घनता + सापेक्ष वारंवारता + सापेक्ष वर्चस्व).',
    countHeading: 'वृक्ष संख्येनुसार (N) प्रमुख १५ प्रजाती',
    countSub: 'सर्व २४ चौरसांमधील एकत्रित वृक्ष संख्या.',
    iviTableHeading: 'एकत्रित वनस्पती समाजशास्त्र व IVI तक्ता (३६ प्रजाती)',
    climateHeading: 'चौरसनिहाय हवा तापमान, WBGT आणि भूपृष्ठ तापमान',
    climateSub: 'गट १ ते ४ मधील सूक्ष्महवामानाचा कल.',
    corrHeading: 'वनस्पती रचना आणि सूक्ष्महवामान सहसंबंध',
    corrLabel: 'सहसंबंध निवडा:',
    corrTableHeading: 'पिअरसन (r) व स्पिअरमन (ρ) सहसंबंध तक्ता',
    corrTableSub: 'सर्व n = २४ चौरसांमधील सांख्यिकीय सहसंबंध.',
    invHeading: 'एकत्रित वृक्ष यादी (२५८ वृक्ष)',
    invSub: 'शास्त्रीय नाव, मराठी नाव किंवा चौरस क्रमांक शोधा (उदा. G1-Q3, साग, आंबा).',
    exportCsv: 'CSV डाउनलोड करा',
    colSci: 'शास्त्रीय नाव',
    colLocal: 'स्थानिक / मराठी नाव',
    colPat: 'वितरण पद्धत',
    colVeg: 'वनस्पती घटक',
    colClim: 'हवामान घटक',
    footerText: 'कर्नाळा पक्षी अभयारण्य एकत्रित पर्यावरणीय ॲटलस · TISS मुंबई · रायगड, महाराष्ट्र',
    kpis: ['नमूना चौरस (०.२४ हेक्टर)', 'एकूण वृक्ष संख्या (N)', 'वृक्ष प्रजाती विविधता (S)', 'वृक्ष घनता (वृक्ष/हेक्टर)', "शॅनन (H') · सिम्पसन (1-D)", 'सरासरी तापमान · WBGT'],
    allGroups: 'सर्व ४ गट',
    allQuadrats: 'सर्व २४ चौरस',
    dbhNote: '<strong>निष्कर्ष:</strong> एकूण ७३.३% वृक्ष (१८९) ३० सेमी पेक्षा कमी व्यासाचे आहेत, जे नैसर्गिक पुनरुत्पादन दर्शवतात; तर ३७ मोठे जुने वृक्ष (>५० सेमी DBH) जंगलाचे जैववस्तुमान टिकवून ठेवतात.',
    heightNote: '<strong>निष्कर्ष:</strong> ६३.२% वृक्ष ५–१० मीटर मध्यम स्तरात आहेत, तर १५ मीटरपेक्षा उंच १२ वृक्ष कर्नाळ्यातील स्थानिक व स्थलांतरित पक्ष्यांसाठी महत्त्वाचा अधिवास तयार करतात.',
    iviNote: '<strong>वनस्पती समाजशास्त्र निष्कर्ष:</strong> <em>Tectona grandis</em> (साग, IVI = ६८.७१) संख्या व वारंवारतेत प्रथम आहे, तर <em>Mangifera indica</em> (आंबा, IVI = ५०.५९) बुंध्याच्या क्षेत्रफळात (३७.२३% RDo) आघाडीवर आहे.',
    climateNote: '<strong>सूक्ष्महवामान निष्कर्ष:</strong> हवेचे तापमान (सरासरी ३२.५८ °C) आणि WBGT (२८.९१ °C) एकत्र बदलतात, तर सावलीतील जमिनीचे तापमान (२९.५८ °C) हवेपेक्षा सरासरी ३.० °C थंड राहते.',
    metricNotes: {
      den: '<strong>वृक्ष घनता:</strong> सरासरी १,०७५ वृक्ष/हेक्टर (किमान ४०० ते कमाल १,७००). गट ४ मध्ये नवीन वृक्षांची घनता सर्वाधिक आहे.',
      bah: '<strong>बुंध्याचे क्षेत्रफळ (Basal Area):</strong> सरासरी १५९.४४ चौ.मी./हेक्टर; गट २ मधील जुन्या आंबा व हुंब वृक्षांमुळे (G2-Q6) हे मूल्य सर्वाधिक आहे.',
      dbh: '<strong>सरासरी DBH:</strong> २८.३९ सेमी; तरुण झाडांच्या चौरसांपासून (३.८४ सेमी) जुन्या वृक्षांपर्यंत (१३९.७५ सेमी) मोठी विविधता आहे.',
      h: '<strong>सरासरी उंची:</strong> ८.३६ मीटर; गट ३ मधील दरीच्या भागात उंच वृक्ष आढळतात (कमाल १३.३८ मी).',
      shannon: "<strong>शॅनन विविधता (H'):</strong> चौरस स्तरावर ०.४२९ ते १.९९२, तर संपूर्ण अभयारण्यासाठी २.५८१ आहे.",
      simpson: '<strong>सिम्पसन (1-D):</strong> २४ पैकी २० चौरसांमध्ये ०.५० पेक्षा जास्त विविधता आहे (G4-Q6 मध्ये कमाल ०.८५२).',
      T: '<strong>हवेचे तापमान:</strong> २८.४ °C ते ३८.५ °C दरम्यान; दुपारच्या वेळेत व मोकळ्या जागेत तापमान वाढलेले दिसते.',
      W: '<strong>WBGT:</strong> सरासरी २८.९१ °C (हवेच्या तापमानापेक्षा ३.७ °C कमी), जे वनछत्राचा थंडावा दर्शवते.',
      sf: '<strong>भूपृष्ठ तापमान:</strong> दाट सावलीत २४.७५ °C (G4-Q1) तर उन्हाच्या पट्ट्यात ३३.७३ °C (G4-Q3) नोंदवले गेले.'
    }
  }
};

const METRICS = [
  ['den', 'Density (trees/ha)', 'वृक्ष घनता (वृक्ष/हेक्टर)'],
  ['bah', 'Basal Area (m²/ha)', 'बुंध्याचे क्षेत्रफळ (चौ.मी./हेक्टर)'],
  ['dbh', 'Mean DBH (cm)', 'सरासरी DBH (सेमी)'],
  ['h', 'Mean Height (m)', 'सरासरी उंची (मीटर)'],
  ['shannon', "Shannon Diversity (H')", "शॅनन विविधता (H')"],
  ['simpson', 'Simpson Diversity (1−D)', 'सिम्पसन विविधता (1−D)'],
  ['T', 'Air Temperature (°C)', 'हवेचे तापमान (°C)'],
  ['W', 'WBGT (°C)', 'WBGT (°C)'],
  ['sf', 'Surface Temp (°C)', 'भूपृष्ठ तापमान (°C)']
];

// Initialize Leaflet Map with 100% Open-Source / Zero-API-Key Tile Layers
const map = L.map('map').setView([18.8925, 73.1152], 15);
const satLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: '© Esri World Imagery', maxZoom: 19 }).addTo(map);
const topoLayer = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { attribution: '© OpenTopoMap (CC-BY-SA)', maxZoom: 17 });
const osmDeLayer = L.tileLayer('https://tile.openstreetmap.de/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors', maxZoom: 18 });
const esriTopo = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', { attribution: '© Esri World Topo', maxZoom: 19 });
L.control.layers({ 'Satellite imagery': satLayer, 'OpenTopoMap (Sahyadri)': topoLayer, 'OpenStreetMap (OSM)': osmDeLayer, 'Esri topographic': esriTopo }).addTo(map);

const markers = {};
const bounds = [];
Q.forEach(q => {
  if (q.lat && q.lon) {
    bounds.push([q.lat, q.lon]);
    const m = L.circleMarker([q.lat, q.lon], {
      radius: 8, fillColor: GC[q.Group], color: '#ffffff', weight: 2, fillOpacity: 0.92
    }).addTo(map);
    m.bindTooltip(`<b>${q.QID}</b> (G${q.Group})<br>Trees: ${q.n} · Spp: ${q.s}<br>Air: ${q.T}°C · Surf: ${q.sf}°C`);
    m.on('click', () => { selectedQ = (selectedQ === q.QID ? null : q.QID); renderOverview(); });
    markers[q.QID] = m;
  }
});
if (bounds.length) map.fitBounds(bounds, { padding: [35, 35] });

function setLang(l) {
  lang = l;
  document.body.classList.toggle('mr', l === 'mr');
  document.getElementById('btnEn').classList.toggle('active', l === 'en');
  document.getElementById('btnMr').classList.toggle('active', l === 'mr');
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
  renderAll();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}

function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.getAttribute('data-theme') === 'dark';
  root.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('themeBtn').textContent = isDark ? 'Dark' : 'Light';
  renderAll();
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'overview') setTimeout(() => map.invalidateSize(), 120);
    renderAll();
    if (lenis) lenis.resize();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    animatePanel(document.getElementById('tab-' + btn.dataset.tab));
  });
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function initSmoothScroll() {
  if (!window.Lenis) return;
  document.querySelectorAll('.table-wrap').forEach(el => el.setAttribute('data-lenis-prevent', ''));
  lenis = new Lenis({
    duration: 1.05,
    anchors: { offset: -96 },
    autoRaf: !window.gsap
  });
  if (window.gsap) {
    if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
}

function startAtlas() {
  const loading = document.getElementById('loadingScreen');
  const finish = () => { loading?.remove(); initMotion(); };
  if (!loading || !window.gsap || reducedMotion.matches) { finish(); return; }
  gsap.timeline({ onComplete: finish })
    .to('.loading-progress', { scaleX: 1, duration: .7, ease: 'power2.inOut' })
    .to(loading, { yPercent: -100, duration: .55, ease: 'power3.inOut' }, '+=.12');
}

function animatePanel(panel) {
  if (!window.gsap || reducedMotion.matches) return;
  const cards = panel.querySelectorAll('.card');
  gsap.killTweensOf(cards);
  gsap.fromTo(cards,
    { opacity: .65, y: 20 },
    { opacity: 1, y: 0, duration: .58, ease: 'power3.out', stagger: .085, clearProps: 'all' }
  );
}

function initMotion() {
  if (!window.gsap || reducedMotion.matches) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.landing-index', { y: 12, duration: .55 })
    .from('.landing-hero h1', { y: 32, duration: .9 }, '-=.22')
    .from('.landing-lead', { y: 18, duration: .68 }, '-=.52')
    .from('.landing-cta', { y: 14, duration: .55 }, '-=.38')
    .from('.sahyadri-svg', { y: 24, duration: .9 }, '-=.9')
    .from('.ridge-back', { y: 24, duration: 1 }, '-=.8')
    .from('.ridge-mid', { y: 26, duration: .9 }, '-=.8')
    .from('.ridge-front', { y: 30, duration: .8 }, '-=.7')
    .from('.fort-mark', { y: 34, duration: .9 }, '-=.6')
    .from('.ridge-birds path', { x: -20, duration: .6, stagger: .16 }, '-=.3');

  gsap.to('.ridge-birds', { x: 12, y: -4, duration: 5, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  if (!window.ScrollTrigger) return;
  gsap.from('.site-context-list > div', {
    scrollTrigger: { trigger: '.site-context', start: 'top 82%', once: true },
    y: 24, duration: .65, stagger: .12, ease: 'power3.out', clearProps: 'all'
  });
  gsap.from('.context-marker', {
    scrollTrigger: { trigger: '.site-context', start: 'top 82%', once: true },
    rotation: -90, scale: .7, duration: 1, ease: 'power3.out'
  });
  gsap.from('.kpi-card', {
    scrollTrigger: { trigger: '#kpiGrid', start: 'top 84%', once: true },
    y: 28, duration: .65, stagger: .075, ease: 'power3.out', clearProps: 'all'
  });
  gsap.from('.kpi-icon', {
    scrollTrigger: { trigger: '#kpiGrid', start: 'top 84%', once: true },
    scale: .4, rotation: -18, duration: .7, stagger: .075, ease: 'back.out(1.4)'
  });
  gsap.from('#tab-overview > .grid-2 > .card', {
    scrollTrigger: { trigger: '#tab-overview', start: 'top 82%', once: true },
    y: 24, duration: .7, stagger: .12, ease: 'power3.out', clearProps: 'all'
  });
}

function cssVar(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
function chartColor(group) {
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  return dark ? ({ 1: '#a0c59b', 2: '#a0c4ce', 3: '#e2ae6d', 4: '#e1a2a1' })[group] : GC[group];
}
function mkChart(id, cfg) {
  if (charts[id]) charts[id].destroy();
  Chart.defaults.color = cssVar('--muted');
  Chart.defaults.borderColor = cssVar('--border');
  Chart.defaults.font.size = 14;
  cfg.options = Object.assign({ responsive: true, maintainAspectRatio: false }, cfg.options || {});
  charts[id] = new Chart(document.getElementById(id), cfg);
}

function renderKPIs() {
  const labels = I18N[lang].kpis;
  const icons = [
    '<rect x="5" y="5" width="12" height="12"/><rect x="23" y="5" width="12" height="12"/><rect x="5" y="23" width="12" height="12"/><rect x="23" y="23" width="12" height="12"/>',
    '<path d="M20 35V19M14 35h12M20 5c-7 0-12 5-12 11 0 5 4 9 12 9s12-4 12-9C32 10 27 5 20 5Z"/>',
    '<path d="M8 31C8 16 20 7 34 7c0 14-9 26-24 26M10 33c8-9 14-14 22-19"/>',
    '<path d="M7 34V23h7v11M17 34V15h7v19M27 34V7h7v27M5 34h31"/>',
    '<circle cx="12" cy="13" r="5"/><circle cx="28" cy="13" r="5"/><circle cx="20" cy="28" r="5"/><path d="M16 16l3 7M24 16l-3 7"/>',
    '<path d="M17 24V9a4 4 0 0 1 8 0v15a9 9 0 1 1-8 0ZM21 16v14M29 10h5M29 16h5"/>'
  ];
  const items = [
    [P.quadrats, labels[0], ''],
    [P.n, labels[1], 'accent'],
    [P.s, labels[2], ''],
    [P.den, labels[3], 'blue'],
    [`${P.shannon} · ${P.simpson}`, labels[4], 'accent'],
    [`${P.T}°C · ${P.W}°C`, labels[5], 'crimson']
  ];
  document.getElementById('kpiGrid').innerHTML = items.map((it, i) =>
    `<div class="kpi-card ${it[2]}"><svg class="kpi-icon" viewBox="0 0 40 40" fill="none" aria-hidden="true">${icons[i]}</svg><div class="kpi-val">${it[0]}</div><div class="kpi-label">${it[1]}</div></div>`
  ).join('');
}

function renderOverview() {
  const dict = I18N[lang];
  // Group filter chips
  document.getElementById('groupFilterChips').innerHTML =
    `<button class="chip ${selectedGroup===0?'active':''}" onclick="filterGroup(0)">${dict.allGroups}</button>` +
    [1,2,3,4].map(g => `<button class="chip ${selectedGroup===g?'active':''}" style="border-left:4px solid ${GC[g]}" onclick="filterGroup(${g})">Group ${g}</button>`).join('');

  const visibleQ = selectedGroup ? Q.filter(q => q.Group === selectedGroup) : Q;
  document.getElementById('quadratChips').innerHTML =
    `<button class="chip ${!selectedQ?'active':''}" onclick="selectQuadrat(null)">${dict.allQuadrats}</button>` +
    visibleQ.map(q => `<button class="chip ${selectedQ===q.QID?'active':''}" onclick="selectQuadrat('${q.QID}')">${q.QID}</button>`).join('');

  Object.entries(markers).forEach(([qid, m]) => {
    const qObj = Q.find(x => x.QID === qid);
    const show = !selectedGroup || qObj.Group === selectedGroup;
    m.setStyle({
      opacity: show ? 1 : 0.15,
      fillOpacity: show ? (qid === selectedQ ? 1 : 0.9) : 0.1,
      radius: qid === selectedQ ? 12 : 8,
      weight: qid === selectedQ ? 3 : 2
    });
  });

  const q = selectedQ ? Q.find(x => x.QID === selectedQ) : null;
  const v = q || P;
  document.getElementById('inspectorCard').innerHTML = `
    <h2>${q ? `${q.QID} · Group ${q.Group}` : (lang==='mr'?'संपूर्ण अभयारण्य (२४ चौरस)':'Entire Sanctuary (All 24 Quadrats)')}</h2>
    <p class="card-sub">${q ? `GPS: ${q.lat}°N, ${q.lon}°E` : '0.24 ha · Panvel, Raigad, Maharashtra'}</p>
    <div class="mini-grid">
      <div class="mini-stat"><b>${v.n}</b><span>${lang==='mr'?'वृक्ष':'Trees'}</span></div>
      <div class="mini-stat"><b>${v.s}</b><span>${lang==='mr'?'प्रजाती':'Species'}</span></div>
      <div class="mini-stat"><b>${v.den}</b><span>${lang==='mr'?'घनता/हे.':'Trees/ha'}</span></div>
      <div class="mini-stat"><b>${v.bah}</b><span>BA (m²/ha)</span></div>
      <div class="mini-stat"><b>${v.dbh} cm</b><span>Mean DBH</span></div>
      <div class="mini-stat"><b>${v.h} m</b><span>${lang==='mr'?'उंची':'Height'}</span></div>
      <div class="mini-stat"><b>${v.shannon}</b><span>Shannon H'</span></div>
      <div class="mini-stat"><b>${v.simpson}</b><span>Simpson 1-D</span></div>
      <div class="mini-stat"><b>${v.J}</b><span>Pielou J'</span></div>
      <div class="mini-stat"><b>${v.T} °C</b><span>${lang==='mr'?'हवा ताप.':'Air Temp'}</span></div>
      <div class="mini-stat"><b>${v.W} °C</b><span>WBGT</span></div>
      <div class="mini-stat"><b>${v.sf} °C</b><span>${lang==='mr'?'भूपृष्ठ':'Surface'}</span></div>
    </div>
  `;

  document.getElementById('groupSummaryCards').innerHTML = [1,2,3,4].map(g => {
    const gq = Q.filter(x => x.Group === g);
    const gt = T.filter(x => x.Group === g);
    const den = (gq.reduce((a,b)=>a+b.den,0)/gq.length).toFixed(0);
    const sh = (gq.reduce((a,b)=>a+b.shannon,0)/gq.length).toFixed(2);
    const air = (gq.reduce((a,b)=>a+b.T,0)/gq.length).toFixed(1);
    return `<div class="card group-card" style="border-top:4px solid ${GC[g]};margin-bottom:0">
      <h3 style="margin-bottom:6px">Group ${g} (${gq.length} Q · ${gt.length} ${lang==='mr'?'वृक्ष':'trees'})</h3>
      <div class="group-card-meta">${lang==='mr'?'घनता':'Density'}: <b>${den}/ha</b> · H': <b>${sh}</b> · ${lang==='mr'?'हवा':'Air'}: <b>${air}°C</b></div>
    </div>`;
  }).join('');
}

window.filterGroup = g => { selectedGroup = g; selectedQ = null; renderOverview(); };
window.selectQuadrat = qid => { selectedQ = qid; renderOverview(); };

function renderStructure() {
  const selEl = document.getElementById('metricSelect');
  if (!selEl.options.length || selEl.dataset.lang !== lang) {
    selEl.innerHTML = METRICS.map(m => `<option value="${m[0]}">${lang==='mr'?m[2]:m[1]}</option>`).join('');
    selEl.value = activeMetric;
    selEl.dataset.lang = lang;
    selEl.onchange = e => { activeMetric = e.target.value; renderStructure(); };
  }
  const mDef = METRICS.find(m => m[0] === activeMetric);
  mkChart('chartMetric', {
    type: 'bar',
    data: {
      labels: Q.map(q => q.QID),
      datasets: [{ label: lang==='mr'?mDef[2]:mDef[1], data: Q.map(q => q[activeMetric]), backgroundColor: Q.map(q => chartColor(q.Group)), borderRadius: 0 }]
    },
    options: { plugins: { legend: { display: false } } }
  });
  document.getElementById('metricNote').innerHTML = I18N[lang].metricNotes[activeMetric];

  const bin = (arr, edges) => { const r = Array(edges.length+1).fill(0); arr.forEach(x => { const i = edges.findIndex(e => x < e); r[i<0?edges.length:i]++; }); return r; };
  mkChart('chartDBH', {
    type: 'bar',
    data: { labels: ['<10','10–20','20–30','30–40','40–50','50+'], datasets: [{ data: bin(T.map(t=>t.DBH),[10,20,30,40,50]), backgroundColor: chartColor(1), borderRadius: 0 }] },
    options: { plugins: { legend: { display: false } } }
  });
  document.getElementById('dbhNote').innerHTML = I18N[lang].dbhNote;

  mkChart('chartHeight', {
    type: 'bar',
    data: { labels: ['<5','5–10','10–15','15–20','20+'], datasets: [{ data: bin(T.filter(t=>t.Height).map(t=>t.Height),[5,10,15,20]), backgroundColor: chartColor(2), borderRadius: 0 }] },
    options: { plugins: { legend: { display: false } } }
  });
  document.getElementById('heightNote').innerHTML = I18N[lang].heightNote;
}

function renderIVI() {
  const top15 = S.slice(0, 15);
  mkChart('chartIVI', {
    type: 'bar',
    data: {
      labels: top15.map(s => s.sci),
      datasets: [
        { label: 'RD (%)', data: top15.map(s=>s.rd), backgroundColor: chartColor(1) },
        { label: 'RF (%)', data: top15.map(s=>s.rf), backgroundColor: chartColor(2) },
        { label: 'RDo (%)', data: top15.map(s=>s.rdo), backgroundColor: chartColor(3) }
      ]
    },
    options: { indexAxis: 'y', scales: { x: { stacked: true }, y: { stacked: true } } }
  });

  const topN = [...S].sort((a,b)=>b.n-a.n).slice(0, 15);
  mkChart('chartCount', {
    type: 'bar',
    data: { labels: topN.map(s => s.sci), datasets: [{ label: 'N', data: topN.map(s=>s.n), backgroundColor: chartColor(2), borderRadius: 0 }] },
    options: { indexAxis: 'y', plugins: { legend: { display: false } } }
  });

  document.getElementById('iviNote').innerHTML = I18N[lang].iviNote;
  document.querySelector('#speciesTable tbody').innerHTML = S.map(s => `
    <tr>
      <td><i>${s.sci}</i></td>
      <td>${MARATHI_SPECIES[s.sci] || s.loc || '—'}</td>
      <td>${s.n}</td><td>${s.q}</td><td>${s.den}</td><td>${s.ba}</td>
      <td>${s.rd}</td><td>${s.rf}</td><td>${s.rdo}</td><td><b>${s.ivi}</b></td>
      <td>${s.af}</td><td>${s.pat}</td>
    </tr>
  `).join('');
}

function renderClimate() {
  mkChart('chartClimate', {
    type: 'line',
    data: {
      labels: Q.map(q => q.QID),
      datasets: [
        { label: lang==='mr'?'हवेचे तापमान (°C)':'Air temperature (°C)', data: Q.map(q=>q.T), borderColor: chartColor(4), tension: 0.25, borderWidth: 2.5 },
        { label: 'WBGT (°C)', data: Q.map(q=>q.W), borderColor: chartColor(2), tension: 0.25, borderWidth: 2.5 },
        { label: lang==='mr'?'भूपृष्ठ तापमान (°C)':'Surface temperature (°C)', data: Q.map(q=>q.sf), borderColor: chartColor(3), tension: 0.25, borderWidth: 2.5 }
      ]
    }
  });
  document.getElementById('climateNote').innerHTML = I18N[lang].climateNote;

  const cSel = document.getElementById('corrSelect');
  if (!cSel.options.length) {
    cSel.innerHTML = C.slice(0, 5).map((cr, i) => `<option value="${i}">${cr.veg} vs ${cr.clim}</option>`).join('');
    cSel.onchange = e => { activeCorr = +e.target.value; renderClimate(); };
  }
  const cr = C[activeCorr];
  const pts = Q.map(q => ({ x: q[cr.xProp], y: q[cr.yProp] })).filter(p => p.x != null && p.y != null);
  // Linear regression line
  const mx = pts.reduce((a,b)=>a+b.x,0)/pts.length, my = pts.reduce((a,b)=>a+b.y,0)/pts.length;
  const slope = pts.reduce((a,b)=>a+(b.x-mx)*(b.y-my),0) / (pts.reduce((a,b)=>a+(b.x-mx)**2,0) || 1);
  const intercept = my - slope * mx;
  const xs = pts.map(p=>p.x); const minX = Math.min(...xs), maxX = Math.max(...xs);

  mkChart('chartCorr', {
    type: 'scatter',
    data: {
      datasets: [
        { label: 'Quadrats (n=24)', data: pts, backgroundColor: chartColor(1), pointRadius: 6 },
        { label: 'Trendline', type: 'line', data: [{x:minX, y:slope*minX+intercept}, {x:maxX, y:slope*maxX+intercept}], borderColor: chartColor(4), borderDash: [6,4], pointRadius: 0, borderWidth: 2 }
      ]
    },
    options: { scales: { x: { title: { display: true, text: cr.veg } }, y: { title: { display: true, text: cr.clim } } } }
  });
  document.getElementById('corrNote').innerHTML = `<strong>Pearson r = ${cr.r}</strong> (p = ${cr.p}) · <strong>Spearman ρ = ${cr.rho}</strong> (p = ${cr.sp}) · n = ${cr.n}`;

  document.querySelector('#corrTable tbody').innerHTML = C.map(r => `
    <tr><td>${r.veg}</td><td>${r.clim}</td><td><b>${r.r}</b></td><td>${r.p}</td><td>${r.rho}</td></tr>
  `).join('');
}

function getFilteredTrees() {
  const q = document.getElementById('treeSearch').value.toLowerCase();
  const g = +document.getElementById('treeGroupFilter').value;
  return T.filter(t => (!g || t.Group === g) && (!q || (t.QID + ' ' + t.Scientific + ' ' + t.Local + ' ' + (MARATHI_SPECIES[t.Scientific]||'')).toLowerCase().includes(q)));
}

function renderInventory() {
  const rows = getFilteredTrees();
  document.querySelector('#treeTable tbody').innerHTML = rows.map(t => `
    <tr>
      <td>${t.QID}</td><td>G${t.Group}</td><td><i>${t.Scientific}</i></td>
      <td>${MARATHI_SPECIES[t.Scientific] || t.Local || '—'}</td>
      <td>${t.Girth}</td><td>${t.DBH}</td><td>${t.Height ?? '—'}</td><td>${t.BA}</td>
    </tr>
  `).join('');
}

window.exportFilteredCSV = () => {
  const rows = getFilteredTrees();
  const csv = ['QID,Group,Scientific_Name,Local_Name,Girth_cm,DBH_cm,Height_m,Basal_Area_m2']
    .concat(rows.map(t => `${t.QID},${t.Group},"${t.Scientific}","${t.Local}",${t.Girth},${t.DBH},${t.Height??''},${t.BA}`)).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
  a.download = 'Karnala_Trees_Filtered.csv';
  a.click();
};

document.getElementById('treeSearch').oninput = renderInventory;
document.getElementById('treeGroupFilter').onchange = renderInventory;

// --- INSTANT RAW EXCEL VIEWER & CSV CONVERTER (Zero-CORS, Pre-exported from Karnala_Combined_Data.xlsx) ---
const RAW_SHEETS = window.KARNALA_RAW_SHEETS || {};
let rawCurrentRows = [];

function initRawViewer() {
  const names = Object.keys(RAW_SHEETS);
  const sel = document.getElementById('rawSheetSelect');
  if (!names.length) {
    document.getElementById('rawStatus').textContent = 'No raw sheets loaded.';
    return;
  }
  sel.innerHTML = names.map(n => `<option value="${n}">${n} (${RAW_SHEETS[n].length} rows)</option>`).join('');
  sel.onchange = () => renderRawSheet(sel.value);
  document.getElementById('rawSearch').oninput = () => renderRawTable();
  renderRawSheet(names[0]);
}

function renderRawSheet(sheetName) {
  rawCurrentRows = RAW_SHEETS[sheetName] || [];
  renderRawTable();
}

function renderRawTable() {
  const tbl = document.getElementById('rawTable');
  const statusEl = document.getElementById('rawStatus');
  const sheetName = document.getElementById('rawSheetSelect').value;
  if (!rawCurrentRows.length) {
    tbl.querySelector('thead').innerHTML = '';
    tbl.querySelector('tbody').innerHTML = '';
    statusEl.textContent = 'Empty sheet.';
    return;
  }
  const q = document.getElementById('rawSearch').value.toLowerCase();
  const header = rawCurrentRows[0];
  const body = rawCurrentRows.slice(1).filter(r => !q || r.some(c => String(c).toLowerCase().includes(q)));
  const maxCols = Math.max(header.length, ...body.slice(0, 60).map(r => r.length));
  tbl.querySelector('thead').innerHTML = '<tr>' + Array.from({length: maxCols}, (_, i) => `<th>${header[i] ?? ''}</th>`).join('') + '</tr>';
  const displayRows = body.slice(0, 400);
  tbl.querySelector('tbody').innerHTML = displayRows.map(r =>
    '<tr>' + Array.from({length: maxCols}, (_, i) => `<td>${r[i] ?? ''}</td>`).join('') + '</tr>'
  ).join('');
  statusEl.textContent = `Showing ${displayRows.length} of ${body.length} rows (${maxCols} columns) in sheet "${sheetName}".`;
}

window.downloadActiveSheetCSV = () => {
  const name = document.getElementById('rawSheetSelect').value;
  const rows = RAW_SHEETS[name] || [];
  const csv = rows.map(r => r.map(c => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  a.download = `Karnala_${name}.csv`;
  a.click();
};

window.openRawTab = () => {
  document.querySelector('[data-tab="rawdata"]').click();
};

initRawViewer();

function renderAll() {
  renderKPIs();
  renderOverview();
  renderStructure();
  renderIVI();
  renderClimate();
  renderInventory();
}

setLang('en');
initSmoothScroll();
startAtlas();
