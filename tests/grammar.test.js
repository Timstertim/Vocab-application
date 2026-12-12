const test = require('node:test');
const assert = require('node:assert');
const G = require('../js/grammar.js');

test('grammar: every lesson has sections and drills, and every drill has enough questions', () => {
  for (const l of G.LESSONS) {
    assert.ok(l.id && l.title && l.sections.length >= 3, l.id);
    for (const s of l.sections) if (s.table) for (const r of s.table) assert.equal(r.length, s.table[0].length, l.id + ': ' + s.h);
    for (const d of Object.keys(l.drills)) assert.ok(G.exercises(d).length >= 15, d);
    assert.ok(G.exercises(l.id).length >= 20, l.id);
  }
});

test('grammar: each item has one gap and distinct options', () => {
  for (const [set, sentence, base, answer, wrong, note, en] of G.ITEMS) {
    assert.ok(G.SETS[set], set);
    assert.equal(sentence.split('___').length, 2, sentence);
    assert.ok(base && answer && note && en && wrong.length >= 3, sentence);
    const all = [answer].concat(wrong).map((x) => x.toLowerCase());
    assert.equal(new Set(all).size, all.length, 'duplicate option: ' + sentence);
  }
});

test('grammar: rounds have exactly one right option, and spelling is strict', () => {
  for (const set of Object.keys(G.SETS)) {
    for (const ex of G.round(set, 10)) {
      assert.equal(ex.options.length, 4, ex.shown);
      assert.equal(ex.options.filter((o) => G.check(o, ex).correct).length, 1, set + ' ' + ex.shown);
    }
  }
  const which = G.exercises('vt-which').find((e) => e.shown === 'tarvita');
  assert.ok(which.chooseOnly);
  assert.equal(G.check('Type 5', which).correct, true);
  const imp = G.exercises('imp-pos').find((e) => e.answer === 'annoin');
  assert.equal(G.check('annoin', imp).correct, true);
  assert.equal(G.check('antoin', imp).correct, false);
  assert.equal(G.check('anoin', imp).correct, false);
});

test('grammar: a wrong answer can show the verb type, and the type is right for every verb', () => {
  for (const [verb, n] of G.WHICH) assert.equal(G.typeOf(verb), n, verb);
  for (const ex of G.exercises('verbtypes').concat(G.exercises('imperfekti'))) {
    assert.ok(ex.summary && ex.summary.title && ex.summary.spot && ex.summary.rule, ex.shown);
  }
  assert.match(G.summary('imp-pos', 'tavata').rule, /tapasin/);
  assert.match(G.summary('vt-present', 'olla').title, /irregular/);
});
