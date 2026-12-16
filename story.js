/* Kitob Sehri — "Sehrli hikoyalar": the reader picks a genre and a level, Gemini writes an original story,
   and it streams in word by word, fading in like ink, on a page and a living background made for that genre. */
const ST_GENRES = {
  detektiv:   { name: 'Detektiv',      sub: 'tuman, izlar, sir',          theme: 'detect', fx: 'rain',     icon: 'lens',
    brief: 'detektiv hikoya: sirli jinoyat yoki yo‘qolgan narsa, aqlli tergovchi, dalillar, chalg‘ituvchi gumondorlar va kutilmagan, lekin mantiqiy yechim' },
  muhabbat:   { name: 'Muhabbat',      sub: 'maktublar va yuraklar',     theme: 'love',   fx: 'petals',   icon: 'rose',
    brief: 'iliq va ta’sirli muhabbat hikoyasi: ikki qalbning uchrashuvi, to‘siqlar, sadoqat, nozik tuyg‘ular (faqat pokiza, odobli tarzda)' },
  sehrli:     { name: 'Sehrli olam',   sub: 'sehrgarlar va mo‘jizalar',  theme: 'night',  fx: 'lanterns', icon: 'wand',
    brief: 'sehrli fantastik ertak: o‘ylab topilgan sehrli olam, sirli maktab yoki o‘rmon, sehrli buyum, jasorat va do‘stlik sinovi' },
  sarguzasht: { name: 'Sarguzasht',    sub: 'xarita, cho‘l, xazina',     theme: 'deco',   fx: 'sand',     icon: 'compass',
    brief: 'sarguzasht hikoyasi: qadimiy xarita, xavfli safar (cho‘l, tog‘ yoki dengiz), topishmoqlar, xazina va hayajonli burilishlar' },
  qish:       { name: 'Qishki ertak',  sub: 'qor, sham, mo‘jiza',        theme: 'winter', fx: 'snow',     icon: 'snow',
    brief: 'qishki ertak: qorli kecha, sovuq va iliqlik, kutilmagan mehmon yoki mo‘jiza, mehr-oqibat haqida' },
  kosmos:     { name: 'Koinot',        sub: 'yulduzlar orasida',         theme: 'night',  fx: 'stars',    icon: 'planet',
    brief: 'ilmiy-fantastik koinot hikoyasi: kosmik kema, noma’lum sayyora, sirli signal, ilm va jasorat' },
  sirli:      { name: 'Sirli kecha',   sub: 'sham, soya, shivir',        theme: 'grief',  fx: 'embers',   icon: 'candle',
    brief: 'sirli-mistik hikoya: eski uy yoki kutubxona, sham yorug‘i, tushunarsiz hodisalar, hayajonli lekin qo‘rqinchli emas, oxirida sir ochiladi' },
  kulgili:    { name: 'Kulgili',       sub: 'hazil va sarguzasht',       theme: 'study',  fx: 'lanterns', icon: 'smile',
    brief: 'kulgili, hazilomuz hikoya: g‘alati vaziyatlar, aqlli hazillar, quvnoq qahramonlar va kulib yakunlanadigan oxir (hech kimni kamsitmasdan)' },
};
const ST_LEVELS = {
  oson:  { name: 'Oson',    sub: 'bolalar uchun', rule: 'Til juda sodda va tushunarli bo‘lsin, qisqa jumlalar, 8–10 yoshli bola ham bemalol tushunsin. Hech qanday zo‘ravonlik yoki qo‘rqinchli tafsilot bo‘lmasin.' },
  orta:  { name: 'O‘rta',   sub: 'o‘smirlar',     rule: 'Til ravon va jonli bo‘lsin, o‘smir va kattalar uchun qiziqarli; dialoglar va tasvirlar muvozanatda.' },
  qiyin: { name: 'Murakkab', sub: 'kattalar',     rule: 'Boy adabiy til, metaforalar, chuqur ruhiy tasvirlar va ko‘p qatlamli syujet; lekin baribir oson o‘qilsin.' },
};
const ST_LEN = { qisqa: ['Qisqa', 350], orta: ['O‘rta', 650], uzun: ['Uzun', 1000] };

