import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const gameSourceDir = join(repoRoot, 'game');
const shotsSourceDir = join(repoRoot, 'screenshots');
const gameTargetDir = join(outputDir, 'game');
const shotsTargetDir = join(outputDir, 'screenshots');

mkdirSync(outputDir, { recursive: true });
cpSync(gameSourceDir, gameTargetDir, { recursive: true });
mkdirSync(shotsTargetDir, { recursive: true });

if (existsSync(shotsSourceDir)) {
  cpSync(shotsSourceDir, shotsTargetDir, { recursive: true });
}

const dossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const dossierBytes = buildDossier(outputDir, dossierCaps);
writeFileSync(join(outputDir, 'dossier.json'), dossierBytes);
