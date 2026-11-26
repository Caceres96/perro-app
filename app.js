(() => {
const C = window.CONTENIDO, P = window.PROGRAMA, X = window.EXTRAS;
const KEY = 'perro-app-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const fresh = (lang) => ({ lang, tab: 0, name: '', photo: '', birth: '', breed: '', traits: [], diag: null, passed: {}, prog: {}, day: { d: '', ids: [] }, lastPlace: 0, mood: 'idle' });
let S = Object.assign(fresh((navigator.language || 'es').startsWith('fr') ? 'fr' : 'es'), load());
['prog', 'day', 'traits', 'passed'].forEach((k) => { if (!S[k]) S[k] = fresh(S.lang)[k]; });
if (S.tab > 5) S.tab = 0;
let ui = { diag: false, answers: [], lesson: -1, pick: '', chat: [], ex: null, sess: null, prob: null };
let timer = null;
const save = () => { const { mood, ...keep } = S; try { localStorage.setItem(KEY, JSON.stringify(keep)); } catch (e) { alert('No se pudo guardar / Enregistrement impossible'); } };
const T = () => C[S.lang], U = () => P.ui[S.lang], Y = () => X.ui[S.lang];
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ymd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => ymd(new Date());

// ---------- Programa ----------
const ALL = [];
P.weeks.forEach((w, wi) => w.ex.forEach((e) => ALL.push(Object.assign({ week: wi }, e))));
X.bonus.forEach((b) => ALL.push(Object.assign({ bonus: true }, b)));
const byId = (id) => ALL.find((e) => e.id === id);
const lv = (id) => (S.prog[id] && S.prog[id].lv) || 0;          // 0..4 (4 = dominado)
const startWeek = () => (S.diag && S.diag[2] === 2 ? 1 : 0);
const puppy = () => S.diag && S.diag[0] === 0;
const usable = (e) => !e.bonus && !(e.puppy && puppy());
function unlocked(wi) {
  if (wi <= startWeek()) return true;
  return P.weeks[wi - 1].ex.filter(usable).every((e) => lv(e.id) >= 2) && unlocked(wi - 1);
}
const doneToday = () => (S.day.d === today() ? S.day.ids : []);
function todayPlan() {
  const n = S.diag && S.diag[5] === 1 ? 3 : 2;
  if (S.day.d === today() && S.day.plan) return S.day.plan;
  const cand = ALL.filter((e) => usable(e) && unlocked(e.week) && lv(e.id) < 4)
    .sort((a, b) => (a.week < startWeek()) - (b.week < startWeek()) || a.week - b.week || lv(a.id) - lv(b.id));
  const plan = cand.slice(0, n).map((e) => e.id);
  S.day = { d: today(), ids: [], plan }; save();
  return plan;
}
const allHist = () => ALL.flatMap((e) => ((S.prog[e.id] && S.prog[e.id].hist) || []).map((h) => Object.assign({ id: e.id }, h)));

function plan(a, t) {
  return { alert: a[1] === 1, start: a[2] === 2 ? t.w2 : t.w1,
    tips: [a[0] === 0 ? t.young : t.adult, a[3] === 1 ? t.fear : t.calm, a[4] === 1 ? t.food : t.toy, a[5] === 0 ? t.short : t.long] };
}
function ageText() {
  if (!S.birth) return '';
  const b = new Date(S.birth + '-01'), n = new Date(), m = (n.getFullYear() - b.getFullYear()) * 12 + n.getMonth() - b.getMonth();
  return m >= 0 ? Y().months(m) : '';
}
function dogHtml(cls, link) {
  const t = T(), inner = S.photo ? '<img src="' + S.photo + '" alt="' + esc(S.name || t.noName) + '">' : '<span>' + esc(t.empty) + '</span>';
  return '<div class="stage">' + (link ? '<button class="perro ' + cls + '" data-act="profile" aria-label="' + esc(Y().profileBtn) + '">' + inner + '</button>' : '<div class="perro ' + cls + '">' + inner + '</div>') + '</div>';
}
function planHtml(p, t) {
  return (p.alert ? '<div class="warn">' + esc(t.alert) + '</div>' : '') + '<div class="hero">' + esc(p.start) + '</div>' + p.tips.map((x) => '<div class="card">' + esc(x) + '</div>').join('');
}
function badge(id) {
  const u = U(), l = lv(id);
  return l >= 4 ? '<span class="tag done">✓ ' + esc(u.mastered) + '</span>' : '<span class="tag">' + esc(u.level(l + 1)) + '</span>';
}
const exButton = (e, extra) => '<button class="opt" data-act="openEx" data-id="' + e.id + '"><span class="rowsb"><span>' + esc(e[S.lang].name) + '</span>' + badge(e.id) + '</span>' + (extra || '') + '</button>';
const mmss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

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
    const u = U(), y = Y(), s = ui.sess, e = byId(s.id), r = s.reps, ok = r.filter(Boolean).length, n = r.length, l = lv(e.id);
    const rate = n ? ok / n : 0, up = n >= 5 && rate >= 0.8, hard = n >= 4 && rate < 0.5;
    let h = '<div class="muted"><strong>' + esc(u.level(Math.min(l + 1, 4))) + '</strong> · ' + esc(u.levels[Math.min(l, 3)]) + '</div><h1>' + esc(e[S.lang].name) + '</h1>' +
      '<div class="rowsb card"><span><strong>' + esc(y.time) + '</strong> <span id="timer" class="timer">' + mmss(Math.floor((Date.now() - s.t0) / 1000)) + '</span></span><span class="small">' + esc(y.timeHint) + '</span></div>' +
      '<div class="card" style="text-align:center"><div class="big">' + (n ? Math.round(rate * 100) : 0) + ' %</div><div class="muted">' + esc(n ? u.of(ok, n) : u.goalReps) + '</div>' +
      '<div class="dots">' + Array.from({ length: 10 }, (_, i) => '<span class="' + (i >= n ? '' : r[i] ? 'y' : 'n') + '"></span>').join('') + '</div></div>';
    if (n < 10) h += '<div class="grid2"><button class="hit" data-act="rep" data-v="1">' + esc(u.did) + '<small>' + esc(u.didSub) + '</small></button><button class="hit no" data-act="rep" data-v="0">' + esc(u.not) + '<small>' + esc(u.notSub) + '</small></button></div>';
    if (up) h += '<div class="ok"><strong>' + esc(l >= 3 ? u.upLast : u.up) + '</strong></div>';
    if (hard) h += '<div class="warn">' + esc(u.hard) + '</div>';
    h += '<div class="card"><strong>' + esc(y.place) + '</strong><div class="chips" style="margin-top:6px">' + y.places.map((p, i) => '<button class="chip' + (i === s.place ? ' on' : '') + '" data-act="place" data-i="' + i + '" aria-pressed="' + (i === s.place) + '">' + esc(p) + '</button>').join('') + '</div></div>' +
      '<label class="card" style="display:flex;flex-direction:column;gap:6px"><strong>' + esc(y.note) + '</strong><textarea id="note" rows="2" placeholder="' + esc(y.notePh) + '">' + esc(s.note || '') + '</textarea></label>' +
      '<div class="small">' + esc(u.endTip) + '</div>';
    if (n) h += '<button class="btn" data-act="finish">' + esc(u.finish) + '</button>';
    if (hard && l > 0) h += '<button class="btn soft" data-act="finishEasier">' + esc(u.easier) + '</button>';
    return h + '<button class="btn soft" data-act="cancelSess">' + esc(u.cancel) + '</button>';
  },
  0() { // Hoy
    const t = T(), u = U(), done = doneToday(), ids = todayPlan();
    const sub = [ageText(), S.breed].filter(Boolean).join(' · ');
    let h = '<h1>' + esc(t.hi) + ', ' + esc(S.name || t.noName) + '</h1>' + (sub ? '<div class="muted">' + esc(sub) + '</div>' : '') + dogHtml(S.mood, true) +
      '<button class="btn soft" data-act="profile">' + esc(Y().profileBtn) + '</button>';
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
    const u = U(), y = Y();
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
      const games = X.bonus.filter((b) => b.week === wi).map((b) => byId(b.id));
      h += '<h2>' + esc(u.week) + ' ' + (wi + 1) + ' · ' + esc(w[S.lang]) + ' <span class="small">' + m + '/' + list.length + '</span></h2>';
      if (!open) { h += '<div class="card locked">🔒 ' + esc(u.locked) + '</div>'; return; }
      h += list.map((e) => exButton(e)).join('');
      if (games.length) h += '<div class="small"><strong>' + esc(y.bonusTitle) + '</strong> · ' + esc(y.bonusNote) + '</div>' + games.map((e) => exButton(e)).join('');
    });
    return h;
  },
  2() { // Progreso
    const y = Y(), H = allHist();
    let h = '<h1>' + esc(y.progTitle) + '</h1>';
    if (!H.length) return h + '<div class="card">' + esc(y.noData) + '</div>';
    const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
    const keys = days.map(ymd), recent = H.filter((x) => keys.includes(x.d));
    const mins = Math.round(H.reduce((s, x) => s + (x.min || 0), 0));
    const mastered = ALL.filter((e) => !e.bonus && lv(e.id) >= 4).length;
    h += '<div class="grid3 stats"><div class="card"><div class="big2">' + recent.length + '</div><div class="small">' + esc(y.sessions) + '</div></div>' +
      '<div class="card"><div class="big2">' + mins + '</div><div class="small">' + esc(y.minutes) + '</div></div>' +
      '<div class="card"><div class="big2">' + mastered + '</div><div class="small">' + esc(y.mastered) + '</div></div></div>';
    const ids = [...new Set(recent.map((x) => x.id))];
    if (ids.length) {
      h += '<h2>' + esc(y.week7) + '</h2><div class="card scroll"><table class="grid7"><thead><tr><th scope="col"></th>' + days.map((d) => '<th scope="col">' + esc(y.days[d.getDay()]) + '<br><span class="small">' + d.getDate() + '</span></th>').join('') + '</tr></thead><tbody>' +
        ids.map((id) => '<tr><th scope="row">' + esc(byId(id)[S.lang].name) + '</th>' + keys.map((k) => {
          const ss = recent.filter((x) => x.id === id && x.d === k); if (!ss.length) return '<td></td>';
          const p = Math.round(100 * ss.reduce((a, x) => a + x.ok, 0) / ss.reduce((a, x) => a + x.n, 0));
          return '<td class="' + (p >= 80 ? 'hi' : p >= 50 ? 'mid' : 'lo') + '">' + p + '</td>';
        }).join('') + '</tr>').join('') + '</tbody></table><div class="small">' + esc(y.legend) + '</div></div>';
    }
    const good = {};
    H.filter((x) => x.place != null && x.n >= 5 && x.ok / x.n >= 0.8).forEach((x) => { (good[x.id] = good[x.id] || new Set()).add(x.place); });
    const gk = Object.keys(good);
    if (gk.length) h += '<h2>' + esc(y.placesTitle) + '</h2><div class="small">' + esc(y.placesNote) + '</div>' +
      gk.map((id) => '<div class="card"><strong>' + esc(byId(id)[S.lang].name) + '</strong><div class="chips" style="margin-top:6px">' + y.places.map((p, i) => '<span class="chip ' + (good[id].has(i) ? 'on' : 'off') + '">' + (good[id].has(i) ? '✓ ' : '') + esc(p) + '</span>').join('') + '</div></div>').join('');
    h += '<h2>' + esc(y.diary) + '</h2>' + H.slice().sort((a, b) => (b.t || 0) - (a.t || 0) || (b.d > a.d ? 1 : -1)).slice(0, 15).map((x) =>
      '<div class="card"><div class="rowsb"><strong>' + esc(byId(x.id)[S.lang].name) + '</strong><span class="tag">' + Math.round(100 * x.ok / x.n) + ' %</span></div>' +
      '<div class="small">' + esc(x.d) + (x.place != null ? ' · ' + esc(y.places[x.place]) : '') + (x.min ? ' · ' + x.min + ' ' + esc(y.min) : '') + ' · ' + x.ok + '/' + x.n + '</div>' +
      (x.note ? '<div>' + esc(x.note) + '</div>' : '') + '</div>').join('');
    return h;
  },
  3() { // Comprender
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
      '<div class="muted"><strong>' + esc(t.progress(Object.keys(S.passed).length, C.lessons.length)) + '</strong></div>' +
      '<button class="btn" data-act="toProblems">' + esc(Y().probBtn) + '</button>' +
      '<div class="small">' + esc(C.sources[S.lang].m) + ' ' + esc(C.sources[S.lang].h) + '</div>';
  },
  4() { // Preguntar + problemas
    const t = T(), y = Y();
    if (ui.prob) {
      const p = X.problemas.find((q) => q.id === ui.prob), x = p[S.lang];
      return '<button class="btn soft" data-act="closeProb" style="align-self:flex-start">' + esc(y.back) + '</button><h1>' + esc(x.name) + '</h1>' +
        (p.pro ? '<div class="warn"><strong>' + esc(y.probPro) + '.</strong> ' + esc(y.proNote) + '</div>' : '') +
        '<div class="ok"><strong>' + esc(y.doTitle) + '</strong><ul>' + x.do.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul></div>' +
        '<div class="card"><strong>' + esc(y.avoidTitle) + '</strong><br>' + esc(x.avoid) + '</div>' +
        (p.pro ? '' : '<div class="small">' + esc(y.proNote) + '</div>') +
        '<div class="src">' + esc(S.lang === 'fr' ? p.srcFr : p.src) + '</div>';
    }
    let h = '<h1>' + esc(t.askTitle) + '</h1>';
    h += '<details class="card" id="probs"' + (ui.probsOpen ? ' open' : '') + '><summary><strong>' + esc(y.probTitle) + '</strong></summary><p class="small">' + esc(y.probIntro) + '</p>' +
      X.problemas.filter((p) => !p.pro).map((p) => '<button class="opt" data-act="openProb" data-id="' + p.id + '">' + esc(p[S.lang].name) + '</button>').join('') +
      '<p class="small" style="color:#8A3D10"><strong>' + esc(y.probPro) + '</strong></p>' +
      X.problemas.filter((p) => p.pro).map((p) => '<button class="opt pro" data-act="openProb" data-id="' + p.id + '">' + esc(p[S.lang].name) + '</button>').join('') + '</details>';
    h += '<div class="bubble">' + esc(t.askHello) + '</div>';
    ui.chat.forEach((m) => {
      if (m.me) h += '<div class="bubble me">' + esc(m.text) + '</div>';
      else { const f = m.hit >= 0 ? C.fichas[m.hit][S.lang] : null;
        h += '<div class="bubble">' + esc(f ? f.a : t.askNone) + '<div class="src">' + esc(f ? f.s : t.askNoSrc) + '</div></div>'; }
    });
    return h + '<div class="chips">' + C.fichas.map((f, i) => '<button class="chip" data-act="chip" data-i="' + i + '">' + esc(f[S.lang].chip) + '</button>').join('') + '</div>' +
      '<form class="row" data-act="ask"><input type="text" id="q" aria-label="' + esc(t.askLabel) + '" placeholder="' + esc(t.askLabel) + '"><button class="btn">' + esc(t.send) + '</button></form>' +
      '<div class="small">' + esc(t.askWarn) + '</div>';
  },
  5() { // Mi perro
    const t = T(), y = Y();
    return '<button class="btn soft" data-act="home" style="align-self:flex-start">' + esc(y.back) + '</button><h1>' + esc(t.profile) + '</h1>' + dogHtml(S.mood) +
      '<div class="grid3"><button class="btn soft" data-act="mood" data-m="hello">' + esc(t.hello) + '</button><button class="btn" data-act="mood" data-m="party">' + esc(t.party) + '</button><button class="btn soft" data-act="mood" data-m="sleep">' + esc(t.sleep) + '</button></div>' +
      '<div style="text-align:center;font-weight:600;min-height:24px">' + esc(t.moods[S.mood] || '') + '</div>' +
      '<label class="card field"><strong>' + esc(t.photo) + '</strong><input type="file" id="photo" accept="image/*"></label>' +
      '<label class="card field"><strong>' + esc(t.name) + '</strong><input type="text" id="name" value="' + esc(S.name) + '"></label>' +
      '<label class="card field"><strong>' + esc(y.birth) + '</strong><input type="month" id="birth" value="' + esc(S.birth) + '">' + (ageText() ? '<span class="small">' + esc(ageText()) + '</span>' : '') + '</label>' +
      '<label class="card field"><strong>' + esc(y.breed) + '</strong><input type="text" id="breed" value="' + esc(S.breed) + '" placeholder="' + esc(y.breedPh) + '"></label>' +
      '<div class="card"><strong>' + esc(y.character) + '</strong><div class="chips" style="margin-top:6px">' + y.traits.map((x, i) => '<button class="chip' + (S.traits.includes(i) ? ' on' : '') + '" data-act="trait" data-i="' + i + '" aria-pressed="' + S.traits.includes(i) + '">' + esc(x) + '</button>').join('') + '</div></div>' +
      '<div class="small">' + esc(t.privacy) + '</div><button class="btn soft" data-act="reset">' + esc(t.reset) + '</button>';
  }
};

