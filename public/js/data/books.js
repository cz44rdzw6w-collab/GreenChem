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
