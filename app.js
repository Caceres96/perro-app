(() => {
const C = window.CONTENIDO, P = window.PROGRAMA;
const KEY = 'perro-app-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const fresh = (lang) => ({ lang, tab: 0, name: '', photo: '', diag: null, passed: {}, prog: {}, day: { d: '', ids: [] }, mood: 'idle' });
let S = Object.assign(fresh((navigator.language || 'es').startsWith('fr') ? 'fr' : 'es'), load());
if (!S.prog) S.prog = {};
if (!S.day) S.day = { d: '', ids: [] };
if (S.tab > 4) S.tab = 0;
let ui = { diag: false, answers: [], lesson: -1, pick: '', chat: [], ex: null, sess: null };
const save = () => { const { mood, ...keep } = S; try { localStorage.setItem(KEY, JSON.stringify(keep)); } catch (e) { alert('No se pudo guardar / Enregistrement impossible'); } };
const T = () => C[S.lang], U = () => P.ui[S.lang];
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

// ---------- Programa ----------
const ALL = []; P.weeks.forEach((w, wi) => w.ex.forEach((e) => ALL.push(Object.assign({ week: wi }, e))));
const byId = (id) => ALL.find((e) => e.id === id);
const lv = (id) => (S.prog[id] && S.prog[id].lv) || 0;          // 0..4 (4 = dominado)
const startWeek = () => (S.diag && S.diag[2] === 2 ? 1 : 0);      // índice de semana
const puppy = () => S.diag && S.diag[0] === 0;
const usable = (e) => !(e.puppy && puppy());
function unlocked(wi) {
  if (wi <= startWeek()) return true;
  return P.weeks[wi - 1].ex.filter(usable).every((e) => lv(e.id) >= 2) && unlocked(wi - 1);
}
function doneToday() { return S.day.d === today() ? S.day.ids : []; }
function todayPlan() {
  const n = S.diag && S.diag[5] === 1 ? 3 : 2;
  if (S.day.d === today() && S.day.plan) return S.day.plan;
  const cand = ALL.filter((e) => usable(e) && unlocked(e.week) && lv(e.id) < 4)
    .sort((a, b) => (a.week < startWeek()) - (b.week < startWeek()) || a.week - b.week || lv(a.id) - lv(b.id));
  const plan = cand.slice(0, n).map((e) => e.id);
  S.day = { d: today(), ids: [], plan }; save();
  return plan;
}

function plan(a, t) {
  return { alert: a[1] === 1, start: a[2] === 2 ? t.w2 : t.w1,
    tips: [a[0] === 0 ? t.young : t.adult, a[3] === 1 ? t.fear : t.calm, a[4] === 1 ? t.food : t.toy, a[5] === 0 ? t.short : t.long] };
}
function dogHtml(cls) {
  const t = T();
  return '<div class="stage"><div class="perro ' + cls + '">' + (S.photo ? '<img src="' + S.photo + '" alt="' + esc(S.name || t.noName) + '">' : '<span>' + esc(t.empty) + '</span>') + '</div></div>';
}
function planHtml(p, t) {
  return (p.alert ? '<div class="warn">' + esc(t.alert) + '</div>' : '') + '<div class="hero">' + esc(p.start) + '</div>' + p.tips.map((x) => '<div class="card">' + esc(x) + '</div>').join('');
}
function badge(id) {
  const u = U(), l = lv(id);
  return l >= 4 ? '<span class="tag done">✓ ' + esc(u.mastered) + '</span>' : '<span class="tag">' + esc(u.level(l + 1)) + '</span>';
}
function exButton(e, extra) {
  return '<button class="opt" data-act="openEx" data-id="' + e.id + '"><span class="rowsb"><span>' + esc(e[S.lang].name) + '</span>' + badge(e.id) + '</span>' + (extra || '') + '</button>';
}

const views = {
  diag() {
    const t = T(), n = t.questions.length, a = ui.answers;
    if (a.length >= n) return '<h1>' + esc(t.yourStart) + '</h1>' + planHtml(plan(a, t), t) + '<button class="btn" data-act="diagSave">' + esc(t.goHome) + '</button>';
    const [q, opts] = t.questions[a.length];
    return '<div class="muted"><strong>' + esc(t.step(a.length + 1, n)) + '</strong></div><h1>' + esc(q) + '</h1>' +
      opts.map((o, i) => '<button class="opt" data-act="answer" data-i="' + i + '">' + esc(o) + '</button>').join('') +
      '<button class="btn soft" data-act="diagBack">' + esc(a.length ? t.prev : t.back) + '</button>';
  },
  sess() {
    const u = U(), e = byId(ui.sess.id), r = ui.sess.reps, ok = r.filter(Boolean).length, n = r.length, l = lv(e.id);
    const rate = n ? ok / n : 0, up = n >= 5 && rate >= 0.8, hard = n >= 4 && rate < 0.5;
    let h = '<div class="muted"><strong>' + esc(u.level(Math.min(l + 1, 4))) + '</strong> · ' + esc(u.levels[Math.min(l, 3)]) + '</div><h1>' + esc(e[S.lang].name) + '</h1>' +
      '<div class="card" style="text-align:center"><div class="big">' + (n ? Math.round(rate * 100) : 0) + ' %</div><div class="muted">' + esc(n ? u.of(ok, n) : u.goalReps) + '</div>' +
      '<div class="dots">' + Array.from({ length: 10 }, (_, i) => '<span class="' + (i >= n ? '' : r[i] ? 'y' : 'n') + '"></span>').join('') + '</div></div>';
    if (n < 10) h += '<div class="grid2"><button class="hit" data-act="rep" data-v="1">' + esc(u.did) + '<small>' + esc(u.didSub) + '</small></button><button class="hit no" data-act="rep" data-v="0">' + esc(u.not) + '<small>' + esc(u.notSub) + '</small></button></div>';
    if (up) h += '<div class="ok"><strong>' + esc(l >= 3 ? u.upLast : u.up) + '</strong></div>';
    if (hard) h += '<div class="warn">' + esc(u.hard) + '</div>';
    h += '<div class="small">' + esc(u.endTip) + '</div>';
    if (n) h += '<button class="btn" data-act="finish">' + esc(u.finish) + '</button>';
    if (hard && l > 0) h += '<button class="btn soft" data-act="finishEasier">' + esc(u.easier) + '</button>';
    return h + '<button class="btn soft" data-act="cancelSess">' + esc(u.cancel) + '</button>';
  },
  0() { // Hoy
    const t = T(), u = U(), done = doneToday(), ids = todayPlan();
    let h = '<h1>' + esc(t.hi) + ', ' + esc(S.name || t.noName) + '</h1>' + dogHtml(S.mood);
    if (!S.diag) h += '<div class="card">' + esc(u.noDiag) + '</div><button class="btn" data-act="diagStart">' + esc(t.startDiag) + '</button>';
    else if (S.diag[1] === 1) h += '<div class="warn">' + esc(t.alert) + '</div>';
    h += '<h2>' + esc(u.todayTitle) + '</h2>';
    if (ids.length && ids.every((id) => done.includes(id))) h += '<div class="ok"><strong>' + esc(u.allDone) + '</strong></div>';
    h += ids.map((id) => exButton(byId(id), done.includes(id) ? '<span class="small">✓ ' + esc(u.doneToday) + '</span>' : '')).join('');
    const nextL = C.lessons.findIndex((_, i) => !S.passed[i]);
    if (nextL >= 0) h += '<button class="opt" data-act="openLesson" data-i="' + nextL + '"><span class="small">' + esc(t.lessonOfDay) + '</span><br>' + esc(C.lessons[nextL][S.lang].name) + '</button>';
    if (S.diag) h += '<details class="card"><summary><strong>' + esc(t.yourStart) + '</strong></summary>' + plan(S.diag, t).tips.map((x) => '<p>' + esc(x) + '</p>').join('') + '</details><button class="btn soft" data-act="diagStart">' + esc(t.redoDiag) + '</button>';
    return h;
  },
  1() { // Programa
    const u = U();
    if (ui.ex) {
      const e = byId(ui.ex), x = e[S.lang], l = lv(e.id), hist = (S.prog[e.id] && S.prog[e.id].hist) || [];
      return '<button class="btn soft" data-act="closeEx" style="align-self:flex-start">' + esc(u.back) + '</button><h1>' + esc(x.name) + '</h1>' +
        '<div class="muted">' + esc(x.goal) + '</div>' +
        (e.caution ? '<div class="warn">' + esc(x.tip) + '</div>' : '') +
        '<div class="card"><strong>' + esc(u.steps) + '</strong><ol>' + x.steps.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol></div>' +
        '<div class="card"><strong>' + esc(l >= 4 ? u.mastered : u.level(l + 1)) + '</strong><ol class="lv">' + u.levels.map((s, i) => '<li class="' + (i < l ? 'past' : i === l ? 'now' : '') + '">' + (i < l ? '✓ ' : '') + esc(s) + '</li>').join('') + '</ol>' +
        (hist.length ? '<div class="small">' + esc(u.history(hist.length)) + '</div>' : '') + '</div>' +
        (e.caution ? '' : '<div class="ok"><strong>' + esc(u.tip) + '</strong><br>' + esc(x.tip) + '</div>') +
        '<button class="btn" data-act="startSess" data-id="' + e.id + '">' + esc(u.practice) + '</button>';
    }
    let h = '<h1>' + esc(u.title) + '</h1><div class="muted">' + esc(u.intro) + '</div>';
    P.weeks.forEach((w, wi) => {
      const open = unlocked(wi), list = w.ex.filter(usable), m = list.filter((e) => lv(e.id) >= 4).length;
      h += '<h2>' + esc(u.week) + ' ' + (wi + 1) + ' · ' + esc(w[S.lang]) + ' <span class="small">' + m + '/' + list.length + '</span></h2>';
      h += open ? list.map((e) => exButton(e)).join('') : '<div class="card locked">🔒 ' + esc(u.locked) + '</div>';
    });
    return h;
  },
  2() { // Comprender
    const t = T();
    if (ui.lesson >= 0) {
      const L = C.lessons[ui.lesson], l = L[S.lang];
      let h = '<button class="btn soft" data-act="closeLesson" style="align-self:flex-start">' + esc(t.back) + '</button><h1>' + esc(l.name) + '</h1>' +
        '<div class="card"><ul>' + l.points.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul></div>' +
        '<div class="ok"><strong>' + esc(t.tryIt) + '</strong><br>' + esc(l.practice) + '</div>' +
        '<div class="warn" style="font-weight:400;color:#17211B;display:flex;flex-direction:column;gap:8px"><strong>' + esc(l.q) + '</strong>' +
        '<button class="opt" data-act="pick" data-k="a">' + esc(l.a) + '</button><button class="opt" data-act="pick" data-k="b">' + esc(l.b) + '</button>';
      if (ui.pick) h += '<div><strong>' + esc(ui.pick === L.right ? t.right : t.wrong) + '</strong> ' + esc(l.why) + '</div>';
      return h + '</div><div class="small">' + esc(C.sources[S.lang][L.src || 'm']) + '</div>';
    }
    return '<h1>' + esc(t.lessonsTitle) + '</h1><div class="muted">' + esc(t.lessonsIntro) + '</div>' +
      C.lessons.map((L, i) => '<button class="opt" data-act="openLesson" data-i="' + i + '">' + esc(L[S.lang].name) + (S.passed[i] ? ' · ✓ ' + esc(t.passed) : '') + '<br><span class="small">' + esc(L[S.lang].sub) + '</span></button>').join('') +
      '<div class="muted"><strong>' + esc(t.progress(Object.keys(S.passed).length, C.lessons.length)) + '</strong></div><div class="small">' + esc(C.sources[S.lang].m) + ' ' + esc(C.sources[S.lang].h) + '</div>';
  },
  3() { // Preguntar
    const t = T();
    let h = '<h1>' + esc(t.askTitle) + '</h1><div class="bubble">' + esc(t.askHello) + '</div>';
    ui.chat.forEach((m) => {
      if (m.me) h += '<div class="bubble me">' + esc(m.text) + '</div>';
      else { const f = m.hit >= 0 ? C.fichas[m.hit][S.lang] : null;
        h += '<div class="bubble">' + esc(f ? f.a : t.askNone) + '<div class="src">' + esc(f ? f.s : t.askNoSrc) + '</div></div>'; }
    });
    return h + '<div class="chips">' + C.fichas.map((f, i) => '<button class="chip" data-act="chip" data-i="' + i + '">' + esc(f[S.lang].chip) + '</button>').join('') + '</div>' +
      '<form class="row" data-act="ask"><input type="text" id="q" aria-label="' + esc(t.askLabel) + '" placeholder="' + esc(t.askLabel) + '"><button class="btn">' + esc(t.send) + '</button></form>' +
      '<div class="small">' + esc(t.askWarn) + '</div>';
  },
  4() { // Mi perro
    const t = T();
    return '<h1>' + esc(t.profile) + '</h1>' + dogHtml(S.mood) +
      '<div class="grid3"><button class="btn soft" data-act="mood" data-m="hello">' + esc(t.hello) + '</button><button class="btn" data-act="mood" data-m="party">' + esc(t.party) + '</button><button class="btn soft" data-act="mood" data-m="sleep">' + esc(t.sleep) + '</button></div>' +
      '<div style="text-align:center;font-weight:600;min-height:24px">' + esc(t.moods[S.mood] || '') + '</div>' +
      '<label class="card" style="display:flex;flex-direction:column;gap:6px"><strong>' + esc(t.name) + '</strong><input type="text" id="name" value="' + esc(S.name) + '"></label>' +
      '<label class="card" style="display:flex;flex-direction:column;gap:6px"><strong>' + esc(t.photo) + '</strong><input type="file" id="photo" accept="image/*"></label>' +
      '<div class="small">' + esc(t.privacy) + '</div><button class="btn soft" data-act="reset">' + esc(t.reset) + '</button>';
  }
};

function render() {
  const t = T();
  document.documentElement.lang = S.lang;
  document.title = t.app;
  $('#appname').textContent = t.app;
  document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === S.lang));
  const full = ui.diag || ui.sess;
  $('#tabs').hidden = !!full;
  $('#tabs').innerHTML = t.tabs.map((x, i) => '<button data-tab="' + i + '" class="' + (i === S.tab ? 'on' : '') + '">' + esc(x) + '</button>').join('');
  $('#view').innerHTML = ui.diag ? views.diag() : ui.sess ? views.sess() : views[S.tab]();
}

