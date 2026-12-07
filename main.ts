// KEDAI HUJAN — a point and click game, handed in by main.ts (Node 22, stdlib only).
// It copies game/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts, the kit's
// copy, unchanged. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Hand-in notes (revisi 7 Des 2026 — iterasi ke-2, §15a lottery):
// - screenshots/ holds exactly 4 JPEGs (1-cover, 2-stove, 3-radio, 4-win), each
//   1280x800 and under the 256 KiB cap; the first by name is the cover.
// - game/ is plain files only, no network references: every script, image and
//   stylesheet is a file under game/ (the painted scene is assets/scene-bg.png).
// - The dossier cap below (text_max_bytes 160 KiB) is the scorer's own; the
//   other caps refuse an entry the scorer would refuse, so a successful run
//   here means the entry passes the gate's file checks (see notes/SUBMIT-READY.md).

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps: only text_max_bytes shapes the dossier bytes; the
// others refuse an entry the scorer would refuse (more than 4 screenshots or
// one over 256 KiB; more than 993 files in game/ or 48 MiB of game files in
// all, or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
