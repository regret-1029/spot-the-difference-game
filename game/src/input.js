// Twin Lanterns input: mouse marking on either panel, button clicks,
// and full keyboard play with a crosshair.
"use strict";
window.TL = window.TL || {};

// Run a UI button's action (shared by mouse clicks and hotkeys).
TL.pressButton = function pressButton(id) {
  const g = TL.game;
  TL.audio.ensure();
  if (id.indexOf("level-") === 0) {
    TL.audio.click();
    TL.startLevel(Number(id.split("-")[1]));
  } else if (id === "hint") {
    TL.useHint();
  } else if (id === "lens") {
    g.lensLocked = !g.lensLocked;
    g.magnifier = g.lensLocked;
    TL.audio.click();
    TL.say(g.magnifier ? "Magnifier on — move over a picture." : "Magnifier off.");
  } else if (id === "pause") {
    if (g.screen === "playing") g.screen = "paused";
    TL.audio.click();
  } else if (id === "resume") {
    if (g.screen === "paused") g.screen = "playing";
    TL.audio.click();
  } else if (id === "replay") {
    TL.audio.click();
    TL.startLevel(g.levelIndex);
  } else if (id === "next") {
    TL.audio.click();
    TL.startLevel(g.levelIndex >= TL.scenes.length - 1 ? 0 : g.levelIndex + 1);
  } else if (id === "menu") {
    TL.audio.click();
    g.screen = "menu";
  } else if (id === "mute") {
    TL.audio.toggleMute();
    if (!TL.audio.muted) TL.audio.click();
  }
};

// Which panel (0/1) a stage point falls in, or -1.
TL.panelAt = function panelAt(x, y) {
  if (y < TL.PANEL_Y || y > TL.PANEL_Y + TL.PANEL_H) return -1;
  for (const p of [0, 1]) {
    if (x >= TL.PANEL_X[p] && x <= TL.PANEL_X[p] + TL.PANEL_W) return p;
  }
  return -1;
};

TL.attachInput = function attachInput(canvas) {
  const g = TL.game;

  function stagePoint(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (TL.STAGE_W / rect.width),
      y: (event.clientY - rect.top) * (TL.STAGE_H / rect.height),
    };
  }

  canvas.addEventListener("pointermove", (event) => {
    const pt = stagePoint(event);
    g.pointer.x = pt.x;
    g.pointer.y = pt.y;
    g.pointer.panel = TL.panelAt(pt.x, pt.y);
    g.pointer.inside = true;
    if (g.pointer.panel >= 0) g.crosshair.active = false;
  });

  canvas.addEventListener("contextmenu", (event) => event.preventDefault());

  canvas.addEventListener("pointerleave", () => {
    g.pointer.inside = false;
    g.pointer.panel = -1;
  });

  canvas.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    TL.audio.ensure();
    const pt = stagePoint(event);
    for (const b of TL.uiButtons()) {
      if (pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h) {
        // In play, the bottom bar sits below the panels; overlays and
        // the menu own their buttons outright.
        TL.pressButton(b.id);
        return;
      }
    }
    if (g.screen !== "playing") return;
    const panel = TL.panelAt(pt.x, pt.y);
    if (panel >= 0) {
      TL.markAt(panel, pt.x - TL.PANEL_X[panel], pt.y - TL.PANEL_Y);
    }
  });

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const cross = g.crosshair;
    const step = event.shiftKey ? 42 : 16;
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "tab"].indexOf(key) >= 0) {
      event.preventDefault();
    }
    TL.audio.ensure();
    if (key === "arrowleft" || key === "a") { cross.active = true; cross.x = Math.max(8, cross.x - step); }
    else if (key === "arrowright" || key === "d") { cross.active = true; cross.x = Math.min(TL.PANEL_W - 8, cross.x + step); }
    else if (key === "arrowup" || key === "w") { cross.active = true; cross.y = Math.max(8, cross.y - step); }
    else if (key === "arrowdown" || key === "s") { cross.active = true; cross.y = Math.min(TL.PANEL_H - 8, cross.y + step); }
    else if (key === "tab") { cross.active = true; cross.panel = 1 - cross.panel; }
    else if (key === "enter" || key === " ") {
      if (g.screen === "menu") TL.startLevel(0);
      else if (g.screen === "complete") TL.pressButton("next");
      else if (g.screen === "timeout") TL.pressButton("replay");
      else if (g.screen === "paused") TL.pressButton("resume");
      else if (cross.active) TL.markAt(cross.panel, cross.x, cross.y);
    }
    else if (key === "h") TL.useHint();
    else if (key === "z") g.magnifier = true;
    else if (key === "m") TL.pressButton("mute");
    else if (key === "p" || key === "escape") {
      if (g.screen === "playing") TL.pressButton("pause");
      else if (g.screen === "paused") TL.pressButton("resume");
    }
    else if (key === "r" && g.screen !== "menu") TL.pressButton("replay");
    else if (key === "l") TL.pressButton("menu");
    else if (key === "n" && g.screen === "complete") TL.pressButton("next");
    else if (g.screen === "menu" && key >= "1" && key <= "6") TL.startLevel(Number(key) - 1);
  });

  window.addEventListener("keyup", (event) => {
    if (event.key.toLowerCase() === "z" && !TL.game.lensLocked) {
      TL.game.magnifier = false;
    }
  });
};