function finishSession(easier) {
  const id = ui.sess.id, r = ui.sess.reps, ok = r.filter(Boolean).length, n = r.length;
  const p = S.prog[id] || (S.prog[id] = { lv: 0, hist: [] });
  p.hist.push({ d: today(), ok, n, lv: p.lv });
  if (easier) { p.lv = Math.max(0, p.lv - 1); S.mood = 'sleep'; }
  else if (n >= 5 && ok / n >= 0.8) { p.lv = Math.min(4, p.lv + 1); S.mood = 'party'; }
  else S.mood = 'sleep';
  if (S.day.d !== today()) S.day = { d: today(), ids: [], plan: S.day.plan };
  if (!S.day.ids.includes(id)) S.day.ids.push(id);
  ui.sess = null; ui.ex = id;
  save();
}

function shrink(file, cb) {
  const r = new FileReader();
  r.onload = () => { const img = new Image(); img.onload = () => {
    const m = 480, k = Math.min(1, m / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); cb(c.toDataURL('image/jpeg', 0.82)); };
    img.src = r.result; };
  r.readAsDataURL(file);
}

document.addEventListener('click', (e) => {
  const lb = e.target.closest('.lang button'); if (lb) { S.lang = lb.dataset.lang; save(); return render(); }
  const tb = e.target.closest('[data-tab]'); if (tb) { S.tab = +tb.dataset.tab; ui.lesson = -1; ui.pick = ''; ui.ex = null; save(); window.scrollTo(0, 0); return render(); }
  const b = e.target.closest('[data-act]'); if (!b || b.tagName === 'FORM') return;
  const act = b.dataset.act, i = +b.dataset.i;
  if (act === 'diagStart') { ui.diag = true; ui.answers = []; }
  else if (act === 'answer') ui.answers.push(i);
  else if (act === 'diagBack') { if (ui.answers.length) ui.answers.pop(); else ui.diag = false; }
  else if (act === 'diagSave') { S.diag = ui.answers.slice(); ui.diag = false; S.tab = 0; S.mood = 'hello'; S.day.plan = null; S.day.d = ''; save(); }
  else if (act === 'openEx') { S.tab = 1; ui.ex = b.dataset.id; }
  else if (act === 'closeEx') ui.ex = null;
  else if (act === 'startSess') ui.sess = { id: b.dataset.id, reps: [] };
  else if (act === 'rep') { if (ui.sess.reps.length < 10) ui.sess.reps.push(b.dataset.v === '1'); }
  else if (act === 'finish') finishSession(false);
  else if (act === 'finishEasier') finishSession(true);
  else if (act === 'cancelSess') ui.sess = null;
  else if (act === 'openLesson') { S.tab = 2; ui.lesson = i; ui.pick = ''; }
  else if (act === 'closeLesson') { ui.lesson = -1; ui.pick = ''; }
  else if (act === 'pick') { ui.pick = b.dataset.k; if (ui.pick === C.lessons[ui.lesson].right && !S.passed[ui.lesson]) { S.passed[ui.lesson] = true; S.mood = 'party'; save(); } }
  else if (act === 'chip') ui.chat.push({ me: true, text: C.fichas[i][S.lang].chip }, { hit: i });
  else if (act === 'mood') S.mood = b.dataset.m;
  else if (act === 'reset') { if (!confirm(T().confirmReset)) return; localStorage.removeItem(KEY); S = fresh(S.lang); }
  if (act !== 'rep') window.scrollTo(0, 0);
  render();
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('#q').value.trim(); if (!q) return;
  const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const hit = C.fichas.findIndex((f) => f.keys.some((k) => plain(q).includes(plain(k))));
  ui.chat.push({ me: true, text: q }, { hit });
  render(); $('#q').focus();
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'name') { S.name = e.target.value.trim(); save(); }
  if (e.target.id === 'photo' && e.target.files[0]) shrink(e.target.files[0], (url) => { S.photo = url; S.mood = 'hello'; save(); render(); });
});

render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
})();
