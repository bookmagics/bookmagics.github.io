/* Kitob Sehri — atmosphere: library background, twinkling stars, dust motes, sounds, covers, confetti.
   Everything is drawn in code (no image/audio files). */
const FX = (() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- seeded random (same shelves every visit) ---------- */
  function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
  function hash(str) { let h = 2166136261; for (const ch of String(str)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return Math.abs(h) || 1; }

  /* ---------- night landscape: a gothic castle on a cliff above a still lake, moon and its reflection ---------- */
  let SC = null;                       // scene geometry shared with the animated layer
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  function ridge(r, W, base, amp, rough, n = 9) {
    // midpoint displacement mountain line
    let pts = [[0, base - r() * amp], [W, base - r() * amp]];
    for (let lv = 0, d = amp; lv < n; lv++, d *= rough) {
      const nx = [];
      for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; nx.push(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (r() - .5) * d]); }
      nx.push(pts[pts.length - 1]); pts = nx;
    }
    return pts;
  }
  function drawCastle(g, cx, gy, S, r, wins) {
    // design units: 1000 wide, ground at 0, up is negative
    const X = u => cx + (u - 500) * S, Y = u => gy + u * S;
    const body = g.createLinearGradient(0, Y(-480), 0, Y(60));
    body.addColorStop(0, '#080c1a'); body.addColorStop(1, '#03050b');
    g.fillStyle = body;
    // cliff
    const cl = rng(99); g.beginPath(); g.moveTo(X(10), Y(40));
    for (let u = 10; u <= 990; u += 18) {
      const top = u < 70 || u > 930 ? 30 : u < 190 ? -20 - (u - 70) * .4 : u > 860 ? -40 + (u - 860) * .5 : -70;
      g.lineTo(X(u), Y(top - cl() * 14));
    }
    g.lineTo(X(990), Y(40)); g.closePath(); g.fill();
    const rect = (a, b, top, bot = -60) => g.fillRect(X(a), Y(top), (b - a) * S, (top - bot) * -S);
    const crenel = (a, b, top) => { for (let u = a; u < b - 6; u += 14) g.fillRect(X(u), Y(top - 9), 7 * S, 10 * S); };
    const cone = (a, b, top, h, flag) => {
      g.beginPath(); g.moveTo(X(a - 6), Y(top)); g.lineTo(X((a + b) / 2), Y(top - h)); g.lineTo(X(b + 6), Y(top)); g.closePath(); g.fill();
      g.fillRect(X(a - 8), Y(top), (b - a + 16) * S, 5 * S);
      g.fillRect(X((a + b) / 2) - .6, Y(top - h - 18), 1.2, 18 * S);
      if (flag) { g.beginPath(); g.moveTo(X((a + b) / 2), Y(top - h - 18)); g.quadraticCurveTo(X((a + b) / 2 + 14), Y(top - h - 20), X((a + b) / 2 + 26), Y(top - h - 12)); g.lineTo(X((a + b) / 2), Y(top - h - 10)); g.fill(); }
    };
    const towers = [ // [left, right, wallTop, coneHeight, flag]
      [208, 236, -200, 60], [250, 302, -300, 110, 1], [304, 342, -240, 80], [470, 540, -330, 150, 1], [640, 682, -262, 88],
      [700, 748, -360, 128, 1], [780, 812, -222, 62], [846, 872, -150, 52],
    ];
    // curtain walls
    rect(196, 362, -150); crenel(196, 362, -150); rect(600, 642, -172); rect(682, 702, -176); rect(748, 852, -140); crenel(748, 852, -140);
    // viaduct to the left with arches
    rect(40, 200, -64, 10);
    // great hall with pitched roof
    rect(358, 604, -190); g.beginPath(); g.moveTo(X(352), Y(-190)); g.lineTo(X(481), Y(-252)); g.lineTo(X(610), Y(-190)); g.fill();
    for (const [a, b, top, h, f] of towers) { rect(a, b, top); cone(a, b, top, h, f); }
    // balcony ring on the astronomy tower
    g.fillRect(X(694), Y(-300), 60 * S, 6 * S);
    for (let u = 696; u < 752; u += 8) g.fillRect(X(u), Y(-312), 2 * S, 12 * S);
    // cut the viaduct arches
    g.save(); g.globalCompositeOperation = 'destination-out';
    for (let u = 52; u < 196; u += 36) { g.beginPath(); g.moveTo(X(u), Y(10)); g.lineTo(X(u), Y(-30)); g.arc(X(u + 12), Y(-30), 12 * S, Math.PI, 0); g.lineTo(X(u + 24), Y(10)); g.fill(); }
    g.restore();
    // windows
    const win = (u, v, w, h) => wins.push({ x: X(u), y: Y(v), w: w * S, h: h * S, lit: r() < .62, f: r() * 6.28, sp: .6 + r() * 1.8 });
    for (let i = 0; i < 5; i++) win(378 + i * 46, -170, 14, 52);                         // great hall
    win(472, -236, 16, 26);
    for (const [a, b, top] of towers) {
      const n = Math.max(1, Math.round((top + 80) / -55));
      for (let k = 0; k < n; k++) if (r() < .85) win((a + b) / 2 - 4 + (r() - .5) * (b - a - 18), top + 26 + k * 52, 8, 14);
    }
    for (let u = 210; u < 350; u += 34) win(u, -120, 7, 12);
    for (let u = 756; u < 846; u += 30) win(u, -110, 7, 12);
    win(500, -300, 10, 18); win(722, -340, 9, 16); win(722, -270, 9, 16); win(722, -220, 9, 16);
    return { top: Y(-480), left: X(10), right: X(990) };
  }

  function drawShelves() {      // kept the old name: it paints the static background
    const cv = document.getElementById('shelves'); if (!cv) return;
    const dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = rng(7), wide = W > H;
    const hz = Math.round(H * (wide ? .7 : .64));
    const mr = Math.max(20, Math.min(46, Math.min(W, H) * .055)), mx = W * (wide ? .8 : .76), my = H * (wide ? .17 : .13);

    // sky
    const sky = g.createLinearGradient(0, 0, 0, hz);
    sky.addColorStop(0, '#03060f'); sky.addColorStop(.45, '#0a1430'); sky.addColorStop(.8, '#1a2648'); sky.addColorStop(1, '#2c3557');
    g.fillStyle = sky; g.fillRect(0, 0, W, hz);
    const halo = g.createRadialGradient(mx, my, mr, mx, my, Math.max(W, H) * .6);
    halo.addColorStop(0, 'rgba(160,180,240,.28)'); halo.addColorStop(.25, 'rgba(90,110,180,.12)'); halo.addColorStop(1, 'rgba(40,50,100,0)');
    g.fillStyle = halo; g.fillRect(0, 0, W, hz);
    // milky way: a soft diagonal band of dust and tiny stars
    g.save(); g.translate(W * .1, hz * .55); g.rotate(-.42);
    const band = g.createLinearGradient(0, -90, 0, 90);
    band.addColorStop(0, 'rgba(120,130,190,0)'); band.addColorStop(.5, 'rgba(150,150,210,.10)'); band.addColorStop(1, 'rgba(120,130,190,0)');
    g.fillStyle = band; g.fillRect(-W, -90, W * 3, 180);
    for (let i = 0; i < W * 1.4; i++) { const x = (r() - .3) * W * 1.8, y = (r() + r() + r() - 1.5) * 70; g.fillStyle = `rgba(220,225,255,${r() * .5})`; g.fillRect(x, y, .8, .8); }
    g.restore();
    // faint static stars
    for (let i = 0; i < W * H / 1400; i++) { g.fillStyle = `rgba(230,235,255,${.15 + r() * .35})`; const s = r() < .9 ? .7 : 1.2; g.fillRect(r() * W, r() * hz * .95, s, s); }

    // the moon
    const md = g.createRadialGradient(mx - mr * .3, my - mr * .3, mr * .1, mx, my, mr);
    md.addColorStop(0, '#fffdf0'); md.addColorStop(.7, '#f1ead0'); md.addColorStop(1, '#d9cfaa');
    g.save(); g.shadowColor = 'rgba(230,236,255,.9)'; g.shadowBlur = mr * 1.2;
    g.fillStyle = md; g.beginPath(); g.arc(mx, my, mr, 0, 6.28); g.fill(); g.restore();
    g.save(); g.beginPath(); g.arc(mx, my, mr, 0, 6.28); g.clip();
    const cr = rng(5);
    for (let i = 0; i < 18; i++) { const a = cr() * 6.28, d = cr() * mr * .8, s = mr * (.04 + cr() * .14);
      g.fillStyle = `rgba(160,150,120,${.05 + cr() * .08})`; g.beginPath(); g.arc(mx + Math.cos(a) * d, my + Math.sin(a) * d, s, 0, 6.28); g.fill(); }
    g.restore();

    // soft moonlit clouds
    const cloud = (x, y, w, h, a) => {
      for (let i = 0; i < 14; i++) {
        const px = x + (r() - .5) * w, py = y + (r() - .5) * h * .5, rr = h * (.4 + r() * .6);
        const cg = g.createRadialGradient(px, py - rr * .25, 0, px, py, rr);
        cg.addColorStop(0, `rgba(120,135,180,${a})`); cg.addColorStop(.6, `rgba(50,60,100,${a * .6})`); cg.addColorStop(1, 'rgba(30,40,80,0)');
        g.fillStyle = cg; g.fillRect(px - rr, py - rr, rr * 2, rr * 2);
      }
    };
    cloud(mx - mr * 2.4, my + mr * 1.6, mr * 7, mr * 1.6, .16); cloud(W * .2, hz * .35, W * .5, mr * 1.4, .08); cloud(W * .5, hz * .7, W * .9, mr * 1.6, .07);

    // scene that is mirrored in the lake: mountains + castle (drawn on its own layer)
    const L = mk(Math.round(W * dpr), Math.round(hz * dpr)), lg = L.getContext('2d'); lg.setTransform(dpr, 0, 0, dpr, 0, 0);
    const layers = [[hz - H * .17, H * .14, '#1c2747', .62], [hz - H * .1, H * .1, '#141c36', .55], [hz - H * .04, H * .06, '#0c1226', .5]];
    for (const [base, amp, col, rough] of layers) {
      const p = ridge(r, W, base, amp, rough);
      lg.fillStyle = col; lg.beginPath(); lg.moveTo(0, hz); p.forEach(([x, y]) => lg.lineTo(x, y)); lg.lineTo(W, hz); lg.closePath(); lg.fill();
      // mist after each range
      const mist = lg.createLinearGradient(0, base - amp * .2, 0, hz);
      mist.addColorStop(0, 'rgba(70,85,130,0)'); mist.addColorStop(1, 'rgba(70,85,130,.22)');
      lg.save(); lg.globalCompositeOperation = 'source-atop'; lg.fillStyle = mist; lg.fillRect(0, base - amp * 1.6, W, hz - base + amp * 1.6); lg.restore();
    }
    const S = Math.min(W * .92, 880, H * 1.15) / 1000, wins = [];
    const ccx = W * (wide ? .42 : .5), cgy = hz - 4;
    const Cc = mk(L.width, L.height), cg = Cc.getContext('2d'); cg.setTransform(dpr, 0, 0, dpr, 0, 0);
    const box = drawCastle(cg, ccx, cgy, S, r, wins);
    // moonlight on the side facing the moon
    cg.globalCompositeOperation = 'source-atop';
    const rim = cg.createLinearGradient(ccx - 500 * S, 0, ccx + 500 * S, 0);
    rim.addColorStop(0, 'rgba(0,0,0,0)'); rim.addColorStop(.6, 'rgba(110,130,190,.05)'); rim.addColorStop(1, 'rgba(160,180,240,.16)');
    cg.fillStyle = rim; cg.fillRect(0, box.top - 60, W, hz - box.top + 60);
    lg.drawImage(Cc, 0, 0, W, hz);
    // lit windows
    lg.save(); lg.globalCompositeOperation = 'source-over';
    for (const w of wins) {
      lg.fillStyle = w.lit ? '#ffcf7e' : '#1b2238';
      lg.beginPath(); lg.moveTo(w.x, w.y); lg.lineTo(w.x, w.y - w.h + w.w / 2); lg.arc(w.x + w.w / 2, w.y - w.h + w.w / 2, w.w / 2, Math.PI, 0); lg.lineTo(w.x + w.w, w.y); lg.fill();
      if (w.lit) { const gw = lg.createRadialGradient(w.x + w.w / 2, w.y - w.h / 2, 0, w.x + w.w / 2, w.y - w.h / 2, w.w * 2.2 + 5);
        gw.addColorStop(0, 'rgba(255,190,90,.3)'); gw.addColorStop(1, 'rgba(255,150,50,0)'); lg.fillStyle = gw; lg.fillRect(w.x - w.h * 2, w.y - w.h * 3, w.h * 4 + w.w, w.h * 4.5); }
    }
    lg.restore();
    // low mist hugging the water line
    const fogLine = lg.createLinearGradient(0, hz - H * .05, 0, hz);
    fogLine.addColorStop(0, 'rgba(90,105,150,0)'); fogLine.addColorStop(1, 'rgba(90,105,150,.28)');
    lg.fillStyle = fogLine; lg.fillRect(0, hz - H * .05, W, H * .05);
    g.drawImage(L, 0, 0, W, hz);

    // skyline per column so twinkling stars never sit on the castle or mountains
    const sk = new Int16Array(Math.ceil(W));
    try {
      const id = lg.getImageData(0, 0, L.width, L.height).data, lw = L.width;
      for (let x = 0; x < W; x++) { const px = Math.min(lw - 1, Math.round(x * dpr)); let y = 0;
        while (y < L.height && id[(y * lw + px) * 4 + 3] < 40) y++; sk[x] = y / dpr; }
    } catch (e) { sk.fill(hz * .6); }

    // the lake: darker sky + rippled mirror image
    const lake = g.createLinearGradient(0, hz, 0, H);
    lake.addColorStop(0, '#1d2747'); lake.addColorStop(.3, '#0c1430'); lake.addColorStop(1, '#03060e');
    g.fillStyle = lake; g.fillRect(0, hz, W, H - hz);
    // moon halo in the water
    const wh = g.createRadialGradient(mx, hz + (hz - my) * .85, 0, mx, hz + (hz - my) * .85, mr * 5);
    wh.addColorStop(0, 'rgba(200,210,240,.22)'); wh.addColorStop(1, 'rgba(120,140,200,0)');
    g.fillStyle = wh; g.fillRect(0, hz, W, H - hz);
    const B = mk(L.width, L.height), bg2 = B.getContext('2d'); bg2.filter = `blur(${1.6 * dpr}px)`; bg2.drawImage(L, 0, 0);
    g.save(); g.globalAlpha = .55;
    const rows = Math.min(H - hz, hz);
    for (let y = 0; y < rows; y += 1) {
      const k = y / rows, off = Math.sin(y * .07 + k * 5) * (.4 + k * 3) + Math.sin(y * .23) * k * 1.4;
      g.drawImage(B, 0, Math.max(0, (hz - y - 1) * dpr), B.width, dpr, off, hz + y, W, 1.2);
    }
    g.restore();
    // ripple lines
    for (let i = 0; i < 70; i++) {
      const y = hz + 4 + Math.pow(r(), 1.6) * (H - hz), x = r() * W, len = 20 + r() * 120 * ((y - hz) / (H - hz) + .3);
      g.strokeStyle = `rgba(150,170,220,${.03 + r() * .06})`; g.lineWidth = .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + len, y); g.stroke();
    }
    const deep = g.createLinearGradient(0, hz, 0, H);
    deep.addColorStop(0, 'rgba(3,6,14,0)'); deep.addColorStop(1, 'rgba(3,6,14,.7)');
    g.fillStyle = deep; g.fillRect(0, hz, W, H - hz);
    // bright water line
    g.fillStyle = 'rgba(170,190,240,.18)'; g.fillRect(0, hz, W, 1);

    // dark pines and reeds framing the near shore
    const pine = (x, base, h, w) => {
      g.beginPath(); g.moveTo(x, base - h);
      for (let i = 1; i <= 7; i++) { const t = i / 7, yy = base - h + h * t, ww = w * t * .5 * (1 + (i % 2) * .25);
        g.lineTo(x + ww, yy); g.lineTo(x + ww * .45, yy - h * .02); }
      for (let i = 7; i >= 1; i--) { const t = i / 7, yy = base - h + h * t, ww = w * t * .5 * (1 + (i % 2) * .25);
        g.lineTo(x - ww * .45, yy - h * .02); g.lineTo(x - ww, yy); }
      g.closePath(); g.fill();
    };
    g.fillStyle = '#02040a';
    const bank = H - Math.min(40, H * .045);
    g.beginPath(); g.moveTo(0, H); g.lineTo(0, bank - 20); g.quadraticCurveTo(W * .25, bank + 6, W * .5, bank + 14); g.quadraticCurveTo(W * .78, bank + 4, W, bank - 26); g.lineTo(W, H); g.fill();
    const ph = Math.min(H * .42, 380);
    [[-.01, 1], [.05, .72], [.11, .5], [.97, .95], [.91, .66], [.86, .44]].forEach(([fx, k]) => pine(W * fx, bank + 10, ph * k, ph * k * .42));
    g.strokeStyle = '#02040a'; g.lineWidth = 1.2;
    for (let i = 0; i < 40; i++) { const x = W * (.15 + r() * .7), h = 8 + r() * 26; g.beginPath(); g.moveTo(x, bank + 14); g.quadraticCurveTo(x + (r() - .5) * 8, bank + 14 - h / 2, x + (r() - .5) * 10, bank + 14 - h); g.stroke(); }
    // small far-shore trees
    for (let i = 0; i < 26; i++) { const x = r() * W; if (Math.abs(x - ccx) < 520 * S) continue; g.fillStyle = '#060a16'; pine(x, hz + 1, 10 + r() * 16, 7 + r() * 6); }

    SC = { W, H, hz, mx, my, mr, sk, wins, bank };
  }

  /* ---------- living sky: twinkling stars and their reflections, shooting stars, glinting moon path, window lights ---------- */
  let STARS = [], SHOOT = [], MOTES = [], skyCv = null, skyG = null, nextShoot = 0, skyRun = false, GLOW = null, FOG = [];
  function glowSprite() {
    const c = mk(64, 64), g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.2, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c;
  }
  function tinted(col) { const c = mk(64, 64), g = c.getContext('2d'); g.drawImage(GLOW, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, 64, 64); return c; }
  let SPR = {};
  function starField() {
    const box = document.getElementById('sky'); if (!box || !SC) return;
    if (!skyCv) { skyCv = document.createElement('canvas'); skyCv.className = 'skycv'; box.appendChild(skyCv); skyG = skyCv.getContext('2d'); }
    if (!GLOW) { GLOW = glowSprite(); SPR = { cold: tinted('rgb(205,218,255)'), warm: tinted('rgb(255,236,190)'), fire: tinted('rgb(255,190,100)'), fog: tinted('rgb(120,135,180)') }; }
    const dpr = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
    skyCv.width = Math.round(W * dpr); skyCv.height = Math.round(H * dpr); skyCv.style.width = W + 'px'; skyCv.style.height = H + 'px';
    skyG.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = rng(42), n = Math.round(W * SC.hz / 6500) + 30;
    STARS = [];
    for (let i = 0; i < n * 3 && STARS.length < n; i++) {
      const x = r() * W, y = Math.pow(r(), 1.3) * SC.hz, s = .5 + Math.pow(r(), 3) * 2.4, sp = .4 + r() * 1.4, ph = r() * 6.28, cross = r() < .14, cold = r() < .35;
      if (y > SC.sk[Math.min(W - 1, Math.max(0, x | 0))] - 4) continue;
      if (Math.hypot(x - SC.mx, y - SC.my) < SC.mr * 2.2) continue;
      STARS.push({ x, y, s, sp, ph, cross, spr: cold ? SPR.cold : SPR.warm, rgb: cold ? '205,218,255' : '255,236,190' });
    }
    MOTES = Array.from({ length: 16 }, () => ({ x: r() * W, y: SC.hz + r() * (H - SC.hz), vy: 4 + r() * 8, dx: r() * 6.28, s: .6 + r() * 1.4, a: .2 + r() * .45 }));
    FOG = Array.from({ length: 5 }, (_, i) => ({ x: r() * W, y: SC.hz - 6 + (r() - .5) * 18, w: W * (.5 + r() * .5), h: 26 + r() * 30, v: (4 + r() * 8) * (i % 2 ? 1 : -1), a: .05 + r() * .06 }));
    if (!skyRun) { skyRun = true; requestAnimationFrame(skyFrame); }
  }
  let lastT = 0;
  function skyFrame(t) {
    const dt = Math.min(.05, (t - lastT) / 1000 || 0); lastT = t;
    const g = skyG, W = innerWidth, H = innerHeight, k = t / 1000, { hz, mx, my, mr } = SC;
    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    for (const st of STARS) {
      let a = .2 + .8 * Math.pow((Math.sin(k * st.sp + st.ph) + 1) / 2, 2.2);
      if (reduce) a = .7;
      const rad = st.s * (2.5 + a * 4);
      g.globalAlpha = a; g.drawImage(st.spr, st.x - rad, st.y - rad, rad * 2, rad * 2);
      if (st.cross && a > .55) {
        const Lc = st.s * 9 * a; g.globalAlpha = 1;
        g.strokeStyle = `rgba(${st.rgb},${(a - .5) * 1.2})`; g.lineWidth = .8;
        g.beginPath(); g.moveTo(st.x - Lc, st.y); g.lineTo(st.x + Lc, st.y); g.moveTo(st.x, st.y - Lc); g.lineTo(st.x, st.y + Lc); g.stroke();
      }
      // trembling reflection in the lake
      const ry = hz + (hz - st.y) * .92;
      if (st.s > 1 && ry < SC.bank - 10) { g.globalAlpha = a * .28; const w = rad * 2.6, wob = Math.sin(k * 2 + st.ph) * 2; g.drawImage(st.spr, st.x - w / 2 + wob, ry - rad * .4, w, rad * .8); }
    }
    g.globalAlpha = 1;
    // the moon's path on the water: glints that come and go
    if (!reduce) {
      const top = hz + 3, bot = SC.bank - 6;
      for (let i = 0; i < 90; i++) {
        const q = ((i * 0.6180339) % 1), y = top + Math.pow(q, 1.25) * (bot - top), d = (y - top) / (bot - top);
        const spread = mr * (.7 + d * 2.6), x = mx + Math.sin(i * 12.9898) * spread * Math.abs(Math.sin(i * 4.1));
        const a = Math.max(0, Math.sin(k * (1.2 + (i % 7) * .35) + i * 1.7)) * (1 - d * .6);
        if (a < .05) continue;
        const len = 4 + d * 22 + (i % 3) * 4;
        g.globalAlpha = a * .9; g.drawImage(SPR.cold, x - len, y - 1.6 - d * 1.2, len * 2, 3.2 + d * 2.4);
      }
      g.globalAlpha = 1;
    }
    // castle windows breathe like candles
    for (const w of SC.wins) {
      if (!w.lit) continue;
      const a = .45 + .35 * Math.sin(k * w.sp * 2.3 + w.f) * Math.sin(k * w.sp * .7 + w.f * 2), R = w.w * 2.4 + 6;
      g.globalAlpha = Math.max(0, a) * .55; g.drawImage(SPR.fire, w.x + w.w / 2 - R, w.y - w.h / 2 - R, R * 2, R * 2);
      const ry = hz + (hz - w.y) + w.h / 2;               // its reflection
      if (ry < SC.bank) { g.globalAlpha = Math.max(0, a) * .3; g.drawImage(SPR.fire, w.x + w.w / 2 - R * .8 + Math.sin(k * 1.6 + w.f) * 1.5, ry - R * .25, R * 1.6, R * .5 + w.h * .5); }
    }
    g.globalAlpha = 1;
    // shooting stars (only across open sky)
    if (!reduce && t > nextShoot) {
      nextShoot = t + 3500 + Math.random() * 6500;
      const ang = .3 + Math.random() * .35, dir = Math.random() < .5 ? 1 : -1;
      SHOOT.push({ x: Math.random() * W, y: Math.random() * hz * .4, vx: Math.cos(ang) * 560 * dir, vy: Math.sin(ang) * 560, life: 0, max: .8 + Math.random() * .6 });
    }
    SHOOT = SHOOT.filter(s => (s.life += dt) < s.max && s.y < SC.sk[Math.min(W - 1, Math.max(0, s.x | 0))]);
    for (const s of SHOOT) {
      s.x += s.vx * dt; s.y += s.vy * dt;
      const p = s.life / s.max, a = Math.sin(p * Math.PI), tx = s.x - s.vx * .22, ty = s.y - s.vy * .22;
      const tail = g.createLinearGradient(s.x, s.y, tx, ty);
      tail.addColorStop(0, `rgba(255,245,215,${a})`); tail.addColorStop(1, 'rgba(255,220,150,0)');
      g.strokeStyle = tail; g.lineWidth = 1.8; g.lineCap = 'round';
      g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(tx, ty); g.stroke();
      g.globalAlpha = a; g.drawImage(SPR.warm, s.x - 8, s.y - 8, 16, 16); g.globalAlpha = 1;
    }
    // slow mist drifting along the shore
    g.globalCompositeOperation = 'source-over';
    for (const f of FOG) {
      if (!reduce) { f.x += f.v * dt; if (f.x > W + f.w / 2) f.x = -f.w / 2; if (f.x < -f.w / 2) f.x = W + f.w / 2; }
      g.globalAlpha = f.a; g.drawImage(SPR.fog, f.x - f.w / 2, f.y - f.h / 2, f.w, f.h);
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'lighter';
    // fireflies over the water
    for (const m of MOTES) {
      if (!reduce) { m.y -= m.vy * dt * .3; m.x += Math.sin(k * .5 + m.dx) * .35; }
      if (m.y < hz + 4) { m.y = SC.bank; m.x = Math.random() * W; }
      const a = m.a * Math.max(0, Math.sin(k * 1.3 + m.dx));
      g.globalAlpha = a; g.drawImage(SPR.fire, m.x - m.s * 4, m.y - m.s * 4, m.s * 8, m.s * 8);
    }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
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
    document.addEventListener('pointerdown', e => {
      const t = e.target.closest('button, a, .opt, .tile, input[type=submit]');
      if (!t || t.disabled) return;
      dust(t);
      if (t.classList.contains('opt')) return;
      play('tap'); buzz('light');
    }, { passive: true });
  }

  return { init, dust, burstSides, music, bgm, loadCovers, revealQuote, play, buzz, cover, confetti, sparkle, countUp, get muted() { return muted; }, setMuted, reduce };
})();
