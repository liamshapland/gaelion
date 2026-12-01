// Gaelion UI. Loaded as a classic script after config.js, prompts.js and engine.js,
// so it works both on GitHub Pages and when index.html is opened directly.

const $ = (sel) => document.querySelector(sel);
const app = $('#app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- storage (best effort) ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode etc. */ } },
};
function playerId() {
  let id = store.get('gaelion:player', null);
  if (!id) {
    id = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
    store.set('gaelion:player', id);
  }
  return id;
}

// ---------- crowd rarity via Supabase REST ----------
const crowdOn = () => Boolean(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey);
async function sb(path, body, prefer) {
  const headers = { apikey: CONFIG.supabaseAnonKey, 'Content-Type': 'application/json' };
  if (prefer) headers.Prefer = prefer;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 2500);
  try {
    return await fetch(`${CONFIG.supabaseUrl.replace(/\/$/, '')}/rest/v1/${path}`, {
      method: 'POST', headers, body: JSON.stringify(body), signal: ctrl.signal,
    });
  } finally { clearTimeout(t); }
}
async function recordAnswer(day, promptId, answerKey, raw) {
  try {
    await sb('answers', { day, prompt_id: promptId, answer_key: answerKey, raw: (raw || '').slice(0, 200), player: playerId(), mode: 'daily' }, 'return=minimal');
  } catch { /* offline: ignore */ }
}
async function crowdShare(promptId, answerKey) {
  try {
    const r = await sb('rpc/get_counts', { p_prompt: promptId });
    if (!r.ok) return null;
    const rows = await r.json();
    const total = rows.reduce((s, x) => s + Number(x.n), 0);
    if (total < CONFIG.minCrowd) return null;
    const mine = rows.find((x) => x.answer_key === answerKey);
    return { share: mine ? Number(mine.n) / total : 0, total };
  } catch { return null; }
}

// ---------- state ----------
let S = null;       // current game
let timer = null;

function today() { return dayString(); }
function todayKey() { return `gaelion:day:${today()}`; }

