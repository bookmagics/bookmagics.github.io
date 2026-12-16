/* Kitob Sehri — genre skins for "Sehrli hikoyalar": a premium page template per genre (paper, stickers, watermark,
   ornament) and the new Jon medallion, whose colours and badge follow the chosen genre. */

/* ---------- Jon: the librarian's medallion ---------- */
let jonN = 0;
function jonSvg(gk) {
  const u = 'j' + (++jonN);
  const src = gk ? (gk === 'sehrli' ? (typeof ILL !== 'undefined' ? ILL.wand : '') : ST_ICON[ST_GENRES[gk]?.icon]) : '';
  const badge = src ? src.replace('<svg ', '<svg class="jb-ic" x="59.5" y="1.5" width="21" height="21" ') : '';
  // scalloped outer rim
  let rim = '', n = 40;
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2 - Math.PI / 2, x = (70 + 64 * Math.cos(a)).toFixed(2), y = (70 + 64 * Math.sin(a)).toFixed(2);
    rim += i ? `A5.2 5.2 0 0 1 ${x} ${y}` : `M${x} ${y}`;
  }
  const star = (x, y, r) => `<path d="M${x} ${y - r}L${x + r * .28} ${y - r * .28}L${x + r} ${y}L${x + r * .28} ${y + r * .28}L${x} ${y + r}L${x - r * .28} ${y + r * .28}L${x - r} ${y}L${x - r * .28} ${y - r * .28}z"/>`;
  return `<svg class="jon" viewBox="-2 -4 144 148" aria-hidden="true">
  <defs><radialGradient id="${u}Bg" cx=".5" cy=".4" r=".62"><stop offset="0" style="stop-color:var(--jb1)"/><stop offset="1" style="stop-color:var(--jb2)"/></radialGradient>
    <linearGradient id="${u}Ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--jr1)"/><stop offset=".35" style="stop-color:var(--jr2)"/><stop offset=".7" style="stop-color:var(--jr3)"/><stop offset="1" style="stop-color:var(--jr1)"/></linearGradient>
    <radialGradient id="${u}Glow"><stop offset="0" style="stop-color:var(--ji);stop-opacity:.55"/><stop offset="1" style="stop-color:var(--ji);stop-opacity:0"/></radialGradient>
    <clipPath id="${u}Clip"><circle cx="70" cy="70" r="55"/></clipPath></defs>
  <path class="j-rim" d="${rim}z" fill="url(#${u}Ring)"/>
  <circle cx="70" cy="70" r="60" fill="url(#${u}Bg)"/>
  <circle cx="70" cy="70" r="60" fill="none" stroke="url(#${u}Ring)" stroke-width="1"/>
  <circle cx="70" cy="70" r="56.5" fill="none" stroke="url(#${u}Ring)" stroke-width=".8" stroke-dasharray="1 3"/>
  <g clip-path="url(#${u}Clip)"><g class="eng">
    <circle class="jon-glow" cx="70" cy="96" r="30" fill="url(#${u}Glow)" stroke="none"/>
    <path class="j-hat" d="M46 50C52 42 58 36 62 30 66 24 74 22 84 26 78 28 76 32 80 38 84 44 90 47 94 50z"/>
    <path d="M48 46c14 4 30 4 44 0" /><path d="M56 42c8-2 20-2 28 0M60 36c6-1 12-1 16 0" class="hatch"/>
    <path class="j-hat" d="M34 51c14 6 58 6 72 0-12-5-60-5-72 0z"/>
    <path d="M74 31a4.2 4.2 0 1 1-2.4-5 3.4 3.4 0 1 0 2.4 5z" class="fillg"/><g class="fillg">${star(64, 40, 2.4)}${star(82, 42, 1.6)}</g>
    <path d="M51 56c-4 6-4 14-2 20M89 56c4 6 4 14 2 20" class="hatch"/>
    <path d="M56 58c3-3 8-3 11 0M73 58c3-3 8-3 11 0" stroke-width="2"/>
    <path class="j-lens" d="M55 62h12a6 6 0 0 1-12 0zM73 62h12a6 6 0 0 1-12 0z"/><path d="M67 62.5h6"/>
    <path d="M58 64.5l2.5-1.6M76 64.5l2.5-1.6" stroke-width=".9" class="j-glint"/>
    <g class="jon-eyes"><circle cx="61" cy="64" r="1.2" class="dot"/><circle cx="79" cy="64" r="1.2" class="dot"/></g>
    <path d="M70 65c-1 3-3 6-1 8 2 1 4 0 4-1"/>
    <path class="j-hat" d="M58 75c4-3 9-3 12-1 3-2 8-2 12 1-4 3-8 3-12 1-4 2-8 2-12-1z"/>
    <path d="M54 67c-2 10 0 21 6 29 3 5 7 9 10 12 3-3 7-7 10-12 6-8 8-19 6-29"/>
    <path d="M60 79c1 8 4 14 8 20M70 79v24M80 79c-1 8-4 14-8 20M65 81c0 8 2 13 5 18M75 81c0 8-2 13-5 18" class="hatch"/>
    <path d="M28 132c4-20 14-30 26-34M112 132c-4-20-14-30-26-34M40 120c5-6 10-9 15-11M100 120c-5-6-10-9-15-11" class="hatch"/>
    <g class="jon-book"><path class="j-page" d="M46 100c8-3 16-3 24 2 8-5 16-5 24-2v10c-8-3-16-3-24 2-8-5-16-5-24-2z"/>
      <path d="M70 102v10M50 103c5-1 10-1 15 1M50 106.5c5-1 10-1 15 1M75 104c5-2 10-2 15-1M75 107.5c5-2 10-2 15-1" class="hatch"/></g>
    <g class="fillg j-spark">${star(60, 92, 2.2)}${star(80, 88, 1.8)}${star(70, 84, 1.4)}</g>
  </g></g>
  <path class="j-rib" d="M22 111h96l-6 9 6 9H22l6-9z" fill="url(#${u}Ring)"/><path d="M28 113h84M28 127h84" stroke="var(--jb2)" stroke-opacity=".35" stroke-width=".6"/>
  <text x="70" y="124" text-anchor="middle" class="j-name">JON</text>
  ${badge ? `<circle cx="70" cy="12" r="13" fill="url(#${u}Bg)" stroke="url(#${u}Ring)" stroke-width="2"/><g class="eng j-badge">${badge}</g>` : ''}
</svg>`;
}

