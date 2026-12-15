// Twin Lanterns engine: state, scoring, timer, hints and win/lose rules.
// Rendering and input live in their own files and read this state.
"use strict";
window.TL = window.TL || {};

// Stage geometry shared by render and input (1280x800 canvas).
TL.STAGE_W = 1280;
TL.STAGE_H = 800;
TL.PANEL_Y = 138;
TL.PANEL_X = [26, 654]; // left (original) and right (twin) panel origins

TL.game = {
  screen: "menu", // menu | playing | paused | complete | timeout
  levelIndex: 0,
  found: [],
  score: 0,
  combo: 0,
  comboClock: 0,
  bestCombo: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: 0,
  timeTotal: 0,
  elapsed: 0,
  hintIndex: -1,
  hintUntil: 0,
  message: "",
  messageUntil: 0,
  floaters: [],
  bursts: [],
  wrongMarks: [],
  shake: 0,
  frozen: false, // screenshot staging freezes the clock
  magnifier: false,
  lensLocked: false,
  pointer: { x: 640, y: 400, panel: -1, inside: false },
  crosshair: { panel: 0, x: 300, y: 270, active: false },
  progress: TL.scenes.map(() => ({ stars: 0, best: 0, done: false })),
  lastStars: 0,
  lastBonus: 0,
  tickSecond: -1,
};

TL.scene = function currentScene() {
  return TL.scenes[TL.game.levelIndex];
};

TL.remaining = function remainingCount() {
  return TL.game.found.filter((f) => !f).length;
};

TL.startLevel = function startLevel(index) {
  const g = TL.game;
  g.levelIndex = Math.max(0, Math.min(TL.scenes.length - 1, index));
  const scene = TL.scene();
  g.found = scene.diffs.map(() => false);
  g.score = 0;
  g.combo = 0;
  g.comboClock = 0;
  g.bestCombo = 0;
  g.mistakes = 0;
  g.hintsLeft = 3;
  g.hintsUsed = 0;
  g.timeTotal = scene.seconds;
  g.timeLeft = scene.seconds;
  g.elapsed = 0;
  g.hintIndex = -1;
  g.hintUntil = 0;
  g.message = "Find " + scene.diffs.length + " differences!";
  g.messageUntil = performance.now() + 2600;
  g.floaters = [];
  g.bursts = [];
  g.wrongMarks = [];
  g.shake = 0;
  g.screen = "playing";
  g.tickSecond = -1;
  TL.render.preparePanels();
};

TL.say = function say(text, ms) {
  TL.game.message = text;
  TL.game.messageUntil = performance.now() + (ms || 2400);
};

// Mark a spot on either panel (panel-space coordinates).
// Returns "found", "wrong", "already" or "ignored".
TL.markAt = function markAt(panel, x, y) {
  const g = TL.game;
  if (g.screen !== "playing") return "ignored";
  const diffs = TL.scene().diffs;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  });
  if (best >= 0 && g.found[best]) {
    TL.say("Already found that one.");
    return "already";
  }
  if (best >= 0) {
    g.found[best] = true;
    g.combo = g.comboClock > 0 ? Math.min(5, g.combo + 1) : 1;
    g.comboClock = 8;
    g.bestCombo = Math.max(g.bestCombo, g.combo);
    const points = 100 * g.combo;
    g.score += points;
    if (g.hintIndex === best) g.hintIndex = -1;
    const d = diffs[best];
    g.floaters.push({ x: TL.PANEL_X[panel] + d.x, y: TL.PANEL_Y + d.y - 34, text: "+" + points, born: performance.now(), color: "#ffd98a" });
    for (const p of [0, 1]) {
      g.bursts.push({ x: TL.PANEL_X[p] + d.x, y: TL.PANEL_Y + d.y, born: performance.now(), seed: best * 7 + p });
    }
    TL.audio.find(g.combo - 1);
    const left = TL.remaining();
    TL.say(left === 0 ? "That was the last one!" : d.label + " — " + left + " to go.");
    if (left === 0) TL.completeLevel();
    return "found";
  }
  // Wrong mark: score and time penalty, combo lost, red X on that panel.
  g.mistakes += 1;
  g.combo = 0;
  g.comboClock = 0;
  g.score = Math.max(0, g.score - 25);
  g.timeLeft = Math.max(0, g.timeLeft - 5);
  g.shake = 7;
  g.wrongMarks.push({ panel: panel, x: x, y: y, born: performance.now() });
  g.floaters.push({ x: TL.PANEL_X[panel] + x, y: TL.PANEL_Y + y - 26, text: "-5s", born: performance.now(), color: "#ff9d8a" });
  TL.audio.wrong();
  TL.say("Not there — minus 5 seconds.");
  if (g.timeLeft <= 0) TL.timeoutLevel();
  return "wrong";
};

// Spend a hint lantern: a breathing ring shows one unfound difference.
TL.useHint = function useHint() {
  const g = TL.game;
  if (g.screen !== "playing") return false;
  const open = TL.scene().diffs.map((d, i) => i).filter((i) => !g.found[i]);
  if (!open.length) return false;
  if (g.hintsLeft <= 0) {
    TL.say("No hint lanterns left.");
    return false;
  }
  g.hintsLeft -= 1;
  g.hintsUsed += 1;
  g.score = Math.max(0, g.score - 150);
  g.hintIndex = open[Math.floor(Math.random() * open.length)];
  g.hintUntil = performance.now() + 2600;
  TL.audio.hint();
  TL.say("A hint lantern glows… (-150)");
  return true;
};

TL.starsFor = function starsFor() {
  const g = TL.game;
  let stars = 3;
  if (g.mistakes >= 2 || g.hintsUsed >= 1) stars = 2;
  if (g.mistakes >= 5 || g.hintsUsed >= 2) stars = 1;
  if (g.timeLeft < g.timeTotal * 0.12 && stars === 3) stars = 2;
  return stars;
};

TL.completeLevel = function completeLevel() {
  const g = TL.game;
  g.lastBonus = Math.round(g.timeLeft) * 2;
  g.score += g.lastBonus;
  g.lastStars = TL.starsFor();
  const prog = g.progress[g.levelIndex];
  prog.done = true;
  prog.stars = Math.max(prog.stars, g.lastStars);
  prog.best = Math.max(prog.best, g.score);
  g.screen = "complete";
  TL.audio.win();
};

TL.timeoutLevel = function timeoutLevel() {
  const g = TL.game;
  if (g.screen !== "playing") return;
  g.screen = "timeout";
  TL.audio.timeout();
};

// Advance timers and transient effects by dt seconds.
TL.update = function update(dt) {
  const g = TL.game;
  const now = performance.now();
  g.floaters = g.floaters.filter((f) => now - f.born < 1500);
  g.bursts = g.bursts.filter((b) => now - b.born < 900);
  g.wrongMarks = g.wrongMarks.filter((m) => now - m.born < 1100);
  if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 26);
  if (g.screen !== "playing" || g.frozen) return;
  g.elapsed += dt;
  g.timeLeft -= dt;
  if (g.comboClock > 0) {
    g.comboClock -= dt;
    if (g.comboClock <= 0) g.combo = 0;
  }
  if (g.timeLeft <= 10.5 && g.timeLeft > 0) {
    const sec = Math.ceil(g.timeLeft);
    if (sec !== g.tickSecond) {
      g.tickSecond = sec;
      TL.audio.tick();
    }
  }
  if (g.timeLeft <= 0) {
    g.timeLeft = 0;
    TL.timeoutLevel();
  }
};

TL.formatTime = function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
};
