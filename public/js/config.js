// Курс баптаулары. Мұғалім/ұйымдастырушы осы файлды GitHub-та өңдей алады.
export const CONFIG = {
  courseName: "Жасыл химияға кіріспе",

  // Курс ұйымдастырушысы (студенттерге көрсетіледі; «Поштамен жіберу» резерві үшін де қолданылады).
  organizerName: "",
  organizerEmail: "",

  // Google Apps Script веб-қосымшасының URL-і (…/exec). Нұсқаулық: docs/teacher-guide.md
  // Бос болса, жауаптар тек студенттің браузерінде сақталады, ал студентке
  // «Поштамен жіберу» және «Файл ретінде жүктеу» батырмалары ұсынылады.
  submitUrl: "https://script.google.com/macros/s/AKfycbw_Wk5TjQ_NCJCuDM3lSB7ZnPG4U5p3cCbqQhOXkozXYl6yaOJa-0n5rItKzX1QpHXVrg/exec",

  // Балама жол (Google баптауынсыз): FormSubmit.co қызметі арқылы тек поштаға жіберу.
  // submitUrl бапталса, бұл — резерв: Google скрипті жауап бермесе, нәтиже осы жолмен жіберіледі.
  // Мұнда поштаңызды немесе FormSubmit берген құпия кодты (alias) жазыңыз.
  // Алғашқы жіберілген нәтижеден кейін поштаңызға «Activate Form» хаты келеді — оны бір рет растау керек.
  formsubmitTo: "asylzatshaizatova@gmail.com",

  // Supabase дерекқоры: барлық нәтиже `submissions` кестесіне де жазылады (поштамен қатар).
  // Кесте құру SQL-і: supabase/schema.sql. Тек publishable (anon) кілтін жазыңыз — secret/service_role кілтін ЕШҚАШАН.
  supabaseUrl: "https://ojwwbdalfdvtsomjrlbo.supabase.co",
  supabaseKey: "sb_publishable_y17fHuW7C6Vtvq9x_3svlA_MTJDoUiI",
  supabaseTable: "submissions",

  // Негізгі әдебиеттің PDF файлдары тұрған ЖАБЫҚ қалтаның сілтемесі (Google Drive, LMS).
  // Кітаптар авторлық құқықпен қорғалған: оларды ашық сайтқа салмаңыз, тек студенттерге рұқсаты бар қалтаға салыңыз.
  libraryUrl: "",
};

export const appsScriptEnabled = () => /^https:\/\/script\.google(usercontent)?\.com\//.test(CONFIG.submitUrl);
export const formsubmitEnabled = () => /^[^\s/@]+(@[^\s@]+\.[^\s@]+)?$/.test(CONFIG.formsubmitTo || "");
export const supabaseEnabled = () => /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(CONFIG.supabaseUrl || "") && !!CONFIG.supabaseKey;
export const mailEnabled = () => appsScriptEnabled() || formsubmitEnabled();
export const submissionEnabled = () => mailEnabled() || supabaseEnabled();
