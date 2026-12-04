/*
 * Grammar lessons: an explanation (sections with tables and spoken examples), then practice drills.
 * Pure data and logic, shared by the app and the tests. The drills run in the same engine as Which case?.
 */
(function (root, factory) {
  const g = factory(root.VocabCases || (typeof require === 'function' ? require('./cases.js') : null));
  if (typeof module === 'object' && module.exports) module.exports = g;
  else root.VocabGrammar = g;
})(typeof self !== 'undefined' ? self : this, function (Cases) {
  'use strict';

  const T = (n) => 'Type ' + n;
  const TYPES = [1, 2, 3, 4, 5, 6].map(T);

  // A lesson: sections to read, then drills. Items: [drill, sentence with ___ (or ''), shown, answer, [wrong], why, English].
  const LESSONS = [
    {
      id: 'verbtypes', icon: '🧩', level: 'A1–A2', title: 'Verb types (verbityypit)',
      blurb: 'The six verb types: how to spot them and how to make the present tense.',
      sections: [
        { h: 'Why verb types matter',
          p: 'Every Finnish verb belongs to one of six types. The type tells you how to find the <b>stem</b>, and once you have the stem, the endings are the same for every verb. You can tell the type from the basic form (the infinitive, the form in the dictionary).' },
        { h: 'The endings (present tense)',
          p: 'Stem + ending. Only <b>hän</b> differs: it doubles the last vowel of the stem (puhu → puhuu) instead of adding an ending. If the stem already ends in a long vowel or two vowels (saa-, syö-), nothing is added.',
          table: [['', 'ending', 'puhua'], ['minä', '-n', 'puhun'], ['sinä', '-t', 'puhut'], ['hän', 'vowel doubles', 'puhuu'], ['me', '-mme', 'puhumme'], ['te', '-tte', 'puhutte'], ['he', '-vat / -vät', 'puhuvat']],
          ex: [['Minä puhun suomea.', 'I speak Finnish.'], ['En puhu ruotsia.', 'I don\'t speak Swedish (negative: en + stem).']] },
        { h: 'Type 1: two vowels at the end (-a / -ä after a vowel)',
          p: 'puhua, lukea, ostaa, kysyä, asua, oppia, antaa, tietää. <b>Stem: take away the last -a / -ä.</b> puhua → puhu-, lukea → luke-, ostaa → osta-.<br><b>KPT:</b> weak grade in minä, sinä, me, te (luen, luet, luemme, luette); strong in hän and he (lukee, lukevat).',
          table: [['', 'puhua', 'lukea', 'ottaa'], ['minä', 'puhun', 'luen', 'otan'], ['sinä', 'puhut', 'luet', 'otat'], ['hän', 'puhuu', 'lukee', 'ottaa'], ['me', 'puhumme', 'luemme', 'otamme'], ['te', 'puhutte', 'luette', 'otatte'], ['he', 'puhuvat', 'lukevat', 'ottavat']],
          ex: [['Luen kirjaa.', 'I\'m reading a book.'], ['Hän lukee lehteä.', 'They\'re reading the paper.']] },
        { h: 'Type 2: -da / -dä',
          p: 'syödä, juoda, saada, voida, myydä, käydä, tehdä, nähdä. <b>Stem: take away -da / -dä.</b> syödä → syö-. hän gets nothing extra: hän syö, hän saa.<br>Two irregular ones: <b>tehdä</b> → teen, teet, tekee, teemme, teette, tekevät; <b>nähdä</b> → näen, näet, näkee, näemme, näette, näkevät.',
          table: [['', 'syödä', 'tehdä'], ['minä', 'syön', 'teen'], ['sinä', 'syöt', 'teet'], ['hän', 'syö', 'tekee'], ['me', 'syömme', 'teemme'], ['te', 'syötte', 'teette'], ['he', 'syövät', 'tekevät']],
          ex: [['Syön aamupalaa seitsemältä.', 'I eat breakfast at seven.'], ['Mitä sinä teet?', 'What are you doing?']] },
        { h: 'Type 3: -la, -na, -ra, -sta (two consonants + a/ä)',
          p: 'tulla, mennä, purra, pestä, nousta, opiskella, ajatella, kuunnella. <b>Stem: take away the last two letters and add -e.</b> tulla → tule-, mennä → mene-, pestä → pese-, nousta → nouse-.<br><b>KPT the other way round:</b> the basic form is weak, the present is strong: ajatella → ajattelen, kuunnella → kuuntelen.',
          table: [['', 'tulla', 'pestä', 'ajatella'], ['minä', 'tulen', 'pesen', 'ajattelen'], ['sinä', 'tulet', 'peset', 'ajattelet'], ['hän', 'tulee', 'pesee', 'ajattelee'], ['me', 'tulemme', 'pesemme', 'ajattelemme'], ['te', 'tulette', 'pesette', 'ajattelette'], ['he', 'tulevat', 'pesevät', 'ajattelevat']],
          ex: [['Tulen huomenna.', 'I\'ll come tomorrow.'], ['Opiskelen suomea.', 'I\'m studying Finnish.']] },
        { h: 'Type 4: vowel + ta / tä (-ata, -ota, -uta, -ätä…)',
          p: 'haluta, pelata, osata, siivota, tavata, herätä, pudota. <b>Stem: take away -ta / -tä and add -a / -ä.</b> haluta → halua-, pelata → pelaa-. hän: if the stem ends in two different vowels, the last one doubles (haluaa); if it ends in aa, nothing changes (pelaa).<br><b>KPT the other way round:</b> tavata → tapaan, pudota → putoan.',
          table: [['', 'haluta', 'pelata', 'tavata'], ['minä', 'haluan', 'pelaan', 'tapaan'], ['sinä', 'haluat', 'pelaat', 'tapaat'], ['hän', 'haluaa', 'pelaa', 'tapaa'], ['me', 'haluamme', 'pelaamme', 'tapaamme'], ['te', 'haluatte', 'pelaatte', 'tapaatte'], ['he', 'haluavat', 'pelaavat', 'tapaavat']],
          ex: [['Haluan kahvia.', 'I\'d like some coffee.'], ['Tapaan ystävän kahvilassa.', 'I\'m meeting a friend at the café.']] },
        { h: 'Type 5: -ita / -itä',
          p: 'tarvita, valita, häiritä, merkitä, mainita. <b>Stem: take away -a / -ä and add -tse-.</b> tarvita → tarvitse-.',
          table: [['', 'tarvita'], ['minä', 'tarvitsen'], ['sinä', 'tarvitset'], ['hän', 'tarvitsee'], ['me', 'tarvitsemme'], ['te', 'tarvitsette'], ['he', 'tarvitsevat']],
          ex: [['Tarvitsen apua.', 'I need help.'], ['Valitsen punaisen.', 'I\'ll choose the red one.']] },
        { h: 'Type 6: -eta / -etä (becoming something)',
          p: 'vanheta, lämmetä, kylmetä, paeta, vaaleta. <b>Stem: take away -ta / -tä and add -ne-.</b> vanheta → vanhene-. These verbs often mean "to become": lämmetä = to get warmer. Mostly you\'ll see the hän form: Ilma lämpenee (KPT: mm → mp).',
          table: [['', 'vanheta', 'lämmetä'], ['minä', 'vanhenen', 'lämpenen'], ['hän', 'vanhenee', 'lämpenee'], ['he', 'vanhenevat', 'lämpenevät']],
          ex: [['Ilma lämpenee keväällä.', 'The weather gets warmer in spring.']] },
        { h: 'Watch out',
          p: 'A few -ita and -eta verbs are type 4, not 5 or 6: selvitä → selviän (to survive, to get through), hävitä → häviän (to lose, to disappear). Two verbs are completely irregular: <b>olla</b> (olen, olet, on, olemme, olette, ovat) and <b>nähdä / tehdä</b> above.' },
      ],
      drills: {
        'vt-which': { name: 'Which type?', icon: '🧩', blurb: 'puhua · syödä · tulla · haluta · tarvita · vanheta' },
        'vt-present': { name: 'Present tense', icon: '✏️', blurb: 'minä puhun · hän syö · me tulemme · he haluavat' },
      },
    },
    {
      id: 'imperfekti', icon: '⏪', level: 'A2', title: 'Past tense: imperfekti',
      blurb: 'What you did yesterday: puhuin, söin, tulin, halusin… and en puhunut.',
      sections: [
        { h: 'When to use it',
          p: 'The imperfekti is the normal past tense: something that happened and finished at a known time. Eilen, viime viikolla, vuonna 2020, kaksi vuotta sitten…',
          ex: [['Eilen kävin kaupassa.', 'Yesterday I went to the shop.'], ['Asuin Espanjassa kaksi vuotta.', 'I lived in Spain for two years.']] },
        { h: 'The rule: stem + i + ending',
          p: 'Take the present stem (the minä form without -n) and add <b>-i-</b>, then the same endings as in the present. In the past <b>hän adds nothing</b>: it\'s just stem + i. KPT: weak when the syllable closes (minä, sinä, me, te: luin, luit, luimme), strong in hän and he (luki, lukivat).',
          table: [['', 'puhua', 'lukea'], ['minä', 'puhuin', 'luin'], ['sinä', 'puhuit', 'luit'], ['hän', 'puhui', 'luki'], ['me', 'puhuimme', 'luimme'], ['te', 'puhuitte', 'luitte'], ['he', 'puhuivat', 'lukivat']] },
        { h: 'What happens to the vowel before -i-',
          p: '<b>o, u, ö, y stay:</b> puhun → puhuin, sanon → sanoin, kysyn → kysyin.<br><b>e and ä disappear:</b> luen → luin, tulen → tulin, tiedän → tiesin, elän → elin.<br><b>i:</b> the two i\'s become one: opin → opin (same as the present!), etsin → etsin.<br><b>a:</b> in a two-syllable verb whose first vowel is <b>a, e or i</b>, a → <b>o</b>: annan → annoin, maksan → maksoin, laulan → lauloin, ajan → ajoin. If the first vowel is <b>o or u</b>, the a disappears: ostan → ostin, soitan → soitin, muutan → muutin. In longer verbs a disappears: matkustan → matkustin.<br><b>Long vowels shorten:</b> saan → sain, jään → jäin. <b>Two different vowels lose the first one:</b> juon → join, syön → söin, vien → vein.',
          table: [['present', 'past'], ['puhun', 'puhuin'], ['luen', 'luin'], ['annan', 'annoin'], ['ostan', 'ostin'], ['saan', 'sain'], ['syön', 'söin'], ['juon', 'join']] },
        { h: 't → s',
          p: 'In some verbs the t before the vowel turns into s: tiedän → <b>tiesin</b> (tietää), ymmärrän → <b>ymmärsin</b>, löydän → <b>löysin</b>, pyydän → <b>pyysin</b>, huudan → <b>huusin</b>, tunnen → <b>tunsin</b> (tuntea), käännän → <b>käänsin</b>. Learn these as you meet them.',
          ex: [['En tiennyt sitä.', 'I didn\'t know that.'], ['Hän ymmärsi kaiken.', 'They understood everything.']] },
        { h: 'Each verb type',
          p: '<b>Type 1:</b> see the vowel rules above (puhuin, luin, annoin, ostin).<br><b>Type 2:</b> the long vowel or diphthong shortens: sain, söin, join, voin, myin. <b>käydä → kävin</b>, <b>tehdä → tein</b>, <b>nähdä → näin</b>.<br><b>Type 3:</b> the -e- disappears: tulin, menin, pesin, nousin, opiskelin, ajattelin.<br><b>Type 4:</b> stem + <b>-si-</b>: halusin, pelasin, osasin, siivosin, tapasin, heräsin.<br><b>Type 5:</b> -tse- → <b>-tsi-</b>: tarvitsin, valitsin.<br><b>Type 6:</b> -ne- → <b>-ni-</b>: vanhenin, (ilma) lämpeni.<br><b>olla:</b> olin, olit, oli, olimme, olitte, olivat.',
          table: [['type', 'infinitive', 'minä', 'hän'], ['1', 'puhua', 'puhuin', 'puhui'], ['2', 'syödä', 'söin', 'söi'], ['3', 'tulla', 'tulin', 'tuli'], ['4', 'haluta', 'halusin', 'halusi'], ['5', 'tarvita', 'tarvitsin', 'tarvitsi'], ['6', 'vanheta', 'vanhenin', 'vanheni']] },
        { h: 'The negative: en + -nut / -nyt',
          p: 'The negative past uses the <b>nut-participle</b>: en puhunut, et tullut, hän ei syönyt. It has two forms: <b>-nut / -nyt</b> for one person (minä, sinä, hän) and <b>-neet</b> for many (me, te, he). How to make it: type 1 and 2: stem + nut (puhunut, syönyt); type 3: the consonant doubles (tullut, mennyt, pessyt, noussut); types 4, 5, 6: -nnut (halunnut, tarvinnut, vanhennut).',
          table: [['', 'puhua', 'tulla', 'haluta'], ['minä', 'en puhunut', 'en tullut', 'en halunnut'], ['hän', 'ei puhunut', 'ei tullut', 'ei halunnut'], ['me', 'emme puhuneet', 'emme tulleet', 'emme halunneet'], ['he', 'eivät puhuneet', 'eivät tulleet', 'eivät halunneet']],
          ex: [['En nukkunut hyvin.', 'I didn\'t sleep well.'], ['He eivät tulleet juhliin.', 'They didn\'t come to the party.']] },
      ],
      drills: {
        'imp-pos': { name: 'Past tense', icon: '⏪', blurb: 'puhuin · söin · tulin · halusin · tarvitsin' },
        'imp-neg': { name: 'Negative past', icon: '🚫', blurb: 'en puhunut · ei tullut · emme halunneet' },
      },
    },
  ];

  // Which type? Choose-only questions: the answer is "Type n".
  const WHICH = [
    ['puhua', 1, 'Two vowels at the end (u + a).'], ['lukea', 1, 'Two vowels at the end (e + a).'], ['ostaa', 1, 'Two vowels at the end (aa).'],
    ['kysyä', 1, 'Two vowels at the end (y + ä).'], ['oppia', 1, 'Two vowels at the end (i + a).'], ['tietää', 1, 'Two vowels at the end (ää).'],
    ['asua', 1, 'Two vowels at the end (u + a).'], ['sanoa', 1, 'Two vowels at the end (o + a).'],
    ['syödä', 2, 'Ends in -dä.'], ['juoda', 2, 'Ends in -da.'], ['saada', 2, 'Ends in -da.'], ['tehdä', 2, 'Ends in -dä (irregular: teen, tekee).'],
    ['käydä', 2, 'Ends in -dä.'], ['voida', 2, 'Ends in -da.'],
    ['tulla', 3, '-lla: two consonants + a.'], ['mennä', 3, '-nnä: two consonants + ä.'], ['pestä', 3, '-stä: two consonants + ä.'],
    ['opiskella', 3, '-lla: two consonants + a.'], ['nousta', 3, '-sta: two consonants + a.'], ['purra', 3, '-rra: two consonants + a.'],
    ['haluta', 4, 'Vowel + ta (-uta).'], ['pelata', 4, 'Vowel + ta (-ata).'], ['siivota', 4, 'Vowel + ta (-ota).'], ['herätä', 4, 'Vowel + tä (-ätä).'],
    ['tavata', 4, 'Vowel + ta (-ata).'], ['osata', 4, 'Vowel + ta (-ata).'],
    ['tarvita', 5, '-ita.'], ['valita', 5, '-ita.'], ['häiritä', 5, '-itä.'],
    ['vanheta', 6, '-eta: becoming older.'], ['lämmetä', 6, '-etä: becoming warmer.'], ['kylmetä', 6, '-etä: becoming colder.'],
  ];

  const ITEMS = [
    // Present tense.
    ['vt-present', 'Minä ___ suomea.', 'puhua', 'puhun', ['puhuu', 'puhua', 'puhumme'], 'Type 1: puhu- + n.', 'I speak Finnish.'],
    ['vt-present', 'Hän ___ kirjaa.', 'lukea', 'lukee', ['luee', 'luke', 'lukevat'], 'Type 1, hän: the vowel doubles, and KPT stays strong (k).', 'They\'re reading a book.'],
    ['vt-present', 'Minä ___ kirjaa.', 'lukea', 'luen', ['luken', 'lukeen', 'lukee'], 'Type 1, minä: weak grade (k disappears) before -n.', 'I\'m reading a book.'],
    ['vt-present', 'Me ___ maitoa.', 'ostaa', 'ostamme', ['ostaamme', 'ostavat', 'ostan'], 'Type 1: osta- + mme.', 'We buy milk.'],
    ['vt-present', 'He ___ Tampereella.', 'asua', 'asuvat', ['asuu', 'asuvät', 'asumme'], 'Type 1, he: -vat (back vowels, so -vat).', 'They live in Tampere.'],
    ['vt-present', 'Sinä ___ paljon.', 'kysyä', 'kysyt', ['kysyät', 'kysyy', 'kysytte'], 'Type 1: kysy- + t.', 'You ask a lot.'],
    ['vt-present', 'Minä ___ lapselle kirjan.', 'antaa', 'annan', ['antan', 'antaan', 'antaa'], 'Type 1: weak grade nt → nn in minä.', 'I give the child a book.'],
    ['vt-present', 'Hän ___ vastauksen.', 'tietää', 'tietää', ['tiedää', 'tieteä', 'tiedän'], 'Type 1, hän: the stem tietä- already ends in ää, nothing is added. Strong grade.', 'They know the answer.'],
    ['vt-present', 'Minä ___ aamupalaa.', 'syödä', 'syön', ['syödän', 'syöän', 'syö'], 'Type 2: take away -dä → syö- + n.', 'I eat breakfast.'],
    ['vt-present', 'Hän ___ kahvia.', 'juoda', 'juo', ['juoo', 'juodaa', 'juon'], 'Type 2, hän: nothing is added.', 'They drink coffee.'],
    ['vt-present', 'Mitä sinä ___?', 'tehdä', 'teet', ['tehdät', 'teht', 'tekee'], 'tehdä is irregular: teen, teet, tekee, teemme, teette, tekevät.', 'What are you doing?'],
    ['vt-present', 'Hän ___ töitä.', 'tehdä', 'tekee', ['tee', 'tehee', 'teet'], 'tehdä, hän: tekee.', 'They\'re working.'],
    ['vt-present', '___ sinä minut?', 'nähdä', 'Näetkö', ['Nähdätkö', 'Näkeetkö', 'Nähetkö'], 'nähdä: näen, näet, näkee… + the question ending -kö.', 'Can you see me?'],
    ['vt-present', 'Me ___ kaupassa.', 'käydä', 'käymme', ['käydämme', 'käyvät', 'käyn'], 'Type 2: käy- + mme.', 'We go to the shop.'],
    ['vt-present', 'Minä ___ kotiin.', 'tulla', 'tulen', ['tullan', 'tulan', 'tullen'], 'Type 3: take away -la, add -e: tule- + n.', 'I\'m coming home.'],
    ['vt-present', 'Hän ___ töihin.', 'mennä', 'menee', ['mennää', 'mene', 'mennee'], 'Type 3: mene- and the vowel doubles: menee.', 'They\'re going to work.'],
    ['vt-present', 'Me ___ pyykkiä.', 'pestä', 'pesemme', ['pestämme', 'pesmme', 'pesevät'], 'Type 3: take away -tä, add -e: pese- + mme.', 'We do the laundry.'],
    ['vt-present', 'Minä ___ suomea.', 'opiskella', 'opiskelen', ['opiskellen', 'opiskellan', 'opiskelee'], 'Type 3: opiskele- + n (one l).', 'I study Finnish.'],
    ['vt-present', 'Mitä sinä ___?', 'ajatella', 'ajattelet', ['ajatelet', 'ajatellet', 'ajattelee'], 'Type 3 with KPT the other way: the present is strong (t → tt).', 'What do you think?'],
    ['vt-present', 'He ___ musiikkia.', 'kuunnella', 'kuuntelevat', ['kuunnelevat', 'kuuntelee', 'kuunnellevat'], 'Type 3: the present is strong (nn → nt).', 'They listen to music.'],
    ['vt-present', 'Minä ___ kahvia.', 'haluta', 'haluan', ['halun', 'halutan', 'haluaa'], 'Type 4: take away -ta, add -a: halua- + n.', 'I\'d like some coffee.'],
    ['vt-present', 'Hän ___ jalkapalloa.', 'pelata', 'pelaa', ['pelaaa', 'pelata', 'pelaavat'], 'Type 4, hän: the stem already ends in aa, nothing is added.', 'They play football.'],
    ['vt-present', 'Minä ___ ystävän huomenna.', 'tavata', 'tapaan', ['tavaan', 'tapan', 'tapaa'], 'Type 4: KPT the other way, the present is strong (v → p).', 'I\'m meeting a friend tomorrow.'],
    ['vt-present', '___ sinä ruotsia?', 'osata', 'Osaatko', ['Osatko', 'Osaako', 'Osaatteko'], 'Type 4: osaa- + t + -ko.', 'Can you speak Swedish?'],
    ['vt-present', 'He ___ kotia.', 'siivota', 'siivoavat', ['siivovat', 'siivoaa', 'siivottavat'], 'Type 4: siivoa- + vat.', 'They\'re cleaning the house.'],
    ['vt-present', 'Minä ___ apua.', 'tarvita', 'tarvitsen', ['tarvin', 'tarvitan', 'tarvitsee'], 'Type 5: tarvi- + tse + n.', 'I need help.'],
    ['vt-present', 'Me ___ punaisen.', 'valita', 'valitsemme', ['valitamme', 'valimme', 'valitsevat'], 'Type 5: vali- + tse + mme.', 'We\'ll choose the red one.'],
    ['vt-present', 'Ilma ___ keväällä.', 'lämmetä', 'lämpenee', ['lämmetää', 'lämmenee', 'lämpee'], 'Type 6: -ne- + the vowel doubles. KPT: mm → mp.', 'The weather gets warmer in spring.'],
    ['vt-present', 'Me kaikki ___.', 'vanheta', 'vanhenemme', ['vanhetamme', 'vanhemme', 'vanhenevat'], 'Type 6: vanhene- + mme.', 'We all get older.'],
    ['vt-present', 'He ___ kotona.', 'olla', 'ovat', ['olevat', 'olla', 'on'], 'olla is irregular: olen, olet, on, olemme, olette, ovat.', 'They\'re at home.'],

    // Past tense.
    ['imp-pos', 'Eilen minä ___ äidin kanssa.', 'puhua', 'puhuin', ['puhun', 'puhui', 'puhoin'], 'u stays: puhu + i + n.', 'Yesterday I talked with my mother.'],
    ['imp-pos', 'Hän ___ koko kirjan.', 'lukea', 'luki', ['lukei', 'lukee', 'lui'], 'e disappears: luk + i. hän adds nothing in the past; strong grade (k) because the syllable is open.', 'They read the whole book.'],
    ['imp-pos', 'Minä ___ uuden takin.', 'ostaa', 'ostin', ['ostoin', 'ostain', 'ostan'], 'First vowel o, so the a disappears: ost + i + n.', 'I bought a new coat.'],
    ['imp-pos', 'Minä ___ hänelle lahjan.', 'antaa', 'annoin', ['annin', 'antoin', 'annain'], 'First vowel a, so a → o: anno + i + n. KPT: nt → nn.', 'I gave them a present.'],
    ['imp-pos', 'Me ___ laskun.', 'maksaa', 'maksoimme', ['maksimme', 'maksaimme', 'maksamme'], 'First vowel a, so a → o: makso + i + mme.', 'We paid the bill.'],
    ['imp-pos', 'Lapset ___ laulun.', 'laulaa', 'lauloivat', ['laulivat', 'laulaivat', 'laulavat'], 'First vowel a, so a → o: laulo + i + vat.', 'The children sang a song.'],
    ['imp-pos', 'Minä ___ sinulle eilen.', 'soittaa', 'soitin', ['soitoin', 'soittin', 'soitan'], 'First vowel o, so the a disappears. KPT weak: tt → t.', 'I called you yesterday.'],
    ['imp-pos', 'Minä ___ sen jo.', 'tietää', 'tiesin', ['tiedin', 'tietin', 'tiedän'], 't → s: tietää → tiesin.', 'I already knew it.'],
    ['imp-pos', 'Hän ___ kaiken.', 'ymmärtää', 'ymmärsi', ['ymmärti', 'ymmärsii', 'ymmärtää'], 't → s: ymmärtää → ymmärsi.', 'They understood everything.'],
    ['imp-pos', 'Minä ___ avaimet.', 'löytää', 'löysin', ['löydin', 'löytin', 'löydän'], 't → s: löytää → löysin.', 'I found the keys.'],
    ['imp-pos', 'Minä ___ suomea kurssilla.', 'oppia', 'opin', ['oppin', 'opiin', 'oppiin'], 'i + i = one i: opi + n. Looks the same as the present!', 'I learnt Finnish on a course.'],
    ['imp-pos', 'Hän ___ minulta tietä.', 'kysyä', 'kysyi', ['kysi', 'kysyy', 'kysei'], 'y stays: kysy + i.', 'They asked me the way.'],
    ['imp-pos', 'Minä ___ aamupalaa kahdeksalta.', 'syödä', 'söin', ['syöin', 'syin', 'syön'], 'Type 2: syö → sö (the first vowel of the pair disappears) + i + n.', 'I ate breakfast at eight.'],
    ['imp-pos', 'Me ___ kahvia.', 'juoda', 'joimme', ['juoimme', 'juimme', 'juomme'], 'Type 2: juo → jo + i + mme.', 'We drank coffee.'],
    ['imp-pos', 'Minä ___ hyvän uutisen.', 'saada', 'sain', ['saain', 'saan', 'sasin'], 'Type 2: saa → sa + i + n.', 'I got good news.'],
    ['imp-pos', 'Eilen minä ___ kaupassa.', 'käydä', 'kävin', ['käyin', 'käin', 'käyn'], 'käydä → kävin (a v appears).', 'Yesterday I went to the shop.'],
    ['imp-pos', 'Mitä sinä ___ viikonloppuna?', 'tehdä', 'teit', ['tehit', 'teet', 'tekit'], 'tehdä → tein, teit, teki…', 'What did you do at the weekend?'],
    ['imp-pos', 'Minä ___ hänet kaupassa.', 'nähdä', 'näin', ['näkin', 'nähin', 'näen'], 'nähdä → näin, näit, näki…', 'I saw them at the shop.'],
    ['imp-pos', 'Hän ___ kotiin myöhään.', 'tulla', 'tuli', ['tulei', 'tulee', 'tulli'], 'Type 3: the -e- disappears: tul + i.', 'They came home late.'],
    ['imp-pos', 'Me ___ elokuviin.', 'mennä', 'menimme', ['menemme', 'mennimme', 'meneimme'], 'Type 3: men + i + mme.', 'We went to the cinema.'],
    ['imp-pos', 'Minä ___ ikkunat.', 'pestä', 'pesin', ['pestin', 'pesein', 'pesen'], 'Type 3: pes + i + n.', 'I washed the windows.'],
    ['imp-pos', 'Minä ___ kauppatiedettä.', 'opiskella', 'opiskelin', ['opiskellin', 'opiskelein', 'opiskelen'], 'Type 3: opiskel + i + n.', 'I studied business.'],
    ['imp-pos', 'Minä ___ mennä ulos.', 'haluta', 'halusin', ['haluin', 'haluain', 'haluan'], 'Type 4: halua → halu + si + n.', 'I wanted to go out.'],
    ['imp-pos', 'Lapset ___ pihalla.', 'pelata', 'pelasivat', ['pelaivat', 'pelaavat', 'pelasit'], 'Type 4: pela + si + vat.', 'The children played in the yard.'],
    ['imp-pos', 'Minä ___ hänet eilen.', 'tavata', 'tapasin', ['tavasin', 'tapaain', 'tapaan'], 'Type 4: tapa + si + n. KPT strong (p) as in the present.', 'I met them yesterday.'],
    ['imp-pos', 'Hän ___ kuudelta.', 'herätä', 'heräsi', ['herää', 'heräi', 'herätsi'], 'Type 4: herä + si.', 'They woke up at six.'],
    ['imp-pos', 'Me ___ koko päivän.', 'siivota', 'siivosimme', ['siivoimme', 'siivoamme', 'siivotsimme'], 'Type 4: siivo + si + mme.', 'We cleaned all day.'],
    ['imp-pos', 'Minä ___ apua.', 'tarvita', 'tarvitsin', ['tarvisin', 'tarvitin', 'tarvitsen'], 'Type 5: -tse- → -tsi-.', 'I needed help.'],
    ['imp-pos', 'Hän ___ sinisen.', 'valita', 'valitsi', ['valisi', 'valitsee', 'valiti'], 'Type 5: vali + tsi.', 'They chose the blue one.'],
    ['imp-pos', 'Ilma ___ nopeasti.', 'lämmetä', 'lämpeni', ['lämmeni', 'lämpenee', 'lämmetsi'], 'Type 6: -ne- → -ni-. KPT: mm → mp.', 'The weather warmed up quickly.'],
    ['imp-pos', 'Eilen me ___ kotona.', 'olla', 'olimme', ['olemme', 'olimmme', 'olivat'], 'olla: olin, olit, oli, olimme, olitte, olivat.', 'Yesterday we were at home.'],
    ['imp-pos', 'Lapset ___ väsyneitä.', 'olla', 'olivat', ['olevat', 'ovat', 'olimme'], 'olla, he: olivat.', 'The children were tired.'],

    // Negative past.
    ['imp-neg', 'Minä en ___ hänen kanssaan.', 'puhua', 'puhunut', ['puhuin', 'puhuneet', 'puhunnut'], 'en + -nut: puhu + nut.', 'I didn\'t talk to them.'],
    ['imp-neg', 'Hän ei ___ kirjaa.', 'lukea', 'lukenut', ['lukinut', 'luenut', 'lukeneet'], 'ei + -nut: luke + nut (strong grade).', 'They didn\'t read the book.'],
    ['imp-neg', 'Me emme ___ mitään.', 'ostaa', 'ostaneet', ['ostanut', 'ostineet', 'ostimme'], 'me → -neet (plural).', 'We didn\'t buy anything.'],
    ['imp-neg', 'Minä en ___ aamulla mitään.', 'syödä', 'syönyt', ['syönut', 'syöneet', 'söin'], 'Front vowels, so -nyt: syö + nyt.', 'I didn\'t eat anything in the morning.'],
    ['imp-neg', 'Hän ei ___ kahvia.', 'juoda', 'juonut', ['juonnut', 'joinut', 'juonyt'], 'Back vowels, so -nut: juo + nut.', 'They didn\'t drink coffee.'],
    ['imp-neg', 'Minä en ___ sitä.', 'tietää', 'tiennyt', ['tietänyt', 'tiesinyt', 'tiennut'], 'tietää → tiennyt (an exception to learn).', 'I didn\'t know that.'],
    ['imp-neg', 'Hän ei ___ töihin.', 'tulla', 'tullut', ['tulnut', 'tulenut', 'tullunut'], 'Type 3: the consonant doubles: tul → tullut.', 'They didn\'t come to work.'],
    ['imp-neg', 'He eivät ___ juhliin.', 'mennä', 'menneet', ['mennyt', 'menenneet', 'menivät'], 'Type 3: men → menneet (plural).', 'They didn\'t go to the party.'],
    ['imp-neg', 'Minä en ___ astioita.', 'pestä', 'pessyt', ['pestänyt', 'pesnyt', 'pessut'], 'Type 3, -stä: s doubles: pessyt.', 'I didn\'t do the dishes.'],
    ['imp-neg', 'Hän ei ___ hyvin.', 'nukkua', 'nukkunut', ['nukunut', 'nukkui', 'nukkuneet'], 'Type 1: nukku + nut (strong grade).', 'They didn\'t sleep well.'],
    ['imp-neg', 'Minä en ___ lähteä.', 'haluta', 'halunnut', ['halunut', 'haluanut', 'halusinut'], 'Type 4: halu + nnut (double n).', 'I didn\'t want to leave.'],
    ['imp-neg', 'Me emme ___ vastausta.', 'osata', 'osanneet', ['osaneet', 'osannut', 'osasimme'], 'Type 4: osa + nneet (plural).', 'We didn\'t know the answer.'],
    ['imp-neg', 'Hän ei ___ apua.', 'tarvita', 'tarvinnut', ['tarvitsenut', 'tarvitnut', 'tarvinneet'], 'Type 5: tarvi + nnut.', 'They didn\'t need help.'],
    ['imp-neg', 'Minä en ___ kotona.', 'olla', 'ollut', ['olnut', 'olin', 'olleet'], 'olla: en ollut, emme olleet.', 'I wasn\'t at home.'],
    ['imp-neg', 'Te ette ___ kotona.', 'olla', 'olleet', ['ollut', 'olitte', 'olneet'], 'te → -neet: ette olleet.', 'You weren\'t at home.'],
    ['imp-neg', 'Hän ei ___ mitään.', 'tehdä', 'tehnyt', ['tekenyt', 'teinyt', 'tehdänyt'], 'tehdä → tehnyt.', 'They didn\'t do anything.'],
    ['imp-neg', 'Minä en ___ häntä.', 'nähdä', 'nähnyt', ['näkenyt', 'näinyt', 'nähnut'], 'nähdä → nähnyt.', 'I didn\'t see them.'],
    ['imp-neg', 'Me emme ___ ystäviä.', 'tavata', 'tavanneet', ['tapanneet', 'tavannut', 'tapasimme'], 'Type 4: the -nut form is weak like the infinitive: tava + nneet.', 'We didn\'t meet our friends.'],
  ];

  const shuffle = (arr, rng) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const lessonOf = (drill) => LESSONS.find((l) => l.drills[drill] || l.id === drill);
  // Every drill, and every lesson as "all of this lesson".
  const SETS = {};
  for (const l of LESSONS) {
    for (const [k, d] of Object.entries(l.drills)) SETS[k] = d;
    SETS[l.id] = { name: 'All of ' + l.title.split(' (')[0].toLowerCase(), icon: l.icon, blurb: 'A mix of this lesson' };
  }

  function exercises(set) {
    const l = lessonOf(set);
    const drills = l && l.id === set ? Object.keys(l.drills) : [set];
    const out = [];
    if (drills.includes('vt-which')) {
      for (const [verb, n, why] of WHICH) {
        out.push({ kind: 'vt-which', shown: verb, task: 'Which verb type is it?', context: '', answer: T(n), accept: [String(n)], wrong: TYPES.filter((t) => t !== T(n)), note: why, en: '', strict: true, chooseOnly: true, say: verb });
      }
    }
    for (const [set2, sentence, base, answer, wrong, note, en] of ITEMS) {
      if (!drills.includes(set2)) continue;
      out.push({ kind: set2, shown: base, task: set2 === 'imp-neg' ? 'The negative past: -nut / -nyt or -neet' : set2 === 'imp-pos' ? 'Put the verb in the past tense' : 'Put the verb in the present tense',
        context: sentence, answer, accept: [], wrong, note, en, strict: true });
    }
    return out;
  }
  function round(set, n, rng) {
    rng = rng || Math.random;
    return shuffle(exercises(set), rng).slice(0, n).map((ex) =>
      Object.assign(ex, { options: shuffle([ex.answer].concat(shuffle(ex.wrong, rng).slice(0, 3)), rng) }));
  }

  return { LESSONS, SETS, WHICH, ITEMS, lessonOf, exercises, round, check: Cases.check };
});