/* ---------- stickers, one set per genre ---------- */
const STK = {
  rose: `<svg viewBox="0 0 80 84"><defs><radialGradient id="sRose" cx=".45" cy=".35"><stop offset="0" stop-color="#ff9aa8"/><stop offset=".55" stop-color="#c41f42"/><stop offset="1" stop-color="#5e0a1e"/></radialGradient></defs>
    <path d="M40 44C44 58 41 70 46 82" stroke="#4d6b2a" stroke-width="2.6" fill="none"/><path d="M43 60c8-6 16-6 21-2-6 5-14 6-21 2z" fill="#5f8a33"/><path d="M42 68c-8-4-15-3-19 1 6 4 14 4 19-1z" fill="#4d7a2a"/>
    <path d="M40 47c-13 0-21-9-19-19 2-8 10-12 19-8 9-4 17 0 19 8 2 10-6 19-19 19z" fill="url(#sRose)"/>
    <path d="M30 30c4-6 16-6 20 0-4 6-16 6-20 0z" fill="#e8405f" opacity=".75"/><path d="M34 30c3 4 9 4 12 0M31 37c5 5 13 5 18 0M37 24c2 2 5 2 6 0" stroke="#6e0c22" stroke-width="1.1" fill="none" opacity=".7"/>
    <ellipse cx="32" cy="24" rx="5" ry="2.5" fill="#fff" opacity=".3" transform="rotate(-30 32 24)"/></svg>`,
  wax: `<svg viewBox="0 0 80 80"><defs><radialGradient id="sWax" cx=".36" cy=".3"><stop offset="0" stop-color="#e44a5c"/><stop offset=".55" stop-color="#9c1428"/><stop offset="1" stop-color="#560512"/></radialGradient></defs>
    <path d="M40 5c6 0 8 4 13 5s10-1 13 4-1 9 1 13 7 7 5 12-7 6-8 11 2 10-2 13-10 2-14 4-6 7-11 7-8-4-13-5-10 1-13-4 1-9-1-13-7-7-5-12 7-6 8-11-2-10 2-13 10-2 14-4 6-7 11-7z" fill="url(#sWax)"/>
    <circle cx="40" cy="40" r="22" fill="none" stroke="#560512" stroke-width="2" opacity=".55"/><circle cx="40" cy="40" r="25" fill="none" stroke="#f08a96" stroke-width=".6" opacity=".4"/>
    <path d="M40 52c-10-7-15-12-15-18 0-5 4-8 8-8 3 0 5 2 7 4 2-2 4-4 7-4 4 0 8 3 8 8 0 6-5 11-15 18z" fill="#7a0c1e" stroke="#f5a0aa" stroke-width="1" stroke-opacity=".55"/>
    <ellipse cx="29" cy="22" rx="9" ry="4" fill="#fff" opacity=".2" transform="rotate(-32 29 22)"/></svg>`,
  letter: `<svg viewBox="0 0 92 66"><rect x="4" y="6" width="84" height="54" rx="3" fill="#f8ead6" stroke="#b8936a"/><path d="M4 58l32-25M88 58L56 33" stroke="#d6b994" fill="none"/>
    <path d="M5 8l41 31 41-31" fill="#efdcc0" stroke="#b8936a" stroke-width="1.4"/><path d="M46 46c-5-3.5-8-6-8-9 0-2.5 2-4 4-4 1.6 0 2.8 1 4 2 1.2-1 2.4-2 4-2 2 0 4 1.5 4 4 0 3-3 5.5-8 9z" fill="#b3162f"/>
    <path d="M14 18c8 0 12 4 14 8" stroke="#c9a77a" fill="none" stroke-width=".8"/></svg>`,
  hearts: `<svg viewBox="0 0 60 50"><g fill="#c41f42"><path d="M18 30c-7-5-11-8-11-13 0-3.5 2.6-6 5.6-6 2.2 0 3.8 1.4 5.4 3 1.6-1.6 3.2-3 5.4-3 3 0 5.6 2.5 5.6 6 0 5-4 8-11 13z"/>
    <path d="M44 22c-4-3-6-5-6-7.5 0-2 1.5-3.5 3.2-3.5 1.3 0 2.2.8 2.8 1.7.6-.9 1.5-1.7 2.8-1.7 1.7 0 3.2 1.5 3.2 3.5 0 2.5-2 4.5-6 7.5z" opacity=".75"/>
    <path d="M40 44c-3-2-4.5-3.5-4.5-5.5 0-1.5 1-2.5 2.3-2.5 1 0 1.6.6 2.2 1.2.6-.6 1.2-1.2 2.2-1.2 1.3 0 2.3 1 2.3 2.5 0 2-1.5 3.5-4.5 5.5z" opacity=".55"/></g></svg>`,

  stamp: `<svg viewBox="0 0 150 60"><defs><filter id="sRough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
    <mask id="sWorn"><rect width="150" height="60" fill="#fff"/><g fill="#000" opacity=".55"><circle cx="30" cy="20" r="3"/><circle cx="96" cy="44" r="4"/><circle cx="120" cy="14" r="2"/><circle cx="62" cy="50" r="2.4"/></g></mask></defs>
    <g filter="url(#sRough)" mask="url(#sWorn)" fill="none" stroke="#a3221c"><rect x="4" y="4" width="142" height="52" rx="5" stroke-width="3.2"/><rect x="10" y="10" width="130" height="40" rx="3" stroke-width="1.3"/>
    <text x="75" y="39" text-anchor="middle" fill="#a3221c" stroke="none" font-family="'Special Elite',monospace" font-size="25" letter-spacing="5">MAXFIY</text></g></svg>`,
  clip: `<svg viewBox="0 0 30 92"><defs><linearGradient id="sClip" x1="0" x2="1"><stop offset="0" stop-color="#5f656c"/><stop offset=".5" stop-color="#f1f4f6"/><stop offset="1" stop-color="#7a8087"/></linearGradient></defs>
    <path d="M10 82V18a8 8 0 0 1 16 0v58a12 12 0 0 1-24 0V24" fill="none" stroke="url(#sClip)" stroke-width="3.2" stroke-linecap="round"/></svg>`,
  coffee: `<svg viewBox="0 0 120 120"><g fill="none" stroke="#6b3f1a"><circle cx="60" cy="60" r="46" stroke-width="6" opacity=".2" stroke-dasharray="170 9 46 6 60 5"/>
    <circle cx="60" cy="60" r="41" stroke-width="1.4" opacity=".14"/></g><circle cx="100" cy="28" r="4" fill="#6b3f1a" opacity=".16"/><circle cx="108" cy="40" r="2" fill="#6b3f1a" opacity=".14"/></svg>`,
  lens: `<svg viewBox="0 0 92 92"><defs><radialGradient id="sGlass" cx=".35" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".5" stop-color="#d4e6ec" stop-opacity=".28"/><stop offset="1" stop-color="#7aa" stop-opacity=".18"/></radialGradient>
    <linearGradient id="sBrass" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#7a5a2a"/><stop offset=".45" stop-color="#f0d48a"/><stop offset="1" stop-color="#5e4016"/></linearGradient></defs>
    <path d="M53 53l27 27" stroke="#2a1a0c" stroke-width="10" stroke-linecap="round"/><path d="M53 53l27 27" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/><path d="M50 50l6 6" stroke="url(#sBrass)" stroke-width="9"/>
    <circle cx="34" cy="34" r="25" fill="url(#sGlass)" stroke="url(#sBrass)" stroke-width="6"/><path d="M19 27a17 17 0 0 1 13-11" stroke="#fff" stroke-width="2.6" fill="none" opacity=".75" stroke-linecap="round"/></svg>`,
  photo: `<svg viewBox="0 0 80 92"><rect x="3" y="3" width="74" height="86" fill="#f4f0e6"/><rect x="9" y="9" width="62" height="58" fill="#3b3a36"/>
    <path d="M9 67V50c10-6 18-4 26 0s18 2 36-6v23z" fill="#25241f"/><circle cx="40" cy="31" r="9" fill="#5a5850"/><path d="M26 67c2-12 8-18 14-18s12 6 14 18z" fill="#5a5850"/>
    <path d="M31 25c2-5 16-5 18 0l3 1H28z" fill="#2a2925"/><text x="40" y="83" text-anchor="middle" font-family="'Special Elite',monospace" font-size="9" fill="#3b3a36">GUMONDOR?</text></svg>`,

  moon: `<svg viewBox="0 0 80 80"><defs><radialGradient id="sMoon" cx=".3" cy=".3"><stop offset="0" stop-color="#fff8d8"/><stop offset=".6" stop-color="#f2c95c"/><stop offset="1" stop-color="#a8721a"/></radialGradient></defs>
    <path d="M52 6a33 33 0 1 0 23 54A27 27 0 1 1 52 6z" fill="url(#sMoon)"/><circle cx="28" cy="40" r="3.4" fill="#c99a3a" opacity=".5"/><circle cx="36" cy="57" r="2.2" fill="#c99a3a" opacity=".5"/><circle cx="24" cy="26" r="1.6" fill="#c99a3a" opacity=".45"/></svg>`,
  potion: `<svg viewBox="0 0 64 92"><defs><linearGradient id="sPot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3a0ff"/><stop offset="1" stop-color="#3f1580"/></linearGradient></defs>
    <path d="M25 3h14v9H25z" fill="#8a5a2a"/><path d="M24 12h16" stroke="#c9a56a" stroke-width="3"/><path d="M27 14h10v13c12 5 20 16 20 30 0 18-12 31-25 31S7 75 7 57c0-14 8-25 20-30z" fill="rgba(235,242,255,.4)" stroke="#c9a56a" stroke-width="2"/>
    <path d="M10 57c8-4 16 4 22 0s14-4 22 0c0 16-10 27-22 27S10 73 10 57z" fill="url(#sPot)"/><circle cx="24" cy="66" r="2.6" fill="#fff" opacity=".65"/><circle cx="36" cy="72" r="1.6" fill="#fff" opacity=".6"/><circle cx="31" cy="62" r="1" fill="#fff" opacity=".7"/>
    <path d="M16 45c2-6 6-10 10-12" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/><rect x="18" y="38" width="28" height="12" rx="2" fill="#f3e3bf" stroke="#9a7a3a" stroke-width=".8"/><path d="M22 44h20" stroke="#7a5a2a" stroke-width=".8"/></svg>`,
  sparks: `<svg viewBox="0 0 70 60"><g fill="#e7b94a"><path d="M20 4l3 13 13 3-13 3-3 13-3-13-13-3 13-3z"/><path d="M52 30l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" opacity=".8"/><path d="M44 6l1.2 4 4 1.2-4 1.2-1.2 4-1.2-4-4-1.2 4-1.2z" opacity=".7"/></g></svg>`,
  owlfeather: `<svg viewBox="0 0 40 110"><defs><linearGradient id="sFeat" x1="0" x2="1"><stop offset="0" stop-color="#e9dcc0"/><stop offset="1" stop-color="#9c8457"/></linearGradient></defs>
    <path d="M20 106C18 80 6 60 8 36 10 18 18 6 22 2c6 10 12 26 10 46-2 22-10 36-12 58z" fill="url(#sFeat)" stroke="#6a5530" stroke-width=".8"/><path d="M20 106C21 70 21 36 22 4" stroke="#6a5530" fill="none"/>
    <path d="M21 30l-9-6M21 40l-11-6M21 50l-11-5M21 60l-10-4M22 30l8-7M22 42l9-6M21 54l9-5" stroke="#7a6438" stroke-width=".7" fill="none"/></svg>`,

  compass: `<svg viewBox="0 0 90 90"><defs><radialGradient id="sCmp" cx=".4" cy=".35"><stop offset="0" stop-color="#fbeac4"/><stop offset="1" stop-color="#d9b77a"/></radialGradient><linearGradient id="sBr2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d48a"/><stop offset=".5" stop-color="#9a6a24"/><stop offset="1" stop-color="#e8c06a"/></linearGradient></defs>
    <circle cx="45" cy="45" r="41" fill="url(#sCmp)" stroke="url(#sBr2)" stroke-width="5"/><circle cx="45" cy="45" r="33" fill="none" stroke="#8a6a3a" stroke-width=".8" stroke-dasharray="1 3"/>
    <path d="M45 12l6 33-6 33-6-33z" fill="#3a210a"/><path d="M45 12l6 33h-12z" fill="#a3221c"/><path d="M12 45l33-5 33 5-33 5z" fill="#6a4a24" opacity=".7"/><circle cx="45" cy="45" r="3.4" fill="url(#sBr2)"/>
    <text x="45" y="11" text-anchor="middle" font-family="Cinzel,serif" font-size="8" fill="#3a210a" dy="-1">N</text></svg>`,
  ship: `<svg viewBox="0 0 96 84"><path d="M12 58h72l-11 15H23z" fill="#6b3f1a" stroke="#3a1f0a"/><path d="M18 62h60" stroke="#a87a42" stroke-width=".8"/><path d="M48 8v50" stroke="#3a1f0a" stroke-width="2.2"/>
    <path d="M50 12c15 6 21 21 19 40H50z" fill="#f6e8c6" stroke="#8a6a3a"/><path d="M46 18c-11 6-17 19-15 34h15z" fill="#efdcb2" stroke="#8a6a3a"/><path d="M48 8l13 4-13 4z" fill="#a3221c"/>
    <path d="M4 78c8-4 14 4 22 0s14-4 22 0 14 4 22 0 14-4 22 0" stroke="#2a5a7a" stroke-width="2.2" fill="none"/></svg>`,
  xmark: `<svg viewBox="0 0 130 70"><path d="M6 60C26 30 46 64 66 40S98 20 108 30" fill="none" stroke="#7a2a12" stroke-width="2" stroke-dasharray="5 5" stroke-linecap="round"/>
    <path d="M106 22l16 16M122 22l-16 16" stroke="#b3221a" stroke-width="5" stroke-linecap="round"/><circle cx="6" cy="60" r="3.4" fill="#7a2a12"/></svg>`,
  palm: `<svg viewBox="0 0 70 90"><path d="M36 86c2-22 0-42-4-58" stroke="#6b4423" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M33 40c3 0 5 1 7 0M34 54c3 0 5 1 7 0M35 68c3 0 5 1 7 0" stroke="#3a2412" stroke-width="1"/>
    <g fill="#4e7a2c"><path d="M32 28C22 14 8 16 2 24c10-4 20-2 30 4z"/><path d="M32 28C40 12 56 10 66 18c-12-2-24 2-34 10z"/><path d="M32 28c-12 2-20 12-20 24 6-10 12-16 20-24z"/><path d="M32 28c12 0 22 8 24 20-6-8-14-14-24-20z"/><path d="M32 28c-2-10 2-20 10-24-4 8-6 16-10 24z"/></g>
    <path d="M4 88c20-6 42-6 62 0" stroke="#c9a56a" stroke-width="3" fill="none"/></svg>`,

  flake: `<svg viewBox="0 0 80 80"><defs><linearGradient id="sIce" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#b8d8f5"/><stop offset="1" stop-color="#5f8fc4"/></linearGradient></defs>
    <g stroke="url(#sIce)" stroke-width="3" stroke-linecap="round" fill="none">${[0, 60, 120, 180, 240, 300].map(d => `<g transform="rotate(${d} 40 40)"><path d="M40 40V8M40 18l-7-7M40 18l7-7M40 28l-9-6M40 28l9-6"/></g>`).join('')}</g>
    <circle cx="40" cy="40" r="5" fill="#fff" stroke="#8fb4dc"/></svg>`,
  pine: `<svg viewBox="0 0 110 74"><path d="M6 64C30 50 62 36 104 10" stroke="#5a3a1a" stroke-width="2.6" fill="none"/>
    <g stroke="#2f5d3a" stroke-width="1.8" stroke-linecap="round">${Array.from({ length: 16 }, (_, i) => { const t = i / 15, x = 10 + t * 90, y = 62 - t * 50 - Math.sin(t * 3) * 4; return `<path d="M${x} ${y}l${-4 + t * 2} -11M${x} ${y}l9 -6M${x} ${y}l${2 + t} 11"/>`; }).join('')}</g>
    <g><circle cx="44" cy="48" r="5" fill="#c2182e"/><circle cx="52" cy="53" r="4.4" fill="#a8142a"/><circle cx="50" cy="44" r="4" fill="#d22238"/><circle cx="42.5" cy="46.5" r="1.4" fill="#fff" opacity=".7"/><circle cx="48.5" cy="42.5" r="1.1" fill="#fff" opacity=".7"/></g></svg>`,
  mitten: `<svg viewBox="0 0 70 84"><path d="M18 76V40c0-16 6-30 20-30s20 10 20 24v42z" fill="#b3263a"/><path d="M18 46c-8-2-14 4-14 10s6 10 14 8" fill="#b3263a"/>
    <rect x="15" y="66" width="46" height="14" rx="3" fill="#f6efe4"/><g fill="#f6efe4">${[0, 1, 2, 3].map(i => `<path d="M${26 + i * 7} 30l2 4-2 4-2-4z"/>`).join('')}</g><path d="M22 52h34M22 58h34" stroke="#f6efe4" stroke-width="1.6" stroke-dasharray="3 3"/></svg>`,

  planet: `<svg viewBox="0 0 100 80"><defs><radialGradient id="sPl" cx=".35" cy=".3"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".6" stop-color="#d0742a"/><stop offset="1" stop-color="#5a2410"/></radialGradient></defs>
    <path d="M8 52c10-8 30-16 52-20s38-4 34 4" fill="none" stroke="#e8d4a8" stroke-width="3" opacity=".75"/><circle cx="50" cy="40" r="24" fill="url(#sPl)"/>
    <path d="M30 32c12-4 28-4 40 2M28 42c14 3 30 3 44-1M34 51c10 2 22 2 32-1" stroke="#7a3412" stroke-width="2" fill="none" opacity=".5"/>
    <path d="M6 54c8-3 26-8 48-12s38-6 40-2c-4 6-26 12-48 15s-38 4-40-1z" fill="none" stroke="#f3e2bc" stroke-width="2.4"/></svg>`,
  rocket: `<svg viewBox="0 0 60 96"><defs><linearGradient id="sRk" x1="0" x2="1"><stop offset="0" stop-color="#b9c4d6"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#8a96aa"/></linearGradient>
    <linearGradient id="sFl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ff9a2a"/><stop offset="1" stop-color="#ff4a1a" stop-opacity="0"/></linearGradient></defs>
    <path class="flame" d="M22 70c0 10 4 18 8 24 4-6 8-14 8-24z" fill="url(#sFl)"/><path d="M30 4c12 10 16 28 14 48l-2 18H18l-2-18C14 32 18 14 30 4z" fill="url(#sRk)"/>
    <path d="M16 46L4 64l14-4zM44 46l12 18-14-4z" fill="#c2384a"/><circle cx="30" cy="34" r="7" fill="#2a4a7a" stroke="#c2384a" stroke-width="2.5"/><circle cx="28" cy="32" r="2" fill="#fff" opacity=".7"/><path d="M30 4c5 4 8 9 10 14H20c2-5 5-10 10-14z" fill="#c2384a"/></svg>`,
  constel: `<svg viewBox="0 0 110 70"><path d="M8 52L30 30 52 38 70 14 96 22 102 50" fill="none" stroke="#9fd0ff" stroke-width="1" opacity=".7" stroke-dasharray="3 3"/>
    <g fill="#fff">${[[8, 52, 2], [30, 30, 2.8], [52, 38, 2], [70, 14, 3.2], [96, 22, 2.2], [102, 50, 2.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="#9fd0ff" opacity=".18"/>`).join('')}</g></svg>`,

  candle: `<svg viewBox="0 0 60 110"><defs><linearGradient id="sWx" x1="0" x2="1"><stop offset="0" stop-color="#d8c7a0"/><stop offset=".45" stop-color="#fff6de"/><stop offset="1" stop-color="#bfa67a"/></linearGradient>
    <radialGradient id="sHalo"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".7"/><stop offset="1" stop-color="#ff9a2a" stop-opacity="0"/></radialGradient></defs>
    <circle class="halo" cx="30" cy="22" r="26" fill="url(#sHalo)"/><path class="flame" d="M30 8c-6 8-7 13-4 17 2 3 6 3 8 0 3-4 2-9-4-17z" fill="#ffd46a"/><path d="M30 16c-2 3-2 6-1 7h2c1-1 1-4-1-7z" fill="#fff"/>
    <path d="M30 26v6" stroke="#2a1a0a" stroke-width="1.4"/><path d="M18 32h24v58H18z" fill="url(#sWx)"/><path d="M18 32c4 0 4 8 7 8s2-8 6-8 4 12 7 12 2-12 4-12" fill="#fff6de"/>
    <path d="M6 92h48l-4 10H10z" fill="#6a4a24"/><path d="M8 92h44" stroke="#c9a56a" stroke-width="2"/></svg>`,
  key: `<svg viewBox="0 0 110 44"><defs><linearGradient id="sKey" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8c87a"/><stop offset=".5" stop-color="#8a6020"/><stop offset="1" stop-color="#c9a050"/></linearGradient></defs>
    <g fill="none" stroke="url(#sKey)" stroke-width="4"><circle cx="20" cy="22" r="13"/><circle cx="20" cy="22" r="5"/><path d="M33 22h68M88 22v12M98 22v9M78 22v7"/></g></svg>`,
  moth: `<svg viewBox="0 0 90 60"><g fill="#a88a5a" opacity=".9"><path d="M45 30C34 10 10 4 4 14c-4 8 8 18 22 18-10 6-14 16-8 20 8 4 20-6 27-20z"/><path d="M45 30C56 10 80 4 86 14c4 8-8 18-22 18 10 6 14 16 8 20-8 4-20-6-27-20z"/></g>
    <g fill="#c9a56a" opacity=".5"><circle cx="22" cy="18" r="4"/><circle cx="68" cy="18" r="4"/></g><path d="M45 16v30" stroke="#2a1a0a" stroke-width="4" stroke-linecap="round"/><path d="M44 16c-4-6-8-8-12-8M46 16c4-6 8-8 12-8" stroke="#2a1a0a" fill="none"/></svg>`,

  sun: `<svg viewBox="0 0 90 90"><g stroke="#ffb020" stroke-width="5" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30} 45 45)" d="M45 6v10"/>`).join('')}</g>
    <circle cx="45" cy="45" r="24" fill="#ffd23f" stroke="#f08a00" stroke-width="2.5"/><circle cx="37" cy="41" r="3" fill="#3a2a10"/><circle cx="53" cy="41" r="3" fill="#3a2a10"/>
    <path d="M34 50c4 8 18 8 22 0" stroke="#3a2a10" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="31" cy="50" r="3.4" fill="#ff7a6a" opacity=".6"/><circle cx="59" cy="50" r="3.4" fill="#ff7a6a" opacity=".6"/></svg>`,
  balloon: `<svg viewBox="0 0 60 110"><defs><radialGradient id="sBl" cx=".35" cy=".3"><stop offset="0" stop-color="#9ef0ff"/><stop offset=".6" stop-color="#2bb3d6"/><stop offset="1" stop-color="#0f6a8a"/></radialGradient></defs>
    <path d="M30 66c0 10-6 14-2 22s-4 12 0 20" stroke="#5a6680" stroke-width="1.2" fill="none"/><ellipse cx="30" cy="34" rx="24" ry="30" fill="url(#sBl)"/><path d="M27 63h6l-3 5z" fill="#0f6a8a"/>
    <ellipse cx="21" cy="22" rx="5" ry="9" fill="#fff" opacity=".45" transform="rotate(20 21 22)"/></svg>`,
  star5: `<svg viewBox="0 0 80 80"><path d="M40 4l10 24 26 2-20 17 6 26-22-14-22 14 6-26L4 30l26-2z" fill="#ff6aa2" stroke="#c23a74" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="33" cy="38" r="2.6" fill="#3a1a2a"/><circle cx="47" cy="38" r="2.6" fill="#3a1a2a"/><path d="M34 46c3 4 9 4 12 0" stroke="#3a1a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,
  hat: `<svg viewBox="0 0 70 80"><path d="M35 6L10 70h50z" fill="#7a4cff"/><path d="M28 24l14 0M22 40h26M16 56h38" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/>
    <circle cx="35" cy="6" r="6" fill="#ff6a3d"/><path d="M6 70h58" stroke="#ff6a3d" stroke-width="6" stroke-linecap="round"/></svg>`,
};

