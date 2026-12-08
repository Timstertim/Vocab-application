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
    ['nukkua', 1, 'Two vowels at the end (u + a).'], ['kirjoittaa', 1, 'Two vowels at the end (aa).'], ['ymmärtää', 1, 'Two vowels at the end (ää).'],
    ['odottaa', 1, 'Two vowels at the end (aa).'], ['auttaa', 1, 'Two vowels at the end (aa).'], ['istua', 1, 'Two vowels at the end (u + a).'],
    ['itkeä', 1, 'Two vowels at the end (e + ä).'], ['lähteä', 1, 'Two vowels at the end (e + ä).'], ['muistaa', 1, 'Two vowels at the end (aa).'],
    ['alkaa', 1, 'Two vowels at the end (aa).'], ['etsiä', 1, 'Two vowels at the end (i + ä).'], ['soittaa', 1, 'Two vowels at the end (aa).'],
    ['myydä', 2, 'Ends in -dä.'], ['uida', 2, 'Ends in -da.'], ['viedä', 2, 'Ends in -dä.'], ['jäädä', 2, 'Ends in -dä.'], ['imuroida', 2, 'Ends in -da.'], ['nähdä', 2, 'Ends in -dä (irregular: näen, näkee).'],
    ['kuunnella', 3, '-lla: two consonants + a.'], ['ajatella', 3, '-lla: two consonants + a.'], ['jutella', 3, '-lla: two consonants + a.'],
    ['olla', 3, '-lla: two consonants + a (irregular: olen, on, ovat).'], ['julkaista', 3, '-sta: two consonants + a.'], ['hymyillä', 3, '-llä: two consonants + ä.'], ['kuulla', 3, '-lla: two consonants + a.'],
    ['tilata', 4, 'Vowel + ta (-ata).'], ['vastata', 4, 'Vowel + ta (-ata).'], ['avata', 4, 'Vowel + ta (-ata).'], ['hypätä', 4, 'Vowel + tä (-ätä).'],
    ['luvata', 4, 'Vowel + ta (-ata).'], ['pudota', 4, 'Vowel + ta (-ota).'], ['maata', 4, 'Vowel + ta (-ata): makaan, makaa.'],
    ['mainita', 5, '-ita.'], ['merkitä', 5, '-itä.'], ['ansaita', 5, '-ita.'], ['hallita', 5, '-ita.'],
    ['paeta', 6, '-eta: pakenen = I escape.'], ['lyhetä', 6, '-etä: becoming shorter.'], ['vaaleta', 6, '-eta: becoming lighter.'],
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
    ['vt-present', 'Minä ___ hyvin.', 'nukkua', 'nukun', ['nukkun', 'nukkuu', 'nukumme'], 'Type 1: weak grade in minä: kk → k.', 'I sleep well.'],
    ['vt-present', 'Hän ___ kirjettä.', 'kirjoittaa', 'kirjoittaa', ['kirjoitaa', 'kirjoita', 'kirjoitan'], 'Type 1, hän: the stem kirjoitta- ends in a, so it doubles: kirjoittaa (strong tt).', 'They\'re writing a letter.'],
    ['vt-present', 'Minä ___ bussia.', 'odottaa', 'odotan', ['odottan', 'odottaa', 'odotamme'], 'Type 1: weak grade in minä: tt → t.', 'I\'m waiting for the bus.'],
    ['vt-present', 'Me ___ sinua.', 'auttaa', 'autamme', ['auttamme', 'auttavat', 'autan'], 'Type 1: weak grade in me: tt → t.', 'We\'ll help you.'],
    ['vt-present', 'Juna ___ kello kuusi.', 'lähteä', 'lähtee', ['lähdee', 'lähtää', 'lähte'], 'Type 1, hän: strong grade (t) and the vowel doubles.', 'The train leaves at six.'],
    ['vt-present', 'Minä ___ nyt.', 'lähteä', 'lähden', ['lähten', 'lähtee', 'lähdän'], 'Type 1, minä: weak grade t → d.', 'I\'m leaving now.'],
    ['vt-present', 'Minä ___ avaimia.', 'etsiä', 'etsin', ['etsiän', 'etsii', 'etsimme'], 'Type 1: etsi- + n.', 'I\'m looking for the keys.'],
    ['vt-present', 'Hän ___ autoaan.', 'myydä', 'myy', ['myyy', 'myydää', 'myyn'], 'Type 2, hän: nothing is added.', 'They\'re selling their car.'],
    ['vt-present', 'Me ___ järvessä.', 'uida', 'uimme', ['uidamme', 'uivat', 'uin'], 'Type 2: ui- + mme.', 'We swim in the lake.'],
    ['vt-present', 'Minä ___ lapset päiväkotiin.', 'viedä', 'vien', ['viedän', 'vie', 'viemme'], 'Type 2: vie- + n.', 'I take the children to daycare.'],
    ['vt-present', 'He ___ kotiin.', 'jäädä', 'jäävät', ['jäädävät', 'jää', 'jäämme'], 'Type 2: jää- + vät.', 'They\'re staying at home.'],
    ['vt-present', 'Minä ___ radiota.', 'kuunnella', 'kuuntelen', ['kuunnelen', 'kuuntelee', 'kuunnellen'], 'Type 3: the present is strong: nn → nt.', 'I listen to the radio.'],
    ['vt-present', 'Me ___ kahvilla.', 'jutella', 'juttelemme', ['jutelemme', 'jutellemme', 'juttelevat'], 'Type 3: the present is strong: t → tt.', 'We chat over coffee.'],
    ['vt-present', 'Sinä ___ väsynyt.', 'olla', 'olet', ['olen', 'on', 'olette'], 'olla is irregular: olen, olet, on, olemme, olette, ovat.', 'You\'re tired.'],
    ['vt-present', 'Hän ___ aina.', 'hymyillä', 'hymyilee', ['hymyillee', 'hymyilä', 'hymyilen'], 'Type 3: hymyile- and the vowel doubles.', 'They\'re always smiling.'],
    ['vt-present', 'Minä ___ ruokaa netistä.', 'tilata', 'tilaan', ['tilan', 'tilaa', 'tilatan'], 'Type 4: tilaa- + n.', 'I order food online.'],
    ['vt-present', 'Hän ___ puhelimeen.', 'vastata', 'vastaa', ['vastaaa', 'vastata', 'vastaan'], 'Type 4, hän: the stem already ends in aa.', 'They answer the phone.'],
    ['vt-present', 'Minä ___ ikkunan.', 'avata', 'avaan', ['avan', 'avaa', 'avatan'], 'Type 4: avaa- + n.', 'I\'ll open the window.'],
    ['vt-present', 'Lapsi ___ sohvalla.', 'maata', 'makaa', ['maataa', 'makaan', 'maa'], 'Type 4 with KPT the other way: maata → makaa (a k appears).', 'The child is lying on the sofa.'],
    ['vt-present', 'Hän ___ hyvin.', 'ansaita', 'ansaitsee', ['ansaitee', 'ansaitseen', 'ansaitsen'], 'Type 5: ansai- + tse + the vowel doubles.', 'They earn well.'],
    ['vt-present', 'Päivät ___ syksyllä.', 'lyhetä', 'lyhenevät', ['lyhetävät', 'lyhenee', 'lyhenivät'], 'Type 6: lyhene- + vät.', 'The days get shorter in autumn.'],
    ['vt-present', 'Hän ___ talon.', 'omistaa', 'omistaa', ['omistaaa', 'omista', 'omistan'], 'Type 1, hän: the stem omista- ends in a, so it doubles.', 'They own a house.'],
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
    ['imp-pos', 'Minä ___ hyvin.', 'nukkua', 'nukuin', ['nukkuin', 'nukui', 'nukun'], 'u stays: nuku + i + n. Weak grade kk → k in minä.', 'I slept well.'],
    ['imp-pos', 'Hän ___ kirjeen.', 'kirjoittaa', 'kirjoitti', ['kirjoittoi', 'kirjoiti', 'kirjoittaa'], 'A long verb, so the a disappears: kirjoitt + i. Strong tt in hän.', 'They wrote a letter.'],
    ['imp-pos', 'Me ___ bussia puoli tuntia.', 'odottaa', 'odotimme', ['odotoimme', 'odottimme', 'odotamme'], 'A long verb, so the a disappears. Weak tt → t in me.', 'We waited for the bus for half an hour.'],
    ['imp-pos', 'Juna ___ ajoissa.', 'lähteä', 'lähti', ['lähdi', 'lähtei', 'lähtee'], 'e disappears: läht + i. Strong grade in hän.', 'The train left on time.'],
    ['imp-pos', 'Minä ___ eilen aikaisin.', 'lähteä', 'lähdin', ['lähtin', 'lähdein', 'lähden'], 'e disappears: lähd + i + n. Weak grade t → d in minä.', 'I left early yesterday.'],
    ['imp-pos', 'Hän ___ autoa koko illan.', 'ajaa', 'ajoi', ['aji', 'ajai', 'ajaa'], 'First vowel a, so a → o: ajo + i.', 'They drove all evening.'],
    ['imp-pos', 'Vauva ___ koko yön.', 'itkeä', 'itki', ['itkei', 'itkee', 'itkoi'], 'e disappears: itk + i.', 'The baby cried all night.'],
    ['imp-pos', 'Minä ___ vastauksen.', 'muistaa', 'muistin', ['muistoin', 'muistain', 'muistan'], 'First vowel u, so the a disappears: muist + i + n.', 'I remembered the answer.'],
    ['imp-pos', 'Elokuva ___ seitsemältä.', 'alkaa', 'alkoi', ['alki', 'alkai', 'alkaa'], 'First vowel a, so a → o: alko + i.', 'The film started at seven.'],
    ['imp-pos', 'Minä ___ häntä.', 'auttaa', 'autoin', ['autin', 'auttoin', 'autan'], 'First vowel a, so a → o. Weak grade tt → t in minä.', 'I helped them.'],
    ['imp-pos', 'Hän ___ minulta apua.', 'pyytää', 'pyysi', ['pyyti', 'pyysii', 'pyytää'], 't → s: pyytää → pyysi.', 'They asked me for help.'],
    ['imp-pos', 'Hän ___ talonsa.', 'myydä', 'myi', ['myyi', 'myy', 'myyti'], 'Type 2: myy → my + i.', 'They sold their house.'],
    ['imp-pos', 'Hän ___ järvessä.', 'uida', 'ui', ['uii', 'uidi', 'uisi'], 'Type 2: ui + i = ui (the two i\'s become one).', 'They swam in the lake.'],
    ['imp-pos', 'Minä ___ lapset päiväkotiin.', 'viedä', 'vein', ['viein', 'vien', 'viin'], 'Type 2: vie → ve + i + n.', 'I took the children to daycare.'],
    ['imp-pos', 'Minä ___ kotiin.', 'jäädä', 'jäin', ['jääin', 'jään', 'jäädin'], 'Type 2: jää → jä + i + n.', 'I stayed at home.'],
    ['imp-pos', 'Minä ___ radiota.', 'kuunnella', 'kuuntelin', ['kuuntelein', 'kuunnelin', 'kuuntelen'], 'Type 3: kuuntel + i + n (strong nt, like the present).', 'I listened to the radio.'],
    ['imp-pos', 'Me ___ kauan.', 'jutella', 'juttelimme', ['jutelimme', 'juttelemme', 'juttelivat'], 'Type 3: juttel + i + mme.', 'We chatted for a long time.'],
    ['imp-pos', 'Minä ___ ruokaa netistä.', 'tilata', 'tilasin', ['tilain', 'tilaan', 'tilatin'], 'Type 4: tila + si + n.', 'I ordered food online.'],
    ['imp-pos', 'Hän ___ kysymykseen.', 'vastata', 'vastasi', ['vastai', 'vastaa', 'vastatsi'], 'Type 4: vasta + si.', 'They answered the question.'],
    ['imp-pos', 'Minä ___ ikkunan.', 'avata', 'avasin', ['avain', 'avaan', 'avatin'], 'Type 4: ava + si + n.', 'I opened the window.'],
    ['imp-pos', 'Lapsi ___ sohvalla.', 'maata', 'makasi', ['maasi', 'makaa', 'maatasi'], 'Type 4: maka + si (a k appears, like makaan).', 'The child lay on the sofa.'],
    ['imp-pos', 'Hän ___ tulla.', 'luvata', 'lupasi', ['luvasi', 'lupaa', 'lupaisi'], 'Type 4: lupa + si (strong p, like lupaan).', 'They promised to come.'],
    ['imp-pos', 'Puhelin ___ lattialle.', 'pudota', 'putosi', ['pudosi', 'putoi', 'putoaa'], 'Type 4: puto + si (strong t, like putoan).', 'The phone fell on the floor.'],
    ['imp-pos', 'Hän ___ asian kokouksessa.', 'mainita', 'mainitsi', ['mainisi', 'mainiti', 'mainitsee'], 'Type 5: maini + tsi.', 'They mentioned it in the meeting.'],
    ['imp-pos', 'Päivät ___ nopeasti.', 'lyhetä', 'lyhenivät', ['lyhetivät', 'lyhenevät', 'lyhensivät'], 'Type 6: lyhe + ni + vät.', 'The days got shorter quickly.'],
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
    ['imp-neg', 'Minä en ___ bussia.', 'odottaa', 'odottanut', ['odotanut', 'odottaneet', 'odotin'], 'Type 1: odotta + nut (strong tt).', 'I didn\'t wait for the bus.'],
    ['imp-neg', 'Hän ei ___ minua.', 'auttaa', 'auttanut', ['autanut', 'auttaneet', 'autoin'], 'Type 1: autta + nut (strong tt).', 'They didn\'t help me.'],
    ['imp-neg', 'Me emme ___ mitään.', 'kuulla', 'kuulleet', ['kuuneet', 'kuullut', 'kuulimme'], 'Type 3: the l doubles: kuul → kuulleet (plural).', 'We didn\'t hear anything.'],
    ['imp-neg', 'Juna ei ___ ajoissa.', 'lähteä', 'lähtenyt', ['lähdenyt', 'lähtinyt', 'lähteneet'], 'Type 1: lähte + nyt (strong t).', 'The train didn\'t leave on time.'],
    ['imp-neg', 'Minä en ___ kirjettä.', 'kirjoittaa', 'kirjoittanut', ['kirjoitanut', 'kirjoittaneet', 'kirjoitin'], 'Type 1: kirjoitta + nut.', 'I didn\'t write the letter.'],
    ['imp-neg', 'He eivät ___ kysymykseen.', 'vastata', 'vastanneet', ['vastaneet', 'vastannut', 'vastasivat'], 'Type 4: vasta + nneet (plural).', 'They didn\'t answer the question.'],
    ['imp-neg', 'Hän ei ___ ikkunaa.', 'avata', 'avannut', ['avanut', 'avaanut', 'avasi'], 'Type 4: ava + nnut.', 'They didn\'t open the window.'],
    ['imp-neg', 'Minä en ___ ruokaa.', 'tilata', 'tilannut', ['tilanut', 'tilaanut', 'tilasin'], 'Type 4: tila + nnut.', 'I didn\'t order food.'],
    ['imp-neg', 'Hän ei ___ lapsia päiväkotiin.', 'viedä', 'vienyt', ['viedänyt', 'vienut', 'vei'], 'Type 2: vie + nyt (front vowels).', 'They didn\'t take the children to daycare.'],
    ['imp-neg', 'Minä en ___ kotiin.', 'jäädä', 'jäänyt', ['jäädänyt', 'jäänut', 'jäin'], 'Type 2: jää + nyt.', 'I didn\'t stay at home.'],
    ['imp-neg', 'Me emme ___ asiasta.', 'jutella', 'jutelleet', ['juttelleet', 'jutellut', 'juttelimme'], 'Type 3: from the infinitive (weak t): jutel → jutelleet.', 'We didn\'t chat about it.'],
    ['imp-neg', 'Hän ei ___ apua.', 'pyytää', 'pyytänyt', ['pyydänyt', 'pyysinyt', 'pyytäneet'], 'Type 1: pyytä + nyt (strong tt).', 'They didn\'t ask for help.'],
    ['imp-neg', 'Sinä et ___ mitään.', 'ymmärtää', 'ymmärtänyt', ['ymmärsinyt', 'ymmärränyt', 'ymmärtäneet'], 'Type 1: ymmärtä + nyt.', 'You didn\'t understand anything.'],
    ['imp-neg', 'Lapsi ei ___ sängyssä.', 'maata', 'maannut', ['makannut', 'maanut', 'makasi'], 'Type 4: maa + nnut (no k: the -nut form is weak like the infinitive).', 'The child wasn\'t lying in bed.'],
    ['imp-neg', 'Minä en ___ kotona.', 'olla', 'ollut', ['olnut', 'olin', 'olleet'], 'olla: en ollut, emme olleet.', 'I wasn\'t at home.'],
    ['imp-neg', 'Te ette ___ kotona.', 'olla', 'olleet', ['ollut', 'olitte', 'olneet'], 'te → -neet: ette olleet.', 'You weren\'t at home.'],
    ['imp-neg', 'Hän ei ___ mitään.', 'tehdä', 'tehnyt', ['tekenyt', 'teinyt', 'tehdänyt'], 'tehdä → tehnyt.', 'They didn\'t do anything.'],
    ['imp-neg', 'Minä en ___ häntä.', 'nähdä', 'nähnyt', ['näkenyt', 'näinyt', 'nähnut'], 'nähdä → nähnyt.', 'I didn\'t see them.'],
    ['imp-neg', 'Me emme ___ ystäviä.', 'tavata', 'tavanneet', ['tapanneet', 'tavannut', 'tapasimme'], 'Type 4: the -nut form is weak like the infinitive: tava + nneet.', 'We didn\'t meet our friends.'],
  ];

  // The verb type of a basic form, from its ending.
  function typeOf(verb) {
    const v = verb.toLowerCase();
    if (v === 'olla') return 3;
    if (/d[aä]$/.test(v)) return 2;
    if (/[^aeiouyäö](l|n|r)[aä]$/.test(v) || /st[aä]$/.test(v)) return 3;
    if (/it[aä]$/.test(v)) return 5;
    if (/et[aä]$/.test(v)) return 6;
    if (/[aeiouyäö]t[aä]$/.test(v)) return 4;
    return 1;
  }
  const SPOT = {
    1: 'Two vowels at the end: puhua, lukea, ostaa, kysyä.',
    2: 'Ends in -da / -dä: syödä, juoda, saada, tehdä.',
    3: 'Two consonants + a / ä (-la, -na, -ra, -sta): tulla, mennä, pestä, nousta.',
    4: 'A vowel + ta / tä: haluta, pelata, tavata, herätä.',
    5: 'Ends in -ita / -itä: tarvita, valita.',
    6: 'Ends in -eta / -etä, often "becoming": vanheta, lämmetä.',
  };
  const PRESENT = {
    1: 'Stem: take away the last -a / -ä → puhu-, luke-. Endings: -n, -t, the vowel doubles, -mme, -tte, -vat. KPT weak in minä, sinä, me, te: luen, luet, lukee, luemme, luette, lukevat.',
    2: 'Stem: take away -da / -dä → syö-. hän adds nothing: syön, syöt, syö, syömme, syötte, syövät. Irregular: tehdä → teen, tekee; nähdä → näen, näkee.',
    3: 'Stem: take away the last two letters, add -e → tule-, pese-: tulen, tulet, tulee, tulemme, tulette, tulevat. KPT: the present is strong (ajatella → ajattelen). olla: olen, olet, on, olemme, olette, ovat.',
    4: 'Stem: take away -ta / -tä, add -a / -ä → halua-, pelaa-: haluan, haluat, haluaa, haluamme, haluatte, haluavat. KPT: the present is strong (tavata → tapaan, maata → makaan).',
    5: 'Stem: -tse- → tarvitsen, tarvitset, tarvitsee, tarvitsemme, tarvitsette, tarvitsevat.',
    6: 'Stem: -ne- → vanhenen, vanhenet, vanhenee, vanhenemme, vanhenette, vanhenevat (lämmetä → lämpenee).',
  };
  const PAST = {
    1: 'Stem + i + ending. o, u, ö, y stay (puhuin); e, ä go (luin, elin); i + i = i (opin). a → o if the first vowel is a, e or i (annoin, ajoin), otherwise a goes (ostin, muistin) and always in long verbs (kirjoitin). Some t → s: tiesin, ymmärsin, pyysin. KPT strong in hän and he: luki, lukivat.',
    2: 'The long vowel shortens, or the first of two vowels goes, + i: sain, söin, join, vein, myin. käydä → kävin, tehdä → tein, nähdä → näin.',
    3: 'The present stem without -e, + i: tulin, menin, pesin, kuuntelin. olla → olin, olit, oli, olimme, olitte, olivat.',
    4: 'Stem + si + ending: halusin, pelasin, avasin. KPT strong, like the present: tapasin, makasi, lupasi.',
    5: '-tse- → -tsi-: tarvitsin, valitsit, mainitsi.',
    6: '-ne- → -ni-: vanhenin, lämpeni, lyhenivät.',
  };
  const NEG = {
    1: 'en, et, ei + -nut / -nyt; emme, ette, eivät + -neet. Type 1: stem + nut, strong grade: puhunut, lukenut, odottanut. tietää → tiennyt.',
    2: 'en, et, ei + -nut / -nyt; emme, ette, eivät + -neet. Type 2: stem + nut: syönyt, juonut, saanut, vienyt. tehdä → tehnyt, nähdä → nähnyt.',
    3: 'en, et, ei + -nut / -nyt; emme, ette, eivät + -neet. Type 3: from the infinitive, the consonant doubles: tullut, mennyt, pessyt, kuunnellut. olla → ollut.',
    4: 'en, et, ei + -nut / -nyt; emme, ette, eivät + -neet. Type 4: -nnut from the infinitive (weak grade): halunnut, tavannut, avannut, maannut.',
    5: 'en, et, ei + -nut / -nyt; emme, ette, eivät + -neet. Type 5: -nnut: tarvinnut, valinnut.',
    6: 'en, et, ei + -nut / -nyt; emme, ette, eivät + -neet. Type 6: -nnut: vanhennut, lämmennyt.',
  };
  /** What a wrong answer shows: the verb's type and how that type works in this tense. */
  function summary(drill, verb) {
    const n = typeOf(verb);
    const rule = drill === 'imp-pos' ? PAST : drill === 'imp-neg' ? NEG : PRESENT;
    const head = (verb === 'olla' ? 'olla: type 3, irregular' : verb + ': type ' + n) + (drill === 'imp-pos' ? ' · past tense' : drill === 'imp-neg' ? ' · negative past' : '');
    return { title: head, spot: SPOT[n], rule: rule[n] };
  }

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
        out.push({ kind: 'vt-which', shown: verb, task: 'Which verb type is it?', context: '', answer: T(n), accept: [String(n)], wrong: TYPES.filter((t) => t !== T(n)), note: why, en: '', strict: true, chooseOnly: true, say: verb, summary: summary('vt-which', verb) });
      }
    }
    for (const [set2, sentence, base, answer, wrong, note, en] of ITEMS) {
      if (!drills.includes(set2)) continue;
      out.push({ kind: set2, shown: base, task: set2 === 'imp-neg' ? 'The negative past: -nut / -nyt or -neet' : set2 === 'imp-pos' ? 'Put the verb in the past tense' : 'Put the verb in the present tense',
        context: sentence, answer, accept: [], wrong, note, en, strict: true, summary: summary(set2, base) });
    }
    return out;
  }
  function round(set, n, rng) {
    rng = rng || Math.random;
    return shuffle(exercises(set), rng).slice(0, n).map((ex) =>
      Object.assign(ex, { options: shuffle([ex.answer].concat(shuffle(ex.wrong, rng).slice(0, 3)), rng) }));
  }

  return { LESSONS, SETS, WHICH, ITEMS, typeOf, summary, lessonOf, exercises, round, check: Cases.check };
});
