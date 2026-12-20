/* Kitob Sehri — «Jondan savol»: the reader fills a personal bookshelf (with live search + suggestions),
   then gets a fast mixed quiz from ALL the books on it. Built-in bank books work without an AI key. */
const QUICK_N = 7;
const QLV = {
  oson:  { name: 'Shogird',  ico: '🕯️', bolt: 1, secs: 20, pts: 1, d: 'Qahramonlar, voqea joyi, asosiy syujet' },
  orta:  { name: 'Bilimdon', ico: '🦉', bolt: 2, secs: 15, pts: 2, d: 'Voqealar tartibi, sabab va oqibat' },
  qiyin: { name: 'Sehrgar',  ico: '🐉', bolt: 3, secs: 12, pts: 3, d: 'Nozik tafsilot, ramz va iqtiboslar' },
};
const qLevel = () => QLV[store.get('ks_qlevel', 'orta')] ? store.get('ks_qlevel', 'orta') : 'orta';
const QLV_AI = {
  oson: 'OSON: kitobni o‘qigan har kim biladigan asosiy narsalar — bosh qahramonlar, voqea joyi, asosiy syujet.',
  orta: 'O‘RTA: voqealar ketma-ketligi, sabab-oqibat, ikkinchi darajali qahramonlar, muhim lahzalar. Juda oddiy savol berma.',
  qiyin: 'QIYIN: faqat kitobni diqqat bilan o‘qigan odam biladigan narsalar — nozik tafsilotlar, ramzlar, kim qaysi gapni aytgani, kam tilga olinadigan qahramonlar, kitob g‘oyasining chuqur talqini. Noto‘g‘ri variantlar juda ishonarli va bir-biriga yaqin bo‘lsin. Umumiy, oson savol MUTLAQO berma.',
};
const CATALOG_EXTRA = [
  ['Boburnoma', 'Zahiriddin Muhammad Bobur'], ['Navoiy', 'Oybek'], ['Qutlug‘ qon', 'Oybek'], ['Sarob', 'Abdulla Qahhor'],
  ['Sinchalak', 'Abdulla Qahhor'], ['Ikki eshik orasi', 'O‘tkir Hoshimov'], ['Bahor qaytmaydi', 'O‘tkir Hoshimov'],
  ['Daftar hoshiyasidagi bitiklar', 'O‘tkir Hoshimov'], ['Yulduzli tunlar', 'Pirimqul Qodirov'], ['Ulug‘bek xazinasi', 'Odil Yoqubov'],
  ['Otamdan qolgan dalalar', 'Tog‘ay Murod'], ['Ot kishnagan oqshom', 'Tog‘ay Murod'], ['Jimjitlik', 'Said Ahmad'],
  ['Alpomish', 'Xalq dostoni'], ['Shaytanat', 'Tohir Malik'], ['Sariq devning o‘limi', 'Xudoyberdi To‘xtaboyev'],
  ['Jamila', 'Chingiz Aytmatov'], ['Oq kema', 'Chingiz Aytmatov'], ['Asrga tatigulik kun', 'Chingiz Aytmatov'], ['Qiyomat', 'Chingiz Aytmatov'],
  ['Urush va tinchlik', 'Lev Tolstoy'], ['Anna Karenina', 'Lev Tolstoy'], ['Master va Margarita', 'Mixail Bulgakov'],
  ['Shinel', 'Nikolay Gogol'], ['O‘lik jonlar', 'Nikolay Gogol'], ['Hayvonlar xo‘jaligi', 'Jorj Oruell'],
  ['Garri Potter va falsafa toshi', 'Joan Rouling'], ['Uch og‘ayni', 'Erix Mariya Remark'], ['G‘arbiy frontda o‘zgarish yo‘q', 'Erix Mariya Remark'],
  ['Buyuk Getsbi', 'F. Skott Fitsjerald'], ['Yuz yillik yolg‘izlik', 'Gabriel Garsia Markes'], ['Bechoralar', 'Viktor Gyugo'],
  ['Graf Monte-Kristo', 'Aleksandr Dyuma'], ['Robinzon Kruzo', 'Daniel Defo'], ['Don Kixot', 'Migel de Servantes'],
  ['Sherlok Xolms sarguzashtlari', 'Artur Konan Doyl'], ['Martin Iden', 'Jek London'], ['Tom Soyerning sarguzashtlari', 'Mark Tven'],
  ['Alisa mo‘jizalar mamlakatida', 'Lyuis Kerroll'], ['Dorian Greyning portreti', 'Oskar Uayld'], ['Jeyn Eyr', 'Sharlotta Bronte'],
  ['G‘urur va xurofot', 'Jeyn Ostin'], ['Romeo va Julyetta', 'Uilyam Shekspir'], ['Gamlet', 'Uilyam Shekspir'],
  ['Boy ota, kambag‘al ota', 'Robert Kiyosaki'], ['Do‘st orttirish va odamlarga ta’sir o‘tkazish', 'Deyl Karnegi'],
  ['Sapiens', 'Yuval Noy Harari'], ['Ikigai', 'Ektor Garsiya, Frensis Miralyes'], ['Qizil va qora', 'Stendal'],
];
let CATALOG_C = null;
const catalog = () => CATALOG_C || (CATALOG_C = [...BOOKS.map(b => [b.title, b.author]), ...CATALOG_EXTRA].map(([t, a]) => ({ t, a })));
const RANKS = [[1, 'Yangi kitobxon', '🌱'], [3, 'Kitobsevar', '📖'], [6, 'Bilimdon', '🦉'], [10, 'Kutubxona sohibi', '👑'], [20, 'Afsonaviy kitobxon', '🐉']];
const QUICK_LINES = ['Javoningizdagi kitoblar varaqlanmoqda…', 'Har bir kitobdan bittadan sir olinmoqda…', 'Boyo‘g‘li savollarni aralashtirmoqda…'];

