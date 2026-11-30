// «Қатемен жұмыс»: тапсырылған тесттердегі қате және ішінара дұрыс жауаптар,
// дұрыс жауап, түсіндірме («неге?») және қайталауға арналған тақырып.
import { TESTS, questionById } from "../data/quizzes.js";
import { store } from "../store.js";
import { answerText } from "../evaluator.js";
import { esc, toast, bar } from "../ui.js";

const TYPE_LABEL = { single: "Бір жауап", multi: "Бірнеше жауап", number: "Есептеу" };

// Сұрақ қай тесттен шыққанын табу (қорытынды емтихан сұрақтары 1–3-тесттерден алынады).
const homeTest = (qid) => TESTS.find((t) => t.questions?.some((q) => q.id === qid));

/** Барлық тесттердегі қателер: { test, attempt, item, q }[] (әр тест үшін соңғы талпыныс). */
export function collectMistakes(s = store.get()) {
  const out = [];
  for (const t of TESTS) {
    const attempts = s.tests?.[t.id]?.attempts || [];
    const a = attempts[attempts.length - 1];
    if (!a) continue;
    for (const it of a.items || []) {
      const q = questionById(it.id);
      if (q && it.score < 0.99) out.push({ test: t, attempt: a, item: it, q });
    }
  }
  return out;
}

const correctText = (q) =>
  q.type === "number" ? `${String(q.answer).replace(".", ",")} ${q.unit}` : q.type === "multi" ? q.correct.map((i) => q.options[i]).join("; ") : q.options[q.correct];

function optionsHtml(q, value) {
  if (q.type === "number") {
    return `<div class="mk-num">
      <div class="mk-opt bad"><span class="mk-tag">✗ Сіздің жауабыңыз</span>${esc(answerText(q, value) || "— жауап берілмеген")}</div>
      <div class="mk-opt good"><span class="mk-tag">✓ Дұрыс жауап</span>${esc(correctText(q))}${q.tol ? ` <span class="muted small">(±${Math.round(q.tol * 100)}%)</span>` : ""}</div>
    </div>`;
  }
  const chosen = q.type === "multi" ? (Array.isArray(value) ? value.map(Number) : []) : value === null || value === undefined || value === "" ? [] : [Number(value)];
  const correct = q.type === "multi" ? q.correct : [q.correct];
  return `<ul class="mk-opts">${q.options
    .map((o, i) => {
      const isC = correct.includes(i);
      const isS = chosen.includes(i);
      if (!isC && !isS) return `<li class="mk-opt">${esc(o)}</li>`;
      const cls = isC ? "good" : "bad";
      const tag = isC && isS ? "✓ Сіз дұрыс таңдадыңыз" : isC ? "✓ Дұрыс жауап" : "✗ Сіздің таңдауыңыз";
      return `<li class="mk-opt ${cls}"><span class="mk-tag">${tag}</span>${esc(o)}</li>`;
    })
    .join("")}</ul>
    ${chosen.length ? "" : `<p class="small bad" style="margin:6px 0 0">Бұл сұраққа жауап берілмеген.</p>`}`;
}

function itemHtml({ test, item, q }, n) {
  const done = store.get().mistakes?.[q.id];
  const partial = item.score > 0;
  const topic = test.pools ? homeTest(q.id) : test;
  return `<li class="task mk ${done ? "ok" : partial ? "partial" : "wrong"}" id="mk-${q.id}">
    <div class="task-head"><strong>${n}. ${esc(q.q)}</strong><span class="pill gray">${TYPE_LABEL[q.type]}</span></div>
    <div class="small" style="margin-bottom:8px">${partial ? `<span class="pill yellow">◐ Ішінара дұрыс · ${Math.round(item.score * 100)}%</span>` : `<span class="pill pink">✗ Қате</span>`}
      ${test.pools && topic ? `<span class="muted"> · сұрақ «${esc(topic.title.split(".")[0])}» тақырыбынан</span>` : ""}</div>
    ${optionsHtml(q, item.value)}
    <div class="g g-pt mk-why"><b>Неге?</b>${esc(q.explain || "Түсіндірме жоқ.")}</div>
    <div class="btn-row" style="margin-top:10px">
      ${topic?.related ? `<a class="btn ghost sm" href="${topic.related}">📖 Тақырыпты қайталау</a>` : ""}
      <button class="btn ${done ? "secondary" : ""} sm" data-done="${q.id}">${done ? "✓ Түсіндім (белгіні алу)" : "Түсіндім ✓"}</button>
    </div>
  </li>`;
}

