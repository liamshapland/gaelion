// The game files are classic browser scripts, so load them into one shared context.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const ctx = vm.createContext({ console });
for (const f of ['prompts.js', 'engine.js']) vm.runInContext(readFileSync(new URL(`./${f}`, import.meta.url), 'utf8'), ctx);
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
  ['residence', 'vic hall', 'Victoria Hall'], ['residence', 'gordbrock', 'Gordon-Brockington House'],
  ['residence', 'Endaayaan', 'Endaayaan-Tkanonsote'], ['residence', 'harkness', 'Harkness Hall'], ['residence', 'stauffer', null],
  ['building', 'the ILC', 'Beamish-Munro Hall'], ['building', 'Botterel', 'Botterell Hall'], ['building', 'ban righ', 'Ban Righ Hall'],
  ['building', 'Isabel', 'Isabel Bader Centre for the Performing Arts'], ['building', 'mac-corry', 'Mackintosh-Corry Hall'],
  ['principal', 'deane', 'Patrick Deane'], ['principal', 'Snodgrass', 'William Snodgrass'], ['principal', 'fyfe', 'William Hamilton Fyfe'],
  ['chancellor', 'murray sinclair', 'Murray Sinclair'], ['chancellor', 'sandford fleming', 'Sandford Fleming'],
  ['eng-program', 'apple math', 'Mathematics and Engineering'], ['eng-program', 'mechatronics', 'Mechatronics and Robotics Engineering'], ['eng-program', 'biomedical', null],
  ['faculty', 'meds', 'School of Medicine'], ['faculty', 'commerce', 'Smith School of Business'], ['faculty', 'herstmonceux', 'Bader College'],
  ['artsci-dept', 'poli sci', 'Political Studies'], ['artsci-dept', 'stats', 'Mathematics and Statistics'],
  ['gaels-sport', 'ultimate', 'Ultimate Frisbee'], ['gaels-sport', 'softball', 'Fastpitch Softball'], ['gaels-sport', 'quidditch', null],
  ['library', 'bracken', 'Bracken Health Sciences Library'], ['ams-service', 'cogro', 'Common Ground'], ['ams-service', 'QP', "Queen's Pub"],
  ['faculty-society', 'engsoc', 'Engineering Society'], ['faculty-society', 'asus', 'Arts and Science Undergraduate Society'],
];
for (const [pid, input, want] of cases) {
  const got = matchAnswer(PROMPTS.find((p) => p.id === pid), input)?.canon ?? null;
  if (got !== want) { console.error(`FAIL ${pid}: "${input}" -> ${got} (want ${want})`); problems++; }
}

// Daily: 7 distinct prompts, deterministic
for (let n = 1; n <= 60; n++) {
  const d = dailyPrompts(PROMPTS, n);
  assert.equal(d.length, 7); assert.equal(new Set(d.map((p) => p.id)).size, 7);
  assert.deepEqual(d.map((p) => p.id), dailyPrompts(PROMPTS, n).map((p) => p.id));
}
assert.equal(dayNumber('2026-12-01'), 1); assert.equal(dayNumber('2027-03-14'), 104);
console.log('Day 1:', dailyPrompts(PROMPTS, 1).map((p) => p.id).join(', '));
const answers = PROMPTS.reduce((t, p) => t + Object.values(p.tiers).flat().length, 0);
console.log(`${PROMPTS.length} prompts, ${answers} accepted answers. ${problems ? problems + ' problem(s)' : 'All checks passed.'}`);
process.exit(problems ? 1 : 0);
