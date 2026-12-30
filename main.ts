// Sweep Dreams — Hammer & House Curling Club.
// Hands the game in: copies game/ and screenshots/ from beside this file
// to /output and writes /output/dossier.json with buildDossier from the
// kit's vendor/makefun-game.ts (copied unchanged). Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally by serving game/ with any static server, e.g.
//   npx serve game        (or open game/index.html in Chrome)
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDirectory, { recursive: true });
  cpSync(join(here, "game"), join(outputDirectory, "game"), {
    recursive: true,
  });
  mkdirSync(join(outputDirectory, "screenshots"), { recursive: true });
  if (existsSync(join(here, "screenshots"))) {
    cpSync(join(here, "screenshots"), join(outputDirectory, "screenshots"), {
      recursive: true,
    });
  }
  // The scorer's own caps, as in the kit starter's main.ts.
  const dossier = buildDossier(outputDirectory, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(outputDirectory, "dossier.json"), dossier);
  console.log(
    `Sweep Dreams handed in: game/ + screenshots/ + dossier.json (${dossier.length} bytes) -> ${outputDirectory}`,
  );
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`dossier refused: ${error.message}`);
  } else {
    console.error("Failed to hand in the game:", error);
  }
  process.exitCode = 1;
}