function render() {
  const t = T(), y = Y();
  document.documentElement.lang = S.lang;
  document.title = t.app;
  $('#appname').textContent = t.app;
  document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === S.lang));
  const full = ui.diag || ui.sess;
  $('#tabs').hidden = !!full;
  $('#tabs').innerHTML = y.tabs.map((x, i) => '<button data-tab="' + i + '" class="' + (i === S.tab ? 'on' : '') + '">' + esc(x) + '</button>').join('');
  $('#view').innerHTML = ui.diag ? views.diag() : ui.sess ? views.sess() : views[S.tab]();
  clearInterval(timer);
  if (ui.sess) timer = setInterval(() => { const el = $('#timer'); if (el) el.textContent = mmss(Math.floor((Date.now() - ui.sess.t0) / 1000)); }, 1000);
}

function finishSession(easier) {
  const s = ui.sess, id = s.id, ok = s.reps.filter(Boolean).length, n = s.reps.length;
  const note = ($('#note') && $('#note').value.trim()) || '';
  const p = S.prog[id] || (S.prog[id] = { lv: 0, hist: [] });
  p.hist.push({ d: today(), t: Date.now(), ok, n, lv: p.lv, place: s.place, min: Math.max(1, Math.round((Date.now() - s.t0) / 60000)), note });
  if (easier) { p.lv = Math.max(0, p.lv - 1); S.mood = 'sleep'; }
  else if (n >= 5 && ok / n >= 0.8) { p.lv = Math.min(4, p.lv + 1); S.mood = 'party'; }
  else S.mood = 'sleep';
  if (S.day.d !== today()) S.day = { d: today(), ids: [], plan: null };
  if (!S.day.ids.includes(id)) S.day.ids.push(id);
  S.lastPlace = s.place;
  ui.sess = null; ui.ex = id; S.tab = 1;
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
  const lb = e.target.closest('.lang button'); if (lb) { if (ui.sess) ui.sess.note = ($('#note') || {}).value; S.lang = lb.dataset.lang; save(); return render(); }
  const tb = e.target.closest('[data-tab]'); if (tb) { S.tab = +tb.dataset.tab; ui.lesson = -1; ui.pick = ''; ui.ex = null; ui.prob = null; save(); window.scrollTo(0, 0); return render(); }
  const b = e.target.closest('[data-act]'); if (!b || b.tagName === 'FORM') return;
  const act = b.dataset.act, i = +b.dataset.i;
  if (ui.sess && $('#note')) ui.sess.note = $('#note').value;
  if (act === 'diagStart') { ui.diag = true; ui.answers = []; }
  else if (act === 'answer') ui.answers.push(i);
  else if (act === 'diagBack') { if (ui.answers.length) ui.answers.pop(); else ui.diag = false; }
  else if (act === 'diagSave') { S.diag = ui.answers.slice(); ui.diag = false; S.tab = 0; S.mood = 'hello'; S.day = { d: '', ids: [] }; save(); }
  else if (act === 'openEx') { S.tab = 1; ui.ex = b.dataset.id; }
  else if (act === 'closeEx') ui.ex = null;
  else if (act === 'startSess') ui.sess = { id: b.dataset.id, reps: [], t0: Date.now(), place: S.lastPlace || 0, note: '' };
  else if (act === 'rep') { if (ui.sess.reps.length < 10) ui.sess.reps.push(b.dataset.v === '1'); }
  else if (act === 'place') ui.sess.place = i;
  else if (act === 'finish') finishSession(false);
  else if (act === 'finishEasier') finishSession(true);
  else if (act === 'cancelSess') ui.sess = null;
  else if (act === 'openLesson') { S.tab = 3; ui.lesson = i; ui.pick = ''; }
  else if (act === 'closeLesson') { ui.lesson = -1; ui.pick = ''; }
  else if (act === 'pick') { ui.pick = b.dataset.k; if (ui.pick === C.lessons[ui.lesson].right && !S.passed[ui.lesson]) { S.passed[ui.lesson] = true; S.mood = 'party'; save(); } }
  else if (act === 'toProblems') { S.tab = 4; ui.prob = null; ui.probsOpen = true; }
  else if (act === 'openProb') { ui.prob = b.dataset.id; ui.probsOpen = true; }
  else if (act === 'closeProb') ui.prob = null;
  else if (act === 'chip') ui.chat.push({ me: true, text: C.fichas[i][S.lang].chip }, { hit: i });
  else if (act === 'profile') S.tab = 5;
  else if (act === 'home') S.tab = 0;
  else if (act === 'trait') { S.traits = S.traits.includes(i) ? S.traits.filter((x) => x !== i) : S.traits.concat([i]); save(); }
  else if (act === 'mood') S.mood = b.dataset.m;
  else if (act === 'reset') { if (!confirm(T().confirmReset)) return; localStorage.removeItem(KEY); S = fresh(S.lang); }
  if (!['rep', 'place', 'trait', 'mood'].includes(act)) window.scrollTo(0, 0);
  render();
});
document.addEventListener('toggle', (e) => { if (e.target.id === 'probs') ui.probsOpen = e.target.open; }, true);
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('#q').value.trim(); if (!q) return;
  const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const hit = C.fichas.findIndex((f) => f.keys.some((k) => plain(q).includes(plain(k))));
  ui.chat.push({ me: true, text: q }, { hit });
  render(); $('#q').focus();
});
document.addEventListener('change', (e) => {
  const id = e.target.id;
  if (id === 'name' || id === 'breed') { S[id] = e.target.value.trim(); save(); }
  if (id === 'birth') { S.birth = e.target.value; save(); render(); }
  if (id === 'photo' && e.target.files[0]) shrink(e.target.files[0], (url) => { S.photo = url; S.mood = 'hello'; save(); render(); });
});

render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
})();
