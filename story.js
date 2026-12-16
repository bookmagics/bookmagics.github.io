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

/* Jon — the old librarian who finds, studies and writes every story */
const JON = `<svg class="jon" viewBox="0 0 140 140" aria-hidden="true">
  <defs><radialGradient id="jonBg" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#3a2410"/><stop offset=".75" stop-color="#1a0e05"/><stop offset="1" stop-color="#0c0602"/></radialGradient>
    <linearGradient id="jonRing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c9"/><stop offset=".3" stop-color="#d9b45f"/><stop offset=".65" stop-color="#8a6020"/><stop offset="1" stop-color="#f0d08a"/></linearGradient>
    <clipPath id="jonClip"><circle cx="70" cy="70" r="54"/></clipPath></defs>
  <circle cx="70" cy="70" r="66" fill="none" stroke="url(#jonRing)" stroke-width="3"/>
  <circle cx="70" cy="70" r="61" fill="none" stroke="url(#jonRing)" stroke-width="1" stroke-dasharray="1.5 3.5"/>
  <circle cx="70" cy="70" r="56" fill="url(#jonBg)" stroke="url(#jonRing)" stroke-width="2.5"/>
  ${[0, 45, 90, 135, 180, 225, 270, 315].map(d => `<path transform="rotate(${d} 70 70)" d="M70 1l1.4 3.6L75 6l-3.6 1.4L70 11l-1.4-3.6L65 6l3.6-1.4z" fill="url(#jonRing)"/>`).join('')}
  <g clip-path="url(#jonClip)"><g class="eng">
    <circle class="jon-glow" cx="70" cy="104" r="30" fill="url(#iGlow)" stroke="none"/>
    <path d="M48 46 L70 6 L92 46" /><path d="M44 47c8 4 44 4 52 0" /><path d="M54 40c6-2 26-2 32 0M60 28c4-1 16-1 20 0" class="hatch"/>
    <path d="M77 20a5 5 0 1 1-3-6 4 4 0 1 0 3 6z" class="fillg"/><path d="M62 34l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" class="fillg"/>
    <path d="M52 48c0 10 8 18 18 18s18-8 18-18" />
    <path d="M57 55c2-2 6-2 8 0M75 55c2-2 6-2 8 0" />
    <path d="M56 58a5 4 0 0 0 10 0zM74 58a5 4 0 0 0 10 0z" /><path d="M66 58h8" />
    <g class="jon-eyes"><circle cx="61" cy="59" r="1.3" class="dot"/><circle cx="79" cy="59" r="1.3" class="dot"/></g>
    <path d="M70 60l-2 7h4" />
    <path d="M52 62c-2 18 6 34 18 44 12-10 20-26 18-44" /><path d="M58 70c0 12 5 22 12 28M70 72v30M82 70c0 12-5 22-12 28M64 68c-1 10 1 18 6 24M76 68c1 10-1 18-6 24" class="hatch"/>
    <path d="M62 66c3 2 13 2 16 0" />
    <path d="M30 140c2-26 14-40 26-44M110 140c-2-26-14-40-26-44" /><path d="M36 120c6-6 12-10 18-12M104 120c-6-6-12-10-18-12" class="hatch"/>
    <g class="jon-book"><path d="M44 112c9-3 18-3 26 2 8-5 17-5 26-2v12c-9-3-18-3-26 2-8-5-17-5-26-2z" class="fillg"/><path d="M70 114v12M49 114c6-1 11-1 17 1M49 118c6-1 11-1 17 1M74 115c6-2 11-2 17-1M74 119c6-2 11-2 17-1" class="hatch"/></g>
  </g></g></svg>`;
const JON_LINES = ['Jon chang bosgan javonlarni ochyapti…', 'Jon sizning didingizni o‘rganyapti…', 'Jon kitoblar orasidan mos syujet izlayapti…',
  'Jon ko‘zoynagini artib, qahramonlarni tanlayapti…', 'Jon patini siyohga botiryapti…', 'Jon birinchi jumlani pichirlab o‘qiyapti…',
  'Jon shamni yaqinroq surib qo‘ydi…', 'Jon: «Shoshmang, eng qiziq joyi hali oldinda!»'];