const ST_ICON = {
  lens: `<svg viewBox="0 0 64 64"><g class="eng"><circle cx="26" cy="26" r="16"/><circle cx="26" cy="26" r="12" class="hatch"/><path d="M38 38l16 16M41 37l16 16"/><path d="M17 20c3-5 8-7 12-7" class="hatch"/></g></svg>`,
  rose: `<svg viewBox="0 0 64 64"><g class="eng"><path d="M32 30c-8 0-12-6-10-12 2-5 8-6 10-2 2-4 8-3 10 2 2 6-2 12-10 12z"/><path d="M27 20c3 3 7 3 10 0M28 25c3 2 6 2 8 0" class="hatch"/>
    <path d="M32 30v26M32 44c-6-2-10 0-12 4 5 1 9 0 12-4zM32 38c5-3 10-2 12 2-5 1-9 0-12-2z"/><path d="M50 10l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" class="fillg"/></g></svg>`,
  wand: null,
  compass: `<svg viewBox="0 0 64 64"><g class="eng"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="18" class="hatch"/><path d="M32 14l5 18-5 18-5-18z" class="fillg"/><path d="M14 32h4M46 32h4M32 10v4M32 50v4"/><circle cx="32" cy="32" r="2.5" class="dot"/></g></svg>`,
  snow: `<svg viewBox="0 0 64 64"><g class="eng"><path d="M32 8v48M11 20l42 24M11 44l42-24"/><path d="M27 12l5 5 5-5M27 52l5-5 5 5M12 27l7-1-2-7M52 37l-7 1 2 7M12 37l7 1-2 7M52 27l-7-1 2-7" class="hatch"/><circle cx="32" cy="32" r="4"/></g></svg>`,
  planet: `<svg viewBox="0 0 64 64"><g class="eng"><circle cx="32" cy="32" r="14"/><ellipse cx="32" cy="34" rx="28" ry="8" transform="rotate(-18 32 34)"/><path d="M22 28c4-2 14-2 20 1M21 34c6 2 16 2 22-1" class="hatch"/>
    <circle cx="10" cy="12" r="1" class="dot"/><circle cx="54" cy="50" r="1" class="dot"/><path d="M52 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" class="fillg"/></g></svg>`,
  candle: `<svg viewBox="0 0 64 64"><g class="eng"><path d="M32 22c-5-6-1-12 0-16 2 5 6 10 0 16z" class="fillg"/><path d="M25 24h14v28H25z"/><path d="M25 30c4 2 6-2 10 1M29 34v14" class="hatch"/><path d="M14 52h36l-4 6H18z"/></g></svg>`,
  smile: `<svg viewBox="0 0 64 64"><g class="eng"><circle cx="32" cy="32" r="22"/><path d="M21 36c4 8 18 8 22 0"/><path d="M23 26c2-3 5-3 7 0M34 26c2-3 5-3 7 0"/><path d="M24 40c5 4 11 4 16 0" class="hatch"/><path d="M50 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" class="fillg"/></g></svg>`,
  orb: `<svg viewBox="0 0 64 64"><g class="eng"><circle cx="32" cy="28" r="18"/><path d="M20 20c3-5 8-8 14-8" class="hatch"/><path d="M24 30c4 4 12 4 16 0M27 24c3 2 7 2 10 0" class="hatch"/>
    <path d="M18 46h28l4 10H14z"/><path d="M20 51h24" class="hatch"/><path d="M44 10l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" class="fillg"/><circle cx="30" cy="26" r="1.2" class="dot"/></g></svg>`,
};

let ST = null;
const stInit = () => (ST = ST || store.get('ks_st', { g: 'sehrli', l: 'orta', n: 'orta', hero: '' }));
const stHistory = () => store.get('ks_stories', []);

