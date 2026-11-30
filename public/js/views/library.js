// «Әдебиет» бөлімі: негізгі оқулықтар, қосымша әдебиет, мақалалар, ашық ресурстар.
import { BOOKS, EXTRA_BOOKS, ARTICLES, RESOURCES, VIDEO_SERIES } from "../data/books.js";
import { CONFIG } from "../config.js";
import { esc } from "../ui.js";

const isUrl = (u) => /^https:\/\//.test(u || "");
const topicPill = (t) => `<span class="pill gray">${esc(t)}-тақ.</span>`;

function bookCard(b) {
  const link = isUrl(b.url) ? b.url : isUrl(CONFIG.libraryUrl) ? CONFIG.libraryUrl : "";
  return `
    <article class="card book">
      <div class="book-head">
        <span class="book-cover" aria-hidden="true">📕</span>
        <div>
          <div class="kicker" style="margin:0">Негізгі оқулық · ${esc(b.lang)}</div>
          <h2 style="margin:2px 0 4px">${esc(b.title)}</h2>
          <div><strong>${esc(b.authors)}</strong></div>
          <div class="small muted">${esc(b.note)}</div>
        </div>
      </div>
      <p>${esc(b.about)}</p>
      <div class="btn-row">
        ${link ? `<a class="btn" href="${esc(link)}" target="_blank" rel="noopener">📂 Кітапты ашу ↗</a>` : `<span class="pill yellow">Электронды нұсқасын оқытушыдан алыңыз</span>`}
      </div>
      <details open><summary>Тақырыптарға сәйкес тараулар мен беттер</summary>
        <div class="table-wrap"><table class="cmp"><tr><th>Тақырып</th><th>Тарау, бет</th></tr>${b.map.map(([t, c]) => `<tr><td>${esc(t)}</td><td>${esc(c)}</td></tr>`).join("")}</table></div>
      </details>
    </article>`;
}

const refList = (items) => `<ol class="ref-list">${items.map((x) => `
  <li><span>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.ref)} ↗</a>` : esc(x.ref)}</span>${x.topics ? ` ${topicPill(x.topics)}` : ""}</li>`).join("")}</ol>`;

export function render(el) {
  el.innerHTML = `
    <div class="section-head">
      <div>
        <div class="eyebrow">Оқу материалдары</div>
        <h1>📚 Әдебиет</h1>
        <p>Курстың негізгі оқулықтары, қосымша әдебиет, ғылыми мақалалар және ашық онлайн ресурстар. Әр дәрістің соңында осы дереккөздердің бөлімі мен беті көрсетілген.</p>
      </div>
    </div>

    <h2 style="margin:4px 0 10px">Негізгі оқулықтар</h2>
    <div class="grid grid-2 books">${BOOKS.map(bookCard).join("")}</div>

    <div class="grid grid-2" style="margin-top:18px">
      <section class="card">
        <h2>Қосымша әдебиет</h2>
        ${refList(EXTRA_BOOKS)}
      </section>
      <section class="card">
        <h2>Ғылыми мақалалар мен баяндамалар</h2>
        ${refList(ARTICLES)}
      </section>
    </div>

    <div class="grid grid-2" style="margin-top:18px">
      <section class="card">
        <h2>🌐 Халықаралық құжаттар мен ашық ресурстар</h2>
        <ul class="links">${RESOURCES.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)} ↗</a> ${topicPill(r.topics)}</li>`).join("")}</ul>
      </section>
      <section class="card">
        <h2>🎬 Бейнедәрістер</h2>
        <p class="small muted" style="margin-top:0">Ашық ақпарат көздері, ағылшын тілінде. Әр дәрістегі «Бейнематериалдар» бөлімінде тақырыпқа сай бейнелер бар.</p>
        <ul class="links">${VIDEO_SERIES.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)} ↗</a></li>`).join("")}</ul>
      </section>
    </div>`;
  return "Әдебиет";
}
