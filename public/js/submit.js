// Тест пен кейс нәтижелерін курс ұйымдастырушысына жіберу.
// Негізгі арна: Google Apps Script → Google Sheets кестесі + ұйымдастырушыға хат.
// Желі болмаса, жұмыс кезекке (outbox) қойылып, кейін автоматты қайта жіберіледі.
import { CONFIG, submissionEnabled, appsScriptEnabled, formsubmitEnabled, mailEnabled, supabaseEnabled } from "./config.js";
import { store } from "./store.js";
import { esc, toast } from "./ui.js";

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

function profile() {
  const s = store.get();
  return { name: s.student || "", group: s.group || "", email: s.email || "" };
}

/** Мәтіндік қысқаша есеп (хат пен mailto үшін). */
export function summaryText(p) {
  const lines = [
    `Курс: ${p.course}`,
    `Жұмыс: ${p.title}`,
    `Студент: ${p.student.name}${p.student.group ? `, ${p.student.group}` : ""}${p.student.email ? ` <${p.student.email}>` : ""}`,
    `Нәтиже: ${p.percent}%${p.score ? ` (${p.score})` : ""}${p.passed === undefined ? "" : p.passed ? " — өтті" : " — өтпеді"}${p.level ? ` · ${p.level}` : ""}`,
    p.attempt ? `Талпыныс: ${p.attempt}` : "",
    p.durationSec != null ? `Уақыт: ${Math.floor(p.durationSec / 60)} мин ${p.durationSec % 60} с` : "",
    `Тапсырылды: ${new Date(p.submittedAt).toLocaleString("ru-RU")}`,
    "",
    ...(p.criteria || []).map((c) => `• ${c.name}: ${c.percent}%`),
    "",
    ...p.details.map((d) => `${d.n}. ${d.question}\n   Жауап: ${d.answer || "—"}\n   ${d.result}${d.correct ? `\n   Дұрыс жауап: ${d.correct}` : ""}${d.explain ? `\n   Неге: ${d.explain}` : ""}`),
  ];
  return lines.filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");
}

/**
 * Жұмысты тапсыру. payload: { kind, itemId, title, percent, ... details[] }
 * Қайтарады: submission жазбасы { id, status: "sent" | "pending" | "local" }.
 */
export async function submitWork(payload) {
  const full = {
    id: uid(),
    course: CONFIG.courseName,
    student: profile(),
    submittedAt: new Date().toISOString(),
    ...payload,
  };
  full.summary = summaryText(full);
  const record = { id: full.id, kind: full.kind, itemId: full.itemId, title: full.title, percent: full.percent, at: Date.now(), status: "local" };

  if (!submissionEnabled()) {
    store.update((st) => {
      st.submissions.unshift({ ...record, payload: full });
      st.submissions = st.submissions.slice(0, 40);
    });
    return record;
  }

  record.status = "pending";
  store.update((st) => {
    st.submissions.unshift({ ...record, payload: full });
    st.submissions = st.submissions.slice(0, 40);
  });
  await flushOutbox();
  return store.get().submissions.find((x) => x.id === record.id) || record;
}

// FormSubmit.co: нәтижені кесте түрінде тікелей поштаға жібереді.
async function postFormsubmit(p) {
  const kinds = { test: "Тест", case: "Кейс", project: "Жобалық кейс", industry: "ҚР өндірісі" };
  const fields = {
    _subject: `GreenChemAI: ${p.title} — ${p.student.name || "студент"} (${p.percent}%)`,
    _template: "box",
    _captcha: "false",
    "Студент": p.student.name,
    "Тобы": p.student.group,
    "Түрі": kinds[p.kind] || p.kind,
    "Жұмыс": p.title,
    "Нәтиже": `${p.percent}%${p.score ? ` (${p.score})` : ""}${p.passed === undefined ? "" : p.passed ? " — өтті" : " — өтпеді"}`,
    "Тапсырылды": new Date(p.submittedAt).toLocaleString("ru-RU"),
    "Толық есеп": p.summary,
    "ID": p.id,
  };
  if (p.student.email) fields._replyto = p.student.email;
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONFIG.formsubmitTo)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(fields),
  });
  const data = await res.json().catch(() => ({}));
  if (String(data.success) !== "true") {
    const msg = String(data.message || "");
    if (/activat/i.test(msg)) throw new Error("пошта әлі белсендірілмеген: ұйымдастырушы «Activate Form» хатын растағаннан кейін нәтиже автоматты қайта жіберіледі");
    throw new Error(msg || `пошта қызметінің жауабы: ${res.status}`);
  }
  return true;
}

async function postAppsScript(payload) {
  const body = JSON.stringify(payload);
  try {
    const res = await fetch(CONFIG.submitUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body,
      redirect: "follow",
    });
    const data = await res.json().catch(() => ({ ok: res.ok }));
    if (!data.ok) throw new Error(data.error || "Сервер жауабы қате");
    return true;
  } catch (err) {
    // Резерв (FormSubmit) бапталса — қатені соған береміз.
    if (formsubmitEnabled() || !(err instanceof TypeError)) throw err;
    // CORS жауабын оқу мүмкін болмаса — «no-cors» режимінде жібереміз (кесте ID бойынша қайталануды сүзеді).
    await fetch(CONFIG.submitUrl, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body });
    return true;
  }
}