/* big faint drawing behind the text */
const STK_WM = {
  muhabbat: `<svg viewBox="0 0 200 180"><g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M100 170C40 122 8 92 8 52 8 26 28 8 54 8c20 0 36 12 46 30 10-18 26-30 46-30 26 0 46 18 46 44 0 40-32 70-92 118z"/>
    <path d="M100 150C54 112 26 86 26 55c0-18 14-30 30-30 18 0 32 12 44 34 12-22 26-34 44-34 16 0 30 12 30 30 0 31-28 57-74 95z" stroke-dasharray="2 5"/>
    <path d="M100 60c-6 18-26 30-46 28M100 60c6 18 26 30 46 28M100 60v78M78 104c8 2 16 8 22 18M122 104c-8 2-16 8-22 18"/><circle cx="100" cy="58" r="4"/></g></svg>`,
  detektiv: `<svg viewBox="0 0 160 200"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">${Array.from({ length: 13 }, (_, i) => { const r = 8 + i * 5.6; return `<path d="M${80 - r} ${112 + i * .6} a${r} ${r * 1.28} 0 1 1 ${2 * r} 0" stroke-dasharray="${40 + i * 9} ${5 + (i % 3) * 3}"/>`; }).join('')}
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${80 - 10 - i * 8} ${122 + i * 8} q${10 + i * 8} ${10 + i * 2} ${20 + i * 16} 0" />`).join('')}</g></svg>`,
  sehrli: `<svg viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="100" cy="100" r="92"/><circle cx="100" cy="100" r="84" stroke-dasharray="1 4"/><circle cx="100" cy="100" r="60"/>
    <path d="M100 8L180 146H20z"/><path d="M100 192L20 54h160z"/><circle cx="100" cy="100" r="22"/>${Array.from({ length: 24 }, (_, i) => `<path transform="rotate(${i * 15} 100 100)" d="M100 12v${i % 2 ? 4 : 8}"/>`).join('')}
    <path d="M110 88a14 14 0 1 1-9-12 11 11 0 1 0 9 12z"/></g></svg>`,
  sarguzasht: `<svg viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="100" cy="100" r="88"/><circle cx="100" cy="100" r="80" stroke-dasharray="2 4"/><circle cx="100" cy="100" r="40"/>
    <path d="M100 6l12 82 82 12-82 12-12 82-12-82-82-12 82-12z"/><path d="M100 30l7 63 63 7-63 7-7 63-7-63-63-7 63-7z" transform="rotate(45 100 100)"/>
    <text x="100" y="20" text-anchor="middle" font-size="14" fill="currentColor" stroke="none" font-family="Cinzel,serif">N</text></g></svg>`,
  qish: `<svg viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">${[0, 60, 120, 180, 240, 300].map(d => `<g transform="rotate(${d} 100 100)"><path d="M100 100V10M100 34l-16-16M100 34l16-16M100 58l-20-14M100 58l20-14M100 80l-12-8M100 80l12-8"/></g>`).join('')}<circle cx="100" cy="100" r="12"/></g></svg>`,
  kosmos: `<svg viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="1"><circle cx="100" cy="100" r="10"/><ellipse cx="100" cy="100" rx="40" ry="16"/><ellipse cx="100" cy="100" rx="66" ry="28" transform="rotate(-12 100 100)"/>
    <ellipse cx="100" cy="100" rx="94" ry="40" transform="rotate(8 100 100)" stroke-dasharray="3 5"/><circle cx="140" cy="100" r="3" fill="currentColor"/><circle cx="40" cy="112" r="4" fill="currentColor"/><circle cx="186" cy="114" r="5" fill="currentColor"/></g></svg>`,
  sirli: `<svg viewBox="0 0 160 220"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="80" cy="70" r="40"/><path d="M62 96l-14 104h64L98 96"/><circle cx="80" cy="70" r="52" stroke-dasharray="2 6"/></g></svg>`,
  kulgili: `<svg viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M100 100c0-8 12-8 12 0s-20 14-24 0 20-30 36-10-10 46-40 36-34-46 2-62 60 14 50 52"/></g></svg>`,
};