let ST = null;
const stInit = () => (ST = ST || store.get('ks_st', { g: 'sehrli', l: 'orta', n: 'orta', hero: '' }));
const stHistory = () => store.get('ks_stories', []);

function hikoya(arg) {
  setTab('home'); stInit();
  if (arg === 'oqish') return storyRead();
  if (arg && arg.startsWith('saqlangan-')) return storyShowSaved(+arg.split('-')[1]);
  const hist = stHistory();
  render(`${backBtn()}
    <section class="st-hero"><div class="st-jon">${JON}</div>
      <h1 class="st-h1">Sehrli hikoyalar</h1>
      <p class="st-lead" id="stLead"></p></section>
    <div class="st-step" id="stStep"></div>
    ${hist.length ? `<div class="st-mine" id="stMine"><div class="label st-label">MENING HIKOYALARIM</div>
      <div class="list">${hist.map((h, i) => `<button class="item" style="text-align:left;color:inherit" onclick="location.hash='#hikoya/saqlangan-${i}'">
        <span class="st-mini">${h.g === 'sehrli' ? ILL.wand : ST_ICON[ST_GENRES[h.g]?.icon || 'orb']}</span>
        <div class="grow"><div class="t">${esc(h.title)}</div><div class="s">${esc(ST_GENRES[h.g]?.name || '')} · ${new Date(h.at).toLocaleDateString('uz')}</div></div></button>`).join('')}</div></div>` : ''}`, true);
  const pick = {};
  const steps = [
    { key: 'g', say: 'Salom! Men kutubxonachi Jon. Bugun qanday hikoya o‘qiymiz?', cls: 'st-genres',
      items: Object.entries(ST_GENRES).map(([k, v]) => [k, v.name, v.sub, k === 'sehrli' ? ILL.wand : ST_ICON[v.icon]]) },
    { key: 'l', say: 'Zo‘r tanlov! Endi qanchalik murakkab bo‘lsin?', cls: 'st-row',
      items: Object.entries(ST_LEVELS).map(([k, v]) => [k, v.name, v.sub]) },
    { key: 'n', say: 'Va oxirgi savol: hikoya qancha davom etsin?', cls: 'st-row',
      items: Object.entries(ST_LEN).map(([k, v]) => [k, v[0], k === 'qisqa' ? '~2 daqiqa' : k === 'orta' ? '~4 daqiqa' : '~6 daqiqa']) },
  ];
  const lead = document.getElementById('stLead'), box = document.getElementById('stStep');
  function show(i) {
    const st = steps[i];
    lead.innerHTML = words(st.say);
    box.innerHTML = `<div class="${st.cls} st-appear">${st.items.map(([k, name, sub, icon], j) => `<button class="st-chip" data-v="${k}" style="--j:${j}">
        ${icon ? `<span class="st-gi">${icon}</span>` : ''}<b>${name}</b>${sub ? `<small>${sub}</small>` : ''}</button>`).join('')}</div>
      ${i ? `<button class="st-backstep" id="stBack">‹ ortga</button>` : ''}`;
    box.querySelectorAll('.st-chip').forEach((c, j) => setTimeout(() => FX.dust(c), 120 + j * 70));
    box.querySelectorAll('.st-chip').forEach(c => c.onclick = () => {
      pick[st.key] = c.dataset.v; FX.play('tap');
      c.classList.add('chosen');
      box.querySelectorAll('.st-chip').forEach(x => { FX.dust(x); x.classList.add('vanish'); });
      const mine = document.getElementById('stMine'); if (mine) mine.classList.add('vanish');
      setTimeout(() => {
        if (i + 1 < steps.length) return show(i + 1);
        Object.assign(ST, pick); store.set('ks_st', ST);
        if (!getKey()) { toast('Avval bepul Gemini kalitingizni kiriting'); location.hash = '#settings'; return; }
        location.hash = '#hikoya/oqish';
      }, 750);
    });
    const back = document.getElementById('stBack');
    if (back) back.onclick = () => { box.querySelectorAll('.st-chip').forEach(x => { FX.dust(x); x.classList.add('vanish'); }); setTimeout(() => show(i - 1), 600); };
  }
  show(0);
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

/* reading stage: an old parchment; sentences appear one by one in the middle, rise, and the oldest fades away */
function storyPage(g, title = '') {
  return `${backBtn('#hikoya')}
    <div class="st-stage" aria-hidden="true"><canvas class="st-fx" id="stFx"></canvas><div class="st-vignette"></div></div>
    <section class="st-parch st-${g.theme}" id="stParch">
      <svg class="st-edge" aria-hidden="true"><defs><filter id="stBurn" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="4" seed="11"/><feDisplacementMap in="SourceGraphic" scale="18"/></filter></defs>
        <rect class="e1" rx="8" filter="url(#stBurn)"/></svg>
      <div class="st-paper" aria-hidden="true"></div>
      ${['tl', 'tr', 'bl', 'br'].map(p => `<svg class="st-fl ${p}" aria-hidden="true"><use href="#flour"/></svg>`).join('')}
      <div class="st-top"><span class="st-seal">${JON}</span><div><div class="st-genre">${g.name} · ${ST_LEVELS[ST.l]?.name || ''}</div>
        <div class="st-ttl" id="stTitle">${esc(title)}</div></div></div>
      <div class="st-lines" id="stLines"><div class="st-wait" id="stWait"><p class="st-jline" id="stJline"></p></div></div>
      <div class="st-progress"><i id="stProg"></i></div>
    </section>
    <div class="row pg-btns st-btns">
      <button class="btn ghost" id="stFast">TEZROQ</button>
      <button class="btn" id="stAgain">YANA HIKOYA</button>
    </div>
    <div class="st-full" id="stFull"></div>`;
}
function stSentences(text) {
  // split into readable sentences, keeping closing quotes with their sentence
  return text.replace(/\s+/g, ' ').match(/[^.!?…]+(?:[.!?…]+[»”"]?|$)/g)?.map(x => x.trim()).filter(Boolean) || [];
}
async function storyRead() {
  stInit();
  const g = ST_GENRES[ST.g] || ST_GENRES.sehrli, l = ST_LEVELS[ST.l] || ST_LEVELS.orta, n = (ST_LEN[ST.n] || ST_LEN.orta)[1];
  FX.bgm.stop(); FX.music.start();
  render(storyPage(g));
  storyFx(g.fx);
  const titleEl = document.getElementById('stTitle'), linesEl = document.getElementById('stLines'), prog = document.getElementById('stProg');
  let raw = '', title = '', body = '', moral = '', done = false, fast = false, shown = 0, wait = document.getElementById('stWait');
  const queue = [], all = [];
  // Jon talks while the first sentences are being written
  const jl = document.getElementById('stJline'), lines = JON_LINES.slice(); let li = 0;
  const sayJon = () => { if (!wait || !document.body.contains(jl)) return; jl.classList.add('out');
    setTimeout(() => { jl.innerHTML = words(lines[li++ % lines.length]); jl.classList.remove('out'); FX.dust(jl); }, 450); };
  sayJon(); const jonT = setInterval(() => { if (!wait) return clearInterval(jonT); sayJon(); }, 2800);

  function parse(final) {
    const clean = raw.replace(/[*#_`]+/g, '');
    const nl = clean.indexOf('\n');
    if (!title && (nl > 0 || final)) {
      title = (nl > 0 ? clean.slice(0, nl) : clean).replace(/^\s*SARLAVHA\s*:\s*/i, '').replace(/^["«]|["»]$/g, '').trim();
      titleEl.textContent = title; titleEl.classList.add('in'); FX.dust(titleEl);
    }
    if (!title) return;
    let rest = nl > 0 ? clean.slice(nl + 1) : '';
    const mi = rest.search(/HIKMAT\s*:/i);
    if (mi >= 0) { moral = rest.slice(mi).replace(/HIKMAT\s*:/i, '').trim(); rest = rest.slice(0, mi); }
    const sents = stSentences(rest);
    const ready = final || mi >= 0 ? sents : sents.slice(0, -1);       // the last one may still be growing
    while (all.length < ready.length) { all.push(ready[all.length]); queue.push(ready[all.length - 1]); }
  }
  function showNext() {
    if (!document.body.contains(linesEl)) return;
    if (!queue.length) {
      if (done) return finish();
      return setTimeout(showNext, 300);
    }
    const t = queue.shift();
    if (wait) { wait.classList.add('vanish'); const w = wait; wait = null; setTimeout(() => w.remove(), 600); }
    const el = document.createElement('p'); el.className = 'sl'; el.innerHTML = words(t);
    linesEl.appendChild(el);
    requestAnimationFrame(() => el.classList.add('in'));
    setTimeout(() => FX.dust(el), 250);
    const live = [...linesEl.querySelectorAll('.sl:not(.out)')];
    if (live.length >= 3) { const old = live[0]; old.classList.add('out'); setTimeout(() => old.remove(), 1400); }
    if (live.length >= 2) live[live.length - 2].classList.add('prev');
    shown++; prog.style.width = Math.min(100, shown / Math.max(all.length + queue.length, 1) * 100) + '%';
    const wc = t.split(/\s+/).length;
    setTimeout(showNext, fast ? 1100 : Math.max(2600, wc * 380 + 900));
  }
  function finish() {
    linesEl.querySelectorAll('.sl').forEach(x => x.classList.add('out'));
    setTimeout(() => {
      linesEl.innerHTML = `<div class="st-fin">${moral ? `<div class="st-m-l">Hikmat</div><p class="st-moral-t">${words(moral)}</p>` : ''}<div class="st-end-orn">❦</div></div>`;
      FX.dust(linesEl.firstChild);
      document.getElementById('stFast').textContent = 'TO‘LIQ MATN';
      document.getElementById('stFast').onclick = () => showFull(title, all, moral);
      FX.music.stop(); FX.bgm.play();
    }, 1200);
    const h = stHistory(); h.unshift({ g: ST.g, l: ST.l, title, text: all.join(' '), moral, at: Date.now() }); store.set('ks_stories', h.slice(0, 12));
  }
  document.getElementById('stFast').onclick = () => { fast = true; FX.play('tap'); };
  document.getElementById('stAgain').onclick = () => storyRead();
  showNext();
  try {
    await askStream(ST_PROMPT(g, l, n, ''), Math.round(n * 4.2) + 800, t => { raw += t; parse(false); });
    parse(true); done = true;
  } catch (e) {
    FX.music.stop(); clearInterval(jonT);
    if (e.message === 'NO_KEY' || e.message === 'BAD_KEY') { toast(e.message === 'BAD_KEY' ? 'Kalit noto‘g‘ri — qayta kiriting' : 'Avval Gemini kalitini kiriting'); location.hash = '#settings'; return; }
    linesEl.innerHTML = `<p class="sl in st-err">${e.message === 'LIMIT' ? 'Sehr kuchi biroz tindi — Google’ning bepul limiti shu daqiqa uchun tugadi. Bir daqiqadan so‘ng qayta urinib ko‘ring.' : esc(e.message)}</p>`;
  }
}
function showFull(title, sents, moral) {
  const f = document.getElementById('stFull'); if (!f) return;
  f.innerHTML = `<article class="st-fulltext"><h2>${esc(title)}</h2>${sents.map((s, i) => `<span style="--k:${i}">${esc(s)} </span>`).join('')}
    ${moral ? `<p class="st-fm"><b>Hikmat:</b> ${esc(moral)}</p>` : ''}</article>`;
  f.scrollIntoView({ behavior: 'smooth' });
}
function storyShowSaved(i) {
  stInit();
  const h = stHistory()[i]; if (!h) { location.hash = '#hikoya'; return; }
  const g = ST_GENRES[h.g] || ST_GENRES.sehrli;
  render(storyPage(g, h.title)); storyFx(g.fx);
  document.getElementById('stTitle').classList.add('in');
  const sents = stSentences(h.text || '');
  document.getElementById('stLines').innerHTML = `<div class="st-fin">${h.moral ? `<div class="st-m-l">Hikmat</div><p class="st-moral-t">${words(h.moral)}</p>` : ''}<div class="st-end-orn">❦</div></div>`;
  document.getElementById('stFast').textContent = 'TO‘LIQ MATN';
  document.getElementById('stFast').onclick = () => showFull(h.title, sents, h.moral);
  document.getElementById('stAgain').onclick = () => { ST.g = h.g; ST.l = h.l || ST.l; store.set('ks_st', ST); location.hash = '#hikoya/oqish'; };
  showFull(h.title, sents, h.moral);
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
