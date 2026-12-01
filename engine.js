// Pure game logic: answer matching, daily prompt selection, scoring.
// No DOM access here, so it can be tested in Node.

export const TIERS = {
  1: { name: 'Frosh', pts: 10, emoji: '🟨', blurb: 'Everyone said that.' },
  2: { name: 'Upper Year', pts: 30, emoji: '🟦', blurb: 'Solid. Not everyone thought of it.' },
  3: { name: 'Alumni', pts: 60, emoji: '🟥', blurb: 'Deep cut. You know your stuff.' },
  4: { name: 'One in a Gael', pts: 100, emoji: '🌟', blurb: 'Hardly anyone found this one.' },
};
export const MISS = { name: 'Miss', pts: 0, emoji: '⬛' };
export const ROUNDS = 7;
export const QUEENS_PER_DAY = 4;
export const SECONDS = 25;
export const LAUNCH_DAY = '2026-12-01';
export const TIMEZONE = 'America/Toronto';

const STOP = new Set(['the', 'hall', 'house', 'street', 'st', 'avenue', 'ave', 'library', 'centre', 'center', 'building']);

export function normalize(s) {
  return String(s)
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/\+\+/g, ' plus plus ')
    .replace(/#/g, ' sharp ')
    .replace(/&/g, ' and ')
    .replace(/['’`]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

// Comparison key: normalized, filler words dropped, spaces removed.
export function key(s) {
  const n = normalize(s);
  const words = n.split(' ').filter((w) => w && !STOP.has(w));
  return (words.length ? words.join('') : n.replace(/ /g, ''));
}

export function slug(s) {
  return normalize(s).replace(/ /g, '-');
}

function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

const allowedTypos = (len) => (len >= 9 ? 2 : len >= 5 ? 1 : 0);

const indexCache = new Map();
export function answerIndex(prompt) {
  if (indexCache.has(prompt.id)) return indexCache.get(prompt.id);
  const entries = [];
  for (const t of [1, 2, 3, 4]) {
    for (const line of prompt.tiers[t] || []) {
      const [canon, ...aliases] = line.split('|');
      const id = slug(canon);
      for (const name of [canon, ...aliases]) {
        entries.push({ k: key(name), id, canon, tier: t });
      }
    }
  }
  indexCache.set(prompt.id, entries);
  return entries;
}

// Returns { id, canon, tier } or null.
export function matchAnswer(prompt, raw) {
  const k = key(raw || '');
  if (!k) return null;
  const entries = answerIndex(prompt);
  const variants = new Set([k, k.endsWith('s') ? k.slice(0, -1) : k + 's']);
  for (const v of variants) {
    const hit = entries.find((e) => e.k === v);
    if (hit) return { id: hit.id, canon: hit.canon, tier: hit.tier };
  }
  let best = null, bestD = Infinity;
  for (const e of entries) {
    const limit = allowedTypos(Math.min(e.k.length, k.length));
    if (!limit || Math.abs(e.k.length - k.length) > limit) continue;
    const d = lev(e.k, k);
    if (d <= limit && d < bestD) { best = e; bestD = d; }
  }
  return best ? { id: best.id, canon: best.canon, tier: best.tier } : null;
}

// Rarity tier from crowd share (0..1).
export function tierFromShare(p) {
  if (p >= 0.15) return 1;
  if (p >= 0.05) return 2;
  if (p >= 0.015) return 3;
  return 4;
}

// ---------- Daily selection ----------
export function dayString(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TIMEZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

export function dayNumber(ds) {
  const toUTC = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((toUTC(ds) - toUTC(LAUNCH_DAY)) / 864e5) + 1;
}

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(arr, rand = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Each pool is shuffled once with a fixed seed and walked through in order,
// so a prompt doesn't come back until the whole pool has been used.
export function dailyPrompts(prompts, n) {
  const take = (pool, count, offset) => {
    const out = [];
    for (let i = 0; i < count; i++) out.push(pool[(((offset + i) % pool.length) + pool.length) % pool.length]);
    return out;
  };
  const queens = shuffle(prompts.filter((p) => p.cat === 'queens'), rng(1841));
  const other = shuffle(prompts.filter((p) => p.cat !== 'queens'), rng(1916));
  const q = Math.min(QUEENS_PER_DAY, queens.length);
  const o = ROUNDS - q;
  const picked = [...take(queens, q, (n - 1) * q), ...take(other, o, (n - 1) * o)];
  return shuffle(picked, rng(n * 7919 + 13));
}

export function practicePrompts(prompts) {
  return shuffle(prompts).slice(0, ROUNDS);
}

// A few of the deepest answers, revealed after the game.
export function deepCuts(prompt, exclude, count = 3) {
  const pool = [...(prompt.tiers[4] || []), ...(prompt.tiers[3] || [])]
    .map((l) => l.split('|')[0])
    .filter((c) => c !== exclude);
  return pool.slice(0, count);
}