function hikoya(arg) {
  setTab('home'); stInit();
  if (arg === 'oqish') return storyRead();
  if (arg && arg.startsWith('saqlangan-')) return storyShowSaved(+arg.split('-')[1]);
  const chips = (obj, key, extra = k => '') => Object.entries(obj).map(([k, v]) => `<button class="st-chip ${ST[key] === k ? 'on' : ''}" data-k="${key}" data-v="${k}">${extra(k, v)}<b>${v.name || v[0]}</b>${v.sub ? `<small>${v.sub}</small>` : ''}</button>`).join('');
  const hist = stHistory();
  render(`${backBtn()}
    <section class="st-hero"><div class="st-hero-orb">${ST_ICON.orb}</div>
      <h1 class="st-h1">Sehrli hikoyalar</h1>
      <p class="st-lead">Janr va darajani tanlang — kutubxona sehri siz uchun hech kim o‘qimagan yangi hikoya to‘qiydi.</p></section>
    <div class="label st-label">JANR</div>
    <div class="st-genres">${chips(ST_GENRES, 'g', k => `<span class="st-gi">${k === 'sehrli' ? ILL.wand : ST_ICON[ST_GENRES[k].icon]}</span>`)}</div>
    <div class="label st-label">DARAJA</div>
    <div class="st-row">${chips(ST_LEVELS, 'l')}</div>
    <div class="label st-label">HAJMI</div>
    <div class="st-row">${chips(ST_LEN, 'n')}</div>
    <div class="label st-label">QAHRAMON ISMI <small>(ixtiyoriy)</small></div>
    <input class="field st-hero-in" id="stHero" maxlength="24" placeholder="Masalan: Nodira yoki o‘zingizning ismingiz" value="${esc(ST.hero || '')}">
    <button class="btn wide st-go" id="stGo">SEHRNI BOSHLASH</button>
    ${hist.length ? `<div class="label st-label">MENING HIKOYALARIM</div>
      <div class="list">${hist.map((h, i) => `<button class="item" style="text-align:left;color:inherit" onclick="location.hash='#hikoya/saqlangan-${i}'">
        <span class="st-mini">${h.g === 'sehrli' ? ILL.wand : ST_ICON[ST_GENRES[h.g]?.icon || 'orb']}</span>
        <div class="grow"><div class="t">${esc(h.title)}</div><div class="s">${esc(ST_GENRES[h.g]?.name || '')} · ${new Date(h.at).toLocaleDateString('uz')}</div></div></button>`).join('')}</div>` : ''}`, true);
  $app.querySelectorAll('.st-chip').forEach(b => b.onclick = () => {
    ST[b.dataset.k] = b.dataset.v; store.set('ks_st', ST);
    $app.querySelectorAll(`.st-chip[data-k="${b.dataset.k}"]`).forEach(x => x.classList.toggle('on', x === b));
    FX.play('tap');
  });
  document.getElementById('stGo').onclick = () => {
    ST.hero = document.getElementById('stHero').value.trim(); store.set('ks_st', ST);
    if (!getKey()) { toast('Avval bepul Gemini kalitingizni kiriting'); location.hash = '#settings'; return; }
    location.hash = '#hikoya/oqish';
  };
}

const ST_PROMPT = (g, l, n, hero) => `Sen — mohir o‘zbek yozuvchisi va ertakchisan. O‘zbek tilida (lotin yozuvida) butunlay YANGI, original ${g.brief} yoz.
Daraja: ${l.rule}
Hajmi: taxminan ${n} so‘z.
${hero ? `Bosh qahramonning ismi: ${hero}.` : 'Qahramonlarga chiroyli o‘zbekcha yoki janrga mos ismlar qo‘y.'}
Talablar:
- Birinchi jumladanoq qiziqtirsin; jonli tasvirlar (ranglar, tovushlar, hidlar), «» ichida jonli dialoglar bo‘lsin.
- O‘rtada hayajon kuchaysin, oxirida kutilmagan, lekin mantiqiy burilish va qoniqarli yakun bo‘lsin.
- Mashhur kitob yoki filmlardagi qahramonlar va nomlarni ishlatma — hammasi o‘zingniki bo‘lsin.
- Markdown, yulduzcha yoki # belgilarini ishlatma.
Format (aynan shunday):
SARLAVHA: <qisqa, sehrli sarlavha>

<1-xatboshi>

<2-xatboshi>
...
HIKMAT: <hikoyadan chiqadigan bir jumlalik iliq xulosa>`;

/* Gemini streaming with the same model fallback as ask() */
async function askStream(prompt, maxTokens, onDelta) {
  const key = getKey();
  if (!key) throw new AIError('NO_KEY');
  const models = await modelList(key);
  let lastStatus = 0;
  for (const model of models) {
    const v3 = /gemini-(3|[4-9])/.test(model);
    const cfg = { maxOutputTokens: maxTokens, temperature: 1.0, topP: 0.97, ...(v3 ? { thinkingConfig: { thinkingLevel: 'low' } } : { thinkingConfig: { thinkingBudget: 0 } }) };
    let res;
    try {
      res = await fetch(`${API}/models/${model}:streamGenerateContent?alt=sse`, { method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: cfg }) });
    } catch (e) { throw new AIError('Internetga ulanib bo‘lmadi. Aloqani tekshiring.'); }
    if (!res.ok) {
      lastStatus = res.status;
      let body = {}; try { body = await res.json(); } catch (e) {}
      const msg = body?.error?.message || '';
      if (res.status === 401 || res.status === 403 || /API key not valid|API_KEY_INVALID/i.test(msg)) throw new AIError('BAD_KEY');
      continue;                                                    // 429 / 404 / 400 / 5xx → next model
    }
    store.set('ks_model', model);
    const reader = res.body.getReader(), dec = new TextDecoder();
    let buf = '', full = '';
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf('\n\n')) >= 0 || (i = buf.indexOf('\r\n\r\n')) >= 0) {
        const ev = buf.slice(0, i); buf = buf.slice(i + (buf[i] === '\r' ? 4 : 2));
        for (const line of ev.split(/\r?\n/)) {
          if (!line.startsWith('data:')) continue;
          try {
            const d = JSON.parse(line.slice(5));
            const t = (d?.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
            if (t) { full += t; onDelta(t); }
          } catch (e) {}
        }
      }
    }
    if (full.trim()) return full;
  }
  if (lastStatus === 429) throw new AIError('LIMIT');
  throw new AIError('Google AI hozir band. Birozdan keyin qayta urinib ko‘ring.');
}

