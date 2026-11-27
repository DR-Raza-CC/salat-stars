// Salat Stars — Amaal tab: step-by-step guides for special nights, namaz and daily amaal.
// Progress (ticks and counters) is saved on this phone, per family member.
import { GUIDES, CATS, stepsOf, guideById, guideForDate } from './core/amaal-data.js';
import { WALKS, buildSet } from './core/namaz-walk.js';

let ctx = null;                        // { ls, esc, toast, confetti, me, render, setTab }
const ui = { cat: 'nights', id: null, step: 0, q: '', walk: null };

export function init(c) { ctx = c; }

// ---------- progress storage ----------
const key = () => 'amaal.' + (ctx.me() || 'anon');
const all = () => ctx.ls.get(key()) || {};
const prog = id => { const a = all(); return a[id] || { done: {}, c: {} }; };
const saveProg = (id, p) => { const a = all(); a[id] = p; ctx.ls.set(key(), a); };
const doneCount = g => Object.values(prog(g.id).done).filter(Boolean).length;

const e = s => ctx.esc(s);
const total = r => r.seq ? r.seq.reduce((a, b) => a + b[1], 0) : (r.count || 0);
const lines = s => e(s).split('\n').join('<br>');

// ---------- small pieces ----------
function ytBtn(y) {
  if (!y) return '';
  return `<a class="btn small ghost am-yt" href="${e(y[0])}" target="_blank" rel="noopener">▶️ ${e(y[1])}</a>`;
}

function counterHTML(g, si, ri, r) {
  const k = `${si}-${ri}`, c = prog(g.id).c[k] || 0, T = total(r);
  let now = '';
  if (r.seq) {
    if (c >= T) now = 'All done — mashaAllah!';
    else { let left = c; for (const [w, n] of r.seq) { if (left < n) { now = `<span class="am-now">${e(w)}</span> <span class="small muted">${left + 1} of ${n}</span>`; break; } left -= n; } }
  } else now = c >= T ? 'Done — mashaAllah!' : `${T - c} to go`;
  return `<div class="am-count" data-k="${k}">
    <button class="am-tap ${c >= T ? 'full' : ''}" data-act="amtap" data-si="${si}" data-ri="${ri}" aria-label="Count one">${c}</button>
    <div class="grow"><b>${c} / ${T}</b><div class="small">${now}</div>
      <div class="row" style="gap:6px;margin-top:6px"><button class="btn small ghost" data-act="amundo" data-si="${si}" data-ri="${ri}">Undo</button><button class="btn small ghost" data-act="amzero" data-si="${si}" data-ri="${ri}">Reset count</button></div></div></div>`;
}

function readHTML(g, si, ri, r) { return readBox(r, total(r) ? counterHTML(g, si, ri, r) : ''); }

function readBox(r, counter) {
  return `<div class="am-read">
    <div class="am-rname">📖 Read: ${e(r.name)}</div>
    ${r.about ? `<p class="am-about">${e(r.about)}</p>` : ''}
    ${r.ar ? `<div class="am-lbl">Arabic</div><div class="arabic am-ar" lang="ar">${lines(r.ar)}</div>` : ''}
    ${r.tr ? `<div class="am-lbl">Say it like this</div><p class="am-tr">${e(r.tr)}</p>` : ''}
    ${r.en ? `<div class="am-lbl">What it means</div><p class="am-en">${e(r.en)}</p>` : ''}
    ${r.list ? `<div class="am-list">${r.list.map((x, i) => `<div class="am-lrow"><span class="am-ln">${i + 1}</span><div class="grow"><div class="arabic am-lar" lang="ar">${e(x[0])}</div><div class="am-ltr">${e(x[1])}</div><div class="small muted">${e(x[2])}</div></div></div>`).join('')}</div>` : ''}
    ${counter}
    ${r.yt || r.yt2 ? `<div class="am-yts">${ytBtn(r.yt)}${ytBtn(r.yt2)}</div>` : ''}
  </div>`;
}