/** Негізгі арна — Google Apps Script (кесте + хат); ол істемесе — FormSubmit (тек хат). */
async function post(payload) {
  if (appsScriptEnabled()) {
    try {
      return await postAppsScript(payload);
    } catch (err) {
      if (!formsubmitEnabled()) throw err;
    }
  }
  return postFormsubmit(payload);
}

/** Supabase: нәтижені дерекқордың кестесіне жазу. Бір ID екі рет жазылмайды (қайта жіберуде қайталанбайды). */
async function postSupabase(p) {
  const n = (v) => (Number.isFinite(Number(v)) ? Math.round(Number(v)) : null);
  const row = {
    id: p.id,
    submitted_at: p.submittedAt,
    course: p.course || null,
    student_name: p.student?.name || null,
    student_group: p.student?.group || null,
    student_email: p.student?.email || null,
    kind: p.kind || null,
    item_id: p.itemId || null,
    title: p.title || null,
    percent: n(p.percent),
    score: p.score != null ? String(p.score) : null,
    passed: typeof p.passed === "boolean" ? p.passed : null,
    attempt: p.attempt || null,
    duration_sec: n(p.durationSec),
    summary: p.summary || null,
    payload: p,
  };
  const res = await fetch(`${CONFIG.supabaseUrl}/rest/v1/${encodeURIComponent(CONFIG.supabaseTable || "submissions")}`, {
    method: "POST",
    headers: {
      apikey: CONFIG.supabaseKey,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
  });
  // 409 — бұл ID бұрын жазылған (қайта жіберу): сәтті деп есептейміз.
  if (!res.ok && res.status !== 409) {
    const data = await res.json().catch(() => ({}));
    throw new Error(`${res.status} ${data.message || data.msg || data.error || ""}`.trim());
  }
  return true;
}

let flushing = null;
/**
 * Кезектегі жұмыстарды жіберу. Әр арна (Supabase, пошта) бөлек белгіленеді:
 * біреуі сәтсіз болса, келесі жолы тек сол арна қайта жіберіледі.
 */
export function flushOutbox() {
  if (!submissionEnabled()) return Promise.resolve();
  if (flushing) return flushing;
  flushing = (async () => {
    const pending = store.get().submissions.filter((x) => x.status === "pending");
    for (const sub of pending) {
      const done = { ...(sub.channels || {}) };
      const errors = [];
      if (supabaseEnabled() && !done.supabase) {
        try { await postSupabase(sub.payload); done.supabase = true; }
        catch (err) { errors.push(`дерекқор: ${err instanceof TypeError ? "байланыс жоқ немесе сұрау бұғатталды" : err.message || err}`); }
      }
      if (mailEnabled() && !done.mail) {
        try { await post(sub.payload); done.mail = true; }
        catch (err) { errors.push(`пошта: ${err.message || err}`); }
      }
      store.update((st) => {
        const x = st.submissions.find((y) => y.id === sub.id);
        if (!x) return;
        x.channels = done;
        if (errors.length) x.error = errors.join("; ");
        else { x.status = "sent"; x.sentAt = Date.now(); x.error = ""; }
      });
    }
  })().finally(() => (flushing = null));
  return flushing;
}

export function lastSubmission(kind, itemId) {
  return store.get().submissions.find((x) => x.kind === kind && x.itemId === itemId);
}

function mailtoHref(sub) {
  const subject = `GreenChemAI: ${sub.title} — ${sub.payload.student.name || "студент"}`;
  let body = sub.payload.summary;
  if (body.length > 1700) body = body.slice(0, 1700) + "\n…(толық есеп JSON файлында)";
  return `mailto:${encodeURIComponent(CONFIG.organizerEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Жіберу күйінің HTML блогы. */
export function statusHtml(sub) {
  if (!sub) return "";
  const when = new Date(sub.sentAt || sub.at).toLocaleString("ru-RU");
  if (sub.status === "sent")
    return `<div class="sub-status sent">📨 Ұйымдастырушыға жіберілді · ${when}${CONFIG.organizerName ? ` · ${esc(CONFIG.organizerName)}` : ""}</div>`;
  if (sub.status === "pending")
    return `<div class="sub-status pending">⏳ Жіберу кезегінде${sub.error ? ` (${esc(sub.error)})` : ""} <button class="btn ghost sm" data-sub-retry>Қайта жіберу</button></div>`;
  return `<div class="sub-status local">💾 Нәтиже осы құрылғыда сақталды. Автоматты жіберу әлі бапталмаған.
    <span class="btn-row" style="margin-top:8px">
      ${CONFIG.organizerEmail ? `<a class="btn secondary sm" href="${esc(mailtoHref(sub))}">📧 Поштамен жіберу</a>` : ""}
      <button class="btn secondary sm" data-sub-download="${esc(sub.id)}">⬇ Файл ретінде жүктеу</button>
    </span></div>`;
}

/** statusHtml батырмаларын іске қосу (делегирленген). */
export function bindStatusActions(root, onChange) {
  root.addEventListener("click", async (e) => {
    const dl = e.target.closest("[data-sub-download]");
    if (dl) {
      const sub = store.get().submissions.find((x) => x.id === dl.dataset.subDownload);
      if (!sub) return;
      const blob = new Blob([JSON.stringify(sub.payload, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `greenchemai-${sub.itemId}-${new Date(sub.at).toISOString().slice(0, 16).replace(/[:T]/g, "-")}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      return;
    }
    if (e.target.closest("[data-sub-retry]")) {
      await flushOutbox();
      toast("Қайта жіберу аяқталды");
      onChange?.();
    }
  });
}

window.addEventListener("online", () => flushOutbox());