export function render(el, params, query) {
  const only = query.get("test");
  const filter = query.get("show") || "all";
  const all = collectMistakes();
  const tested = TESTS.filter((t) => store.get().tests?.[t.id]?.attempts?.length);
  const mastered = all.filter((m) => store.get().mistakes?.[m.q.id]).length;
  const pct = all.length ? Math.round((mastered / all.length) * 100) : 100;
  const groups = TESTS.filter((t) => !only || t.id === only)
    .map((t) => ({ t, list: all.filter((m) => m.test.id === t.id && (filter === "all" || !store.get().mistakes?.[m.q.id])) }))
    .filter((g) => tested.includes(g.t));

  const link = (o) => {
    const p = new URLSearchParams({ ...(only ? { test: only } : {}), ...(filter !== "all" ? { show: filter } : {}), ...o });
    [...p.keys()].forEach((k) => p.get(k) === "" && p.delete(k));
    return `#/mistakes${p.toString() ? `?${p}` : ""}`;
  };

  el.innerHTML = `
    <div class="section-head">
      <div>
        <div class="eyebrow">Тест нәтижелерін талдау</div>
        <h1>🔍 Қатемен жұмыс</h1>
        <p>Тесттер бір-ақ рет тапсырылады. Тапсырғаннан кейін мұнда қай сұрақта қателескеніңіз, дұрыс жауап және <b>неге</b> солай екені көрсетіледі. Әр қатені талдап, «Түсіндім ✓» деп белгілеңіз.</p>
      </div>
    </div>
    ${
      !tested.length
        ? `<div class="card"><p class="muted">Әзірге бірде-бір тест тапсырылған жоқ. Тест тапсырғаннан кейін қателеріңіз осында шығады.</p><a class="btn" href="#/tests">📝 Тесттерге өту</a></div>`
        : `
    <div class="card">
      <div class="mk-stats">
        <div><div class="kicker">Барлық қате</div><strong class="big">${all.length}</strong></div>
        <div><div class="kicker">Талданды</div><strong class="big ok">${mastered}</strong></div>
        <div style="flex:1;min-width:180px"><div class="kicker">Қатемен жұмыс барысы · ${pct}%</div>${bar(pct)}</div>
      </div>
      <div class="chips" style="margin-top:14px">
        <a class="chip ${!only ? "on" : ""}" href="${link({ test: "" })}">Барлық тест</a>
        ${tested.map((t) => `<a class="chip ${only === t.id ? "on" : ""}" href="${link({ test: t.id })}">${esc(t.final ? "Қорытынды емтихан" : t.title.split(".")[0])} · ${all.filter((m) => m.test.id === t.id).length}</a>`).join("")}
      </div>
      <div class="chips" style="margin-top:8px">
        <a class="chip ${filter === "all" ? "on" : ""}" href="${link({ show: "" })}">Барлығы</a>
        <a class="chip ${filter === "todo" ? "on" : ""}" href="${link({ show: "todo" })}">Талданбағандар</a>
      </div>
    </div>
    ${groups
      .map(({ t, list }) => {
        const a = store.get().tests[t.id].attempts.at(-1);
        return `<section class="card">
          <div class="task-head" style="align-items:center">
            <div><div class="kicker">${esc(t.module)}</div><h2 style="margin:0">${t.final ? "🎓" : "📝"} ${esc(t.title)}</h2></div>
            <span class="pill ${a.passed ? "" : "pink"}">${a.percent}% · ${a.passed ? "өтті" : "өтпеді"}</span>
          </div>
          ${
            list.length
              ? `<ol class="review-list">${list.map((m, i) => itemHtml(m, i + 1)).join("")}</ol>`
              : `<p class="ok" style="margin:12px 0 0">${all.some((m) => m.test.id === t.id) ? "✓ Бұл тесттегі барлық қате талданды." : "✓ Бұл тестте қате жоқ — барлық жауап дұрыс!"}</p>`
          }
        </section>`;
      })
      .join("")}`
    }`;

  el.querySelectorAll("[data-done]").forEach((b) =>
    b.addEventListener("click", () => {
      const id = b.dataset.done;
      const on = !store.get().mistakes?.[id];
      store.update((st) => {
        st.mistakes = st.mistakes || {};
        if (on) st.mistakes[id] = Date.now();
        else delete st.mistakes[id];
      }, on ? "Қатемен жұмыс: бір сұрақ талданды" : null);
      if (on) toast("Жарайсыз! Қате талданды ✓");
      const y = window.scrollY;
      render(el, params, query);
      window.scrollTo(0, y);
    })
  );
  return "Қатемен жұмыс";
}

