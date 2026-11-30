// Курстың негізгі әдебиеті және тақырыптарға сәйкес тараулар.
// Кітаптар авторлық құқықпен қорғалған, сондықтан олардың PDF файлдары ашық сайтқа салынбайды.
// Оқытушы кітаптарды жабық қалтада (мысалы, Google Drive, университет LMS) беріп,
// сілтемесін config.js файлындағы libraryUrl өрісіне жаза алады.
export const BOOKS = [
  {
    id: "mp",
    authors: "Мартил-Пэрриш А. Е., Абрахам М. А.",
    title: "Жасыл химия және инженерия",
    note: "Қазақ тіліндегі аудармасы. Түпнұсқасы: Marteel-Parrish A. E., Abraham M. A. Green Chemistry and Engineering: A Pathway to Sustainability. Wiley – AIChE, 2014.",
    lang: "қаз.",
    about: "Жасыл химия мен жасыл инженерияның ұстанымдары, реакциялар тиімділігі, катализ, термодинамика, жаңартылатын материалдар, энергия, экономика және токсикология. Курстың негізгі оқулығы.",
    url: "", // жабық қалтадағы файлдың сілтемесі (міндетті емес)
    map: [
      ["1–2", "1–2-тараулар: мәселелерді түсіну; жасыл химия мен жасыл инженерияның ұстанымдары (15–57-б.)"],
      ["6–7", "5.4-бөлім: реакциялардың тиімділігі, атомдық үнемділік (147–150-б.); 10.5–10.6: метрикалар (319–331-б.)"],
      ["8–9", "7.5–7.9-бөлімдер: фазалық диаграмма, ерігіштік (224–242-б.); иондық сұйықтар (184–185-б.)"],
      ["10–11", "6-тарау: кинетика, катализ, биокатализ, реакция инженериясы (151–205-б.)"],
      ["12", "8-тарау: жаңартылатын материалдар (244–271-б.)"],
      ["13", "11-тарау: жасыл химия және токсикология (334–360-б.)"],
      ["14", "2.2.3-бөлім: Президенттік сыйлықтар (46–48-б.); 10-тарау: экономика (297–331-б.)"],
      ["15", "9.4–9.5: болашақ энергия көздері (285–296-б.); 11.7: болашақ перспективалары (359-б.)"],
    ],
  },
  {
    id: "manahan",
    authors: "Manahan S. E.",
    title: "Green Chemistry and the Ten Commandments of Sustainability",
    note: "2nd ed. ChemChar Research, Columbia (Missouri), 2006.",
    lang: "ағылш.",
    about: "Химия негіздерінен бастап су, ауа, биосфера, өнеркәсіптік экология және жаңартылатын шикізатқа дейін; соңғы тарауда тұрақтылықтың он «өсиеті» берілген.",
    url: "",
    map: [
      ["1–5", "Ch. 1: Chemistry, Green Chemistry, and Environmental Chemistry (pp. 1–26)"],
      ["6", "§4.4 Yield and Atom Economy (p. 86); §4.10 Limiting Reactant and Percent Yield (p. 97)"],
      ["8", "Ch. 7: Water, the Ultimate Green Solvent (pp. 159–194)"],
      ["10", "§4.5 Catalysts That Make Reactions Go (p. 87)"],
      ["11–12", "Ch. 9: The Biosphere (p. 223); Ch. 12: Feedstocks (pp. 305–326)"],
      ["14", "Ch. 11: Toward a Greener Anthrosphere through Industrial Ecology (pp. 279–304)"],
      ["15", "Ch. 14: The Ten Commandments of Sustainability (p. 347 ff.)"],
    ],
  },
];

// Қосымша әдебиет (кітаптар).
export const EXTRA_BOOKS = [
  { ref: "Anastas P. T., Warner J. C. Green Chemistry: Theory and Practice. Oxford University Press, 1998.", topics: "1–5, 10" },
  { ref: "Lancaster M. Green Chemistry: An Introductory Text. Royal Society of Chemistry.", topics: "1, 4" },
  { ref: "Sheldon R. A., Arends I., Hanefeld U. Green Chemistry and Catalysis. Wiley-VCH, 2007.", topics: "4, 10, 11" },
  { ref: "Kletz T. Process Plants: A Handbook for Inherently Safer Design. Taylor & Francis.", topics: "5" },
];

