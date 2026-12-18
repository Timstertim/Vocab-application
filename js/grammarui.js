/*
 * The Kielioppi (grammar) section: a list of lessons, each lesson to read, then its practice drills.
 */
(function (root) {
  'use strict';
  const Store = root.Store;
  const { esc, speakButton } = root.UI;
  const G = () => root.VocabGrammar;
  const ROUND = 10;

  function renderList(view) {
    view.innerHTML = '<section class="page">' +
      '<div class="page-head"><h1>Kielioppi</h1></div>' +
      '<p class="muted">Short lessons: read the explanation, then practise straight away. More lessons will be added as you go.</p>' +
      '<div class="gr-list">' + G().LESSONS.map((l, n) => {
        const done = Object.keys(l.drills).map((d) => root.DrillEngine.best('grBest', d)).filter((b) => b != null);
        return '<a class="rp-banner" href="#/grammar/' + l.id + '"><span class="rp-icon">' + l.icon + '</span><span>' +
          '<strong>' + (n + 1) + '. ' + esc(l.title) + '</strong><span class="muted small">' + esc(l.blurb) + '</span>' +
          '<span class="muted small">' + esc(l.level) + (done.length ? ' · Best: ' + done.map((b) => b + '/' + ROUND).join(', ') : '') + '</span></span>' +
          '<span class="btn primary small">Open</span></a>';
      }).join('') + '</div></section>';
  }

  function table(rows) {
    return '<div class="gr-table-wrap"><table class="rules-table gr-table"><thead><tr>' + rows[0].map((c) => '<th>' + esc(c) + '</th>').join('') +
      '</tr></thead><tbody>' + rows.slice(1).map((r) => '<tr>' + r.map((c, k) => (k === 0 ? '<th>' : '<td lang="fi">') + esc(c) + (k === 0 ? '</th>' : '</td>')).join('') + '</tr>').join('') +
      '</tbody></table></div>';
  }

  function renderLesson(view, id) {
    const l = G().LESSONS.find((x) => x.id === id);
    if (!l) { view.innerHTML = '<section class="page"><p>Lesson not found.</p><a href="#/grammar">Back</a></section>'; return; }
    const m = root.DrillEngine.mode('grAnswer');
    const drills = Object.entries(l.drills).concat([[l.id, G().SETS[l.id]]]);
    view.innerHTML = '<section class="page narrow gr-lesson">' +
      '<a class="back" href="#/grammar">← Kielioppi</a>' +
      '<div class="page-head"><h1>' + l.icon + ' ' + esc(l.title) + '</h1></div>' +
      '<p class="muted">' + esc(l.blurb) + ' <span class="lvl">' + esc(l.level) + '</span></p>' +
      '<a class="btn ghost small" href="#gr-practice" data-act="jump">Skip to the practice ↓</a>' +
      l.sections.map((s) => '<div class="card-pad gr-section"><h2>' + esc(s.h) + '</h2>' +
        (s.p ? '<p>' + s.p + '</p>' : '') + (s.table ? table(s.table) : '') +
        (s.ex ? '<ul class="gr-examples">' + s.ex.map(([fi, en]) => '<li><span lang="fi">' + esc(fi) + '</span> ' + speakButton(fi, 'fi') +
          '<br><span class="muted small">' + esc(en) + '</span></li>').join('') + '</ul>' : '') + '</div>').join('') +
      '<h2 class="section-title" id="gr-practice">Practise</h2>' +
      '<div class="level-picker">' +
      [['mix', 'Mix', 'Some to choose, some to write'], ['choose', 'Choose', 'Pick the right form out of four'], ['type', 'Type', 'Write it yourself']].map(([k, n, b]) =>
        '<button type="button" class="level' + (k === m ? ' on' : '') + '" data-mode="' + k + '" aria-pressed="' + (k === m) + '"><strong>' + n +
        '</strong><span class="muted small">' + b + '</span></button>').join('') + '</div>' +
      '<div class="rp-grid">' + drills.map(([k, d]) => {
        const b = root.DrillEngine.best('grBest', k);
        return '<a class="rp-card" href="#/grammar/' + l.id + '/' + k + '"><span class="rp-icon">' + d.icon + '</span><strong>' + esc(d.name) + '</strong>' +
          '<span class="muted small" lang="fi">' + esc(d.blurb) + '</span>' + (b != null ? '<span class="muted small">Best: ' + b + '/' + ROUND + '</span>' : '') + '</a>';
      }).join('') + '</div></section>';
    view.querySelector('[data-act=jump]').onclick = (e) => { e.preventDefault(); view.querySelector('#gr-practice').scrollIntoView({ behavior: 'smooth' }); };
    view.querySelectorAll('[data-mode]').forEach((b) => {
      b.onclick = () => {
        Store.update((s) => { s.settings.grAnswer = b.dataset.mode; });
        view.querySelectorAll('[data-mode]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      };
    });
  }

  function route(view, parts) {
    if (parts[2]) return root.DrillEngine.play(view, parts[1], parts[2]);
    if (parts[1]) return renderLesson(view, parts[1]);
    return renderList(view);
  }

  root.GrammarUI = { route, renderList, renderLesson };
})(window);