/* where each genre puts its stickers: [sticker, css position] */
const SKIN = {
  muhabbat:   { orn: '❦', st: [['rose', 'top:-18px;left:-14px;width:clamp(60px,15vw,92px);--rot:-18deg'], ['wax', 'bottom:-14px;right:-10px;width:clamp(56px,13vw,82px);--rot:12deg'],
               ['letter', 'top:-12px;right:-8px;width:clamp(58px,14vw,92px);--rot:9deg'], ['hearts', 'bottom:30px;left:-6px;width:clamp(36px,9vw,54px);--rot:-8deg']] },
  detektiv:   { orn: '✕', st: [['clip', 'top:-26px;left:34px;width:clamp(16px,4vw,24px);--rot:6deg'], ['stamp', 'bottom:58px;right:-16px;width:clamp(96px,24vw,150px);--rot:-14deg'],
               ['lens', 'bottom:-18px;left:-16px;width:clamp(60px,15vw,96px);--rot:-12deg'], ['coffee', 'top:150px;right:-34px;width:clamp(70px,18vw,120px);--rot:0deg'], ['photo', 'top:-16px;left:-18px;width:clamp(48px,12vw,74px);--rot:-10deg']] },
  sehrli:     { orn: '✦', st: [['moon', 'top:-18px;right:-12px;width:clamp(56px,14vw,86px);--rot:-8deg'], ['potion', 'bottom:-16px;left:-12px;width:clamp(44px,11vw,66px);--rot:-10deg'],
               ['sparks', 'top:-10px;left:-8px;width:clamp(48px,12vw,70px);--rot:0deg'], ['owlfeather', 'bottom:-10px;right:-6px;width:clamp(26px,7vw,40px);--rot:28deg']] },
  sarguzasht: { orn: '✠', st: [['compass', 'top:-18px;right:-14px;width:clamp(58px,15vw,90px);--rot:12deg'], ['ship', 'bottom:-16px;left:-14px;width:clamp(62px,15vw,96px);--rot:-6deg'],
               ['xmark', 'bottom:22px;right:6px;width:clamp(80px,20vw,130px);--rot:0deg'], ['palm', 'top:-14px;left:-10px;width:clamp(42px,10vw,62px);--rot:-8deg']] },
  qish:       { orn: '❄', st: [['flake', 'top:-16px;left:-14px;width:clamp(50px,12vw,76px);--rot:0deg'], ['pine', 'bottom:-14px;right:-14px;width:clamp(80px,20vw,120px);--rot:-6deg'],
               ['flake', 'top:30px;right:-12px;width:clamp(28px,7vw,40px);--rot:20deg'], ['mitten', 'bottom:-14px;left:-10px;width:clamp(40px,10vw,60px);--rot:-14deg']] },
  kosmos:     { orn: '✧', st: [['planet', 'top:-18px;right:-16px;width:clamp(70px,17vw,104px);--rot:-6deg'], ['rocket', 'bottom:-18px;left:-10px;width:clamp(36px,9vw,54px);--rot:24deg'],
               ['constel', 'bottom:20px;right:4px;width:clamp(76px,19vw,116px);--rot:0deg'], ['moon', 'top:-12px;left:-10px;width:clamp(34px,8vw,48px);--rot:20deg']] },
  sirli:      { orn: '☾', st: [['candle', 'top:-30px;right:-4px;width:clamp(36px,9vw,54px);--rot:0deg'], ['key', 'bottom:-10px;left:-12px;width:clamp(76px,18vw,110px);--rot:-16deg'],
               ['moth', 'top:-12px;left:-12px;width:clamp(52px,13vw,78px);--rot:-12deg'], ['candle', 'bottom:-24px;right:-4px;width:clamp(28px,7vw,40px);--rot:0deg']] },
  kulgili:    { orn: '★', st: [['sun', 'top:-20px;right:-16px;width:clamp(62px,15vw,92px);--rot:10deg'], ['balloon', 'bottom:-20px;left:-14px;width:clamp(36px,9vw,54px);--rot:-12deg'],
               ['star5', 'top:-14px;left:-14px;width:clamp(48px,12vw,70px);--rot:-16deg'], ['hat', 'bottom:-14px;right:-6px;width:clamp(40px,10vw,60px);--rot:16deg']] },
};

function skinDeco(gk) {
  const s = SKIN[gk]; if (!s) return '';
  return `<div class="sk-wm" aria-hidden="true">${STK_WM[gk] || ''}</div>
    <div class="sk-stk" aria-hidden="true">${s.st.map(([k, pos], i) => `<i class="stk stk-${k}" style="${pos};--i:${i}">${STK[k]}</i>`).join('')}</div>
    ${gk === 'detektiv' || gk === 'kulgili' ? '<i class="sk-tape t1"></i><i class="sk-tape t2"></i>' : ''}`;
}