// Ғылыми мақалалар мен баяндамалар.
export const ARTICLES = [
  { ref: "Trost B. M. The atom economy — a search for synthetic efficiency. Science, 1991, 254, 1471–1477.", topics: "2, 6" },
  { ref: "Sheldon R. A. The E factor 25 years on: the rise of green chemistry and sustainability. Green Chem., 2017, 19, 18–43.", topics: "2, 6, 14" },
  { ref: "Prat D. et al. CHEM21 selection guide of classical- and less classical-solvents. Green Chem., 2016, 18, 288–296.", topics: "3, 8" },
  { ref: "McElroy C. R. et al. Towards a holistic approach to metrics for the 21st century pharmaceutical industry. Green Chem., 2015, 17, 3111–3121.", topics: "7" },
  { ref: "Van Aken K. et al. EcoScale, a semi-quantitative tool to select an organic preparation. Beilstein J. Org. Chem., 2006, 2, 3.", topics: "7" },
  { ref: "Narayan S. et al. «On water»: unique reactivity of organic compounds in aqueous suspension. Angew. Chem. Int. Ed., 2005, 44, 3275–3279.", topics: "8" },
  { ref: "Li C.-J., Chen L. Organic chemistry in water. Chem. Soc. Rev., 2006, 35, 68–82.", topics: "8", url: "https://pubs.rsc.org/en/content/articlehtml/2006/cs/b507207g" },
  { ref: "Abbott A. P. et al. Novel solvent properties of choline chloride/urea mixtures. Chem. Commun., 2003, 70–71.", topics: "9" },
  { ref: "Savile C. K. et al. Biocatalytic asymmetric synthesis of chiral amines from ketones applied to sitagliptin manufacture. Science, 2010, 329, 305–309.", topics: "11" },
  { ref: "Werpy T., Petersen G. (eds.) Top Value Added Chemicals from Biomass. Vol. I. US DOE / NREL, 2004.", topics: "12" },
];

// Халықаралық құжаттар мен ашық онлайн ресурстар.
export const RESOURCES = [
  { title: "БҰҰ: Тұрақты даму мақсаттары", url: "https://sdgs.un.org/goals", topics: "1" },
  { title: "UNEP: Global Chemicals Outlook II (2019)", url: "https://www.unep.org/resources/report/global-chemicals-outlook-ii-legacies-innovative-solutions", topics: "1, 15" },
  { title: "UNEP: Химиялық заттар жөніндегі жаһандық негіз (Бонн, 2023)", url: "https://www.unep.org/global-framework-chemicals/framework", topics: "1, 15" },
  { title: "Еурокомиссия: Safe and Sustainable by Design (SSbD)", url: "https://research-and-innovation.ec.europa.eu/research-area/industrial-research-and-innovation/chemicals-and-advanced-materials/safe-and-sustainable-design_en", topics: "3, 7, 13" },
  { title: "АҚШ ҚОҚА: жасыл химия сыйлығының жеңімпаздары", url: "https://www.epa.gov/greenchemistry/green-chemistry-challenge-winners", topics: "3, 11, 14" },
  { title: "ACS GCI: процестік массалық қарқындылық (PMI)", url: "https://learning.acsgcipr.org/guides-and-metrics/metrics/process-mass-intensity-metric/", topics: "6, 7" },
  { title: "Стокгольм конвенциясы: тұрақты органикалық ластағыштар", url: "https://www.pops.int", topics: "5, 13" },
  { title: "Ellen MacArthur Foundation: дөңгелек экономика", url: "https://www.ellenmacarthurfoundation.org/circular-economy-videos", topics: "15" },
];

// Бейнедәрістер сериялары.
export const VIDEO_SERIES = [
  { title: "Торонто университеті: 12 қағида бейнесериясы", url: "https://gci.chem.utoronto.ca/initiatives/12-principles-of-green-chemistry-video-series" },
  { title: "Йель университеті (MoDRN): жасыл химия бейнедәрістері", url: "https://modrn.yale.edu/node/93" },
  { title: "MIT BLOSSOMS: жасыл химия — ғылыми шешімдер", url: "https://web.mit.edu/blossoms/videos/lessons/introducing_green_chemistry_science_solutions" },
  { title: "Солтүстік Америка катализ қоғамы: бейнематериалдар", url: "https://nacatsoc.org/resources/videos/" },
];
