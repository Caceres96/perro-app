(() => {
const C = window.CONTENIDO;
const KEY = 'perro-app-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
let S = Object.assign({ lang: (navigator.language || 'es').startsWith('fr') ? 'fr' : 'es', tab: 0, name: '', photo: '', diag: null, passed: {}, mood: 'idle' }, load());
let ui = { diagStep: null, answers: [], lesson: -1, pick: '', chat: [] };
const save = () => { const { mood, ...keep } = S; try { localStorage.setItem(KEY, JSON.stringify(keep)); } catch (e) { alert('No se pudo guardar / Enregistrement impossible'); } };
const T = () => C[S.lang];
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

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

const views = {
  diag() {
    const t = T(), n = t.questions.length, a = ui.answers;
    if (a.length >= n) {
      return '<h1>' + esc(t.yourStart) + '</h1>' + planHtml(plan(a, t), t) +
        '<button class="btn" data-act="diagSave">' + esc(t.goHome) + '</button>';
    }
    const [q, opts] = t.questions[a.length];
    return '<div class="muted"><strong>' + esc(t.step(a.length + 1, n)) + '</strong></div><h1>' + esc(q) + '</h1>' +
      opts.map((o, i) => '<button class="opt" data-act="answer" data-i="' + i + '">' + esc(o) + '</button>').join('') +
      '<button class="btn soft" data-act="diagBack">' + esc(a.length ? t.prev : t.back) + '</button>';
  },
  0() {
    const t = T(), passed = Object.keys(S.passed).length, total = C.lessons.length;
    let h = '<h1>' + esc(t.hi) + ', ' + esc(S.name || t.noName) + '</h1>' + dogHtml(S.mood);
    if (!S.diag) h += '<button class="btn" data-act="diagStart">' + esc(t.startDiag) + '</button>';
    else h += '<h2 style="margin:0;font-size:18px">' + esc(t.yourStart) + '</h2>' + planHtml(plan(S.diag, t), t);
    const nextL = C.lessons.findIndex((_, i) => !S.passed[i]);
    if (nextL >= 0) h += '<button class="opt" data-act="openLesson" data-i="' + nextL + '"><span class="small">' + esc(t.lessonOfDay) + '</span><br>' + esc(C.lessons[nextL][S.lang].name) + '</button>';
    h += '<div class="muted"><strong>' + esc(t.progress(passed, total)) + '</strong></div>';
    if (S.diag) h += '<button class="btn soft" data-act="diagStart">' + esc(t.redoDiag) + '</button>';
    return h;
  },
  1() {
    const t = T();
    if (ui.lesson >= 0) {
      const L = C.lessons[ui.lesson], l = L[S.lang];
      let h = '<button class="btn soft" data-act="closeLesson" style="align-self:flex-start">' + esc(t.back) + '</button><h1>' + esc(l.name) + '</h1>' +
        '<div class="card"><ul>' + l.points.map((p) => '<li>' + esc(p) + '</li>').join('') + '</ul></div>' +
        '<div class="ok"><strong>' + esc(t.tryIt) + '</strong><br>' + esc(l.practice) + '</div>' +
        '<div class="warn" style="font-weight:400;color:#17211B;display:flex;flex-direction:column;gap:8px"><strong>' + esc(l.q) + '</strong>' +
        '<button class="opt" data-act="pick" data-k="a">' + esc(l.a) + '</button><button class="opt" data-act="pick" data-k="b">' + esc(l.b) + '</button>';
      if (ui.pick) h += '<div><strong>' + esc(ui.pick === L.right ? t.right : t.wrong) + '</strong> ' + esc(l.why) + '</div>';
      return h + '</div>';
    }
    return '<h1>' + esc(t.lessonsTitle) + '</h1><div class="muted">' + esc(t.lessonsIntro) + '</div>' +
      C.lessons.map((L, i) => '<button class="opt" data-act="openLesson" data-i="' + i + '">' + esc(L[S.lang].name) + (S.passed[i] ? ' · ✓ ' + esc(t.passed) : '') + '<br><span class="small">' + esc(L[S.lang].sub) + '</span></button>').join('') +
      '<div class="small">' + esc(t.source) + '</div>';
  },
  2() {
    const t = T();
    let h = '<h1>' + esc(t.askTitle) + '</h1><div class="bubble">' + esc(t.askHello) + '</div>';
    ui.chat.forEach((m) => {
      if (m.me) h += '<div class="bubble me">' + esc(m.text) + '</div>';
      else { const f = m.hit >= 0 ? C.fichas[m.hit][S.lang] : null;
        h += '<div class="bubble">' + esc(f ? f.a : t.askNone) + '<div class="src">' + esc(f ? f.s : t.askNoSrc) + '</div></div>'; }
    });
    h += '<div class="chips">' + C.fichas.map((f, i) => '<button class="chip" data-act="chip" data-i="' + i + '">' + esc(f[S.lang].chip) + '</button>').join('') + '</div>' +
      '<form class="row" data-act="ask"><input type="text" id="q" aria-label="' + esc(t.askLabel) + '" placeholder="' + esc(t.askLabel) + '"><button class="btn">' + esc(t.send) + '</button></form>' +
      '<div class="small">' + esc(t.askWarn) + '</div>';
    return h;
  },
  3() {
    const t = T();
    return '<h1>' + esc(t.profile) + '</h1>' + dogHtml(S.mood) +
      '<div class="grid3"><button class="btn soft" data-act="mood" data-m="hello">' + esc(t.hello) + '</button><button class="btn" data-act="mood" data-m="party">' + esc(t.party) + '</button><button class="btn soft" data-act="mood" data-m="sleep">' + esc(t.sleep) + '</button></div>' +
      '<div style="text-align:center;font-weight:600;min-height:24px">' + esc(t.moods[S.mood] || '') + '</div>' +
      '<label class="card" style="display:flex;flex-direction:column;gap:6px"><strong>' + esc(t.name) + '</strong><input type="text" id="name" value="' + esc(S.name) + '"></label>' +
      '<label class="card" style="display:flex;flex-direction:column;gap:6px"><strong>' + esc(t.photo) + '</strong><input type="file" id="photo" accept="image/*"></label>' +
      '<div class="small">' + esc(t.privacy) + '</div>' +
      '<button class="btn soft" data-act="reset">' + esc(t.reset) + '</button>';
  }
};

function render() {
  const t = T();
  document.documentElement.lang = S.lang;
  document.title = t.app;
  $('#appname').textContent = t.app;
  document.querySelectorAll('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === S.lang));
  const inDiag = ui.diagStep !== null;
  $('#tabs').hidden = inDiag;
  $('#tabs').innerHTML = t.tabs.map((x, i) => '<button data-tab="' + i + '" class="' + (i === S.tab ? 'on' : '') + '">' + esc(x) + '</button>').join('');
  $('#view').innerHTML = inDiag ? views.diag() : views[S.tab]();
}

// Redimensiona la foto para que quepa en el almacenamiento local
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
  const tb = e.target.closest('[data-tab]'); if (tb) { S.tab = +tb.dataset.tab; ui.lesson = -1; ui.pick = ''; window.scrollTo(0, 0); return render(); }
  const b = e.target.closest('[data-act]'); if (!b || b.tagName === 'FORM') return;
  const act = b.dataset.act, i = +b.dataset.i;
  if (act === 'diagStart') { ui.diagStep = 0; ui.answers = []; }
  else if (act === 'answer') ui.answers.push(i);
  else if (act === 'diagBack') { if (ui.answers.length) ui.answers.pop(); else ui.diagStep = null; }
  else if (act === 'diagSave') { S.diag = ui.answers.slice(); ui.diagStep = null; S.tab = 0; S.mood = 'hello'; save(); }
  else if (act === 'openLesson') { S.tab = 1; ui.lesson = i; ui.pick = ''; }
  else if (act === 'closeLesson') { ui.lesson = -1; ui.pick = ''; }
  else if (act === 'pick') { ui.pick = b.dataset.k; if (ui.pick === C.lessons[ui.lesson].right && !S.passed[ui.lesson]) { S.passed[ui.lesson] = true; S.mood = 'party'; save(); } }
  else if (act === 'chip') { ui.chat.push({ me: true, text: C.fichas[i][S.lang].chip }, { hit: i }); }
  else if (act === 'mood') S.mood = b.dataset.m;
  else if (act === 'reset') { if (!confirm(T().confirmReset)) return; localStorage.removeItem(KEY); S = { lang: S.lang, tab: 0, name: '', photo: '', diag: null, passed: {}, mood: 'idle' }; }
  window.scrollTo(0, 0);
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
