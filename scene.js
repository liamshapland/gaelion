// Gaelion background: a walk across campus. Every point is one meter.
// The route runs from the JDUC past campus landmarks to Lake Ontario at 700 m,
// which is where a perfect dive (7 x 100) ends up.
// All artwork is drawn here as simple original SVG shapes.

const Scene = (() => {
  const U_PER_M = 9;          // world units per meter
  const START = 260;          // world x of 0 m
  const MAX_M = 700;
  const LAKE_M = 640;         // where the shoreline starts
  const WORLD_W = START + MAX_M * U_PER_M + 1400;
  const VB_H = 400;           // viewBox height of every layer
  const PATH_Y = 330;         // top of the walking path
  const FEET_Y = 346;

  const STONE = '#d9cfbb', STONE_D = '#b9ad95', STONE_L = '#e8e0cf';
  const COPPER = '#6f9e8c', COPPER_D = '#527d6d', SLATE = '#5a6170';
  const GLASS = '#9cc3dd', GLASS_D = '#6d98b6', NAVY = '#002452', GOLD = '#fabd0f';

  const LANDMARKS = [
    { m: 0, name: 'JDUC', draw: (x) => building(x, 200, 150, { roof: 'gable', windows: 'arch', towers: 1 }) },
    { m: 75, name: 'Mitchell Hall', draw: (x) => modern(x, 230, 170, { stoneBase: true }) },
    { m: 150, name: 'Stauffer Library', draw: (x) => modern(x, 260, 150, { stoneBase: true, wide: true }) },
    { m: 235, name: 'Grant Hall', draw: (x) => grantHall(x) },
    { m: 315, name: 'Douglas Library', draw: (x) => building(x, 230, 160, { roof: 'gable', windows: 'arch', turrets: true }) },
    { m: 395, name: 'Ontario Hall', draw: (x) => building(x, 190, 140, { roof: 'mansard', windows: 'grid' }) },
    { m: 470, name: 'Beamish-Munro Hall (ILC)', draw: (x) => modern(x, 220, 130, { greenRoof: true }) },
    { m: 545, name: 'Summerhill', draw: (x) => building(x, 180, 120, { roof: 'hip', windows: 'grid', porch: true }) },
    { m: 605, name: 'Murney Tower', draw: (x) => martello(x) },
    { m: 700, name: 'Lake Ontario', draw: (x) => finish(x) },
  ];

  let els = null, k = 1, current = 0, walkTimer = null;

  // ---------- SVG helpers ----------
  const r = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  const poly = (pts, fill, extra = '') => `<polygon points="${pts}" fill="${fill}" ${extra}/>`;
  const wx = (m) => START + m * U_PER_M;

  function stoneCourses(x, y, w, h) {
    let s = '';
    for (let yy = y + 14; yy < y + h; yy += 14) s += `<line x1="${x}" y1="${yy}" x2="${x + w}" y2="${yy}" stroke="${STONE_D}" stroke-width="0.8" opacity="0.55"/>`;
    return s;
  }
  function windowsRow(x, y, w, count, kind, wh = 22) {
    let s = '';
    const gap = w / count;
    for (let i = 0; i < count; i++) {
      const cx = x + gap * i + gap / 2 - 6;
      if (kind === 'arch') s += `<path d="M${cx} ${y + wh} v-${wh - 6} a6 6 0 0 1 12 0 v${wh - 6} z" fill="${SLATE}"/>`;
      else s += r(cx, y, 12, wh, SLATE) + `<line x1="${cx + 6}" y1="${y}" x2="${cx + 6}" y2="${y + wh}" stroke="${STONE_L}" stroke-width="1"/>`;
    }
    return s;
  }
  function building(cx, w, h, o) {
    const x = cx - w / 2, y = PATH_Y - 8 - h;
    let s = r(x, y, w, h, STONE) + stoneCourses(x, y, w, h);
    const rows = Math.floor((h - 30) / 38);
    for (let i = 0; i < rows; i++) s += windowsRow(x + 8, y + 16 + i * 38, w - 16, Math.max(3, Math.round(w / 34)), o.windows);
    s += `<path d="M${cx - 14} ${PATH_Y - 8} v-26 a14 14 0 0 1 28 0 v26 z" fill="${NAVY}"/>`; // door
    if (o.roof === 'gable') s += poly(`${x - 6},${y} ${cx},${y - 44} ${x + w + 6},${y}`, COPPER, `stroke="${COPPER_D}" stroke-width="2"`);
    if (o.roof === 'mansard') s += poly(`${x - 4},${y} ${x + 16},${y - 30} ${x + w - 16},${y - 30} ${x + w + 4},${y}`, SLATE) + windowsRow(x + 24, y - 24, w - 48, 4, 'arch', 16);
    if (o.roof === 'hip') s += poly(`${x - 8},${y} ${x + 30},${y - 34} ${x + w - 30},${y - 34} ${x + w + 8},${y}`, SLATE);
    if (o.porch) s += r(cx - 40, PATH_Y - 44, 80, 6, STONE_L) + [-34, -12, 10, 32].map((d) => r(cx + d, PATH_Y - 38, 4, 30, STONE_L)).join('');
    if (o.towers) {
      const tw = 40, tx = cx - tw / 2, ty = y - 70;
      s += r(tx, ty, tw, 72, STONE) + stoneCourses(tx, ty, tw, 72) + windowsRow(tx, ty + 16, tw, 1, 'arch') + poly(`${tx - 4},${ty} ${cx},${ty - 30} ${tx + tw + 4},${ty}`, COPPER);
    }
    if (o.turrets) {
      for (const tx of [x - 10, x + w - 18]) {
        s += r(tx, y - 40, 28, h + 40, STONE_L) + stoneCourses(tx, y - 40, 28, h + 40) + poly(`${tx - 4},${y - 40} ${tx + 14},${y - 86} ${tx + 32},${y - 40}`, SLATE);
      }
    }
    return s;
  }
  function modern(cx, w, h, o) {
    const x = cx - w / 2, y = PATH_Y - 8 - h;
    let s = '';
    const baseH = o.stoneBase ? 46 : 0;
    s += r(x, y, w, h - baseH, GLASS) + `<rect x="${x}" y="${y}" width="${w}" height="${h - baseH}" fill="url(#glassShine)"/>`;
    for (let gx = x; gx <= x + w; gx += 22) s += `<line x1="${gx}" y1="${y}" x2="${gx}" y2="${y + h - baseH}" stroke="${GLASS_D}" stroke-width="2"/>`;
    for (let gy = y; gy <= y + h - baseH; gy += 26) s += `<line x1="${x}" y1="${gy}" x2="${x + w}" y2="${gy}" stroke="${GLASS_D}" stroke-width="1.5"/>`;
    if (o.stoneBase) s += r(x - 6, y + h - baseH, w + 12, baseH, STONE) + stoneCourses(x - 6, y + h - baseH, w + 12, baseH) + r(cx - 22, PATH_Y - 40, 44, 32, NAVY);
    else s += r(cx - 18, PATH_Y - 38, 36, 30, NAVY);
    s += r(x - 8, y - 8, w + 16, 9, o.greenRoof ? '#5f9a4a' : '#7c8796');
    if (o.greenRoof) for (let gx = x; gx < x + w; gx += 18) s += `<circle cx="${gx + 9}" cy="${y - 10}" r="7" fill="#6fae55"/>`;
    return s;
  }
  function grantHall(cx) {
    let s = building(cx, 220, 120, { roof: 'gable', windows: 'arch' });
    const tw = 54, tx = cx - tw / 2, ty = PATH_Y - 8 - 120 - 150;
    s += r(tx, ty, tw, 152, STONE) + stoneCourses(tx, ty, tw, 152);
    s += `<circle cx="${cx}" cy="${ty + 34}" r="17" fill="#f4efe2" stroke="${SLATE}" stroke-width="3"/>`;
    s += `<line class="hand" x1="${cx}" y1="${ty + 34}" x2="${cx}" y2="${ty + 22}" stroke="${SLATE}" stroke-width="2.5"/><line x1="${cx}" y1="${ty + 34}" x2="${cx + 9}" y2="${ty + 34}" stroke="${SLATE}" stroke-width="2.5"/>`;
    s += windowsRow(tx, ty + 66, tw, 2, 'arch', 26);
    s += poly(`${tx - 8},${ty} ${tx + 6},${ty - 16} ${tx + tw - 6},${ty - 16} ${tx + tw + 8},${ty}`, STONE_L);
    s += poly(`${tx + 4},${ty - 16} ${cx},${ty - 70} ${tx + tw - 4},${ty - 16}`, COPPER, `stroke="${COPPER_D}" stroke-width="2"`);
    s += `<line x1="${cx}" y1="${ty - 70}" x2="${cx}" y2="${ty - 90}" stroke="${SLATE}" stroke-width="2"/>`;
    return s;
  }
  function martello(cx) {
    const w = 110, h = 120, x = cx - w / 2, y = PATH_Y - 8 - h;
    let s = `<path d="M${x} ${y + h} L${x + 6} ${y} L${x + w - 6} ${y} L${x + w} ${y + h} Z" fill="${STONE_D}"/>` + stoneCourses(x + 4, y, w - 8, h);
    s += r(x - 2, y - 14, w + 4, 16, STONE);
    for (let i = 0; i < 6; i++) s += r(x + 4 + i * 18, y - 24, 10, 12, STONE);
    s += poly(`${cx - 16},${y - 14} ${cx},${y - 44} ${cx + 16},${y - 14}`, SLATE);
    s += r(cx - 8, y + 40, 16, 22, SLATE) + r(cx - 12, PATH_Y - 38, 24, 30, NAVY);
    return s;
  }
  function finish(cx) {
    let s = r(cx - 70, PATH_Y - 2, 160, 10, '#8b6a45') + [0, 40, 80, 120].map((d) => r(cx - 66 + d, PATH_Y + 8, 6, 34, '#6d5236')).join('');
    s += `<line x1="${cx + 70}" y1="${PATH_Y}" x2="${cx + 70}" y2="${PATH_Y - 120}" stroke="#eee" stroke-width="4"/>`;
    s += `<path class="flag" d="M${cx + 72} ${PATH_Y - 120} q30 8 54 0 v34 q-24 8 -54 0 z" fill="${GOLD}"/>`;
    s += `<rect x="${cx + 72}" y="${PATH_Y - 109}" width="54" height="10" fill="#b90e31"/><rect x="${cx + 72}" y="${PATH_Y - 99}" width="54" height="6" fill="${NAVY}"/>`;
    return s;
  }
  function tree(x, s = 1) {
    return `<g transform="translate(${x} ${PATH_Y - 6}) scale(${s})">${r(-5, -40, 10, 40, '#6b4b2e')}<circle cx="0" cy="-58" r="30" fill="#4f8a45"/><circle cx="-18" cy="-44" r="20" fill="#5b9a4e"/><circle cx="18" cy="-46" r="22" fill="#467d3d"/></g>`;
  }
  function lamp(x) {
    return `<g transform="translate(${x} ${PATH_Y + 8})">${r(-2, -78, 4, 78, '#2b2f38')}<rect x="-8" y="-92" width="16" height="16" rx="3" fill="#2b2f38"/><rect x="-5" y="-89" width="10" height="10" fill="#ffe7a3" class="lampglow"/></g>`;
  }
  function sign(x, name, m) {
    const w = Math.max(70, name.length * 7.4 + 20);
    return `<g transform="translate(${x} ${PATH_Y + 4})">${r(-2, -46, 4, 46, '#3a3f4a')}<rect x="${-w / 2}" y="-72" width="${w}" height="28" rx="5" fill="${NAVY}" stroke="${GOLD}" stroke-width="2"/><text x="0" y="-60" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">${name}</text><text x="0" y="-49" text-anchor="middle" font-size="9" fill="${GOLD}" font-family="system-ui,sans-serif">${m} m</text></g>`;
  }

  // ---------- layers ----------
  function mainLayer() {
    const lakeX = wx(LAKE_M);
    let s = `<defs><linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.35"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa6d6"/><stop offset="1" stop-color="#1d5f93"/></linearGradient></defs>`;
    // lake behind the shoreline
    s += r(lakeX - 60, 238, WORLD_W - lakeX + 60, PATH_Y - 238, 'url(#water)');
    for (let i = 0; i < 26; i++) s += `<path class="wave" d="M${lakeX + i * 70} ${258 + (i % 3) * 22} q8 -5 16 0 t16 0" stroke="#d7f0ff" stroke-width="2" fill="none" opacity="0.7"/>`;
    s += sailboat(lakeX + 240, 282) + sailboat(lakeX + 620, 260, 0.7);
    // lawn behind buildings
    s += r(0, PATH_Y - 10, lakeX - 40, 12, '#7fb55f');
    // trees between landmarks
    for (let m = -20; m < LAKE_M - 20; m += 37) {
      if (LANDMARKS.some((l) => Math.abs(l.m - m) < 30)) continue;
      s += tree(wx(m) + ((m * 13) % 20), 0.85 + ((m * 7) % 5) / 20);
    }
    for (const l of LANDMARKS) s += `<g class="lm">${l.draw(wx(l.m))}</g>`;
    // path, grass, lamps, signs (foreground)
    s += r(0, PATH_Y, lakeX - 70, 32, '#c9b79a') + r(0, PATH_Y, lakeX - 70, 3, '#b3a083');
    for (let x = 0; x < lakeX - 70; x += 46) s += `<line x1="${x}" y1="${PATH_Y + 3}" x2="${x}" y2="${PATH_Y + 32}" stroke="#b8a586" stroke-width="1.5"/>`;
    s += r(lakeX - 70, PATH_Y, WORLD_W, 32, '#9c7b54'); // boardwalk
    for (let x = lakeX - 70; x < WORLD_W; x += 16) s += `<line x1="${x}" y1="${PATH_Y}" x2="${x}" y2="${PATH_Y + 32}" stroke="#7d6040" stroke-width="1.5"/>`;
    s += r(0, PATH_Y + 32, lakeX - 40, VB_H, '#5f9a4a') + r(lakeX - 40, PATH_Y + 32, WORLD_W, VB_H, '#2f6f9f');
    for (let m = 20; m < LAKE_M; m += 50) s += lamp(wx(m));
    for (const l of LANDMARKS) s += sign(wx(l.m) + (l.m === 700 ? -150 : 70), l.name, l.m);
    for (let m = 0; m <= MAX_M; m += 100) s += `<text x="${wx(m)}" y="${PATH_Y + 52}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffffcc" font-family="system-ui,sans-serif">${m} m</text>`;
    return s;
  }
  function sailboat(x, y, sc = 1) {
    return `<g class="boat" transform="translate(${x} ${y}) scale(${sc})"><path d="M-30 0 h60 l-10 12 h-40 z" fill="#f4efe2"/><line x1="0" y1="0" x2="0" y2="-52" stroke="#444" stroke-width="2"/><path d="M2 -50 L28 -4 H2 Z" fill="#fff"/><path d="M-2 -44 L-22 -4 H-2 Z" fill="${GOLD}"/></g>`;
  }
  function farLayer(w) {
    // distant treeline + rooftops, scrolled slower for parallax
    let s = '';
    let d = `M0 ${VB_H} L0 250`;
    for (let x = 0; x <= w; x += 40) d += ` Q${x + 20} ${226 + Math.sin(x / 90) * 14 + Math.sin(x / 33) * 6} ${x + 40} ${246 + Math.sin(x / 70) * 10}`;
    d += ` L${w} ${VB_H} Z`;
    s += `<path d="${d}" fill="#8cbf8a" opacity="0.55"/>`;
    for (let x = 60; x < w; x += 210) s += r(x, 212 - (x % 3) * 12, 50 + (x % 4) * 10, 60, '#b7c9d6', 'opacity="0.55"') + poly(`${x - 4},${212 - (x % 3) * 12} ${x + 30},${190 - (x % 3) * 12} ${x + 64 + (x % 4) * 10},${212 - (x % 3) * 12}`, '#9fb6c4', 'opacity="0.55"');
    return s;
  }

  function walkerSVG() {
    return `<svg viewBox="0 0 44 74" class="walker-svg" aria-hidden="true">
      <g class="leg back"><rect x="18" y="44" width="7" height="26" rx="3" fill="#1d2a44"/><rect x="16" y="67" width="12" height="6" rx="2" fill="#222"/></g>
      <g class="arm back"><rect x="17" y="24" width="6" height="22" rx="3" fill="#3a1f6b"/></g>
      <rect x="9" y="22" width="12" height="20" rx="4" fill="${GOLD}"/>
      <rect x="13" y="20" width="18" height="27" rx="6" fill="#4b2a85"/>
      <g class="leg front"><rect x="18" y="44" width="7" height="26" rx="3" fill="#243457"/><rect x="18" y="67" width="12" height="6" rx="2" fill="#111"/></g>
      <circle cx="23" cy="12" r="8.5" fill="#f1c9a5"/>
      <circle cx="27" cy="11" r="1.2" fill="#222"/>
      <path d="M13 9 q10 -10 20 0 z" fill="${NAVY}"/><rect x="12" y="7.5" width="22" height="3" rx="1.5" fill="#b90e31"/><circle cx="23" cy="1.5" r="2.6" fill="${GOLD}"/>
      <g class="arm front"><rect x="20" y="24" width="6" height="22" rx="3" fill="#4b2a85"/><circle cx="23" cy="46" r="3" fill="#f1c9a5"/></g>
    </svg>`;
  }

  // ---------- setup & camera ----------
  function init() {
    const root = document.createElement('div');
    root.id = 'scene';
    root.setAttribute('aria-hidden', 'true');
    const farW = Math.round(WORLD_W * 0.4 + 2000);
    root.innerHTML = `
      <div class="sky"></div>
      <div class="sun"></div>
      <div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div>
      <svg class="layer far" viewBox="0 0 ${farW} ${VB_H}" preserveAspectRatio="xMinYMax meet">${farLayer(farW)}</svg>
      <svg class="layer main" viewBox="0 0 ${WORLD_W} ${VB_H}" preserveAspectRatio="xMinYMax meet">${mainLayer()}</svg>
      <div class="walker">${walkerSVG()}</div>
      <div class="hud"><span id="hud-dist">0 m</span><span id="hud-next"></span></div>`;
    document.body.prepend(root);
    els = {
      root, far: root.querySelector('.far'), main: root.querySelector('.main'),
      walker: root.querySelector('.walker'), dist: root.querySelector('#hud-dist'), next: root.querySelector('#hud-next'),
    };
    els.farW = farW;
    addEventListener('resize', () => layout(current, 0));
    layout(0, 0);
  }

  function layout(m, ms) {
    const h = els.root.querySelector('.main').getBoundingClientRect().height || innerHeight * 0.5;
    k = h / VB_H;
    els.main.style.width = `${WORLD_W * k}px`;
    els.far.style.width = `${els.farW * k}px`;
    const screenX = innerWidth * (innerWidth < 700 ? 0.28 : 0.32);
    const camX = screenX - wx(m) * k;
    for (const [el, f] of [[els.main, 1], [els.far, 0.4]]) {
      el.style.transitionDuration = `${ms}ms`;
      el.style.transform = `translateX(${camX * f}px)`;
    }
    els.walker.style.left = `${screenX}px`;
    els.walker.style.height = `${74 * k * 1.45}px`;
    els.walker.style.bottom = `${(VB_H - FEET_Y) * k}px`;
    const p = Math.min(1, m / MAX_M);
    document.documentElement.style.setProperty('--p', p.toFixed(3));
  }

  function hud(m) {
    els.dist.textContent = `🚶 ${m} m`;
    const nxt = LANDMARKS.find((l) => l.m > m);
    els.next.textContent = nxt ? `Next: ${nxt.name} in ${nxt.m - m} m` : 'You made it to the lake! 🌊';
  }

  // Walk to `m` meters. Returns a promise that resolves when the walk is done.
  function walkTo(m, { instant = false } = {}) {
    if (!els) init();
    m = Math.max(0, Math.round(m));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dist = Math.abs(m - current);
    const ms = instant || reduce || !dist ? 0 : Math.min(2600, 500 + dist * 18);
    layout(m, ms);
    const passed = LANDMARKS.filter((l) => l.m > current && l.m <= m).map((l) => l.name);
    current = m;
    clearTimeout(walkTimer);
    if (ms) {
      els.walker.classList.add('walking');
      // count the HUD up while walking
      const from = Number(els.dist.dataset.m || 0), t0 = performance.now();
      const tick = () => {
        const f = Math.min(1, (performance.now() - t0) / ms);
        const v = Math.round(from + (m - from) * (1 - Math.pow(1 - f, 2)));
        hud(v);
        if (f < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      walkTimer = setTimeout(() => { els.walker.classList.remove('walking'); hud(m); }, ms);
    } else {
      els.walker.classList.remove('walking');
      hud(m);
    }
    els.dist.dataset.m = m;
    return { passed, ms };
  }

  return { walkTo, LANDMARKS, MAX_M };
})();
