/* Kitob Sehri — atmosphere: library background, twinkling stars, dust motes, sounds, covers, confetti.
   Everything is drawn in code (no image/audio files). */
const FX = (() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- seeded random (same shelves every visit) ---------- */
  function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
  function hash(str) { let h = 2166136261; for (const ch of String(str)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return Math.abs(h) || 1; }

  /* ---------- old library bookshelves background ---------- */
  let WIN = null;
  const SPINES = ['#4a1714', '#5c2a18', '#1f3324', '#1d2a3f', '#3b2a17', '#2e1a2c', '#5a4320', '#3a1010', '#24361f', '#2b2b3b'];
  function drawShelves() {
    const cv = document.getElementById('shelves'); if (!cv) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = Math.max(innerHeight, 700);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const g = cv.getContext('2d'); g.scale(dpr, dpr);
    const r = rng(7);
    g.fillStyle = '#0d0805'; g.fillRect(0, 0, W, H);
    const shelfH = 118, plank = 14;
    for (let y = 18; y < H; y += shelfH) {
      // books on this shelf
      let x = 0;
      while (x < W) {
        const w = 9 + r() * 16, h = shelfH - plank - 10 - r() * 26, lean = r() < 0.06;
        const col = SPINES[Math.floor(r() * SPINES.length)];
        const top = y + (shelfH - plank) - h;
        g.save();
        if (lean) { g.translate(x + w, y + shelfH - plank); g.rotate(-0.12); g.translate(-(x + w), -(y + shelfH - plank)); }
        const grad = g.createLinearGradient(x, 0, x + w, 0);
        grad.addColorStop(0, 'rgba(0,0,0,.55)'); grad.addColorStop(0.35, col); grad.addColorStop(0.7, col); grad.addColorStop(1, 'rgba(0,0,0,.6)');
        g.fillStyle = grad; g.fillRect(x, top, w, h);
        // gilded bands
        g.fillStyle = 'rgba(214,174,92,.55)';
        const bands = r() < 0.7 ? 2 : 3;
        for (let b = 0; b < bands; b++) g.fillRect(x + 1, top + 10 + b * (h / (bands + 1)), w - 2, 1.4);
        if (r() < 0.5) { g.fillStyle = 'rgba(214,174,92,.35)'; g.fillRect(x + w / 2 - 1, top + h * 0.35, 2, h * 0.25); }
        g.restore();
        x += w + (r() < 0.08 ? 6 + r() * 14 : 0.6);
      }
      // wooden shelf plank
      const py = y + shelfH - plank;
      const wood = g.createLinearGradient(0, py, 0, py + plank);
      wood.addColorStop(0, '#5a3a1e'); wood.addColorStop(0.4, '#3a2412'); wood.addColorStop(1, '#170d06');
      g.fillStyle = wood; g.fillRect(0, py, W, plank);
      g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, py + plank, W, 6);
    }

    // tall arched night window (right side), moonlight spilling in
    const ww = Math.min(150, W * 0.3), wx = W - ww - 34, wy = 40, wh = Math.min(H * 0.42, 330);
    g.save();
    g.beginPath(); g.moveTo(wx, wy + wh); g.lineTo(wx, wy + ww / 2); g.arc(wx + ww / 2, wy + ww / 2, ww / 2, Math.PI, 0); g.lineTo(wx + ww, wy + wh); g.closePath();
    g.fillStyle = '#1a0f07'; g.fill(); g.lineWidth = 12; g.strokeStyle = '#2c1b0d'; g.stroke();
    g.clip();
    const sky = g.createLinearGradient(0, wy, 0, wy + wh);
    sky.addColorStop(0, '#0a1430'); sky.addColorStop(0.6, '#152147'); sky.addColorStop(1, '#2a2a4a');
    g.fillStyle = sky; g.fillRect(wx, wy, ww, wh);
    const moon = g.createRadialGradient(wx + ww * 0.68, wy + ww * 0.42, 2, wx + ww * 0.68, wy + ww * 0.42, ww * 0.55);
    moon.addColorStop(0, 'rgba(255,248,220,.95)'); moon.addColorStop(0.08, 'rgba(255,240,200,.85)'); moon.addColorStop(0.11, 'rgba(180,190,255,.25)'); moon.addColorStop(1, 'rgba(60,70,140,0)');
    g.fillStyle = moon; g.fillRect(wx, wy, ww, wh);
    // mullions
    g.strokeStyle = '#2c1b0d'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(wx + ww / 2, wy); g.lineTo(wx + ww / 2, wy + wh);
    for (let k = 1; k < 4; k++) { const yy = wy + ww / 2 + k * (wh - ww / 2) / 4; g.moveTo(wx, yy); g.lineTo(wx + ww, yy); }
    g.stroke();
    g.restore();
    WIN = { x: wx, y: wy, w: ww, h: wh };
    // moonbeam
    const beam = g.createLinearGradient(wx, wy, wx - ww * 1.2, H);
    beam.addColorStop(0, 'rgba(170,185,255,.10)'); beam.addColorStop(1, 'rgba(170,185,255,0)');
    g.fillStyle = beam; g.beginPath(); g.moveTo(wx, wy + ww / 2); g.lineTo(wx + ww, wy + wh); g.lineTo(wx - ww * 0.4, H); g.lineTo(wx - ww * 1.6, H); g.closePath(); g.fill();
    // vertical wooden posts
    for (const px of [0, W - 16]) {
      const post = g.createLinearGradient(px, 0, px + 16, 0);
      post.addColorStop(0, '#24160b'); post.addColorStop(0.5, '#4a2f17'); post.addColorStop(1, '#1a0f07');
      g.fillStyle = post; g.fillRect(px, 0, 16, H);
    }
  }

  /* ---------- living sky: glowing twinkling stars, shooting stars, rising motes ---------- */
  let STARS = [], SHOOT = [], MOTES = [], skyCv = null, skyG = null, nextShoot = 0, skyRun = false;
  function starField() {
    const box = document.getElementById('sky'); if (!box) return;
    if (!skyCv) { skyCv = document.createElement('canvas'); skyCv.className = 'skycv'; box.appendChild(skyCv); skyG = skyCv.getContext('2d'); }
    const dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    skyCv.width = W * dpr; skyCv.height = H * dpr; skyCv.style.width = W + 'px'; skyCv.style.height = H + 'px';
    skyG.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = rng(42), n = Math.round(W * H / 9000) + 30;
    STARS = Array.from({ length: n }, (_, i) => {
      const inWin = WIN && i < 26;
      return {
        x: inWin ? WIN.x + 8 + r() * (WIN.w - 16) : r() * W,
        y: inWin ? WIN.y + 8 + r() * (WIN.h * 0.75) : r() * H,
        s: inWin ? 0.5 + r() * 1.1 : 0.5 + Math.pow(r(), 3) * 2.6,
        sp: 0.4 + r() * 1.4, ph: r() * 6.28, cross: r() < 0.16,
        hue: r() < 0.25 ? '200,215,255' : '255,232,180',
      };
    });
    MOTES = Array.from({ length: 22 }, () => ({ x: r() * W, y: r() * H, vy: 6 + r() * 12, dx: r() * 6.28, s: 0.6 + r() * 1.6, a: 0.2 + r() * 0.5 }));
    if (!skyRun) { skyRun = true; requestAnimationFrame(skyFrame); }
  }
  let lastT = 0;
  function skyFrame(t) {
    const dt = Math.min(0.05, (t - lastT) / 1000 || 0); lastT = t;
    const g = skyG, W = innerWidth, H = innerHeight, k = t / 1000;
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    for (const st of STARS) {
      // slow breathing + occasional sharp sparkle
      let a = 0.25 + 0.75 * Math.pow((Math.sin(k * st.sp + st.ph) + 1) / 2, 2.2);
      if (reduce) a = 0.7;
      const rad = st.s * (2.5 + a * 4);
      const glow = g.createRadialGradient(st.x, st.y, 0, st.x, st.y, rad);
      glow.addColorStop(0, `rgba(${st.hue},${a})`); glow.addColorStop(0.25, `rgba(${st.hue},${a * 0.35})`); glow.addColorStop(1, `rgba(${st.hue},0)`);
      g.fillStyle = glow; g.fillRect(st.x - rad, st.y - rad, rad * 2, rad * 2);
      if (st.cross && a > 0.55) {
        const L = st.s * 9 * a;
        g.strokeStyle = `rgba(${st.hue},${(a - 0.5) * 1.2})`; g.lineWidth = 0.8;
        g.beginPath(); g.moveTo(st.x - L, st.y); g.lineTo(st.x + L, st.y); g.moveTo(st.x, st.y - L); g.lineTo(st.x, st.y + L); g.stroke();
      }
    }
    // shooting stars
    if (!reduce && t > nextShoot) {
      nextShoot = t + 3500 + Math.random() * 6500;
      const ang = 0.35 + Math.random() * 0.35, dir = Math.random() < 0.5 ? 1 : -1;
      SHOOT.push({ x: Math.random() * W, y: Math.random() * H * 0.45, vx: Math.cos(ang) * 520 * dir, vy: Math.sin(ang) * 520, life: 0, max: 0.9 + Math.random() * 0.6 });
    }
    SHOOT = SHOOT.filter(s => (s.life += dt) < s.max);
    for (const s of SHOOT) {
      s.x += s.vx * dt; s.y += s.vy * dt;
      const p = s.life / s.max, a = Math.sin(p * Math.PI), tx = s.x - s.vx * 0.22, ty = s.y - s.vy * 0.22;
      const tail = g.createLinearGradient(s.x, s.y, tx, ty);
      tail.addColorStop(0, `rgba(255,245,215,${a})`); tail.addColorStop(1, 'rgba(255,220,150,0)');
      g.strokeStyle = tail; g.lineWidth = 1.8; g.lineCap = 'round';
      g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(tx, ty); g.stroke();
      const hd = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, 7);
      hd.addColorStop(0, `rgba(255,250,230,${a})`); hd.addColorStop(1, 'rgba(255,230,170,0)');
      g.fillStyle = hd; g.fillRect(s.x - 7, s.y - 7, 14, 14);
    }
    // warm dust motes drifting up through candle light
    for (const m of MOTES) {
      if (!reduce) { m.y -= m.vy * dt; m.x += Math.sin(k * 0.4 + m.dx) * 0.15; }
      if (m.y < -10) { m.y = H + 10; m.x = Math.random() * W; }
      const a = m.a * (0.6 + 0.4 * Math.sin(k + m.dx));
      g.fillStyle = `rgba(255,210,140,${a})`; g.beginPath(); g.arc(m.x, m.y, m.s, 0, 6.28); g.fill();
    }
    g.globalCompositeOperation = 'source-over';
    if (document.hidden) { setTimeout(() => requestAnimationFrame(skyFrame), 500); return; }
    requestAnimationFrame(skyFrame);
  }

  /* ---------- magic dust that slowly spills out of every side of a pressed button ---------- */
  let dustCv = null, dustG = null, DUST = [], dustRun = false;
  function dust(el) {
    if (reduce || !el) return;
    if (!dustCv) {
      dustCv = document.createElement('canvas'); dustCv.className = 'dustcv'; document.body.appendChild(dustCv); dustG = dustCv.getContext('2d');
      const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); dustCv.width = innerWidth * d; dustCv.height = innerHeight * d; dustCv.style.width = innerWidth + 'px'; dustCv.style.height = innerHeight + 'px'; dustG.setTransform(d, 0, 0, d, 0, 0); };
      fit(); addEventListener('resize', fit);
    }
    const b = el.getBoundingClientRect(), per = 2 * (b.width + b.height), n = Math.min(90, Math.round(per / 7));
    const cols = ['255,226,160', '247,206,120', '255,244,214', '230,180,100'];
    for (let i = 0; i < n; i++) {
      // random point on the border; push outward along the side's normal
      let p = Math.random() * per, x, y, nx, ny;
      if (p < b.width) { x = b.left + p; y = b.top; nx = 0; ny = -1; }
      else if ((p -= b.width) < b.height) { x = b.right; y = b.top + p; nx = 1; ny = 0; }
      else if ((p -= b.height) < b.width) { x = b.right - p; y = b.bottom; nx = 0; ny = 1; }
      else { p -= b.width; x = b.left; y = b.bottom - p; nx = -1; ny = 0; }
      const sp = 10 + Math.random() * 38;
      DUST.push({ x, y, vx: nx * sp + (Math.random() - 0.5) * 14, vy: ny * sp + (Math.random() - 0.5) * 14 - 6,
        s: 0.5 + Math.random() * 1.8, life: 0, max: 1.2 + Math.random() * 1.6, c: cols[(Math.random() * cols.length) | 0],
        w: Math.random() * 6.28, delay: Math.random() * 0.25, star: Math.random() < 0.08 });
    }
    if (!dustRun) { dustRun = true; let lt = performance.now(); requestAnimationFrame(function f(t) {
      const dt = Math.min(0.05, (t - lt) / 1000); lt = t;
      const g = dustG; g.clearRect(0, 0, innerWidth, innerHeight); g.globalCompositeOperation = 'lighter';
      DUST = DUST.filter(d => (d.life += dt) < d.max + d.delay);
      for (const d of DUST) {
        if (d.life < d.delay) continue;
        const L = d.life - d.delay, p = L / d.max;
        d.vx *= 0.965; d.vy = d.vy * 0.965 - 9 * dt;            // air drag + gentle lift, like dust in candle light
        d.x += (d.vx + Math.sin(L * 2.2 + d.w) * 6) * dt; d.y += d.vy * dt;
        const a = Math.min(1, L * 5) * (1 - p) * (1 - p) * 0.95, rad = d.s * 4;
        const gr = g.createRadialGradient(d.x, d.y, 0, d.x, d.y, rad);
        gr.addColorStop(0, `rgba(${d.c},${a})`); gr.addColorStop(0.3, `rgba(${d.c},${a * 0.4})`); gr.addColorStop(1, `rgba(${d.c},0)`);
        g.fillStyle = gr; g.fillRect(d.x - rad, d.y - rad, rad * 2, rad * 2);
        if (d.star) { const l = d.s * 5 * (1 - p); g.strokeStyle = `rgba(${d.c},${a})`; g.lineWidth = .7; g.beginPath(); g.moveTo(d.x - l, d.y); g.lineTo(d.x + l, d.y); g.moveTo(d.x, d.y - l); g.lineTo(d.x, d.y + l); g.stroke(); }
      }
      g.globalCompositeOperation = 'source-over';
      if (DUST.length) requestAnimationFrame(f); else { dustRun = false; g.clearRect(0, 0, innerWidth, innerHeight); }
    }); }
  }

  /* ---------- sound (soft, synthesized with WebAudio) ---------- */
  let ctx = null, master = null, verb = null;
  let muted = false;
  try { muted = localStorage.getItem('ks_mute') === '1'; } catch (e) {}
  function audio() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
    // small "room" reverb from decaying noise
    verb = ctx.createConvolver();
    const len = ctx.sampleRate * 1.6, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = buf.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    verb.buffer = buf;
    const wet = ctx.createGain(); wet.gain.value = 0.28; verb.connect(wet); wet.connect(master);
    return ctx;
  }
  function out() { const g = ctx.createGain(); g.connect(master); g.connect(verb); return g; }
  function bell(freq, t0, dur = 1.6, vol = 0.12) {
    const t = ctx.currentTime + t0, g = out();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    for (const [mult, amp] of [[1, 1], [2.01, 0.35], [3.02, 0.12]]) {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = 'sine'; o.frequency.value = freq * mult; og.gain.value = amp;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.05);
    }
  }
  function rustle(t0 = 0, dur = 0.28, vol = 0.07, from = 1800, to = 5200) {
    const t = ctx.currentTime + t0, n = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(i / n * Math.PI * 7));
    const src = ctx.createBufferSource(); src.buffer = buf;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 0.9;
    bp.frequency.setValueAtTime(from, t); bp.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = out(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(bp); bp.connect(g); src.start(t);
  }
  function knock(t0 = 0, vol = 0.09) {
    const t = ctx.currentTime + t0, o = ctx.createOscillator(), g = out();
    o.type = 'triangle'; o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.09);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    o.connect(g); o.start(t); o.stop(t + 0.16);
  }
  const SOUNDS = {
    tap() { knock(0, 0.06); rustle(0, 0.09, 0.025, 2500, 3500); },
    page() { rustle(0, 0.34, 0.06, 1400, 5600); },
    correct() { bell(784, 0, 1.4, 0.09); bell(1175, 0.09, 1.8, 0.08); },
    wrong() { bell(220, 0, 0.9, 0.08); bell(207.65, 0.06, 1.1, 0.06); },
    finish() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => bell(f, i * 0.12, 2.2, 0.08)); },
    tick() { knock(0, 0.03); },
  };
  function play(name) {
    if (muted || !audio()) return;
    try { SOUNDS[name](); } catch (e) {}
  }

  /* ---------- waiting-room music: a looped excerpt of "Victorian Love Waltz" (Pixabay, royalty-free) ---------- */
  /* ---------- music visualiser: a small golden rune-circle in the corner that breathes with the beat ---------- */
  let analyser = null, freq = null, vizCv = null, vizG = null, vizOn = false, vizA = 0, beatAvg = 0, VSPARK = [];
  function route(el) {
    try {
      if (!audio()) return;
      if (!analyser) { analyser = ctx.createAnalyser(); analyser.fftSize = 128; analyser.smoothingTimeConstant = .8; freq = new Uint8Array(analyser.frequencyBinCount); analyser.connect(ctx.destination); }
      const src = ctx.createMediaElementSource(el); src.connect(analyser);
      if (ctx.state === 'suspended') ctx.resume();
    } catch (e) {}
    el.addEventListener('play', startViz);
  }
  function startViz() {
    if (reduce) return;
    if (!vizCv) {
      vizCv = document.createElement('canvas'); vizCv.className = 'vizcv'; vizCv.setAttribute('aria-hidden', 'true');
      const d = Math.min(devicePixelRatio || 1, 2); vizCv.width = 120 * d; vizCv.height = 120 * d; vizG = vizCv.getContext('2d'); vizG.scale(d, d);
      document.body.appendChild(vizCv);
    }
    if (vizOn) return; vizOn = true; requestAnimationFrame(vizFrame);
  }
  function vizFrame(t) {
    const g = vizG, cx = 60, cy = 60;
    let level = 0, bass = 0;
    if (analyser) { analyser.getByteFrequencyData(freq); for (let i = 0; i < freq.length; i++) level += freq[i]; level /= freq.length * 255; bass = (freq[1] + freq[2] + freq[3]) / 765; }
    const playing = level > 0.02;
    vizA += ((playing ? 1 : 0) - vizA) * 0.05;
    g.clearRect(0, 0, 120, 120);
    if (vizA < 0.01 && !playing) { vizOn = false; return; }
    g.globalAlpha = vizA; g.globalCompositeOperation = 'lighter';
    // core glow
    const r0 = 13 + bass * 9;
    const core = g.createRadialGradient(cx, cy, 0, cx, cy, r0 * 2.4);
    core.addColorStop(0, 'rgba(255,246,210,.95)'); core.addColorStop(.3, 'rgba(240,200,110,.55)'); core.addColorStop(1, 'rgba(200,140,50,0)');
    g.fillStyle = core; g.beginPath(); g.arc(cx, cy, r0 * 2.4, 0, 6.29); g.fill();
    // rune ring
    const rot = t / 6000;
    g.strokeStyle = 'rgba(240,208,138,.55)'; g.lineWidth = 1; g.setLineDash([2, 5]);
    g.beginPath(); g.arc(cx, cy, 30, rot, rot + 6.29); g.stroke(); g.setLineDash([]);
    // golden rays = frequency bars around the circle
    const n = 32;
    for (let i = 0; i < n; i++) {
      const v = freq ? freq[2 + i] / 255 : 0, ang = i / n * 6.283 - rot * 2;
      const r1 = 22, r2 = 22 + 4 + v * 22;
      g.strokeStyle = `rgba(255,${200 + v * 50 | 0},${120 + v * 80 | 0},${.35 + v * .6})`; g.lineWidth = 2; g.lineCap = 'round';
      g.beginPath(); g.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1); g.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2); g.stroke();
    }
    // beat → sparks
    beatAvg = beatAvg * .93 + bass * .07;
    if (bass > beatAvg * 1.25 && bass > .35 && Math.random() < .6) for (let k = 0; k < 4; k++) { const a2 = Math.random() * 6.28, sp = .5 + Math.random() * 1.2; VSPARK.push({ x: cx, y: cy, vx: Math.cos(a2) * sp, vy: Math.sin(a2) * sp, l: 1 }); }
    VSPARK = VSPARK.filter(s => (s.l -= .02) > 0);
    for (const s of VSPARK) { s.x += s.vx; s.y += s.vy; g.fillStyle = `rgba(255,236,180,${s.l})`; g.beginPath(); g.arc(s.x, s.y, 1.4, 0, 6.29); g.fill(); }
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    requestAnimationFrame(vizFrame);
  }

  const music = (() => {
    let el = null, fadeT = null;
    function fade(to, ms, done) {
      clearInterval(fadeT); const from = el.volume, t0 = performance.now();
      fadeT = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); el.volume = from + (to - from) * k; if (k >= 1) { clearInterval(fadeT); done && done(); } }, 40);
    }
    return {
      start() {
        if (muted) return;
        if (!el) { el = new Audio('music.mp3'); el.loop = true; el.preload = 'auto'; }
        el.volume = 0; const p = el.play(); if (p && p.catch) p.catch(() => {});
        fade(0.55, 1500);
      },
      stop() { if (!el || el.paused) return; fade(0, 1200, () => el.pause()); },
    };
  })();
  const bgm = (() => {
    let el = null, want = false, fadeT = null, unlocked = false;
    function fade(to, ms, done) { clearInterval(fadeT); const from = el.volume, t0 = performance.now();
      fadeT = setInterval(() => { const k = Math.min(1, (performance.now() - t0) / ms); el.volume = from + (to - from) * k; if (k >= 1) { clearInterval(fadeT); done && done(); } }, 40); }
    function go() {
      if (!want || muted || !unlocked) return;
      if (!el) { el = new Audio('bg.mp3'); el.loop = true; el.preload = 'auto'; el.volume = 0; }
      if (el.paused) { el.volume = 0; const p = el.play(); if (p && p.catch) p.catch(() => {}); }
      fade(0.4, 3500);
    }
    // browsers only allow sound after the first touch/click
    const unlock = () => { unlocked = true; go(); removeEventListener('pointerdown', unlock); removeEventListener('keydown', unlock); };
    addEventListener('pointerdown', unlock); addEventListener('keydown', unlock);
    return {
      play() { want = true; go(); },
      stop() { want = false; if (el && !el.paused) fade(0, 1200, () => el.pause()); },
    };
  })();
  function setMuted(m) { muted = m; if (m) { music.stop(); bgm.stop(); } try { localStorage.setItem('ks_mute', m ? '1' : '0'); } catch (e) {} }

  /* ---------- haptics ---------- */
  const tg = window.Telegram?.WebApp;
  function buzz(kind) {
    try {
      const h = tg?.HapticFeedback; if (!h) return;
      if (kind === 'light' || kind === 'medium') h.impactOccurred(kind);
      else if (kind === 'select') h.selectionChanged();
      else h.notificationOccurred(kind);
    } catch (e) {}
  }

  /* ---------- book covers (generated) ---------- */
  const COVER_COLORS = [['#5b1a17', '#2e0c0a'], ['#1f3a2a', '#0e1d14'], ['#1d2c4a', '#0c1424'], ['#4a2c14', '#24140a'],
    ['#3d1a3a', '#1c0b1b'], ['#5a4a1c', '#2a210b'], ['#173a3d', '#0a1c1e'], ['#402020', '#1e0e0e']];
  const EMBLEMS = [
    'M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z',
    'M12 2a7 7 0 0 0 0 14 5 5 0 0 1 0-10 7 7 0 0 0 0-4zM5 20h14',
    'M4 18c4-1 6-6 8-12 2 6 4 11 8 12M8 18h8',
    'M12 3v18M6 8c2 0 4 1 6 3 2-2 4-3 6-3M6 14c2 0 4 1 6 3 2-2 4-3 6-3',
    'M12 4l7 4v8l-7 4-7-4V8zM12 4v16',
    'M7 20V9a5 5 0 0 1 10 0v11M4 20h16M12 9v4',
  ];
  /* real cover photos from Open Library (free API); generated cover stays underneath as fallback */
  const EN = { 'atom odatlar': 'Atomic Habits|James Clear', 'jinoyat va jazo': 'Crime and Punishment|Dostoyevsky', 'alkimyogar': 'The Alchemist|Paulo Coelho',
    'kichkina shahzoda': 'The Little Prince|Saint-Exupery', 'chol va dengiz': 'The Old Man and the Sea|Hemingway', '1984': 'Nineteen Eighty-Four|George Orwell',
    'o‘tkan kunlar': 'Bygone Days|Qodiriy', 'kecha va kunduz': 'Night and Day|Cholpon' };
  let covCache = {}; try { covCache = JSON.parse(localStorage.getItem('ks_cov') || '{}'); } catch (e) {}
  const covPending = {};
  function findCover(title, author) {
    const k = (title + '|' + author).toLowerCase();
    if (k in covCache) return Promise.resolve(covCache[k]);
    if (covPending[k]) return covPending[k];
    const [t, au] = (EN[title.toLowerCase().trim()] || (title + '|' + author)).split('|');
    const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(t)}${au ? '&author=' + encodeURIComponent(au) : ''}&limit=8&fields=cover_i`;
    return covPending[k] = fetch(url).then(r => r.json()).then(d => {
      const doc = (d.docs || []).find(x => x.cover_i);
      covCache[k] = doc ? doc.cover_i : 0;
      try { localStorage.setItem('ks_cov', JSON.stringify(covCache)); } catch (e) {}
      return covCache[k];
    }).catch(() => 0);
  }
  const slug = s => String(s).toLowerCase().replace(/[‘’'ʻʼ`]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  /* Uzbek-edition covers (shop thumbnails); local covers/<slug>.jpg still wins */
  const FREE = {
    '1984': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/690057d0013a4.jpg.webp',
    'o‘tkan kunlar': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/6a48bbd82c48d.jpg.webp',
    'mehrobdan chayon': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/6a48bc94ae4d5.jpg.webp',
    'kecha va kunduz': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/6a48bb03a225b.jpg.webp',
    'shum bola': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/64d9150d9fc43.jpg',
    'dunyoning ishlari': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/63d0f0415a0d8.jpg.webp',
    'ufq': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/66bf190145413.jpg.webp',
    'atom odatlar': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/6900a640c756a.jpg.webp',
    'jinoyat va jazo': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/66e294e013975.jpg.webp',
    'alkimyogar': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/693aab1239dbe.png.webp',
    'kichkina shahzoda': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/6900a68f0742f.jpg.webp',
    'chol va dengiz': 'https://cdn.asaxiy.uz/asaxiy-content/product/main_image/desktop/642d6f5b46406.jpg.webp',
    'sariq devni minib': 'https://images.uzum.uz/cm490k1s99ouqbfom6kg/t_product_540_high.jpg',
  };
  function tryImg(el, src, next) {
    const img = new Image(); img.alt = ''; img.className = 'cphoto'; img.referrerPolicy = 'no-referrer';
    img.onload = () => { el.appendChild(img); requestAnimationFrame(() => img.classList.add('ok')); };
    img.onerror = () => next && next();
    img.src = src;
  }
  function loadCovers(root) {
    root.querySelectorAll('.cover[data-t]:not([data-done])').forEach(el => {
      el.dataset.done = 1;
      const t = el.dataset.t, ol = () => findCover(t, el.dataset.a || '').then(id => id && tryImg(el, `https://covers.openlibrary.org/b/id/${id}-${el.classList.contains('lg') ? 'L' : 'M'}.jpg`));
      tryImg(el, `covers/${slug(t)}.jpg`, () => FREE[t.toLowerCase()] ? tryImg(el, FREE[t.toLowerCase()], ol) : ol());
    });
  }
  function loadCoversOld(root) {
    root.querySelectorAll('.cover[data-t]:not([data-done])').forEach(el => {
      el.dataset.done = 1;
      findCover(el.dataset.t, el.dataset.a || '').then(id => {
        if (!id) return;
        const img = new Image(); img.alt = ''; img.className = 'cphoto'; img.referrerPolicy = 'no-referrer';
        img.onload = () => { el.appendChild(img); requestAnimationFrame(() => img.classList.add('ok')); };
        img.src = `https://covers.openlibrary.org/b/id/${id}-${el.classList.contains('lg') ? 'L' : 'M'}.jpg`;
      });
    });
  }

  function cover(title, author = '', size = 'sm') {
    const h = hash(title + author), [c1, c2] = COVER_COLORS[h % COVER_COLORS.length], em = EMBLEMS[(h >> 3) % EMBLEMS.length];
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    return `<div class="cover ${size}" data-t="${esc(title)}" data-a="${esc(author)}" style="--c1:${c1};--c2:${c2}" aria-hidden="true">
      <svg class="em" viewBox="0 0 24 24"><path d="${em}"/></svg>
      ${size === 'lg' ? `<b>${esc(title)}</b><small>${esc(author)}</small>` : ''}
    </div>`;
  }

  /* ---------- confetti of gold leaves / sparkles ---------- */
  function confetti(amount = 90) {
    if (reduce) return;
    const cv = document.createElement('canvas'); cv.className = 'confetti'; document.body.appendChild(cv);
    const dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr);
    const cols = ['#f3dca0', '#d9b45f', '#b8863b', '#fff3c9', '#c0392b'];
    const ps = Array.from({ length: amount }, () => ({
      x: W / 2 + (Math.random() - 0.5) * 80, y: H * 0.32, vx: (Math.random() - 0.5) * 9, vy: -6 - Math.random() * 7,
      r: 3 + Math.random() * 4, a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3, c: cols[Math.floor(Math.random() * cols.length)],
      star: Math.random() < 0.35,
    }));
    const t0 = performance.now();
    (function frame(t) {
      const k = (t - t0) / 1000; g.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.vy += 0.22; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.globalAlpha = Math.max(0, 1 - k / 3.2); g.fillStyle = p.c;
        if (p.star) { g.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? p.r * 0.4 : p.r * 1.3, an = i * Math.PI / 4; g.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } g.fill(); }
        else g.fillRect(-p.r, -p.r / 2.5, p.r * 2, p.r / 1.25);
        g.restore();
      }
      if (k < 3.3) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }

  /* ---------- small sparkle burst at an element ---------- */
  function sparkle(el) {
    if (reduce || !el) return;
    const r = el.getBoundingClientRect();
    for (let i = 0; i < 10; i++) {
      const s = document.createElement('span'); s.className = 'spk';
      const an = Math.random() * Math.PI * 2, d = 30 + Math.random() * 50;
      s.style.left = (r.left + r.width * (0.2 + Math.random() * 0.6)) + 'px';
      s.style.top = (r.top + r.height / 2) + 'px';
      s.style.setProperty('--tx', Math.cos(an) * d + 'px'); s.style.setProperty('--ty', Math.sin(an) * d + 'px');
      document.body.appendChild(s); setTimeout(() => s.remove(), 900);
    }
  }

  /* ---------- count-up number ---------- */
  function countUp(el, to, ms = 900) {
    if (!el) return; if (reduce) { el.textContent = to; return; }
    const t0 = performance.now();
    (function f(t) { const k = Math.min(1, (t - t0) / ms); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
  }

  /* quote of the day: photo develops like an old print, words appear one by one in ink */
  function revealQuote(root) {
    const q = root.querySelector('.quote'); if (!q) return;
    q.classList.remove('show'); void q.offsetWidth; q.classList.add('show');
    if (!reduce) setTimeout(() => sparkle(q.querySelector('.portrait')), 900);
  }

  /* correct answer: golden dust shoots in from both screen edges with a punch, then drifts and fades */
  function burstSides() {
    if (reduce) return;
    dust({ getBoundingClientRect: () => ({ left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 }) });
    const W = innerWidth, H = innerHeight, cols = ['255,226,160', '247,206,120', '255,244,214', '230,180,100'];
    for (const side of [0, 1]) for (let i = 0; i < 70; i++) {
      const y = H * (.25 + Math.random() * .5), sp = 220 + Math.random() * 380, ang = (Math.random() - .5) * .9;
      DUST.push({ x: side ? W + 4 : -4, y, vx: (side ? -1 : 1) * Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 30,
        s: .6 + Math.random() * 2.2, life: 0, max: .9 + Math.random() * 1.1, c: cols[(Math.random() * cols.length) | 0], w: Math.random() * 6.28, delay: Math.random() * .08, star: Math.random() < .12 });
    }
  }

  function init() {
    drawShelves(); starField();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { drawShelves(); starField(); }, 200); });
    // a soft tap sound + light haptic on every button / link press
    // only on a real press (click), never when a finger just slides over buttons while scrolling
    document.addEventListener('click', e => {
      const t = e.target.closest('button, a, .opt, .tile, input[type=submit]');
      if (!t || t.disabled) return;
      dust(t);
      if (t.classList.contains('opt')) return;
      play('tap'); buzz('light');
    }, { capture: true, passive: true });
  }

  return { init, dust, burstSides, music, bgm, loadCovers, revealQuote, play, buzz, cover, confetti, sparkle, countUp, get muted() { return muted; }, setMuted, reduce };
})();
