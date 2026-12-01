// The game files are classic browser scripts, so load them into one shared context.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const ctx = vm.createContext({ console });
for (const f of ['prompts.js', 'engine.js']) vm.runInContext(readFileSync(new URL(`../js/${f}`, import.meta.url), 'utf8'), ctx);
const { PROMPTS, matchAnswer, answerIndex, dailyPrompts, dayNumber } = vm.runInContext('({ PROMPTS, matchAnswer, answerIndex, dailyPrompts, dayNumber })', ctx);

let problems = 0;
const ids = new Set();
for (const p of PROMPTS) {
  assert(!ids.has(p.id), `duplicate prompt id ${p.id}`); ids.add(p.id);
  const seen = new Map();
  for (const e of answerIndex(p)) {
    const prev = seen.get(e.k);
    if (prev && prev.id !== e.id) { console.warn(`[${p.id}] "${e.k}" maps to both ${prev.canon} and ${e.canon}`); problems++; }
    seen.set(e.k, e);
  }
}

const cases = [
  ['residence', 'vic hall', 'Victoria Hall'], ['residence', 'Ban Righ', 'Ban Righ Hall'],
  ['residence', 'gordbrock', 'Gordon-Brockington House'], ['building', 'the ILC', 'Beamish-Munro Hall'],
  ['building', 'stauffer', 'Stauffer Library'], ['building', 'Botterel', 'Botterell Hall'],
  ['ghetto-street', 'Aberdeen st.', 'Aberdeen Street'], ['ghetto-street', 'university ave', 'University Avenue'],
  ['ghetto-street', 'university', 'University Avenue'], ['tradition', 'greasepole', 'Grease Pole'],
  ['tradition', 'tam', 'Tams'], ['prog-lang', 'C++', 'C++'], ['prog-lang', 'c', 'C'], ['prog-lang', 'C#', 'C#'],
  ['logic-gate', 'nand', 'NAND'], ['logic-gate', 'and', 'AND'], ['greek-letter', 'mu', 'Mu'], ['greek-letter', 'nu', 'Nu'],
  ['canadian-city', "st johns", "St. John's"], ['canadian-city', 'Montréal', 'Montreal'],
  ['element', 'Moly', null], ['element', 'tungstun', 'Tungsten'], ['nhl-team', 'habs', 'Canadiens'],
  ['eng-discipline', 'apple math', 'Mathematics and Engineering'], ['residence', 'asdf', null],
];
for (const [pid, input, want] of cases) {
  const got = matchAnswer(PROMPTS.find((p) => p.id === pid), input)?.canon ?? null;
  if (got !== want) { console.error(`FAIL ${pid}: "${input}" -> ${got} (want ${want})`); problems++; }
}

// Daily: 7 distinct prompts, 4 Queen's, deterministic
for (let n = 1; n <= 60; n++) {
  const d = dailyPrompts(PROMPTS, n);
  assert.equal(d.length, 7); assert.equal(new Set(d.map((p) => p.id)).size, 7);
  assert.equal(d.filter((p) => p.cat === 'queens').length, 4);
  assert.deepEqual(d.map((p) => p.id), dailyPrompts(PROMPTS, n).map((p) => p.id));
}
assert.equal(dayNumber('2026-12-01'), 1); assert.equal(dayNumber('2027-03-14'), 104);
console.log('Day 1:', dailyPrompts(PROMPTS, 1).map((p) => p.id).join(', '));
console.log(`${PROMPTS.length} prompts (${PROMPTS.filter(p=>p.cat==='queens').length} Queen's). ${problems ? problems + ' problem(s)' : 'All checks passed.'}`);
process.exit(problems ? 1 : 0);