// ---------- screens ----------
function home() {
  stopTimer();
  Scene.walkTo(0, { instant: true });
  const played = store.get(todayKey(), null);
  const stats = store.get('gaelion:stats', { played: 0, streak: 0, best: 0, last: null });
  const n = dayNumber(today());
  app.innerHTML = `
    <section class="card home">
      <h1 class="logo">${esc(CONFIG.name)}</h1>
      <p class="tag">The daily Queen's trivia walk. Every point is a meter. A perfect game takes you from the JDUC all the way to Lake Ontario.</p>
      <ol class="rules">
        <li><b>${ROUNDS} prompts</b>, <b>${SECONDS} seconds</b> each. Wrong guess? Keep trying until the clock runs out.</li>
        <li>Any correct answer moves you forward, but <b>rarer answers go further</b>.</li>
        <li>Everyone gets the same prompts each day. A new one drops at midnight Kingston time.</li>
      </ol>
      <div class="tiers">
        ${[1, 2, 3, 4].map((t) => `<span class="pill t${t}">${TIERS[t].emoji} ${TIERS[t].name} <i>${TIERS[t].pts} m</i></span>`).join('')}
      </div>
      ${played
        ? `<button class="btn primary" id="see">See today's results (#${n})</button>`
        : `<button class="btn primary" id="daily">Walk #${n}</button>`}
      <button class="btn ghost" id="practice">Practice walk (unlimited)</button>
      <div class="stats">
        <div><b>${stats.played}</b><span>played</span></div>
        <div><b>${stats.streak}</b><span>streak</span></div>
        <div><b>${stats.best} m</b><span>best</span></div>
      </div>
      ${crowdOn() ? '<p class="fine">Rarity is based on what other Queen\'s players answered.</p>' : ''}
    </section>`;
  $('#daily')?.addEventListener('click', () => start('daily'));
  $('#see')?.addEventListener('click', () => results(played, true));
  $('#practice').addEventListener('click', () => start('practice'));
}

function start(mode) {
  const day = today();
  S = {
    mode, day, n: dayNumber(day), i: 0, total: 0, picks: [],
    prompts: mode === 'daily' ? dailyPrompts(PROMPTS, dayNumber(day)) : practicePrompts(PROMPTS),
  };
  showPrompt();
}

function showPrompt() {
  const p = S.prompts[S.i];
  S.phase = 'answer';
  app.innerHTML = `
    <section class="card game">
      <div class="top">
        <span>${S.mode === 'daily' ? `Walk #${S.n}` : 'Practice'} · ${S.i + 1}/${ROUNDS}</span>
        <span class="score">${S.total} m</span>
      </div>
      <div class="timer"><div class="bar" id="bar"></div></div>
      <h2 class="prompt">${esc(p.q)}</h2>
      <form id="f" autocomplete="off">
        <input id="ans" maxlength="60" placeholder="Type your answer…" autocapitalize="off" spellcheck="false" />
        <button class="btn primary" type="submit">Go</button>
      </form>
      <div id="nope" class="nope" aria-live="polite"></div>
      <div id="secs" class="secs">${SECONDS}</div>
    </section>`;
  S.wrong = [];
  const input = $('#ans');
  input.focus();
  $('#f').addEventListener('submit', (e) => { e.preventDefault(); guess(input.value.trim()); });
  startTimer();
}

// A wrong guess doesn't end the round: show it, clear the box, keep the clock running.
function guess(raw) {
  if (!raw || S.phase !== 'answer') return;
  const p = S.prompts[S.i];
  if (matchAnswer(p, raw)) return resolve(raw, false);
  S.wrong.push(raw);
  const input = $('#ans');
  input.value = '';
  input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake');
  $('#nope').innerHTML = S.wrong.slice(-4).map((w) => `<span>✗ ${esc(w)}</span>`).join('');
}

function startTimer() {
  stopTimer();
  const end = performance.now() + SECONDS * 1000;
  const bar = $('#bar'), secs = $('#secs');
  const tick = () => {
    const left = Math.max(0, end - performance.now());
    bar.style.width = `${(left / (SECONDS * 1000)) * 100}%`;
    bar.classList.toggle('low', left < 7000);
    secs.textContent = Math.ceil(left / 1000);
    if (left <= 0) { const last = $('#ans')?.value.trim() || ''; resolve(last && matchAnswer(S.prompts[S.i], last) ? last : '', true); return; }
    timer = requestAnimationFrame(tick);
  };
  timer = requestAnimationFrame(tick);
}
function stopTimer() { if (timer) cancelAnimationFrame(timer); timer = null; }

async function resolve(raw, timedOut) {
  if (S.phase !== 'answer') return;
  S.phase = 'checking';
  stopTimer();
  const p = S.prompts[S.i];
  const m = raw ? matchAnswer(p, raw) : null;
  let tier = m ? m.tier : 0;
  let crowd = null;

  if (S.mode === 'daily' && crowdOn() && (raw || S.wrong.length)) {
    $('#f').classList.add('busy');
    await recordAnswer(S.day, p.id, m ? m.id : null, m ? raw : S.wrong.join(' | '));
    if (m) {
      crowd = await crowdShare(p.id, m.id);
      if (crowd) tier = tierFromShare(crowd.share);
    }
  }

  const t = tier ? TIERS[tier] : MISS;
  const pick = { q: p.q, id: p.id, raw, wrong: S.wrong.slice(), canon: m?.canon || null, tier, pts: t.pts, share: crowd?.share ?? null, deep: deepCuts(p, m?.canon) };
  S.picks.push(pick);
  S.total += t.pts;
  pick.passed = Scene.walkTo(S.total).passed;
  feedback(pick, timedOut);
}

function feedback(pick, timedOut) {
  S.phase = 'feedback';
  const t = pick.tier ? TIERS[pick.tier] : MISS;
  const why = pick.tier
    ? t.blurb
    : `Time's up.${pick.wrong.length ? ` ${pick.wrong.length} guess${pick.wrong.length > 1 ? 'es' : ''} not on the list.` : ''}`;
  const last = S.i === ROUNDS - 1;
  app.innerHTML = `
    <section class="card game">
      <div class="top">
        <span>${S.mode === 'daily' ? `Walk #${S.n}` : 'Practice'} · ${S.i + 1}/${ROUNDS}</span>
        <span class="score">${S.total} m</span>
      </div>
      <h2 class="prompt small">${esc(pick.q)}</h2>
      <div class="verdict t${pick.tier}">
        <div class="emoji">${t.emoji}</div>
        <div class="tname">${t.name}</div>
        <div class="pts">+${t.pts} m</div>
        ${pick.canon ? `<div class="canon">${esc(pick.canon)}</div>` : ''}
        <p>${why}</p>
        ${pick.tier && pick.wrong.length ? `<p class="fine">Got it after ${pick.wrong.length} miss${pick.wrong.length > 1 ? 'es' : ''}</p>` : ''}
        ${pick.passed?.length ? `<p class="passed">📍 You walked past ${pick.passed.map(esc).join(' and ')}</p>` : ''}
        ${pick.share != null ? `<p class="fine">${(pick.share * 100).toFixed(pick.share < 0.1 ? 1 : 0)}% of players said this</p>` : ''}
      </div>
      <button class="btn primary" id="next">${last ? 'See results' : 'Next prompt'} ⏎</button>
    </section>`;
  $('#next').focus();
  $('#next').addEventListener('click', next);
}

function next() {
  if (!S || S.phase !== 'feedback') return;
  S.i += 1;
  if (S.i < ROUNDS) return showPrompt();
  const result = { n: S.n, day: S.day, mode: S.mode, total: S.total, picks: S.picks };
  if (S.mode === 'daily') { store.set(todayKey(), result); updateStats(result); }
  results(result, false);
}

function updateStats(r) {
  const s = store.get('gaelion:stats', { played: 0, streak: 0, best: 0, last: null });
  s.played += 1;
  s.streak = s.last && dayNumber(r.day) - dayNumber(s.last) === 1 ? s.streak + 1 : 1;
  s.best = Math.max(s.best, r.total);
  s.last = r.day;
  store.set('gaelion:stats', s);
}

function shareText(r) {
  const grid = r.picks.map((p) => (p.tier ? TIERS[p.tier].emoji : MISS.emoji)).join('');
  const url = CONFIG.shareUrl || location.href.split('#')[0].split('?')[0];
  const head = r.mode === 'daily' ? `${CONFIG.name} #${r.n}` : `${CONFIG.name} practice`;
  return `${head} · walked ${r.total} m${where(r.total) ? ` to ${where(r.total)}` : ''}\n${grid}\n${url}`;
}

