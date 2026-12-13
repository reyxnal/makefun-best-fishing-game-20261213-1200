// The Drowned Bell Fishery — hand-in program (Node 22+, standard library only).
//
// The game is the static game/ folder beside this file: a desktop browser
// loads game/index.html offline and plays with no network requests. This
// program copies game/ and screenshots/ into the output directory and writes
// dossier.json there using the vendored make.fun library, which is the
// summary the judge reads.
//
// Grader run:  node main.ts            (writes to /output)
// Local run:   MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it:     node serve.ts           (then open the printed address)

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// Caps the scorer applies: at most 4 screenshots of 256 KiB each, a bounded
// game/ tree, and a text budget shaping the source outline the judge sees.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  const shotCount = existsSync(join(repoRoot, 'screenshots'))
    ? readdirSync(join(repoRoot, 'screenshots')).filter((name) => /\.(jpe?g|png)$/i.test(name)).length
    : 0;
  console.log(
    `The Drowned Bell Fishery: dossier.json written (${dossier.length} bytes, `
    + `${shotCount} screenshots, game/ copied to ${join(outputDir, 'game')})`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`The Drowned Bell Fishery: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
