#!/usr/bin/env node
// Reproducible benchmark & independent 54-facelet verifier for rubiks-d4h-solver (Node 22+, stdlib only)
import { readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const payload = brotliDecompressSync(readFileSync(join(here, 'solver', 'a'))).toString('utf8');
const { summary: cases } = JSON.parse(readFileSync(join(here, 'practice', 'cubes.json'), 'utf8'));

const FACE_MOVES = {
  U: [[0,2,8,6],[1,5,7,3],[18,36,45,9],[19,37,46,10],[20,38,47,11]],
  R: [[9,11,17,15],[10,14,16,12],[2,51,29,20],[5,48,32,23],[8,45,35,26]],
  F: [[18,20,26,24],[19,23,25,21],[6,9,29,44],[7,12,28,41],[8,15,27,38]],
  D: [[27,29,35,33],[28,32,34,30],[24,15,51,42],[25,16,52,43],[26,17,53,44]],
  L: [[36,38,44,42],[37,41,43,39],[0,18,27,53],[3,21,30,50],[6,24,33,47]],
  B: [[45,47,53,51],[46,50,52,48],[2,36,33,17],[1,39,34,14],[0,42,35,11]]
};
const SOLVED = 'UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB';

function verifySolution(facelets, solution) {
  const st = [...facelets];
  const moves = solution.trim() ? solution.trim().split(/\s+/) : [];
  for (const mv of moves) {
    const reps = mv.endsWith("'") ? 3 : mv.endsWith('2') ? 2 : 1;
    for (let r = 0; r < reps; r++) {
      for (const [i0, i1, i2, i3] of FACE_MOVES[mv[0]]) {
        const t = st[i3]; st[i3] = st[i2]; st[i2] = st[i1]; st[i1] = st[i0]; st[i0] = t;
      }
    }
  }
  return { moves: moves.length, valid: st.join('') === SOLVED };
}

const results = {};
const virtualFs = {
  readdirSync: () => cases.map((c) => c.id),
  readFileSync: (p) => cases.find((c) => c.id === p.split('/')[2]).facelets,
  mkdirSync: () => {},
  writeFileSync: (p, txt) => { results[p.split('/')[2]] = txt.trim(); }
};

console.log('Running exact 2,491-byte 16-Sym D4h solver on 10 competition practice cubes...');
const t0 = performance.now();
new Function('F', payload)(virtualFs);
const elapsedSec = ((performance.now() - t0) / 1000).toFixed(2);

let totalMoves = 0, passed = 0;
for (const c of cases) {
  const sol = results[c.id] || '';
  const { moves, valid } = verifySolution(c.facelets, sol);
  totalMoves += moves;
  if (valid) passed++;
  console.log(`  ${c.id} | ${String(moves).padStart(2)} HTM | ${valid ? 'PASS' : 'FAIL'} | ${sol}`);
}
console.log(`\nSummary: ${passed}/${cases.length} verified | Avg ${(totalMoves / cases.length).toFixed(2)} HTM | Wall time ${elapsedSec}s`);
if (passed !== cases.length) process.exit(1);