function results(r, revisit) {
  stopTimer();
  S = null;
  Scene.walkTo(r.total, { instant: revisit });
  app.innerHTML = `
    <section class="card results">
      <h1 class="logo sm">${esc(CONFIG.name)}</h1>
      <div class="big">${r.total}<span>m</span></div>
      ${where(r.total) ? `<p class="tag">You made it to <b>${esc(where(r.total))}</b>${r.total >= Scene.MAX_M ? ' 🌊' : ''}</p>` : ''}
      <div class="grid">${r.picks.map((p) => (p.tier ? TIERS[p.tier].emoji : MISS.emoji)).join('')}</div>
      <button class="btn primary" id="share">Share</button>
      <ul class="recap">
        ${r.picks.map((p) => `
          <li class="t${p.tier}">
            <div class="rq">${esc(p.q)}</div>
            <div class="ra">${p.tier ? TIERS[p.tier].emoji : MISS.emoji} ${esc(p.canon || '—')} <b>+${p.pts} m</b></div>
            ${p.deep?.length ? `<div class="rd">Deep cuts: ${p.deep.map(esc).join(', ')}</div>` : ''}
          </li>`).join('')}
      </ul>
      ${r.mode === 'daily' ? '<p class="fine" id="countdown"></p>' : ''}
      <button class="btn ghost" id="again">Practice walk</button>
      <button class="btn ghost" id="home">Home</button>
    </section>`;
  $('#share').addEventListener('click', async () => {
    const text = shareText(r);
    try {
      if (navigator.share && /Mobi|Android|iPhone/i.test(navigator.userAgent)) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); $('#share').textContent = 'Copied!'; }
    } catch { /* cancelled */ }
  });
  $('#again').addEventListener('click', () => start('practice'));
  $('#home').addEventListener('click', home);
  if (r.mode === 'daily') countdown();
}

function countdown() {
  const el = $('#countdown');
  if (!el) return;
  const startDay = today();
  const fmt = (n) => String(n).padStart(2, '0');
  const tick = () => {
    if (!document.body.contains(el)) return;
    if (today() !== startDay) { el.innerHTML = 'A new walk is ready! <a href="">Play</a>'; return; }
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: TIMEZONE, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).map((x) => [x.type, Number(x.value)]));
    const left = 86400 - (parts.hour * 3600 + parts.minute * 60 + parts.second);
    el.textContent = `Next walk in ${fmt(Math.floor(left / 3600))}:${fmt(Math.floor((left % 3600) / 60))}:${fmt(left % 60)}`;
    setTimeout(tick, 1000);
  };
  tick();
}

// Last landmark reached at a given distance.
function where(m) {
  const reached = Scene.LANDMARKS.filter((l) => l.m <= m && l.m > 0);
  return reached.length ? reached[reached.length - 1].name : '';
}

// Enter advances from the feedback screen.
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && S?.phase === 'feedback' && document.activeElement?.id !== 'next') { e.preventDefault(); next(); }
});

home();