const shelf = { get: () => store.get('ks_shelf', []), set: v => store.set('ks_shelf', v) };
const norm = s => String(s).toLowerCase().replace(/[‘’ʻ'`ʼ]/g, '').replace(/\s+/g, ' ').trim();
const onShelf = t => shelf.get().some(b => norm(b.t) === norm(t));
const rankOf = n => { let r = null; for (const x of RANKS) if (n >= x[0]) r = x; return r; };
const spineHue = t => { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };

function quick() {
  setTab('home');
  const list = shelf.get(), rank = rankOf(list.length), next = RANKS.find(r => r[0] > list.length);
  render(`${backBtn('#home')}
    <h1 class="title">Jondan savol 🦉</h1>
    <p class="qk-sub">Men — kutubxonachi Jon. O‘qigan kitoblaringizni javoningizga qo‘ying, men hammasidan aralash <b>${QUICK_N} ta chaqmoq savol</b> tuzaman. Darajani o‘zingiz tanlang!</p>
    <div class="qk-search">
      <input id="qkIn" class="field" placeholder="Kitob nomi yoki muallif… (masalan: Navoiy)" autocomplete="off" style="letter-spacing:0">
      <div id="qkSug" class="qk-sug" hidden></div>
    </div>
    <div class="qk-rec"><div class="label">TAVSIYA: BALKI BUNI HAM O‘QIGANSIZ? <button class="qk-dice" id="qkDice" title="Boshqa tavsiyalar">🎲</button></div><div id="qkRec" class="qk-chips"></div></div>
    <section class="qk-case">
      <div class="qk-head"><span>${rank ? `${rank[2]} <b>${rank[1]}</b>` : '📚 Javon hali bo‘sh'}</span><span class="qk-count">${list.length} ta kitob</span></div>
      ${next ? `<div class="qk-prog"><i style="width:${Math.round(100 * list.length / next[0])}%"></i><span>Keyingi unvon — ${next[2]} ${next[1]}: yana ${next[0] - list.length} ta kitob</span></div>` : ''}
      <div class="qk-shelf" id="qkShelf">${list.length ? list.map(spine).join('') : '<div class="qk-empty">Bu yer hozircha bo‘m-bo‘sh… Birinchi kitobingizni qidiring ✨</div>'}</div>
      <div class="qk-plank" aria-hidden="true"></div>
    </section>
    ${levelPicker()}
    ${store.get('ks_name', '') ? '' : '<input id="qkName" class="field" maxlength="40" placeholder="Ismingiz (natija uchun)" style="letter-spacing:0;width:100%" autocomplete="name">'}
    <button class="btn wide qk-go" id="qkGo" ${list.length ? '' : 'disabled'}>⚡ QUIZNI BOSHLASH</button>
    <p class="qk-note">${list.length && !getKey() && list.some(b => !bankFor(b.t, 'orta')) ? '«Kitob Sehri» ro‘yxatidagi kitoblar kalitsiz ishlaydi; boshqalari uchun bepul AI kalit kerak.' : 'Kitobni javondan olish uchun uning ustiga bosing.'}</p>`, true);
  wireQuick();
}
function spine(b, i) {
  const h = spineHue(b.t), hgt = 120 + (spineHue(b.t + 'x') % 40), w = 30 + Math.min(18, b.t.length);
  return `<button class="qk-spine" data-t="${esc(b.t)}" style="--h:${h};--hh:${hgt}px;--w:${w}px;--i:${i}" title="${esc(b.t)} — ${esc(b.a || '')}">
    <span class="qk-band"></span><span class="qk-st">${esc(b.t)}</span><span class="qk-band b"></span></button>`;
}
function recPicks() {
  const list = shelf.get(), authors = new Set(list.map(b => norm(b.a)));
  const pool = catalog().filter(c => !onShelf(c.t));
  const same = pool.filter(c => authors.has(norm(c.a))).sort(() => Math.random() - .5);
  const rest = pool.filter(c => !authors.has(norm(c.a))).sort(() => Math.random() - .5);
  return [...same.slice(0, 2), ...rest].slice(0, 6);
}
function drawRec() {
  const el = document.getElementById('qkRec'); if (!el) return;
  el.innerHTML = recPicks().map((c, i) => `<button class="qk-chip" style="--i:${i}" data-t="${esc(c.t)}" data-a="${esc(c.a)}">＋ ${esc(c.t)}<small>${esc(c.a)}</small></button>`).join('')
    || '<span class="qk-empty">Barcha tavsiyalarni o‘qib bo‘libsiz — qoyil! 👑</span>';
  el.querySelectorAll('.qk-chip').forEach(b => b.onclick = () => addBook(b.dataset.t, b.dataset.a, b));
}
let qkTimer = 0, qkSeq = 0;
function wireQuick() {
  const inp = document.getElementById('qkIn'), sug = document.getElementById('qkSug');
  drawRec();
  document.getElementById('qkDice').onclick = () => { FX.play('tap'); drawRec(); };
  document.querySelectorAll('.qk-spine').forEach(s => s.onclick = () => removeBook(s.dataset.t));
  document.getElementById('qkGo').onclick = startQuick;
  document.querySelectorAll('.qlv').forEach(c => c.onclick = () => {
    if (c.classList.contains('on')) return;
    store.set('ks_qlevel', c.dataset.lv); FX.play('page'); FX.buzz('select');
    document.querySelectorAll('.qlv').forEach(x => x.classList.toggle('on', x === c));
    FX.sparkle(c);
  });
  const show = items => {
    if (!items.length) { sug.hidden = true; return; }
    sug.innerHTML = items.map(c => `<button class="qk-opt" data-t="${esc(c.t)}" data-a="${esc(c.a || '')}">
      ${c.cover ? `<img src="https://covers.openlibrary.org/b/id/${c.cover}-S.jpg" alt="" referrerpolicy="no-referrer">` : '<span class="qk-ico">📖</span>'}
      <span><b>${esc(c.t)}</b><small>${esc(c.a || '')}${bankFor(c.t, 'orta') ? ' · <i>kalitsiz</i>' : ''}${onShelf(c.t) ? ' · javonda ✓' : ''}</small></span></button>`).join('');
    sug.hidden = false;
    sug.querySelectorAll('.qk-opt').forEach(o => o.onclick = () => { addBook(o.dataset.t, o.dataset.a, o); inp.value = ''; sug.hidden = true; });
  };
  inp.oninput = () => {
    const q = norm(inp.value); clearTimeout(qkTimer);
    if (q.length < 2) return show([]);
    const local = catalog().filter(c => norm(c.t).includes(q) || norm(c.a).includes(q)).slice(0, 6);
    const own = { t: inp.value.trim(), a: '', own: true };
    show([...local, ...(local.some(c => norm(c.t) === q) ? [] : [own])]);
    if (q.length < 3) return;
    const seq = ++qkSeq;
    qkTimer = setTimeout(async () => {
      try {
        const r = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(inp.value.trim())}&limit=5&fields=title,author_name,cover_i`).then(r => r.json());
        if (seq !== qkSeq) return;
        const web = (r.docs || []).map(d => ({ t: d.title, a: (d.author_name || [])[0] || '', cover: d.cover_i }))
          .filter(w => !local.some(c => norm(c.t) === norm(w.t)));
        show([...local, ...web].slice(0, 8).concat(local.some(c => norm(c.t) === q) ? [] : [own]));
      } catch (e) {}
    }, 450);
  };
  inp.onkeydown = e => { if (e.key === 'Enter' && inp.value.trim().length > 1) { addBook(inp.value.trim(), '', inp); inp.value = ''; sug.hidden = true; } };
}
function addBook(t, a, fromEl) {
  t = String(t).trim().slice(0, 120); if (!t) return;
  if (onShelf(t)) { toast('Bu kitob allaqachon javoningizda 📚'); return; }
  const before = rankOf(shelf.get().length);
  shelf.set([...shelf.get(), { t, a: a || (catalog().find(c => norm(c.t) === norm(t)) || {}).a || '' }]);
  const after = rankOf(shelf.get().length);
  FX.play('page'); FX.buzz('select');
  if (fromEl) FX.sparkle(fromEl);
  const lines = ['Javonga qo‘ndi! ✨', 'Zo‘r tanlov! 📖', 'Kutubxonangiz boyidi! 🦉', 'Yana bitta sehrli kitob! 🌟', 'Bu kitobni ko‘pchilik yaxshi ko‘radi! 💛'];
  toast(lines[Math.floor(Math.random() * lines.length)]);
  quick();
  const s = [...document.querySelectorAll('.qk-spine')].pop(); if (s) { s.classList.add('drop'); setTimeout(() => FX.sparkle(s), 450); }
  if (after && after !== before) setTimeout(() => { toast(`${after[2]} Yangi unvon: ${after[1]}!`); FX.confetti(60); FX.play('finish'); }, 700);
}
function removeBook(t) {
  const el = [...document.querySelectorAll('.qk-spine')].find(s => s.dataset.t === t);
  if (el && !el.classList.contains('arm')) { document.querySelectorAll('.qk-spine.arm').forEach(x => x.classList.remove('arm')); el.classList.add('arm'); toast('Olib tashlash uchun yana bir marta bosing'); return; }
  shelf.set(shelf.get().filter(b => b.t !== t)); FX.play('tap'); quick();
}

const QUICK_PROMPT = (books, avoid, level) => `Quyidagi kitoblar bo‘yicha aralash, qiziqarli test savollari tuz (kitob nomi va nechta savol):
${books.map(b => `- «${b.t}»${b.a ? ` (${b.a})` : ''}: ${b.n} ta`).join('\n')}
Talablar:
- O‘zbek tilida (lotin). Savollar qisqa (1 jumla), qiziqarli, kitobni o‘qigan odam biladigan narsalar bo‘lsin: qahramonlar, voqealar, mashhur lahzalar, g‘oyalar.
- Har savolda 4 ta variant, bittasi to‘g‘ri; noto‘g‘rilari ishonarli bo‘lsin. Faqat ishonchli faktlar.
- Daraja — ${QLV_AI[level]}
- Agar biror kitobni yaxshi bilmasang yoki u mavjud bo‘lmasa, unga savol tuzma.
${avoid.length ? `Bu savollarni takrorlama:\n${avoid.map(q => '- ' + q).join('\n')}\n` : ''}- "book" maydoniga kitob nomini yuqoridagidek yoz. "explanation" — 1 jumla.
Faqat JSON qaytar: [{"book":"...","q":"...","options":["...","...","...","..."],"answer":0,"explanation":"..."}]`;

async function startQuick() {
  const list = shelf.get(); if (!list.length) return;
  const nmEl = document.getElementById('qkName');
  if (nmEl) { const n = nmEl.value.trim(); if (n.length < 2) { toast('Ismingizni yozing'); nmEl.focus(); return; } store.set('ks_name', n); }
  const key = getKey();
  const level = qLevel(), L = QLV[level];
  const usable = list.filter(b => key || bankFor(b.t, level));
  if (!usable.length) { toast('Bu kitoblar uchun bepul AI kalit kerak'); return aiErrorScreen(new AIError('NO_KEY')); }
  if (usable.length < list.length) toast(`${list.length - usable.length} ta kitob kalitsiz o‘tkazib yuborildi — AI kalit ulasangiz, ular ham qo‘shiladi`);
  // spread QUICK_N questions across random books
  const order = usable.slice().sort(() => Math.random() - .5), want = new Map();
  for (let i = 0; i < QUICK_N; i++) { const b = order[i % order.length]; want.set(b, (want.get(b) || 0) + 1); }
  const qs = [], aiBooks = [];
  for (const [b, n] of want) {
    const src = bankFor(b.t, level);
    if (src) {
      const seen = new Set(store.get('ks_qseen', []));
      const fresh = src.filter(x => !seen.has(x[0])), pool = (fresh.length >= n ? fresh : src).slice().sort(() => Math.random() - .5);
      pool.slice(0, n).forEach(([q, opts, ex]) => { const o = [0, 1, 2, 3].sort(() => Math.random() - .5); qs.push({ book: b.t, q, options: o.map(i => opts[i]), answer: o.indexOf(0), explanation: ex }); });
    } else aiBooks.push({ ...b, n });
  }
  if (aiBooks.length) {
    loading(QUICK_LINES[Math.floor(Math.random() * QUICK_LINES.length)], true);
    try {
      const text = await ask(QUICK_PROMPT(aiBooks, store.get('ks_qseen', []).slice(0, 30), level), 6000, true);
      const m = text.match(/\[[\s\S]*\]/); const items = JSON.parse(m ? m[0] : text);
      for (const it of items) {
        const opts = (it.options || []).slice(0, 4).map(String), ans = +it.answer;
        if (opts.length !== 4 || !(ans >= 0 && ans < 4)) continue;
        const o = [0, 1, 2, 3].sort(() => Math.random() - .5);
        qs.push({ book: String(it.book || ''), q: String(it.q), options: o.map(i => opts[i]), answer: o.indexOf(ans), explanation: String(it.explanation || '') });
      }
    } catch (e) { if (!qs.length) return aiErrorScreen(e instanceof AIError ? e : new AIError('Savollar tayyorlanmadi. Qayta urinib ko‘ring.'), startQuick); }
  }
  if (!qs.length) return aiErrorScreen(new AIError('Bu kitoblardan savol tuzib bo‘lmadi. Boshqa kitob qo‘shib ko‘ring.'), startQuick);
  const final = qs.sort(() => Math.random() - .5).slice(0, QUICK_N);
  store.set('ks_qseen', [...final.map(q => q.q), ...store.get('ks_qseen', [])].slice(0, 300));
  const books = [...new Set(final.map(q => q.book).filter(Boolean))];
  startQuiz({ title: `Jondan savol (${L.name}): ${books.slice(0, 3).join(', ')}${books.length > 3 ? '…' : ''}`, author: `${books.length} ta kitob`, quick: true }, level, final, { secs: L.secs });
}

function levelPicker() {
  const cur = qLevel();
  return `<div class="qlv-wrap"><div class="label qlv-lbl">QIYINLIK DARAJASI</div><div class="qlv-row">${Object.entries(QLV).map(([k, v], i) =>
    `<button class="qlv ${k}${k === cur ? ' on' : ''}" data-lv="${k}" style="--i:${i}" aria-pressed="${k === cur}">
      <span class="qlv-seal"><span class="qlv-ico">${v.ico}</span></span>
      <b class="qlv-name">${v.name}</b>
      <span class="qlv-bolts">${'<i>⚡</i>'.repeat(v.bolt)}${'<i class="off">⚡</i>'.repeat(3 - v.bolt)}</span>
      <small class="qlv-d">${v.d}</small>
      <span class="qlv-meta">${v.secs} soniya · ${v.pts} ball</span>
    </button>`).join('')}</div></div>`;
}
