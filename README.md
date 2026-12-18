# Sanasto – Finnish vocabulary app

A personal vocabulary notebook for learning Finnish as a foreign language. Save words,
look up definitions and example sentences, group words into categories, and practise
with Quizlet-style mini games.

## Features

- **Word list**: add Finnish words or phrases with an English meaning, part of speech,
  definition, example sentences and notes. Search across all fields (typing `aiti` finds
  `äiti`), filter by category, and sort A–Ö, by newest, or by "needs practice".
- **Dictionary lookup**: press **🔎 Look up** while adding a word, or **Find definitions &
  examples online** on a word's page. The app pulls Finnish definitions and example
  sentences from [Wiktionary](https://en.wiktionary.org) and fills in empty fields. You
  can add more definitions or examples one at a time.
- **Categories**: colour-coded groups such as "Food & drink" or "Chapter 3". A word can be
  in several categories, and you can create a new category straight from the word form.
- **Category suggestions**: while you add a word, the app suggests categories based on its
  English meaning, definition and part of speech. It offers your existing categories when they
  fit (e.g. "to eat" → *Food & drink* and *Verbs*), or proposes a new one (e.g. "dog" →
  *+ New: Animals*). One tap creates the category and ticks it. Suggestions come from a
  built-in list of about 20 everyday topics in `js/topics.js`, so they work offline.
- **Games** (pick a category and a direction: Finnish → English, English → Finnish or mixed):
  - 🃏 **Flashcards**: flip cards and mark each one "know it" or "still learning".
  - ✅ **Multiple choice**: four options per question.
  - 🧩 **Fill the gap**: a Finnish example sentence with one word missing. Pick the right
    word out of six (in dictionary form). The answer shows the form used in the sentence,
    e.g. *Tavataan* is a form of *tavata*. Uses each word's own example sentences, and
    handles inflection, compounds and common stem changes (*vesi → vettä*). If another option
    fits the sentence too, tap **✓ … also fits**: it counts as correct and is accepted for that
    sentence from then on. You can see and remove these on the word's page. Words with the
    same English meaning as the answer are never offered as wrong options.
  - ✍️ **Write**: type the answer, with ä / ö / å buttons. Choose whether you type in
    Finnish (you see the English) or in English (you see the Finnish), or mixed. It flags near misses and brings
    missed words back at the end of the round.
  - ⚡ **Match**: pair Finnish words with their meanings against the clock. Your best
    time is saved.
  - 🎭 **Role play**: pick a place (shop, library, health centre, café, bus & train, daycare
    pick-up, phone calls, an office, an emergency call to 112, talking with children at daycare) and a situation with a goal, e.g. *ask for these shoes in
    size 38*. The other person speaks Finnish and you reply. **Easy**: choose the best of three
    replies. **Medium**: put the words in order. **Hard**: type it (several wordings accepted,
    small typos forgiven). Wrong replies are realistic mistakes and each one is explained. The
    results list the useful phrases and link to that place's word category. Conversations are
    in `js/scenarios.js`.
- **Levels**: every word has a level on the Finnish scale (A1.1, A1.2, A1.3, A2.1, A2.2,
  B1.1, B1.2…). Filter the word list by level, and set a level range in Quick play or when
  creating a game, so you only practise words at your level. Set the level of your own words
  in the word form. Starter levels are in `js/levels.js`.
- **Number practice**: numbers the way they're really used, with new questions every round:
  dates (*kuudes joulukuuta*, *kuudentena joulukuuta*, and in puhekieli: *eka toukokuuta*, *kahdestoist*, *kakskytkaheksas*), clock times (*puoli neljä*,
  *varttia vaille*), "at" and "until" (*kahdelta*, *neljään asti*), prices, ordinals in
  context (*kolmannessa kerroksessa*, *tuli toiseksi*), spoken forms and number nouns
  (*kakskyt*, *Mennään ysillä*, *Sain kympin*), years, ages and phone numbers. Choose or
  type the answer; each answer comes with a short explanation. Also: **Read the clock** (an
  analogue clock face), **Time spans** (*kahden tunnin päästä*, *kolme päivää sitten*,
  *puoli tuntia*) and **Years & decades** (*vuodesta 2018*, *vuoteen 2030 mennessä*,
  *yhdeksänkymmentäluvulla*, *tuhatkahdeksansataaluvulla*). Logic in `js/numbers.js`.
- **📆 Daily review**: a few minutes a day with spaced repetition. Each day you get the words that are due, plus new
  ones to fill the round (10, 20 or 30; from all words or one category, up to a level you choose). A word you get right
  comes back later and later (1, 2, 4, 7, 14, 30, 60 days); one you miss comes back once at the end and again tomorrow.
  Questions get harder as you learn a word: first pick the meaning, then pick the Finnish word, then write it. A streak
  counts the days in a row. Scheduling in `js/review.js`.
- **Which case?**: a sentence with a gap and a word in its basic form; put the word in the form the sentence
  needs. Three sets: **Verbs & their cases** (*Pidän suklaasta*, *Luotan sinuun*, *Kysy opettajalta*, *Vesi muuttuu
  jääksi*), **Minua, minulla, minun** (*Minua pelottaa*, *Minulla on kylmä*, *Minun täytyy lähteä*) and **Numbers,
  amounts & "not"** (*kaksi kissaa*, *lasi maitoa*, *Minulla ei ole autoa*), **-malla or -matta?** (*sammuttamalla* = by switching off, *sammuttamatta* = without), **Täällä, tuolla, siellä** (tänne / täällä /
  täältä; here, over there you can see, there you can't) and **Plurals in all forms** (*kissat, omenoita,
  lasten, laatikoissa, kauppoihin, pöydillä, opettajilta, lapsille, lapsina*, with stem changes like *hammas → hampaat*), plus Mixed. Choose from four forms of
  the same word or type it; each answer shows the full sentence, its translation and the rule. Exercises in `js/cases.js`.
- **🔀 KPT: strong or weak?**: consonant gradation in sentences, with a rules page (all the pairs kk/k, pp/p, tt/t,
  k/–, p/v, t/d, nk/ng, mp/mm, lt/ll, nt/nn, rt/rr, lk/lj, uku/uvu; which forms are weak and which strong, and why).
  Sets: **Nouns** (kaupassa but kauppaan, kauppaa, kauppana, kauppani), **Inverse words** (kiuas → kiukaalle but
  kiuasta; rengas, hammas, sade, liike, lääke, keitin…), **KPT in the plural** (kaupat, kaupoissa but kauppoja, kauppojen,
  kauppoihin; mansikoita) and **Verbs** (luen / lukee / lue / luetaan; tavata → tapaan / tavataan). The wrong options
  are the same form with the other grade. Exercises in `js/kpt.js`.
- **👥 Plural forms**: a word and a plural form to make: t-plural, partitive, genitive, -issa, -ista, -ihin, -illa,
  -ilta, -ille, -ina, -iksi. 30 words including lapsi → lasten, kenkä → kengät, rengas → renkaita, joki → joissa.
  Generated from a table in `js/plurals.js`. **✍️ Fill the gap**: 72 sentences where the form isn't
  named: work out which plural form fits (*Lapset leikkivät ___ (puisto)* → *puistoissa*). Spelling counts: no typos
  are forgiven here, in Plural forms or in KPT.
- **📘 Kielioppi** (grammar): a tab of short lessons to read (tables, examples with 🔊), each with its own practice:
  **Verb types** (which type is it? and the present tense) and **the past tense, imperfekti** (puhuin, söin,
  halusin, t → s, and the negative en puhunut / emme puhuneet), **perfekti and pluskvamperfekti**
  (olen käynyt, olin käynyt, and which tense to use), **transitive and intransitive verbs** (avata / aueta),
  **adverbs** (-sti, hyvin, nopeammin, parhaiten), the **plural partitive** and **plural genitive**, **comparatives and
  superlatives** in every case, **comparing adverbs** (paremmin, eniten, mieluummin), **numbers in all forms**
  (kolmen, kahdeksalta, toisessa kerroksessa, ysillä, sain kympin), **the passive** (puhutaan, mentiin, ei syöty),
  **sentence types** (omistuslause, paikkalause, nesessiivilause, nollapersoona…) and **argumentative writing** phrases (mielestäni, toisaalta, yhteenvetona…). A wrong answer also shows the verb's type: how to
  spot it and how that type works in the tense you're practising.
- **Mix, Choose or Type**: in Number practice, Which case?, KPT and Plural forms each question is either chosen from
  options or written, at random (Mix, the default). You can also pick Choose only or Type only.
- **Your own mini games**: save one or more game types, the categories, direction and round size
  under a name, then replay it from the Games page. Tick several game types to mix them: each question
  is one of them at random (Match comes as a quick board of 3–5 words). Quick play has a 🎲 **Mix** too.
- **Progress**: every answer is recorded per word. Games pick weak words more often, and
  the results screen lets you practise the words you missed.
- **Pronunciation**: 🔊 buttons read words aloud using your device's text-to-speech
  (install a Finnish voice for the best result).
- **Backup**: export and import everything as JSON from Settings.
- Starts with 2873 starter words in 59 categories, among them **No niin! 2** (the words from the textbook), **Vaikutelmaverbit** (näyttää, kuulostaa, tuntua… + -lta), one big **Daycare** category for daycare teachers
  (routines, instructions, praise, play, songs, meals, outdoors, safety, talking to parents, ECEC terms, child
  development, planning, support and inclusion), **Words learnt during internship** and **Module 2 Final Test**;
  everyday life (**Health & doctor**, **Food & cooking**, **Home & housing**, **Nature & weather**, **Getting around**,
  **Time & calendar**, **Clothes**, **Shopping & money**, **Services & offices**, **Banking & bills**, **Kela, taxes & forms**,
  **Working life**, **Technology**, **Hobbies & sport**, **Animals**, **Family**, **Neuvola & school**, **Studying & writing**,
  **Streets & place names**), the basics (**Greetings**, **Survival phrases**, **Numbers**, **Colours**, **Shapes**, **Pronouns**,
  **Question words**, **Where things are**, **Countries & languages**, **Verbs**, **Everyday actions**, **Describing things**,
  **Opposites**, **Feelings**, **Personality**), language (**Small & linking words**, **Must, may & can**,
  **Verbs with cases**, **Opinions & discussion**, **Polite requests**, **Abbreviations**, **Confusing words**,
  **Sayings**, **Spoken Finnish & slang**), **Finnish culture** and one category per role-play place that has no
  bigger topic (**At the shop**, **At the library**, **On the phone**, **At the office**, **Emergency call**). Each verb shows its verb type, "minä" form, past form and, where it
  matters, which case it takes. You can delete starter words, or add them back from Settings.
  When new starter words are released, they're added to your list once; words you already
  have, edited or deleted are left alone.

## Running it

It is a static site with no build step and no dependencies.

- Open `index.html` directly in a browser, **or**
- serve the folder with `npm start` (runs `python3 -m http.server 8000`) and visit
  http://localhost:8000, **or**
- host it on GitHub Pages (Settings → Pages → deploy from this branch).

Your data is stored in the browser's `localStorage`, so it stays on that device and in that
browser. To move it elsewhere, use Settings → Export / Import.

Online lookup needs an internet connection. Everything else works offline.

## Development

```
npm test        # unit tests for answer checking, search, Wiktionary parsing, import
```

| File | Purpose |
| --- | --- |
| `js/core.js` | Pure logic (answer checking, search, round selection, Wiktionary parsing, import), shared with the tests |
| `js/store.js` | State and `localStorage` persistence |
| `js/lookup.js` | Wiktionary API client |
| `js/games.js` | The four game modes and the results screen |
| `js/app.js` | Routing, pages and forms |
| `js/ui.js` | Shared helpers (escaping, speech, ä/ö buttons) |
| `js/scenarios.js` | Role-play conversations |
| `js/roleplay.js` | The role-play game |
| `js/levels.js` | Levels of the starter words |
| `js/numbers.js` | Finnish number words and the number exercises |
| `js/numbersgame.js` | The drill screens used by Number practice and Which case? |
| `js/cases.js` | The Which case? exercises |
| `js/kpt.js` | The KPT exercises and rules |
| `js/plurals.js` | The plural forms table and questions |
| `js/review.js` | Daily review scheduling (spaced repetition, streak) |
| `js/daily.js` | The Daily review screens |
| `js/topics.js` | Topics and keywords used for category suggestions |
| `js/starter.js` | Starter vocabulary |

Dictionary content from Wiktionary is available under CC BY-SA.
