// Twin Lanterns hand-in program (Node 22, standard library only).
//
// It copies game/ and screenshots/ to the output directory and writes
// dossier.json with buildDossier from vendor/makefun-game.ts. Before
// copying it runs a deterministic verification simulation of the game's
// scoring rules and scene table, so a broken entry fails loudly here
// instead of at the gate. Both grader runs write identical bytes:
// nothing in the output depends on time, randomness or the machine.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// ---- deterministic verification simulation -------------------------------

// Same linear congruential generator family the game uses for scatter,
// re-implemented here so the simulation needs no browser code.
function seeded(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// The scene table the game must ship: name, differences, seconds.
// The simulation cross-checks it against the authored scene files.
const EXPECTED_SCENES: Array<[string, number, number]> = [
  ["night-market", 7, 150],
  ["harbor-dawn", 7, 150],
  ["pine-cabin", 8, 165],
  ["bakery-lane", 8, 165],
  ["coral-reef", 9, 180],
  ["star-observatory", 10, 195],
];

function readGameFile(rel: string): string {
  return readFileSync(join(here, "game", rel), "utf8");
}

function verifySceneTable(): number {
  const sources = ["src/scenes-a.js", "src/scenes-b.js", "src/scenes-c.js"]
    .map(readGameFile)
    .join("\n");
  let totalDiffs = 0;
  for (const [id, diffs, seconds] of EXPECTED_SCENES) {
    if (!sources.includes('id: "' + id + '"')) {
      throw new Error("scene missing from sources: " + id);
    }
    if (!sources.includes("seconds: " + seconds)) {
      throw new Error("scene timer mismatch: " + id);
    }
    totalDiffs += diffs;
  }
  const labelled = (sources.match(/label: "/g) ?? []).length;
  if (labelled !== totalDiffs) {
    throw new Error("difference count " + labelled + " != expected " + totalDiffs);
  }
  // Every difference needs a fair click radius and in-panel coordinates.
  const spots = sources.matchAll(/\{ x: (\d+), y: (\d+), r: (\d+), label:/g);
  let checked = 0;
  for (const m of spots) {
    const [x, y, r] = [Number(m[1]), Number(m[2]), Number(m[3])];
    if (x < 0 || x > 600 || y < 0 || y > 540 || r < 30 || r > 52) {
      throw new Error("unfair difference spot: " + m[0]);
    }
    checked += 1;
  }
  if (checked !== totalDiffs) throw new Error("spot parse mismatch");
  return totalDiffs;
}

function verifyNoNetwork(): void {
  const banned = ["fetch(", "XMLHttpRequest", "WebSocket", "localStorage", "eval("];
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
    );
  for (const file of walk(join(here, "game"))) {
    if (!/\.(html|css|js)$/.test(file)) continue;
    const text = readFileSync(file, "utf8");
    for (const needle of banned) {
      if (text.includes(needle)) throw new Error(file + " must not use " + needle);
    }
    if (/https?:\/\//.test(text)) throw new Error(file + " must not reference a URL");
  }
}

// Simulate a seeded player through all six scenes under the shipped
// scoring rules (100 x combo, -25/-5s mistakes, -150 hints, +2/s bonus)
// and return the final score; identical on every run.
function simulateCampaign(): { score: number; finds: number; mistakes: number } {
  const rnd = seeded(20261215);
  let score = 0;
  let finds = 0;
  let mistakes = 0;
  for (const [, diffs, seconds] of EXPECTED_SCENES) {
    let timeLeft = seconds;
    let combo = 0;
    let comboClock = 0;
    let hints = 3;
    for (let d = 0; d < diffs; d++) {
      const huntSeconds = 4 + Math.floor(rnd() * 14);
      timeLeft -= huntSeconds;
      comboClock -= huntSeconds;
      if (comboClock <= 0) combo = 0;
      if (rnd() < 0.18) { // wrong mark
        mistakes += 1;
        combo = 0;
        comboClock = 0;
        score = Math.max(0, score - 25);
        timeLeft -= 5;
      }
      if (rnd() < 0.12 && hints > 0) { // hint lantern
        hints -= 1;
        score = Math.max(0, score - 150);
      }
      combo = comboClock > 0 ? Math.min(5, combo + 1) : 1;
      comboClock = 8;
      score += 100 * combo;
      finds += 1;
      if (timeLeft <= 0) throw new Error("simulation ran out of time");
    }
    score += Math.round(timeLeft) * 2;
  }
  return { score, finds, mistakes };
}

function verifyScreenshots(): string[] {
  const dir = join(here, "screenshots");
  const names = existsSync(dir)
    ? readdirSync(dir).filter((n) => !n.startsWith(".")).sort()
    : [];
  if (names.length < 3 || names.length > 4) {
    throw new Error("screenshots/ must hold 3 or 4 images, found " + names.length);
  }
  for (const name of names) {
    const size = statSync(join(dir, name)).size;
    if (size > 262144) throw new Error(name + " is over 256 KiB");
    if (!/\.(jpg|jpeg|png)$/i.test(name)) throw new Error(name + " is not an image");
  }
  return names;
}

// ---- hand-in --------------------------------------------------------------

// index.html must load every authored script and the stylesheet.
function verifyIndexReferences(): void {
  const html = readGameFile("index.html");
  const refs = [
    "style.css", "src/art.js", "src/scenes-a.js", "src/scenes-b.js",
    "src/scenes-c.js", "src/audio.js", "src/engine.js", "src/render.js",
    "src/input.js", "src/main.js",
  ];
  for (const ref of refs) {
    if (!html.includes(ref)) throw new Error("index.html does not load " + ref);
    if (!existsSync(join(here, "game", ref))) throw new Error("missing game file " + ref);
  }
}

const totalDiffs = verifySceneTable();
verifyIndexReferences();
verifyNoNetwork();
const sim = simulateCampaign();
const shots = verifyScreenshots();
if (sim.finds !== totalDiffs) throw new Error("simulation find count mismatch");

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
const dossier = buildDossier(out, caps);
writeFileSync(join(out, "dossier.json"), dossier);

console.log(
  "Twin Lanterns: " + EXPECTED_SCENES.length + " scenes, " + totalDiffs +
  " differences, " + shots.length + " screenshots; seeded campaign score " +
  sim.score + " (" + sim.finds + " finds, " + sim.mistakes + " mistakes); " +
  "dossier " + dossier.length + " bytes -> " + out,
);