/* page + reveal engine: tokens are queued and shown one by one with an ink fade */
function storyPage(g, title = '') {
  return `${backBtn('#hikoya')}
    <div class="st-stage" aria-hidden="true"><canvas class="st-fx" id="stFx"></canvas><div class="st-vignette"></div></div>
    <article class="pg pg-${g.theme} st-page show" id="stPage">
      <div class="pg-orn-layer" aria-hidden="true">${typeof PARA_DECOR !== 'undefined' ? PARA_DECOR[g.theme] || '' : ''}</div>
      <div class="ribbon">SEHRLI HIKOYA</div>
      <header class="pg-head"><span class="pg-genre">${g.name}</span><span class="pg-date" id="stMeta">${ST_LEVELS[ST.l]?.name || ''}</span></header>
      <h1 class="st-title" id="stTitle">${esc(title)}</h1>
      <div class="st-text" id="stText"><div class="st-wait" id="stWait"><span></span><span></span><span></span><em>Hikoya to‘qilmoqda…</em></div></div>
      <div class="st-moral" id="stMoral"></div>
      <div class="st-end" id="stEnd">❦</div>
    </article>
    <div class="row pg-btns st-btns">
      <button class="btn ghost" id="stFast">TEZLASHTIRISH</button>
      <button class="btn" id="stAgain">YANA BIR HIKOYA</button>
    </div>`;
}
async function storyRead() {
  stInit();
  const g = ST_GENRES[ST.g] || ST_GENRES.sehrli, l = ST_LEVELS[ST.l] || ST_LEVELS.orta, n = (ST_LEN[ST.n] || ST_LEN.orta)[1];
  FX.bgm.stop(); FX.music.start();
  render(storyPage(g));
  storyFx(g.fx);
  const titleEl = document.getElementById('stTitle'), textEl = document.getElementById('stText'), moralEl = document.getElementById('stMoral');
  let raw = '', pos = 0, title = '', titleDone = false, moral = '', inMoral = false, finished = false, fast = false;
  const queue = []; let p = null, wait = document.getElementById('stWait');
  const clean = s => s.replace(/[*#_`]+/g, '');
  function pump(final) {
    // move complete words (up to the last whitespace) from raw into the queue
    let upto = final ? raw.length : Math.max(raw.lastIndexOf(' '), raw.lastIndexOf('\n'));
    if (upto <= pos) return;
    let chunk = raw.slice(pos, upto); pos = upto;
    if (!titleDone) {
      const all = raw.slice(0, pos), nl = all.indexOf('\n');
      if (nl < 0 && !final) { pos = 0; return; }
      const first = (nl < 0 ? all : all.slice(0, nl)).trim();
      title = clean(first.replace(/^SARLAVHA\s*:\s*/i, '')).replace(/^["«]|["»]$/g, '');
      titleDone = true; titleEl.textContent = title; titleEl.classList.add('in'); FX.play('page');
      chunk = nl < 0 ? '' : all.slice(nl + 1);
    }
    chunk.split(/(\n+)/).forEach(part => {
      if (/^\n+$/.test(part)) { if (part.length > 1 || /\n\s*\n/.test(part)) queue.push('¶'); else queue.push('¶'); return; }
      part.split(/\s+/).filter(Boolean).forEach(w => queue.push(clean(w)));
    });
  }
  let tick = null;
  function step() {
    if (!document.body.contains(textEl)) return clearInterval(tick);
    let k = fast ? 40 : 1;
    while (k-- > 0 && queue.length) {
      const w = queue.shift();
      if (w === '¶') { p = null; continue; }
      if (/^HIKMAT:?$/i.test(w)) { inMoral = true; p = null; continue; }
      if (inMoral) { moral += (moral ? ' ' : '') + w; moralEl.innerHTML = `<span class="st-m-l">Hikmat</span>${esc(moral)}`; moralEl.classList.add('in'); continue; }
      if (wait) { wait.remove(); wait = null; }
      if (!p) { p = document.createElement('p'); textEl.appendChild(p); if (textEl.children.length === 1 && /^[A-Za-z«]/.test(w)) p.classList.add('first'); }
      const s = document.createElement('span'); s.className = 'sw'; s.textContent = w + ' '; p.appendChild(s);
    }
    if (finished && !queue.length) {
      clearInterval(tick); document.getElementById('stEnd').classList.add('in');
      document.getElementById('stFast').style.display = 'none';
      const text = [...textEl.querySelectorAll('p')].map(x => x.textContent.trim()).join('\n\n');
      if (text) { const h = stHistory(); h.unshift({ g: ST.g, l: ST.l, title, text, moral, at: Date.now() }); store.set('ks_stories', h.slice(0, 12)); }
      FX.music.stop(); FX.bgm.play();
    }
  }
  tick = setInterval(step, 85);
  document.getElementById('stFast').onclick = () => { fast = true; FX.play('tap'); };
  document.getElementById('stAgain').onclick = () => { clearInterval(tick); storyRead(); };
  try {
    await askStream(ST_PROMPT(g, l, n, ST.hero), Math.round(n * 4.2) + 800, t => { raw += t; pump(false); });
    pump(true); finished = true;
  } catch (e) {
    clearInterval(tick); FX.music.stop();
    if (e.message === 'NO_KEY' || e.message === 'BAD_KEY') { toast(e.message === 'BAD_KEY' ? 'Kalit noto‘g‘ri — qayta kiriting' : 'Avval Gemini kalitini kiriting'); location.hash = '#settings'; return; }
    textEl.innerHTML = `<p class="st-err">${e.message === 'LIMIT' ? 'Sehr kuchi biroz tindi — Google’ning bepul limiti shu daqiqa uchun tugadi. Bir daqiqadan so‘ng qayta urinib ko‘ring.' : esc(e.message)}</p>`;
  }
}
function storyShowSaved(i) {
  stInit();
  const h = stHistory()[i]; if (!h) { location.hash = '#hikoya'; return; }
  const g = ST_GENRES[h.g] || ST_GENRES.sehrli;
  render(storyPage(g, h.title)); storyFx(g.fx);
  document.getElementById('stTitle').classList.add('in');
  document.getElementById('stText').innerHTML = h.text.split('\n\n').map((t, k) => `<p class="${k === 0 ? 'first' : ''}" style="animation:inkIn .8s ease-out both;animation-delay:${k * .25}s">${esc(t)}</p>`).join('');
  if (h.moral) { const m = document.getElementById('stMoral'); m.innerHTML = `<span class="st-m-l">Hikmat</span>${esc(h.moral)}`; m.classList.add('in'); }
  document.getElementById('stEnd').classList.add('in');
  document.getElementById('stFast').style.display = 'none';
  document.getElementById('stAgain').onclick = () => { ST.g = h.g; ST.l = h.l || ST.l; store.set('ks_st', ST); location.hash = '#hikoya/oqish'; };
}

/* living background for each genre, drawn on one canvas that stops when the page closes */
function storyFx(kind) {
  const cv = document.getElementById('stFx'); if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const g = cv.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
  const fit = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  fit(); addEventListener('resize', fit);
  const W = () => innerWidth, H = () => innerHeight, R = Math.random;
  const N = { rain: 140, petals: 26, lanterns: 22, sand: 120, snow: 90, stars: 120, embers: 40 }[kind] || 60;
  const P = Array.from({ length: N }, () => ({ x: R() * W(), y: R() * H(), s: R(), a: R() * 6.28, v: R() }));
  let flash = 0, shoot = null, last = performance.now();
  (function frame(t) {
    if (!document.body.contains(cv)) { removeEventListener('resize', fit); return; }
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    const w = W(), h = H(); g.clearRect(0, 0, w, h);
    for (const q of P) {
      if (kind === 'rain') {
        q.y += (700 + q.v * 500) * dt; q.x -= 120 * dt; if (q.y > h) { q.y = -20; q.x = R() * (w + 200); }
        g.strokeStyle = `rgba(170,190,220,${.15 + q.s * .25})`; g.lineWidth = .8 + q.s; g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(q.x + 6, q.y - 18 - q.s * 10); g.stroke();
      } else if (kind === 'petals') {
        q.y += (30 + q.v * 40) * dt; q.a += dt * (1 + q.v); q.x += Math.sin(t / 900 + q.s * 6) * 30 * dt; if (q.y > h + 20) { q.y = -20; q.x = R() * w; }
        g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.scale(1, .55 + .45 * Math.sin(q.a * 2));
        g.fillStyle = `rgba(${200 + q.s * 40 | 0},${60 + q.s * 40 | 0},${80 + q.s * 30 | 0},.75)`; g.beginPath(); g.ellipse(0, 0, 7 + q.s * 5, 4 + q.s * 3, 0, 0, 6.28); g.fill(); g.restore();
      } else if (kind === 'lanterns') {
        q.y -= (14 + q.v * 16) * dt; q.x += Math.sin(t / 1600 + q.s * 9) * 8 * dt; if (q.y < -30) { q.y = h + 30; q.x = R() * w; }
        const r = 3 + q.s * 5, fl = .7 + .3 * Math.sin(t / 180 + q.a);
        const gr = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, r * 5); gr.addColorStop(0, `rgba(255,220,140,${.55 * fl})`); gr.addColorStop(1, 'rgba(255,170,60,0)');
        g.fillStyle = gr; g.fillRect(q.x - r * 5, q.y - r * 5, r * 10, r * 10);
        g.fillStyle = `rgba(255,236,190,${.9 * fl})`; g.beginPath(); g.arc(q.x, q.y, r * .55, 0, 6.28); g.fill();
      } else if (kind === 'sand') {
        q.x += (60 + q.v * 120) * dt; q.y += Math.sin(t / 700 + q.s * 7) * 10 * dt; if (q.x > w + 10) { q.x = -10; q.y = R() * h; }
        g.fillStyle = `rgba(230,195,130,${.15 + q.s * .35})`; g.fillRect(q.x, q.y, 1 + q.s * 2, 1 + q.s * 2);
      } else if (kind === 'snow') {
        q.y += (25 + q.v * 45) * dt; q.x += Math.sin(t / 1300 + q.s * 8) * 14 * dt; if (q.y > h + 5) { q.y = -5; q.x = R() * w; }
        g.fillStyle = `rgba(255,255,255,${.35 + q.s * .5})`; g.beginPath(); g.arc(q.x, q.y, .8 + q.s * 2.4, 0, 6.28); g.fill();
      } else if (kind === 'stars') {
        const a = .25 + .75 * Math.pow((Math.sin(t / (600 + q.v * 900) + q.a) + 1) / 2, 2);
        g.fillStyle = `rgba(${q.s > .7 ? '200,215,255' : '255,240,210'},${a})`; g.beginPath(); g.arc(q.x, q.y, .5 + q.s * 1.4, 0, 6.28); g.fill();
      } else if (kind === 'embers') {
        q.y -= (20 + q.v * 40) * dt; q.x += Math.sin(t / 500 + q.s * 9) * 12 * dt; if (q.y < -10) { q.y = h + 10; q.x = R() * w; }
        const a = .4 + .6 * Math.abs(Math.sin(t / 300 + q.a));
        g.fillStyle = `rgba(255,${120 + q.s * 80 | 0},40,${a * .8})`; g.beginPath(); g.arc(q.x, q.y, .8 + q.s * 1.8, 0, 6.28); g.fill();
      }
    }
    if (kind === 'rain') { if (R() < .002) flash = 1; if (flash > 0) { g.fillStyle = `rgba(200,215,255,${flash * .18})`; g.fillRect(0, 0, w, h); flash -= dt * 2.5; } }
    if (kind === 'stars') {
      if (!shoot && R() < .006) shoot = { x: R() * w, y: R() * h * .5, l: 0 };
      if (shoot) { shoot.l += dt; const k = shoot.l / 1.1, x = shoot.x + k * 380, y = shoot.y + k * 160, a = Math.sin(Math.min(1, k) * Math.PI);
        const gr = g.createLinearGradient(x, y, x - 90, y - 38); gr.addColorStop(0, `rgba(255,250,230,${a})`); gr.addColorStop(1, 'rgba(255,230,170,0)');
        g.strokeStyle = gr; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 90, y - 38); g.stroke(); if (k >= 1) shoot = null; }
    }
    requestAnimationFrame(frame);
  })(last);
}