function stepHTML(g, si) {
  const S = stepsOf(g), s = S[si], p = prog(g.id), done = !!p.done[si];
  return `<div class="card am-step ${done ? 'done' : ''}">
    <div class="row between"><span class="chip">Step ${si + 1} of ${S.length}</span>${done ? '<span class="chip good">⭐ Done</span>' : ''}</div>
    <div class="am-when">🕰️ ${e(s.when)}</div>
    <h2 class="am-do">${e(s.do)}</h2>
    ${s.how ? `<p class="am-how">${e(s.how)}</p>` : ''}
    ${(s.read || []).map((r, ri) => readHTML(g, si, ri, r)).join('')}
    ${s.then ? `<p class="am-then">➡️ ${e(s.then)}</p>` : ''}
    ${s.yt ? `<div class="am-yts">${ytBtn(s.yt)}</div>` : ''}
    ${s.namaz ? `<button class="btn block gold am-walkbtn" data-act="amwalk" data-w="${s.namaz}" data-si="${si}">🧎 Step-by-step guide — how to pray it</button>` : ''}
    ${s.link ? `<button class="btn small ghost" style="margin-top:8px" data-act="amopen" data-id="${s.link}">Open the ${e(guideById(s.link).title)} guide →</button>` : ''}
    <details class="am-why"><summary>🤔 Why do we do this?</summary><p>${e(s.why)}</p></details>
    ${s.reward && s.reward !== '—' ? `<details class="am-gain"><summary>🎁 What's the reward?</summary><p>${e(s.reward)}</p></details>` : ''}
    <div class="row" style="gap:8px;margin-top:14px">
      <button class="btn ghost" data-act="amprev" ${si === 0 ? 'disabled' : ''}>← Back</button>
      <button class="btn grow" data-act="amtick" data-i="${si}">${done ? (si < S.length - 1 ? 'Next step →' : 'Finished ✓') : (si < S.length - 1 ? 'Done ✓ — next step' : 'Done ✓ — finish')}</button>
    </div>
  </div>`;
}

function guideView(g) {
  const S = stepsOf(g), p = prog(g.id), n = doneCount(g);
  ui.step = Math.min(ui.step, S.length - 1);
  return `<div class="wrap am">
    <button class="linkbtn" data-act="amback">← All ${e(CATS[g.cat].toLowerCase())}</button>
    <div class="hero am-hero"><div class="stars">${g.icon}</div>
      <div class="greet">${e(g.title)}</div><div class="dates">${e(g.when)}</div>
      <div class="am-stars" aria-label="${n} of ${S.length} steps done">${S.map((_, i) => `<button data-act="amgo" data-i="${i}" class="${p.done[i] ? 'on' : ''} ${i === ui.step ? 'cur' : ''}" aria-label="Step ${i + 1}">★</button>`).join('')}</div>
      <div class="small" style="opacity:.9">${n} of ${S.length} steps done</div></div>
    <div class="card"><h3>Why is this special?</h3><p style="margin:0">${e(g.intro)}</p>
      <p class="am-kid">🧒 ${e(g.kid)}</p>
      ${g.walk ? `<button class="btn block gold am-walkbtn" data-act="amwalk" data-w="${g.walk}">🧎 Step-by-step guide — how to pray it</button>` : ''}
      ${g.note ? `<p class="hint">⚠️ ${e(g.note)}</p>` : ''}
      ${g.need?.length ? `<h3 style="margin-top:12px">You'll need</h3><ul class="am-need">${g.need.map(x => `<li>${e(x)}</li>`).join('')}</ul>` : ''}</div>
    ${stepHTML(g, ui.step)}
    <div class="card"><h3>All steps</h3>${S.map((s, i) => `<button class="am-li ${p.done[i] ? 'done' : ''} ${i === ui.step ? 'cur' : ''}" data-act="amgo" data-i="${i}">
      <span class="am-n">${p.done[i] ? '✓' : i + 1}</span><span class="grow"><b>${e(s.do)}</b><span class="small muted">${e(s.when)}</span></span></button>`).join('')}</div>
    <div class="card"><h3>Sources</h3><ul class="am-src">${g.src.map(([l, u]) => `<li><a href="${e(u)}" target="_blank" rel="noopener">${e(l)}</a></li>`).join('')}</ul>
      <p class="hint">English translations are our own simple renderings. Rewards are as narrated in these sources. For rulings, follow your own marjaʿ.</p>
      <button class="btn small danger" style="margin-top:10px" data-act="amreset">Start again</button></div>
  </div>`;
}

function listView() {
  const q = ui.q.trim().toLowerCase();
  const list = GUIDES.filter(g => q ? (g.title + g.when + g.intro).toLowerCase().includes(q) : g.cat === ui.cat);
  return `<div class="wrap am"><h1 style="margin:12px 0">Amaal 🤲</h1>
    <p class="muted" style="margin:-4px 0 10px">Step-by-step guides: what to do, when, and what to read — with Arabic, transliteration, meaning and a YouTube recitation.</p>
    <div class="seg">${Object.entries(CATS).map(([k, v]) => `<button class="${!q && ui.cat === k ? 'on' : ''}" data-act="amcat" data-c="${k}">${v}</button>`).join('')}</div>
    <input id="am-q" type="search" placeholder="Search, e.g. Qadr, Ghufayla, ʿArafah" value="${e(ui.q)}" style="margin-top:10px" aria-label="Search amaal">
    ${list.map(g => { const N = stepsOf(g).length, n = doneCount(g); return `<button class="card am-card" data-act="amopen" data-id="${g.id}">
      <div class="am-ic">${g.icon}</div><div class="grow"><b>${e(g.title)}</b><div class="small muted">${e(g.when)}</div>
      <div class="bar am-bar"><i style="width:${n / N * 100}%"></i></div><div class="small muted">${n} of ${N} steps</div></div></button>`; }).join('') || '<p class="muted">Nothing found — try another word.</p>'}
  </div>`;
}

export function view() {
  if (ui.walk) return walkView();
  const g = ui.id && guideById(ui.id);
  return g ? guideView(g) : listView();
}

// Card for the Today screen: tonight's / today's amaal, if any
export function todayCard(hToday, hTomorrow, weekday) {
  const items = [];
  for (const g of GUIDES) {
    if (g.eve && hTomorrow && g.hm === hTomorrow.hm && g.hd === hTomorrow.hd) items.push([g, 'Tonight after Maghrib']);
    else if (!g.eve && g.hm && g.hm === hTomorrow?.hm && g.hd === hTomorrow?.hd && g.id === 'eid-fitr') items.push([g, 'Tonight is Eid night']);
    else if (!g.eve && g.hm === hToday.hm && g.hd === hToday.hd) items.push([g, 'Today']);
  }
  if (!items.length && (weekday === 4 || weekday === 5)) items.push([guideById('jumuah'), weekday === 4 ? 'Tonight (Thursday night)' : 'Today (Friday)']);
  return items.map(([g, w]) => `<div class="card row am-today"><div class="am-ic">${g.icon}</div><div class="grow"><b>${e(w)}: ${e(g.title)}</b><div class="small muted">Step-by-step amaal with duas</div></div>
    <button class="btn small" data-act="amopen" data-id="${g.id}">Open</button></div>`).join('');
}

// Button for the Calendar list
export function calendarLink(hm, hd) {
  const g = guideForDate(hm, hd);
  return g ? `<button class="btn small ghost" style="margin-top:6px" data-act="amopen" data-id="${g.id}">🤲 Amaal guide</button>` : '';
}

// ---------- Step-by-step namaz walkthrough ----------
const wKey = w => 'amwalk.' + (ctx.me() || 'anon') + '.' + w;
function walkSteps() {
  const W = WALKS[ui.walk.w], st = buildSet(W.sets[ui.walk.set]).slice();
  if (ui.walk.set === W.sets.length - 1 && W.after) st.push({ pos: 'After the namaz', icon: '📿', how: 'Stay sitting where you prayed and read:', read: W.after });
  return st;
}
function wCounter(i, ri, r) {
  const k = `${i}-${ri}`, c = ui.walk.c[k] || 0, T = total(r);
  let now = c >= T ? 'Done — mashaAllah!' : `${T - c} to go`;
  if (r.seq && c < T) { let left = c; for (const [w, n] of r.seq) { if (left < n) { now = `<span class="am-now">${e(w)}</span> <span class="small muted">${left + 1} of ${n}</span>`; break; } left -= n; } }
  return `<div class="am-count" data-wk="${k}"><button class="am-tap ${c >= T ? 'full' : ''}" data-act="amwtap" data-i="${i}" data-ri="${ri}" aria-label="Count one">${c}</button>
    <div class="grow"><b>${c} / ${T}</b><div class="small">${now}</div><div class="row" style="gap:6px;margin-top:6px"><button class="btn small ghost" data-act="amwundo" data-i="${i}" data-ri="${ri}">Undo</button></div></div></div>`;
}
function walkView() {
  const W = WALKS[ui.walk.w], set = W.sets[ui.walk.set], st = walkSteps(), i = Math.min(ui.walk.i, st.length - 1), s = st[i];
  const reps = set.repeat || 1, last = i === st.length - 1;
  const moreReps = ui.walk.rep < reps, moreSets = ui.walk.set < W.sets.length - 1;
  const next = !last ? 'Next →' : moreReps ? `Set ${ui.walk.rep} done ✓ — start set ${ui.walk.rep + 1}` : moreSets ? 'Namaz done ✓ — next namaz →' : 'Namaz complete ✓';
  const setName = W.sets.length > 1 || reps > 1 ? [set.label ? e(set.label) : W.sets.length > 1 ? `Namaz ${ui.walk.set + 1} of ${W.sets.length}` : '', reps > 1 ? `set ${ui.walk.rep} of ${reps}` : ''].filter(Boolean).join(' · ') : '';
  return `<div class="wrap am">
    <button class="linkbtn" data-act="amwexit">← Back to the guide</button>
    <div class="hero am-hero"><div class="stars">🧎</div><div class="greet">${e(W.title)}</div>
      <div class="dates">Step-by-step guide${setName ? ' · ' + setName : ''}</div>
      <div class="bar am-bar" style="background:rgba(255,255,255,.25)"><i style="width:${(i + 1) / st.length * 100}%;background:#fde047"></i></div>
      <div class="small" style="opacity:.9">Position ${i + 1} of ${st.length}</div></div>
    ${W.sets.length > 1 ? `<div class="seg" style="margin-top:12px">${W.sets.map((x, k) => `<button class="${k === ui.walk.set ? 'on' : ''}" data-act="amwset" data-k="${k}">${e(x.label || 'Namaz ' + (k + 1))}</button>`).join('')}</div>` : ''}
    ${W.intro && i === 0 ? `<div class="card"><p style="margin:0">${e(W.intro)}</p></div>` : ''}
    <div class="card am-step am-wstep">
      <div class="am-pos"><span class="am-posic">${s.icon}</span><div><div class="small muted">Now:</div><h2 class="am-do">${e(s.pos)}</h2></div></div>
      <p class="am-how">${e(s.how)}</p>
      ${s.read.map((r, ri) => readBox(r, total(r) ? wCounter(i, ri, r) : '')).join('')}
      <div class="row" style="gap:8px;margin-top:14px">
        <button class="btn ghost" data-act="amwprev" ${i === 0 ? 'disabled' : ''}>← Back</button>
        <button class="btn grow ${last ? 'gold' : ''}" data-act="amwnext">${next}</button></div>
      ${reps > 1 ? `<button class="btn small ghost block" style="margin-top:8px" data-act="amwexit">Stop for now — I'll carry on later (set ${ui.walk.rep} of ${reps} is saved)</button>` : ''}
    </div>
    <div class="card"><h3>All positions</h3>${st.map((x, k) => `<button class="am-li ${k < i ? 'done' : ''} ${k === i ? 'cur' : ''}" data-act="amwgo" data-i="${k}"><span class="am-n">${k < i ? '✓' : k + 1}</span><span class="grow"><b>${x.icon} ${e(x.pos)}</b></span></button>`).join('')}
      <p class="hint">Positions follow the Jaʿfari method. Check the details with your marjaʿ\'s rulings.</p></div>
  </div>`;
}
const wSave = () => ctx.ls.set(wKey(ui.walk.w), { set: ui.walk.set, rep: ui.walk.rep });
const wTop = () => { ctx.render(); scrollTo(0, 0); };

// ---------- actions (merged into the app's click handlers) ----------
function bump(el, d) {
  const g = guideById(ui.id), si = +el.dataset.si, ri = +el.dataset.ri;
  const r = stepsOf(g)[si].read[ri], T = total(r), p = prog(g.id), k = `${si}-${ri}`;
  p.c[k] = d === 0 ? 0 : Math.max(0, Math.min(T, (p.c[k] || 0) + d));
  let finished = false;
  if (d > 0 && p.c[k] >= T && !p.done[si]) {
    const reads = stepsOf(g)[si].read.map((x, i) => [x, i]).filter(([x]) => total(x));
    if (reads.every(([x, i]) => (p.c[`${si}-${i}`] || 0) >= total(x))) { p.done[si] = true; finished = true; }
  }
  saveProg(g.id, p);
  try { if (d > 0) navigator.vibrate?.(10); } catch { }
  if (finished) { ctx.toast('Step done — a star is lit ⭐'); ctx.render(); return; }
  const box = document.querySelector(`.am-count[data-k="${k}"]`);
  if (box) { box.outerHTML = counterHTML(g, si, ri, r); document.querySelector(`.am-count[data-k="${k}"] .am-tap`)?.focus(); }
}

function wBump(el, d) {
  const i = +el.dataset.i, ri = +el.dataset.ri, r = walkSteps()[i].read[ri], k = `${i}-${ri}`;
  ui.walk.c[k] = Math.max(0, Math.min(total(r), (ui.walk.c[k] || 0) + d));
  try { if (d > 0) navigator.vibrate?.(10); } catch { }
  const box = document.querySelector(`.am-count[data-wk="${k}"]`);
  if (box) { box.outerHTML = wCounter(i, ri, r); document.querySelector(`.am-count[data-wk="${k}"] .am-tap`)?.focus(); }
}

export const handlers = {
  amcat: el => { ui.cat = el.dataset.c; ui.q = ''; ctx.render(); },
  amopen: el => { ui.walk = null; ui.id = el.dataset.id; ui.step = 0; const g = guideById(ui.id), p = prog(ui.id);
    const first = stepsOf(g).findIndex((_, i) => !p.done[i]); ui.step = first < 0 ? 0 : first;
    ctx.setTab('amaal'); ctx.render(); scrollTo(0, 0); },
  amback: () => { ui.id = null; ui.walk = null; ctx.render(); scrollTo(0, 0); },
  amgo: el => { ui.step = +el.dataset.i; ctx.render(); document.querySelector('.am-step')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  amprev: () => { ui.step = Math.max(0, ui.step - 1); ctx.render(); document.querySelector('.am-step')?.scrollIntoView({ block: 'start' }); },
  amtick: el => {
    const g = guideById(ui.id), S = stepsOf(g), i = +el.dataset.i, p = prog(g.id);
    const was = !!p.done[i];
    p.done[i] = true; saveProg(g.id, p);
    if (!was) ctx.toast(['A star is lit ⭐', 'MashaAllah, keep going!', 'SubhanAllah — well done!', 'Another star shines ✨'][doneCount(g) % 4]);
    if (doneCount(g) === S.length && !was) { ctx.toast('All steps done — may Allah accept! 🌟'); ctx.confetti(); }
    if (i < S.length - 1) ui.step = i + 1;
    ctx.render(); document.querySelector('.am-step')?.scrollIntoView({ block: 'start' });
  },
  amwalk: el => {
    const w = el.dataset.w, saved = ctx.ls.get(wKey(w)) || { set: 0, rep: 1 };
    ui.walk = { w, set: saved.set || 0, rep: saved.rep || 1, i: 0, c: {}, from: ui.id ? { id: ui.id, si: el.dataset.si != null ? +el.dataset.si : null } : null };
    wTop();
  },
  amwexit: () => { ui.walk = null; wTop(); },
  amwgo: el => { ui.walk.i = +el.dataset.i; wTop(); },
  amwprev: () => { ui.walk.i = Math.max(0, ui.walk.i - 1); wTop(); },
  amwset: el => { ui.walk.set = +el.dataset.k; ui.walk.rep = 1; ui.walk.i = 0; ui.walk.c = {}; wSave(); wTop(); },
  amwnext: () => {
    const W = WALKS[ui.walk.w], st = walkSteps(), reps = W.sets[ui.walk.set].repeat || 1;
    if (ui.walk.i < st.length - 1) { ui.walk.i++; return wTop(); }
    ui.walk.i = 0; ui.walk.c = {};
    const fr = ui.walk.from;
    if (fr && fr.si != null) { // bump a "sets done" counter on the guide step, if it has one
      const rs = stepsOf(guideById(fr.id))[fr.si].read || [], ri = rs.findIndex(r => r.sets);
      if (ri >= 0) { const p = prog(fr.id), k = `${fr.si}-${ri}`; p.c[k] = Math.min(total(rs[ri]), (p.c[k] || 0) + 1); saveProg(fr.id, p); }
    }
    if (ui.walk.rep < reps) { ui.walk.rep++; wSave(); ctx.toast(`Set done ⭐ — now set ${ui.walk.rep} of ${reps}`); return wTop(); }
    if (ui.walk.set < W.sets.length - 1) { ui.walk.set++; ui.walk.rep = 1; wSave(); ctx.toast('Namaz done ⭐ — on to the next one'); return wTop(); }
    // all finished
    ctx.ls.set(wKey(ui.walk.w), { set: 0, rep: 1 });
    const from = ui.walk.from; ui.walk = null;
    if (from && from.si != null) { const p = prog(from.id); p.done[from.si] = true; saveProg(from.id, p); }
    ctx.toast('Namaz complete — may Allah accept! 🌟'); ctx.confetti(); wTop();
  },
  amwtap: el => wBump(el, 1),
  amwundo: el => wBump(el, -1),
  amtap: el => bump(el, 1),
  amundo: el => bump(el, -1),
  amzero: el => bump(el, 0),
  amreset: () => { if (window.confirm('Clear all ticks and counts for this guide?')) { saveProg(ui.id, { done: {}, c: {} }); ui.step = 0; ctx.render(); } }
};

// Search box (typing re-renders the list and keeps the cursor in the box)
document.addEventListener('input', ev => {
  if (ev.target.id !== 'am-q') return;
  ui.q = ev.target.value; ctx.render();
  const n = document.getElementById('am-q'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); }
});
