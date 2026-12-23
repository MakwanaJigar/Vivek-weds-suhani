/* All illustrations are drawn here as SVG, so the site needs no image files. */
(function () {
  const R = Math.round, rad = d => d * Math.PI / 180;
  let uid = 0;
  const svg = (w, h, body, attr = '') => `<svg viewBox="0 0 ${w} ${h}" ${attr} aria-hidden="true">${body}</svg>`;
  const grad = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const GOLD = [[0, '#c79a4b'], [.35, '#f3dfa3'], [.7, '#cfa657'], [1, '#e9cd88']];

  const leaf = (x, y, rot, s, fill = '#a3b98f', line = '#6f8f61') =>
    `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 0C6-11 22-13 34 0C22 9 7 9 0 0Z" fill="${fill}" stroke="${line}" stroke-width="1"/><path d="M2 0C12-3 22-3 31 0" fill="none" stroke="${line}" stroke-width=".8"/></g>`;
  const rose = (x, y, r, a = '#f3aebb', b = '#d97b92') => {
    let d = ''; for (let i = 1; i < 5; i++) { const q = r * i / 5; d += `<path d="M${-q} ${q * .15}A${q} ${q} 0 1 1 ${q * .7} ${q * .7}" transform="rotate(${i * 67})"/>`; }
    return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${a}"/><circle r="${r * .72}" fill="#fff" opacity=".22"/><g fill="none" stroke="${b}" stroke-width="${Math.max(.9, r * .09)}" stroke-linecap="round">${d}</g></g>`;
  };

  /* a sprig with paired leaves, used embossed on the doors and faintly in the paper */
  function sprig(x, y, rot, len, n, s, cls) {
    let g = `<path d="M0 0Q${len * .5} ${-len * .16} ${len} 0" fill="none" stroke-width="${2.4 * s}"/>`;
    for (let i = 1; i <= n; i++) {
      const t = i / (n + .6), px = len * t, py = -len * .32 * t * (1 - t), k = s * (1.12 - t * .35);
      for (const d of [-1, 1]) g += `<g transform="translate(${px + (d > 0 ? 5 * s : 0)} ${py}) rotate(${d * 52}) scale(${k})"><path d="M0 0C5-9 17-10 27 0C17 8 5 8 0 0Z"/><path d="M3 0H22" class="v"/></g>`;
    }
    g += `<g transform="translate(${len} 0) scale(${s * .9})"><path d="M0 0C5-8 16-8 25 0C16 7 5 7 0 0Z"/></g>`;
    return `<g class="${cls}" transform="translate(${x} ${y}) rotate(${rot})">${g}</g>`;
  }

  function door() { /* left leaf, 320 x 900; the right one is mirrored */
    const arch = (o, c) => { let d = `M${10 + o} 900V${230 + o}`; const p = [[62, 168], [118, 126], [184, 98], [250, 84], [320, 68]]; let x = 10 + o, y = 230 + o;
      for (const [a, b] of p) { const X = a, Y = b + o; d += `C${x} ${y - (y - Y) * .85} ${X - (X - x) * .55} ${Y - 26} ${X} ${Y}`; x = X; y = Y; } return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2"/>`; };
    const S = [[270, 262, -62, 128, 6, .95], [276, 262, 196, 88, 4, .8], [55, 470, -45, 170, 7, 1.15], [70, 505, -10, 165, 6, 1.05], [40, 720, -52, 190, 8, 1.2], [52, 745, -15, 190, 7, 1.1], [48, 862, -30, 185, 7, 1.15], [70, 893, -13, 170, 7, 1.05], [300, 880, 236, 120, 6, .85]];
    return svg(320, 900, `<defs><radialGradient id="dg" cx="1" cy=".62" r=".95"><stop offset="0" stop-color="#c2ceb4"/><stop offset=".5" stop-color="#b1bda1"/><stop offset="1" stop-color="#a9b599"/></radialGradient><filter id="emb" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="1.5" dy="3" stdDeviation="1.8" flood-color="#6f7f62" flood-opacity=".55"/></filter></defs>
      <rect width="320" height="900" fill="url(#dg)"/>${arch(0, '#eed7a4')}${arch(13, '#e2c1b4')}<g filter="url(#emb)">${S.map(a => sprig(...a, 'em')).join('')}</g>
      <path d="M312 70V900" stroke="#e8cfa0" stroke-width="2"/><rect x="316.500" width="3.500" height="900" fill="#cf9f74"/>`, 'preserveAspectRatio="xMaxYMid slice"');
  }
  function plaque() {
    const half = (k, o) => { const f = (x, y) => `${180 + k * (180 - x) * -1 + 0} ${y}`; return ''; };
    const P = o => { const L = 8 + o, T = 8 + o, B = 192 - o, w = 344 - 2 * o;
      const a = [[180, T], [150, T + 12], [110, T + 2], [66, T + 6], [44, T + 34]], d = [`M180 ${T}`, `C168 ${T + 13} 150 ${T + 12} 128 ${T + 8}`, `C92 ${T} 58 ${T + 8} 48 ${T + 36}`, `C24 ${T + 36} ${L + 2} ${T + 52} ${L + 10} ${T + 72}`, `C${L - 4} ${T + 82} ${L - 4} ${B - 82} ${L + 10} ${B - 72}`, `C${L + 2} ${B - 52} 24 ${B - 36} 48 ${B - 36}`, `C58 ${B - 8} 92 ${B} 128 ${B - 8}`, `C150 ${B - 12} 168 ${B - 13} 180 ${B}`];
      const r = [`C192 ${B - 13} 210 ${B - 12} 232 ${B - 8}`, `C268 ${B} 302 ${B - 8} 312 ${B - 36}`, `C336 ${B - 36} ${358 - L} ${B - 52} ${350 - L} ${B - 72}`, `C${364 - L} ${B - 82} ${364 - L} ${T + 82} ${350 - L} ${T + 72}`, `C${358 - L} ${T + 52} 336 ${T + 36} 312 ${T + 36}`, `C302 ${T + 8} 268 ${T} 232 ${T + 8}`, `C210 ${T + 12} 192 ${T + 13} 180 ${T}Z`];
      return d.concat(r).join(''); };
    const tw = y => `${sprig(172, y, 184, 72, 4, .36, 'tw')}<g transform="translate(360 0) scale(-1 1)">${sprig(172, y, 184, 72, 4, .36, 'tw')}</g>`;
    return svg(360, 200, `<defs><radialGradient id="pg"><stop offset="0" stop-color="#fff6f2"/><stop offset=".7" stop-color="#fbebe5"/><stop offset="1" stop-color="#f4dbd3"/></radialGradient></defs><path d="${P(0)}" fill="url(#pg)" stroke="#d9ac80" stroke-width="6"/><path d="${P(12)}" fill="none" stroke="#ecc5bb" stroke-width="1.6"/>${tw(36)}${tw(170)}`);
  }

  function valance() {
    const g = 'v' + (++uid); let s = '';
    for (let i = 0; i < 3; i++) { const x = i * 213.3; s += `<path d="M${x} 16Q${x + 106} 112 ${x + 213} 16Z" fill="url(#${g})" stroke="#e0c79c"/>` + [30, 52, 72].map(k => `<path d="M${x + k * .5} 16Q${x + 106} ${16 + k * 1.15} ${x + 213 - k * .5} 16" fill="none" stroke="${k === 52 ? '#fff9ec' : '#e3cda6'}" stroke-width="${k === 52 ? 4 : 1.5}"/>`).join('') +
      `<path d="M${x + 4} 20Q${x + 106} 118 ${x + 209} 20" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="0 9" stroke-linecap="round"/><path d="M${x + 4} 20Q${x + 106} 118 ${x + 209} 20" fill="none" stroke="#d9bf92" stroke-width="1" opacity=".6"/>`; }
    const tail = m => `<g ${m ? 'transform="translate(640 0) scale(-1 1)"' : ''}><path d="M0 14H46L34 172L20 156L0 184Z" fill="url(#${g})" stroke="#e0c79c"/><path d="M22 16V150" stroke="#fff9ec" stroke-width="4"/></g>`;
    return svg(640, 190, `<defs>${grad(g, [[0, '#ead6b1'], [.5, '#fbf1dc'], [1, '#ecdab8']])}</defs>${s}${tail(0)}${tail(1)}<rect width="640" height="17" fill="url(#${g})"/><rect y="15" width="640" height="3" fill="#cdae7a"/>`);
  }
  function drape() {
    const g = 'd' + (++uid), f = 'f' + uid, folds = [[.16, '#fffaf0', 5], [.32, '#e2c998', 3], [.5, '#fff8ea', 5], [.68, '#dfc592', 3], [.84, '#fff8ea', 4]];
    const line = (t, c, w) => `<path d="M${t * 190} 0C${t * 165 + 6} 180 ${t * 66 + 16} 330 ${t * 34 + 22} 430C${t * 52 + 14} 560 ${t * 106 + 6} 720 ${t * 134} 900" fill="none" stroke="${c}" stroke-width="${w}" opacity=".85"/>`;
    return svg(190, 900, `<defs>${grad(g, [[0, '#f0deb9'], [.4, '#fbf2df'], [1, '#ecd9b3']], 'x1="0" y1="0" x2="1" y2="0"')}${grad(f, GOLD, 'x1="0" y1="0" x2="1" y2="0"')}</defs>
      <path d="M0 0H190C165 180 96 330 58 430C72 560 118 720 134 900H0Z" fill="url(#${g})" stroke="#dcc494"/>${folds.map(a => line(...a)).join('')}
      <ellipse cx="36" cy="432" rx="38" ry="10" fill="url(#${f})" stroke="#b98f4a"/><path d="M36 442Q30 462 36 474" stroke="#c79a4b" stroke-width="3" fill="none"/><path d="M24 478Q36 468 48 478L54 530H18Z" fill="url(#${f})" stroke="#b98f4a"/><path d="M27 484L24 530M36 482V530M45 484L48 530" stroke="#b98f4a" stroke-width="1"/>`, 'preserveAspectRatio="xMinYMin slice"');
  }

  function fountain(x, y, s) {
    const g = 's' + (++uid), w = 'w' + uid;
    return `<defs>${grad(g, [[0, '#fbf6ec'], [1, '#e9dfcf']])}${grad(w, [[0, '#a9d3dd'], [1, '#cfe7ec']])}</defs><g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-165 0V26Q-150 52 0 58Q150 52 165 26V0Z" fill="url(#${g})" stroke="#d6cab6"/><ellipse rx="165" ry="25" fill="#f8f2e6" stroke="#d6cab6"/><ellipse rx="148" ry="19" cy="1" fill="url(#${w})"/>
      <path d="M-11-8L-9-62H9L11-8Z" fill="url(#${g})" stroke="#d6cab6"/><path d="M-72-76Q-50-52 0-50Q50-52 72-76Z" fill="url(#${g})" stroke="#d6cab6"/><ellipse cy="-76" rx="72" ry="11" fill="#f8f2e6" stroke="#d6cab6"/><ellipse cy="-76" rx="62" ry="7.500" fill="url(#${w})"/>
      <path d="M-6-82L-5-116H5L6-82Z" fill="url(#${g})" stroke="#d6cab6"/><path d="M-40-122Q-24-106 0-106Q24-106 40-122Z" fill="url(#${g})" stroke="#d6cab6"/><ellipse cy="-122" rx="40" ry="6.500" fill="#f8f2e6" stroke="#d6cab6"/>
      <path d="M-4-124V-152H4V-124Z" fill="#f4ecdd" stroke="#d6cab6"/><circle cy="-159" r="7" fill="#f4ecdd" stroke="#d6cab6"/>
      <g class="water" fill="none" stroke="#c0e0e8" stroke-width="1.800" stroke-linecap="round"><path d="M-3-165Q-48-196-62-82"/><path d="M3-165Q48-196 62-82"/><path d="M-62-82Q-104-92-116-6"/><path d="M62-82Q104-92 116-6"/><path d="M-30-120Q-42-112-46-82"/><path d="M30-120Q42-112 46-82"/></g></g>`;
  }
  function rail(y, w, x0 = 0) {
    let s = `<rect x="${x0}" y="${y}" width="${w}" height="12" fill="#f6efe2" stroke="#ddd0bb"/>`;
    for (let x = x0 + 4; x < x0 + w; x += 17) s += `<path d="M${x + 2} ${y + 12}Q${x - 2} ${y + 34} ${x + 5} ${y + 40}Q${x} ${y + 52} ${x + 2} ${y + 62}H${x + 11}Q${x + 13} ${y + 52} ${x + 8} ${y + 40}Q${x + 15} ${y + 34} ${x + 11} ${y + 12}Z" fill="#fbf6ec" stroke="#ddd0bb"/>`;
    return s + `<rect x="${x0}" y="${y + 62}" width="${w}" height="13" fill="#f3ebdc" stroke="#ddd0bb"/>`;
  }
  const ball = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#8fae78" stroke="#7d9d68"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .5}" fill="#b3cb9b" opacity=".75"/>`;

  function garden() { /* 640 x 420, foot of the hero */
    const side = m => `<g ${m ? 'transform="translate(640 0) scale(-1 1)"' : ''}>
      <g>${leaf(146, 84, -140, .9)}${leaf(164, 74, -62, .95)}${leaf(178, 98, -22, .95)}${leaf(178, 122, 10, .9)}<path d="M128 142Q132 122 124 108H176Q168 122 172 142Z" fill="#f6efe2" stroke="#ddd0bb"/>${rose(136, 102, 15)}${rose(154, 88, 13, '#f7cbd3')}${rose(166, 105, 14)}${rose(150, 112, 9, '#fff', '#e3a9b6')}</g>
      ${ball(196, 214, 24)}<rect x="96" y="152" width="112" height="12" fill="#f8f2e6" stroke="#ddd0bb" transform="translate(-6 0)"/><rect x="102" y="164" width="86" height="110" fill="#f6efe3" stroke="#ddd0bb"/><rect x="113" y="176" width="64" height="86" fill="none" stroke="#e0d4bf"/><circle cx="145" cy="219" r="10" fill="none" stroke="#ddd0bb" stroke-width="2"/><rect x="92" y="274" width="106" height="14" fill="#f3ebdc" stroke="#ddd0bb"/>
      ${ball(238, 238, 22)}${ball(74, 280, 30)}${leaf(40, 316, 150, 1.25)}${leaf(56, 352, 18, 1.35)}${leaf(20, 340, 40, 1.2)}</g>`;
    return svg(640, 440, `<defs>${grad('gf', [[0, '#f7f1e4'], [1, '#fbf8f1']])}</defs>${rail(178, 640)}<rect y="253" width="640" height="187" fill="url(#gf)"/>${fountain(320, 316, .92)}${side(0)}${side(1)}`);
  }
  function footer() {
    let pet = ''; const rnd = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(77);
    for (let i = 0; i < 70; i++) { const t = rnd(), y = 250 + t * 430, w = 60 + t * 250, x = 320 + (rnd() - .5) * 2 * w; pet += `<ellipse cx="${R(x)}" cy="${R(y)}" rx="${(4 + t * 7).toFixed(1)}" ry="${(2.4 + t * 3.6).toFixed(1)}" fill="${rnd() > .5 ? '#f2b6c1' : '#e79aaa'}" transform="rotate(${R(rnd() * 120 - 60)} ${R(x)} ${R(y)})" opacity=".85"/>`; }
    const side = m => `<g ${m ? 'transform="translate(640 0) scale(-1 1)"' : ''}><rect y="206" width="320" height="34" fill="none"/><path d="M0 200H200L0 420Z" fill="url(#lw)"/><path d="M196 200H222L26 470L0 440V420Z" fill="#f6ead8"/>${ball(140, 186, 42)}
      <g transform="translate(112 246)"><rect x="-17" width="34" height="48" rx="3" fill="#fff" opacity=".5" stroke="#fff"/><rect x="-10" y="18" width="20" height="26" fill="#fff6e2"/><path class="flick" d="M0 2Q8 12 0 18Q-8 12 0 2Z" fill="#f6b84a"/></g>
      ${rose(8, 350, 30, '#fbe3e6')}${rose(0, 398, 22)}${leaf(52, 344, -36, 1.8)}${leaf(66, 380, 14, 1.8)}${leaf(16, 408, 66, 1.9)}${leaf(4, 30 + 130, -34, 1.5)}${leaf(0, 620, 20, 1.8)}</g>`;
    return svg(640, 720, `<defs>${grad('lw', [[0, '#b0c794'], [1, '#8eac76']])}${grad('pt', [[0, '#f6e4cf'], [1, '#eec5a2']])}</defs>${rail(108, 640)}<path d="M0 420L200 200H440L640 420V720H0Z" fill="url(#pt)"/>${fountain(320, 190, .84)}${side(0)}${side(1)}${pet}`);
  }

  function lantern() {
    const g = 'l' + (++uid); let b = '';
    for (let i = 0; i < 7; i++) { const x = 14 + i * 9.300, h = 46 + (3 - Math.abs(3 - i)) * 12; b += `<path d="M${x} 262V${262 + h}" stroke="#ecd9cf" stroke-width="5" stroke-dasharray="0 6.500" stroke-linecap="round"/><circle cx="${x}" cy="${266 + h}" r="4" fill="#ee9fb0"/>`; }
    return svg(84, 380, `<defs>${grad(g, GOLD, 'x1="0" y1="0" x2="1" y2="0"')}</defs><path d="M42 0V226" stroke="#cda75f" stroke-width="4" stroke-dasharray="5 2"/>${b}<path d="M8 258Q10 226 42 224Q74 226 76 258Z" fill="url(#${g})" stroke="#b98f4a"/><path d="M8 258H76" stroke="#fff3cf" stroke-width="4" stroke-dasharray="0 6" stroke-linecap="round"/>${leaf(36, 226, 200, .9)}${leaf(48, 226, -20, .9)}${rose(42, 220, 10)}${rose(30, 226, 6.500, '#f9d6dc')}${rose(54, 226, 6.500, '#f9d6dc')}`);
  }
  const accent = () => svg(200, 90, `<circle cx="100" cy="10" r="6" fill="#dfc180" stroke="#b98f4a"/>${leaf(82, 52, 190, 1.5)}${leaf(118, 52, -14, 1.5)}${leaf(80, 62, 150, 1)}${leaf(120, 62, 30, 1)}<path d="M32 52H60M144 52H170" stroke="#fbeedd" stroke-width="8" stroke-dasharray="0 9.500" stroke-linecap="round" transform="translate(0 0)"/>${rose(100, 44, 30)}${rose(66, 54, 14, '#fbe3e6')}${rose(134, 54, 14, '#fbe3e6')}`);
  const divider = () => { const g = 'q' + (++uid); return svg(400, 50, `<defs>${grad(g, [[0, '#d9b98a00'], [1, '#d9b98a']], 'x1="0" y1="0" x2="1" y2="0"')}</defs><rect y="24" width="130" height="1.800" fill="url(#${g})"/><rect y="24" width="130" height="1.800" fill="url(#${g})" transform="translate(400 0) scale(-1 1)"/>${leaf(186, 25, 186, 1)}${leaf(214, 24, -20, 1)}${leaf(188, 34, 150, .8)}${leaf(212, 32, 24, .8)}${rose(200, 25, 14)}`); };
  const flourish = () => svg(240, 24, `<g fill="none" stroke="currentColor" stroke-width="1.200"><path d="M6 12H88M152 12H234"/><path d="M88 12Q98 1 110 9Q104 20 88 12ZM152 12Q142 1 130 9Q136 20 152 12Z"/></g><g fill="currentColor"><path d="M120 3L126 12L120 21L114 12Z"/><circle cx="4" cy="12" r="2.500"/><circle cx="236" cy="12" r="2.500"/></g>`);
  const butterfly = () => svg(60, 50, `<g class="wing l"><path d="M29 24C20 4 4 2 3 12C2 22 14 27 29 25Z" fill="#ee9db0" stroke="#c96b84"/><path d="M29 26C16 26 8 34 13 42C19 48 28 38 29 28Z" fill="#f6bfca" stroke="#c96b84"/></g><g class="wing r"><path d="M31 24C40 4 56 2 57 12C58 22 46 27 31 25Z" fill="#ee9db0" stroke="#c96b84"/><path d="M31 26C44 26 52 34 47 42C41 48 32 38 31 28Z" fill="#f6bfca" stroke="#c96b84"/></g><path d="M30 16V40M30 17L25 8M30 17L35 8" stroke="#7e5664" stroke-width="2" stroke-linecap="round"/>`);

  /* ---- event pictures, 260 x 180 ---- */
  const base = `<path d="M22 126Q36 118 60 122H200Q224 118 238 126Q250 142 242 162Q238 170 220 170H40Q22 170 18 162Q10 142 22 126Z" fill="#fdf0e6" stroke="#eccabd" stroke-width="2"/><path d="M34 162Q130 170 226 162" fill="none" stroke="#f3cdc4" stroke-width="3"/><path d="M34 176H228" stroke="#f0c3bd" stroke-width="6" stroke-dasharray="0 13" stroke-linecap="round"/>`;
  const mari = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f7b733"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="#f39a1f"/><circle cx="${x}" cy="${y}" r="${r * .25}" fill="#e2791a"/>`;
  const gd = () => { const g = 'e' + (++uid); return [g, `<defs>${grad(g, GOLD, 'x1="0" y1="0" x2="1" y2="0"')}${grad(g + 'p', [[0, '#eb9aab'], [.5, '#fbd3da'], [1, '#e78fa2']], 'x1="0" y1="0" x2="1" y2="0"')}</defs>`]; };
  const garl = (x1, y1, x2, y2, sag) => `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + sag} ${x2} ${y2}" fill="none" stroke="#f0a92c" stroke-width="5" stroke-dasharray="0 5.500" stroke-linecap="round"/>`;
  const pics = [
    () => { const [g, d] = gd(); const lf = [-78, -44, 0, 44, 78].map(a => `<g transform="translate(130 50) rotate(${a})"><path d="M0 8C-13-10-9-32 0-48C9-32 13-10 0 8Z" fill="#7fa665" stroke="#5a8148"/><path d="M0 4V-42" stroke="#5a8148"/></g>`).join('');
      return d + base + mari(58, 146) + mari(202, 146) + `${rose(82, 154, 7)}${rose(178, 154, 7)}` + lf + `<circle cx="130" cy="42" r="22" fill="#8f5f41" stroke="#6f4630"/><path d="M116 32Q124 24 134 24" stroke="#b98a66" stroke-width="3" fill="none"/><path d="M92 60H168L160 72H100Z" fill="url(#${g})" stroke="#a97e38"/><path d="M100 72Q78 92 84 118Q90 146 112 150H148Q170 146 176 118Q182 92 160 72Z" fill="url(#${g})" stroke="#a97e38"/><path d="M84 118Q130 134 176 118" fill="none" stroke="#d8452f" stroke-width="5"/><path d="M108 150H152L156 158H104Z" fill="url(#${g})" stroke="#a97e38"/><g fill="none" stroke="#cc2b22" stroke-width="3.400"><path d="M130 82V108M117 95H143M130 82H143M143 95V108M130 108H117M117 95V82"/></g>`; },
    () => { const [g, d] = gd(); return d + base + `<circle cx="130" cy="16" r="7" fill="url(#${g})" stroke="#a97e38"/><path d="M48 68Q78 26 130 24Q182 26 212 68Z" fill="#f2a5b3" stroke="#cf7f91" stroke-width="2"/><path d="M66 60Q94 36 130 34" fill="none" stroke="#fbd3da" stroke-width="5"/>` + [52, 92, 158, 198].map(x => `<rect x="${x - 6}" y="76" width="13" height="74" fill="url(#${g}p)" stroke="#cf7f91"/>`).join('') + `<rect x="38" y="66" width="184" height="12" fill="url(#${g})" stroke="#a97e38"/><path d="M38 78${Array.from({ length: 12 }, () => 'q7.600 9 15.300 0').join('')}" fill="#fbd3da" stroke="#e7a4b2"/>` + garl(64, 92, 196, 92, 26) + `<path d="M112 126H148L154 150H106Z" fill="url(#${g})" stroke="#a97e38"/><path class="flick" d="M130 100Q144 116 130 127Q116 116 130 100Z" fill="#f9a72b"/><path class="flick" d="M130 110Q136 119 130 125Q124 119 130 110Z" fill="#ffe08a"/>` + mari(34, 142) + mari(226, 142) + rose(76, 152, 8) + rose(184, 152, 8); },
    () => { const [g, d] = gd(); const bowl = (x, y, c) => `<ellipse cx="${x}" cy="${y}" rx="21" ry="10" fill="url(#${g})" stroke="#a97e38"/><ellipse cx="${x}" cy="${y - 2}" rx="16" ry="6.500" fill="${c}"/>`; return d + base + `<ellipse cx="130" cy="112" rx="98" ry="40" fill="url(#${g})" stroke="#a97e38" stroke-width="2"/><ellipse cx="130" cy="108" rx="86" ry="32" fill="#fbf0d2" stroke="#cfa657"/>` + bowl(74, 94, '#e98a3a') + bowl(112, 84, '#8fae5a') + bowl(152, 84, '#f3d27a') + bowl(188, 95, '#c9563f') + `<path d="M96 122Q108 98 124 122Z" fill="#fffdf6" stroke="#e3d3b0"/><circle cx="146" cy="116" r="12" fill="#eec07c" stroke="#c9944d"/><circle cx="156" cy="121" r="12" fill="#f3cd8d" stroke="#c9944d"/>` + [176, 186, 181].map((x, i) => `<circle cx="${x}" cy="${i === 2 ? 113 : 121}" r="6.500" fill="#f2a63a" stroke="#d2812a"/>`).join('') + `<g class="steam" fill="none" stroke="#d9c3b8" stroke-width="2.500" stroke-linecap="round"><path d="M112 70q-7-9 0-17t0-17"/><path d="M152 70q-7-9 0-17t0-17"/></g>` + mari(36, 150) + mari(224, 150); },
    () => { const [g, d] = gd(); const st = (a) => `<g transform="rotate(${a} 130 80)"><rect x="124.500" y="8" width="11" height="136" rx="5" fill="#ee9db0" stroke="#c96b84"/><path d="M130 14V140" stroke="#f7c44b" stroke-width="11" stroke-dasharray="6 13"/><circle cx="130" cy="8" r="7" fill="url(#${g})" stroke="#a97e38"/></g>`; return d + base + garl(30, 26, 230, 26, 40) + mari(30, 26) + mari(230, 26) + `<g class="stick a">${st(-38)}</g><g class="stick b">${st(38)}</g>` + `<path d="M92 118H168Q176 140 168 160H92Q84 140 92 118Z" fill="#e4684f" stroke="#b94735"/><path d="M92 118L112 160L130 118L148 160L168 118M92 160L112 118L130 160L148 118L168 160" fill="none" stroke="#f7d58a" stroke-width="1.800"/><ellipse cx="91" cy="139" rx="10" ry="21" fill="#f8e3c4" stroke="#b98f4a"/><ellipse cx="169" cy="139" rx="10" ry="21" fill="#f8e3c4" stroke="#b98f4a"/>` + rose(54, 148, 9) + rose(206, 148, 9); },
    () => { const [g, d] = gd(); return d + base + `<g class="car"><path d="M44 118Q46 98 72 94L94 66Q100 58 112 58H164Q176 58 184 68L202 94Q220 98 220 118V134H44Z" fill="#fbf5ea" stroke="#cbb48f" stroke-width="2"/><path d="M84 94L102 70Q104 67 110 67H130V94ZM138 67H162Q170 67 174 73L188 94H138Z" fill="#cfe5ea" stroke="#cbb48f"/><path d="M44 118H220" stroke="url(#${g})" stroke-width="3"/>` + garl(74, 94, 134, 62, 18) + garl(134, 62, 200, 94, 18) + `${rose(134, 60, 10)}${rose(120, 63, 6.500, '#fbe3e6')}${rose(148, 63, 6.500, '#fbe3e6')}${rose(50, 114, 7)}<circle cx="215" cy="112" r="5" fill="#f6c65b"/>` + [84, 180].map(x => `<circle cx="${x}" cy="136" r="18" fill="#6b625e"/><circle cx="${x}" cy="136" r="10" fill="#f3e6cf" stroke="#cda75f"/><path class="spoke" style="transform-origin:${x}px 136px" d="M${x - 9} 136H${x + 9}M${x} 127V145" stroke="#cda75f" stroke-width="2"/>`).join('') + `</g>` + mari(30, 150, 7) + mari(236, 150, 7); },
    () => { const [g, d] = gd(); return d + base + `<path d="M52 122Q52 32 130 14Q208 32 208 122" fill="#fdeeee" stroke="url(#${g})" stroke-width="6"/>` + garl(62, 60, 198, 60, -66) + rose(130, 16, 13) + leaf(118, 16, 190, .9) + leaf(142, 16, -10, .9) + mari(46, 144) + mari(214, 144); }
  ];

  /* paper pattern */
  const tile = svg(220, 280, `<g fill="#eeeae0" stroke="#ebe6da">${sprig(24, 90, -40, 66, 4, .4, '')}${sprig(134, 44, -8, 54, 3, .36, '')}${sprig(150, 210, -44, 66, 4, .4, '')}</g>`, 'xmlns="http://www.w3.org/2000/svg" width="220" height="280"');
  document.documentElement.style.setProperty('--paper', `url("data:image/svg+xml,${encodeURIComponent(tile)}")`);

  /* pointed-arch frame with a string of pearls, sized to whatever it holds */
  function frame(w, h, kind) {
    const cap = kind === 'rect' ? 0 : Math.min(w * .3, 150), foot = kind === 'point' ? Math.min(w * .17, 84) : 0;
    const p = d => { const a = d, b = w - d, m = w / 2, T = d * 1.25, B = h - d * (foot ? 1.2 : 1), r = Math.max(8, 26 - d), c = cap; let s;
      if (c) { const y = c + d * .5 + 6; s = `M${a} ${y}C${a} ${y - c * .42} ${a + w * .1} ${y - c * .56} ${w * .25} ${T + c * .37}C${w * .38} ${T + c * .26} ${w * .46} ${T + c * .13} ${m} ${T}C${w * .54} ${T + c * .13} ${w * .62} ${T + c * .26} ${w * .75} ${T + c * .37}C${b - w * .1} ${y - c * .56} ${b} ${y - c * .42} ${b} ${y}`; }
      else s = `M${a} ${a + r}Q${a} ${a} ${a + r} ${a}H${b - r}Q${b} ${a} ${b} ${a + r}`;
      if (foot) { const y = h - foot - d * .3 - 6; s += `V${y}C${b} ${y + foot * .5} ${b - w * .12} ${y + foot * .5} ${w * .74} ${B - foot * .36}C${w * .62} ${B - foot * .26} ${w * .55} ${B - foot * .16} ${m} ${B}C${w * .45} ${B - foot * .16} ${w * .38} ${B - foot * .26} ${w * .26} ${B - foot * .36}C${a + w * .12} ${y + foot * .5} ${a} ${y + foot * .5} ${a} ${y}Z`; }
      else s += `V${B - r}Q${b} ${B} ${b - r} ${B}H${a + r}Q${a} ${B} ${a} ${B - r}Z`;
      return s; };
    const g = 'fr' + (++uid), mid = p(8.5);
    return `<svg class="frame" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs>${grad(g, [[0, '#fff1ef'], [Math.min(.6, 260 / h), '#fffaf5'], [1, '#fffdf9']])}</defs><path d="${p(1)}" fill="#fdf3ee" stroke="#e6bfb5" stroke-width="1.600"/><g fill="none" stroke-linecap="round" stroke-dasharray="0 10.500"><path d="${mid}" stroke="#f0cfc6" stroke-width="7.600"/><path d="${mid}" stroke="#fdf0ea" stroke-width="5.800"/></g><path d="${p(16)}" fill="url(#${g})" stroke="#dcb988" stroke-width="1.300"/></svg>`;
  }
  const niche = () => { const g = 'n' + (++uid), p = d => `M${d} ${120 - d}V${40 + d * .4}C${d} ${24 + d * .5} ${18 + d * .4} ${20 + d * .8} ${26 + d * .2} ${15 + d}Q${33} ${11 + d} 35 ${5 + d * 1.2}Q37 ${11 + d} ${44 - d * .2} ${15 + d}C${52 - d * .4} ${20 + d * .8} ${70 - d} ${24 + d * .5} ${70 - d} ${40 + d * .4}V${120 - d}Z`;
    return svg(70, 122, `<defs>${grad(g, GOLD, 'x1="0" y1="0" x2="1" y2="1"')}</defs><circle cx="35" cy="4" r="2.600" fill="#dcb75f"/><path d="${p(1)}" fill="url(#${g})"/><path d="${p(4.5)}" fill="none" stroke="#9dbb8c" stroke-width="4"/><path d="${p(4.5)}" fill="none" stroke="#f3f7ea" stroke-width="1.800" stroke-dasharray="0 4.500" stroke-linecap="round"/><path d="${p(8)}" fill="#fffaf5" stroke="#cfa657" stroke-width=".8"/>`); };
  const HEART = 'M150 262C70 206 8 152 8 88C8 38 46 8 84 8C116 8 138 26 150 54C162 26 184 8 216 8C254 8 292 38 292 88C292 152 230 206 150 262Z';
  const heart = () => svg(300, 270, `<defs>${grad('hg', GOLD, 'x1="0" y1="0" x2="1" y2="1"')}</defs><path d="${HEART}" fill="none" stroke="url(#hg)" stroke-width="7"/><path d="${HEART}" fill="none" stroke="#dcb988" stroke-width="1" transform="translate(-4.500 -4) scale(1.03)"/>`);

  window.SCENE = { door, plaque, valance, drape, garden, footer, lantern, accent, divider, flourish, butterfly, pics, frame, niche, heart, HEART };
})();
