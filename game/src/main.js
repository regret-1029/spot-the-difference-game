// Twin Lanterns boot: frame loop plus ?shot=1..4 staged screenshot states.
// The staged states are real game states (found rings, counter, hint,
// magnifier, completion card) rendered by the game's own code.
"use strict";
window.TL = window.TL || {};

TL.stageShot = function stageShot(n) {
  const g = TL.game;
  g.frozen = true;
  if (n === 1) {
    // Cover: Night Market mid-hunt, three rings found, four still hiding.
    TL.startLevel(0);
    g.found = [false, true, false, true, false, true, false];
    g.score = 1250;
    g.combo = 3;
    g.comboClock = 6;
    g.bestCombo = 3;
    g.mistakes = 1;
    g.timeLeft = 84;
    g.message = "The balloon drifted sideways — 4 to go.";
  } else if (n === 2) {
    // Bakery Lane mid-hunt with a hot combo.
    TL.startLevel(3);
    g.found = [true, true, false, true, false, false, true, false];
    g.score = 2100;
    g.combo = 4;
    g.comboClock = 7;
    g.bestCombo = 4;
    g.mistakes = 0;
    g.timeLeft = 97;
    g.message = "A loaf is missing from the shelf — 4 to go.";
  } else if (n === 3) {
    // Coral Reef: hint ring breathing, magnifier open over the twin.
    TL.startLevel(4);
    g.found = [true, false, false, true, false, false, true, false, false];
    g.score = 1600;
    g.combo = 2;
    g.comboClock = 5;
    g.bestCombo = 3;
    g.mistakes = 1;
    g.hintsLeft = 2;
    g.hintsUsed = 1;
    g.timeLeft = 122;
    g.hintIndex = 2;
    g.hintUntil = performance.now() + 60000;
    g.magnifier = true;
    g.lensLocked = true;
    g.pointer.panel = 1;
    g.pointer.x = TL.PANEL_X[1] + 322;
    g.pointer.y = TL.PANEL_Y + 246;
    g.message = "A hint lantern glows… (-150)";
  } else if (n === 4) {
    // Harbor Dawn completed: every ring shown, three stars, score card.
    TL.startLevel(1);
    g.found = TL.scene().diffs.map(() => true);
    g.score = 2350;
    g.bestCombo = 5;
    g.mistakes = 0;
    g.hintsUsed = 0;
    g.timeLeft = 46;
    TL.completeLevel();
    g.message = "";
  }
  g.messageUntil = performance.now() + 60000;
  g.frozen = true;
};

TL.boot = function boot() {
  const canvas = document.getElementById("game");
  const fallback = document.getElementById("fallback");
  if (fallback) fallback.style.display = "none";
  const c = canvas.getContext("2d");
  TL.attachInput(canvas);
  TL.render.preparePanels();
  TL.render.prepareThumbs();
  const shot = Number(new URLSearchParams(window.location.search).get("shot"));
  if (shot >= 1 && shot <= 4) {
    // Screenshot staging: pin the stage to exactly 1280x800, no page frame.
    document.getElementById("stage").style.padding = "0";
    document.getElementById("stage").style.minHeight = "800px";
    canvas.style.width = "1280px";
    canvas.style.height = "800px";
    canvas.style.borderRadius = "0";
    canvas.style.boxShadow = "none";
    TL.stageShot(shot);
  } else {
    TL.game.screen = "menu";
  }
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    TL.update(dt);
    TL.render.draw(c, now);
    window.requestAnimationFrame(frame);
  }
  window.requestAnimationFrame(frame);
  window.__twinLanternsReady = true;
  document.title = "Twin Lanterns — Spot the Difference (" + TL.scenes.length + " scenes)";
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", TL.boot);
} else {
  TL.boot();
}
