// Twin Lanterns rendering: HUD, twin panels, markers, magnifier, overlays.
// Scenes are pre-rendered to offscreen canvases at 2x for crisp lines;
// markers, particles and UI animate live on top.
"use strict";
window.TL = window.TL || {};

TL.render = {
  panelCanvas: [null, null],
  thumbs: [],

  // Paint the current scene's original and twin into offscreen canvases.
  preparePanels: function preparePanels() {
    const scene = TL.scene();
    TL.render.panelCanvas = [false, true].map((alt) => {
      const cv = document.createElement("canvas");
      cv.width = TL.PANEL_W * 2;
      cv.height = TL.PANEL_H * 2;
      const ctx = cv.getContext("2d");
      ctx.scale(2, 2);
      scene.paint(ctx, alt);
      return cv;
    });
  },

  // Small scene previews for the level-select cards (painted once).
  prepareThumbs: function prepareThumbs() {
    if (TL.render.thumbs.length) return;
    TL.render.thumbs = TL.scenes.map((scene) => {
      const cv = document.createElement("canvas");
      cv.width = 300;
      cv.height = 270;
      const ctx = cv.getContext("2d");
      ctx.scale(0.5, 0.5);
      scene.paint(ctx, false);
      return cv;
    });
  },

  // Gold double ring + check badge marking a found difference.
  foundRing: function foundRing(c, x, y, r, now, index) {
    const pulse = 1 + Math.sin(now / 420 + index) * 0.045;
    const rr = r * pulse;
    c.save();
    c.shadowColor = "rgba(0,0,0,0.55)";
    c.shadowBlur = 7;
    c.strokeStyle = "#ffffff";
    c.lineWidth = 8.5;
    c.beginPath();
    c.arc(x, y, rr, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = "#f5b921";
    c.lineWidth = 5.5;
    c.beginPath();
    c.arc(x, y, rr, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = "rgba(245,185,33,0.55)";
    c.lineWidth = 2.4;
    c.beginPath();
    c.arc(x, y, rr - 8, 0, Math.PI * 2);
    c.stroke();
    c.restore();
    const bx = x + rr * 0.72;
    const by = y - rr * 0.72;
    TL.art.circle(c, bx, by, 12, "#2e9e5b");
    c.strokeStyle = "#ffffff";
    c.lineWidth = 2.6;
    c.beginPath();
    c.arc(bx, by, 12, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = "#ffffff";
    c.lineWidth = 3.4;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(bx - 5.5, by + 0.5);
    c.lineTo(bx - 1.5, by + 4.5);
    c.lineTo(bx + 6, by - 4.5);
    c.stroke();
  },

  // Breathing hint ring around one unfound difference (both panels).
  hintRing: function hintRing(c, x, y, r, now) {
    const t = (now % 1300) / 1300;
    c.save();
    c.strokeStyle = "rgba(120,230,255," + (0.95 - t * 0.55) + ")";
    c.lineWidth = 5;
    c.setLineDash([12, 9]);
    c.lineDashOffset = -now / 28;
    c.beginPath();
    c.arc(x, y, r + 8 + Math.sin(now / 210) * 6, 0, Math.PI * 2);
    c.stroke();
    c.setLineDash([]);
    c.strokeStyle = "rgba(255,255,255,0.9)";
    c.lineWidth = 2.4;
    c.beginPath();
    c.arc(x, y, r - 4, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  },

  // Ambient drifting particles, identical over both panels so they
  // can never be mistaken for a difference.
  ambient: function ambient(c, panelX, now) {
    const kind = TL.scene().particle;
    const rnd = TL.seeded(9000 + TL.game.levelIndex * 131);
    c.save();
    TL.art.roundRect(c, panelX, TL.PANEL_Y, TL.PANEL_W, TL.PANEL_H, 16);
    c.clip();
    for (let i = 0; i < 26; i++) {
      const bx = rnd() * TL.PANEL_W;
      const by = rnd() * TL.PANEL_H;
      const sp = 0.4 + rnd() * 0.9;
      let x = bx;
      let y = by;
      let col = "rgba(255,230,160,0.75)";
      let r = 2.4;
      if (kind === "snow") {
        y = (by + now * 0.022 * sp) % TL.PANEL_H;
        x = bx + Math.sin(now / 900 + i) * 12;
        col = "rgba(255,255,255,0.85)";
        r = 2.8;
      } else if (kind === "bubble") {
        y = TL.PANEL_H - ((by + now * 0.03 * sp) % TL.PANEL_H);
        x = bx + Math.sin(now / 500 + i * 2) * 7;
        col = "rgba(255,255,255,0.55)";
        r = 3.4;
      } else if (kind === "petal") {
        y = (by + now * 0.016 * sp) % TL.PANEL_H;
        x = bx + Math.sin(now / 700 + i) * 20;
        col = "rgba(248,180,205,0.8)";
        r = 3.2;
      } else if (kind === "stardust") {
        x = bx + Math.sin(now / 1100 + i * 3) * 9;
        y = by + Math.cos(now / 1300 + i) * 7;
        col = "rgba(200,220,255," + (0.35 + 0.4 * Math.abs(Math.sin(now / 600 + i))) + ")";
        r = 2.2;
      } else {
        x = bx + Math.sin(now / 800 + i * 2.4) * 16;
        y = by + Math.cos(now / 1000 + i * 1.7) * 11;
        col = "rgba(255,232,150," + (0.3 + 0.55 * Math.abs(Math.sin(now / 520 + i * 2))) + ")";
        r = 2.6;
      }
      TL.art.circle(c, panelX + x, TL.PANEL_Y + y, r, col);
    }
    c.restore();
  },

  // Sparkle burst when a difference is found.
  burst: function burst(c, b, now) {
    const t = (now - b.born) / 900;
    if (t < 0 || t > 1) return;
    const rnd = TL.seeded(b.seed * 977 + 13);
    c.save();
    for (let i = 0; i < 16; i++) {
      const ang = rnd() * Math.PI * 2;
      const dist = (26 + rnd() * 52) * (1 - Math.pow(1 - t, 2));
      const x = b.x + Math.cos(ang) * dist;
      const y = b.y + Math.sin(ang) * dist - t * 18;
      c.globalAlpha = 1 - t;
      TL.art.circle(c, x, y, 3.4 - t * 2, i % 3 ? "#ffd98a" : "#ffffff");
    }
    c.strokeStyle = "rgba(255,217,138," + (0.85 * (1 - t)) + ")";
    c.lineWidth = 4;
    c.beginPath();
    c.arc(b.x, b.y, 18 + t * 46, 0, Math.PI * 2);
    c.stroke();
    c.restore();
  },

  // Red X flash for a wrong mark.
  wrongMark: function wrongMark(c, m, now) {
    const t = (now - m.born) / 1100;
    if (t < 0 || t > 1) return;
    const x = TL.PANEL_X[m.panel] + m.x;
    const y = TL.PANEL_Y + m.y;
    const s = 17 * (1 + Math.sin(Math.min(1, t * 2.4) * Math.PI) * 0.25);
    c.save();
    c.globalAlpha = 1 - t * t;
    c.strokeStyle = "#ffffff";
    c.lineWidth = 9;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x - s, y - s); c.lineTo(x + s, y + s);
    c.moveTo(x + s, y - s); c.lineTo(x - s, y + s);
    c.stroke();
    c.strokeStyle = "#e83a2e";
    c.lineWidth = 5.5;
    c.beginPath();
    c.moveTo(x - s, y - s); c.lineTo(x + s, y + s);
    c.moveTo(x + s, y - s); c.lineTo(x - s, y + s);
    c.stroke();
    c.restore();
  },
};

// Buttons currently on screen; input.js hit-tests the same list.
TL.uiButtons = function uiButtons() {
  const g = TL.game;
  if (g.screen === "menu") {
    return TL.scenes.map((scene, i) => ({
      id: "level-" + i,
      x: 70 + (i % 3) * 400,
      y: 252 + Math.floor(i / 3) * 252,
      w: 340,
      h: 228,
      label: scene.name,
    }));
  }
  if (g.screen === "complete") {
    const last = g.levelIndex >= TL.scenes.length - 1;
    return [
      { id: "next", x: 440, y: 566, w: 190, h: 56, label: last ? "Play again" : "Next scene" },
      { id: "replay", x: 650, y: 566, w: 190, h: 56, label: "Replay" },
      { id: "menu", x: 560, y: 634, w: 160, h: 46, label: "All scenes" },
    ];
  }
  if (g.screen === "timeout") {
    return [
      { id: "replay", x: 470, y: 540, w: 160, h: 56, label: "Try again" },
      { id: "menu", x: 650, y: 540, w: 160, h: 56, label: "All scenes" },
    ];
  }
  if (g.screen === "paused") {
    return [
      { id: "resume", x: 545, y: 430, w: 190, h: 56, label: "Resume" },
      { id: "replay", x: 545, y: 500, w: 190, h: 50, label: "Restart" },
      { id: "menu", x: 545, y: 562, w: 190, h: 50, label: "All scenes" },
    ];
  }
  return [
    { id: "hint", x: 26, y: 700, w: 196, h: 62, label: "Hint" },
    { id: "lens", x: 236, y: 700, w: 196, h: 62, label: "Magnifier" },
    { id: "pause", x: 446, y: 700, w: 150, h: 62, label: "Pause" },
    { id: "replay", x: 610, y: 700, w: 150, h: 62, label: "Restart" },
    { id: "menu", x: 774, y: 700, w: 150, h: 62, label: "Scenes" },
    { id: "mute", x: 938, y: 700, w: 150, h: 62, label: "Sound" },
  ];
};

TL.render.button = function drawButton(c, b, opts) {
  const o = opts || {};
  c.save();
  c.shadowColor = "rgba(0,0,0,0.45)";
  c.shadowBlur = 8;
  c.shadowOffsetY = 3;
  TL.art.roundRect(c, b.x, b.y, b.w, b.h, 15);
  c.fillStyle = o.active ? "#8a5a1e" : "#232650";
  c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  c.strokeStyle = o.active ? "#ffd98a" : "rgba(232,184,96,0.75)";
  c.lineWidth = 2.2;
  c.stroke();
  c.fillStyle = "#f7ead0";
  c.font = "bold " + (o.font || 21) + "px Georgia, serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(o.text || b.label, b.x + b.w / 2, b.y + b.h / 2 + (o.sub ? -11 : 1));
  if (o.sub) {
    c.font = "15px Georgia, serif";
    c.fillStyle = "#c9bfe0";
    c.fillText(o.sub, b.x + b.w / 2, b.y + b.h / 2 + 17);
  }
  c.restore();
};

// Top HUD: title, scene, the big remaining counter, score, combo, clock.
TL.render.hud = function drawHud(c, now) {
  const g = TL.game;
  const scene = TL.scene();
  c.textBaseline = "middle";
  c.textAlign = "left";
  c.fillStyle = "#e8b860";
  c.font = "bold 17px Georgia, serif";
  c.fillText("T W I N   L A N T E R N S", 28, 26);
  c.fillStyle = "#fff6e0";
  c.font = "bold 34px Georgia, serif";
  c.fillText(scene.name, 28, 62);
  c.fillStyle = "#c9bfe0";
  c.font = "17px Georgia, serif";
  c.fillText("Scene " + (g.levelIndex + 1) + " of " + TL.scenes.length + " · " + scene.tagline, 28, 96);
  // Scene progress pips sit under the tagline, clear of the counter pill.
  for (let i = 0; i < TL.scenes.length; i++) {
    const px = 36 + i * 26;
    TL.art.circle(c, px, 114, 5, g.progress[i].done ? "#f5b921" : "rgba(255,255,255,0.18)");
    if (i === g.levelIndex) {
      c.strokeStyle = "#ffffff";
      c.lineWidth = 2.2;
      c.beginPath();
      c.arc(px, 114, 8, 0, Math.PI * 2);
      c.stroke();
    }
  }
  // Centre counter pill: the number the whole game hangs on.
  const left = TL.remaining();
  c.save();
  c.shadowColor = "rgba(0,0,0,0.5)";
  c.shadowBlur = 12;
  TL.art.roundRect(c, 486, 12, 308, 104, 24);
  c.fillStyle = left === 0 ? "#1d5a34" : "#3a1e4e";
  c.fill();
  c.shadowBlur = 0;
  c.strokeStyle = "#f5b921";
  c.lineWidth = 3;
  c.stroke();
  c.restore();
  c.textAlign = "center";
  c.fillStyle = "#ffd98a";
  c.font = "bold 58px Georgia, serif";
  c.fillText(String(left), 566, 56);
  c.fillStyle = "#fff6e0";
  c.font = "bold 27px Georgia, serif";
  c.fillText("REMAINING", 682, 46);
  c.font = "16px Georgia, serif";
  c.fillStyle = "#c9bfe0";
  c.fillText("of " + scene.diffs.length + " differences", 682, 76);
  scene.diffs.forEach((d, i) => {
    TL.art.circle(c, 640 - (scene.diffs.length - 1) * 13 + i * 26, 99, 7, g.found[i] ? "#f5b921" : "rgba(255,255,255,0.22)");
  });
  // Score, combo and clock on the right.
  c.textAlign = "right";
  c.fillStyle = "#c9bfe0";
  c.font = "bold 15px Georgia, serif";
  c.fillText("SCORE", 1252, 24);
  c.fillStyle = "#fff6e0";
  c.font = "bold 36px Georgia, serif";
  c.fillText(String(g.score), 1252, 56);
  const urgent = g.timeLeft <= 30 && g.screen === "playing";
  c.fillStyle = urgent && Math.floor(now / 400) % 2 ? "#ff7a5e" : "#ffd98a";
  c.font = "bold 30px Georgia, serif";
  c.fillText(TL.formatTime(g.timeLeft), 1252, 96);
  c.textAlign = "left";
  if (g.combo >= 2) {
    c.fillStyle = "#ff9d3a";
    c.font = "bold 24px Georgia, serif";
    c.fillText("★ COMBO x" + g.combo, 836, 40);
    c.fillStyle = "rgba(255,157,58,0.35)";
    c.fillRect(836, 58, 150, 7);
    c.fillStyle = "#ff9d3a";
    c.fillRect(836, 58, 150 * Math.max(0, g.comboClock / 8), 7);
  } else {
    c.fillStyle = "#8a86b8";
    c.font = "17px Georgia, serif";
    c.fillText("Find quickly to build a combo", 836, 44);
  }
  c.fillStyle = "#c9bfe0";
  c.font = "17px Georgia, serif";
  c.fillText("Mistakes " + g.mistakes + " · Hints " + g.hintsLeft, 836, 96);
  // Timer bar across the stage.
  const frac = Math.max(0, g.timeLeft / Math.max(1, g.timeTotal));
  c.fillStyle = "rgba(255,255,255,0.14)";
  c.fillRect(0, 124, TL.STAGE_W, 7);
  c.fillStyle = frac < 0.18 ? "#e83a2e" : frac < 0.4 ? "#f08a2e" : "#f5b921";
  c.fillRect(0, 124, TL.STAGE_W * frac, 7);
};

// One picture panel with its label chip, markers and hint ring.
TL.render.panel = function drawPanel(c, panel, now) {
  const g = TL.game;
  const x = TL.PANEL_X[panel];
  const y = TL.PANEL_Y;
  c.save();
  c.shadowColor = "rgba(0,0,0,0.6)";
  c.shadowBlur = 18;
  c.shadowOffsetY = 6;
  TL.art.roundRect(c, x, y, TL.PANEL_W, TL.PANEL_H, 16);
  c.fillStyle = "#10122e";
  c.fill();
  c.restore();
  c.save();
  TL.art.roundRect(c, x, y, TL.PANEL_W, TL.PANEL_H, 16);
  c.clip();
  if (TL.render.panelCanvas[panel]) {
    c.drawImage(TL.render.panelCanvas[panel], x, y, TL.PANEL_W, TL.PANEL_H);
  }
  c.restore();
  TL.render.ambient(c, x, now);
  TL.art.roundRect(c, x, y, TL.PANEL_W, TL.PANEL_H, 16);
  c.strokeStyle = "rgba(245,185,33,0.9)";
  c.lineWidth = 3;
  c.stroke();
  // Label chip.
  const label = panel === 0 ? "ORIGINAL" : "TWIN — spot the changes";
  c.font = "bold 17px Georgia, serif";
  const tw = c.measureText(label).width + 30;
  TL.art.roundRect(c, x + 14, y + 12, tw, 34, 17);
  c.fillStyle = "rgba(16,18,46,0.82)";
  c.fill();
  c.strokeStyle = "rgba(245,185,33,0.8)";
  c.lineWidth = 1.8;
  c.stroke();
  c.fillStyle = "#ffd98a";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(label, x + 14 + tw / 2, y + 30);
  // Found rings on both panels; hint ring breathes on both too.
  TL.scene().diffs.forEach((d, i) => {
    if (g.found[i]) TL.render.foundRing(c, x + d.x, y + d.y, Math.min(d.r, 38), now, i);
  });
  if (g.hintIndex >= 0 && now < g.hintUntil && !g.found[g.hintIndex]) {
    const d = TL.scene().diffs[g.hintIndex];
    TL.render.hintRing(c, x + d.x, y + d.y, Math.min(d.r, 38), now);
  }
  for (const m of g.wrongMarks) {
    if (m.panel === panel) TL.render.wrongMark(c, m, now);
  }
};

// Circular 2x magnifier lens following the pointer or crosshair.
TL.render.magnifier = function drawMagnifier(c) {
  const g = TL.game;
  let panel = g.pointer.panel;
  let px = g.pointer.x - TL.PANEL_X[panel];
  let py = g.pointer.y - TL.PANEL_Y;
  if (g.crosshair.active) {
    panel = g.crosshair.panel;
    px = g.crosshair.x;
    py = g.crosshair.y;
  }
  if (panel < 0 || !TL.render.panelCanvas[panel]) return;
  const cx = TL.PANEL_X[panel] + px;
  const cy = TL.PANEL_Y + py;
  const R = 98;
  c.save();
  c.shadowColor = "rgba(0,0,0,0.65)";
  c.shadowBlur = 20;
  TL.art.circle(c, cx, cy, R, "#10122e");
  c.restore();
  c.save();
  c.beginPath();
  c.arc(cx, cy, R - 4, 0, Math.PI * 2);
  c.clip();
  // Panel canvases are 2x; a 196px source window shown at 196px = 2x zoom.
  c.drawImage(TL.render.panelCanvas[panel], px * 2 - 98, py * 2 - 98, 196, 196, cx - R, cy - R, R * 2, R * 2);
  TL.scene().diffs.forEach((d, i) => {
    if (g.found[i]) TL.render.foundRing(c, cx + (d.x - px) * 2, cy + (d.y - py) * 2, Math.min(d.r, 38) * 2, performance.now(), i);
  });
  c.restore();
  c.strokeStyle = "#f5b921";
  c.lineWidth = 5;
  c.beginPath();
  c.arc(cx, cy, R - 2, 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = "rgba(255,255,255,0.85)";
  c.lineWidth = 2;
  c.beginPath();
  c.arc(cx, cy, R - 8, 0, Math.PI * 2);
  c.stroke();
  TL.art.line(c, cx + R * 0.68, cy + R * 0.68, cx + R * 0.68 + 44, cy + R * 0.68 + 44, "#8a5a2b", 13);
  TL.art.roundRect(c, cx - 46, cy - R - 30, 92, 28, 14);
  c.fillStyle = "rgba(16,18,46,0.88)";
  c.fill();
  c.fillStyle = "#ffd98a";
  c.font = "bold 17px Georgia, serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("2× ZOOM", cx, cy - R - 15);
};

// Bottom control bar: hint lanterns, lens, pause, restart, scenes, sound.
TL.render.bottomBar = function drawBottomBar(c) {
  const g = TL.game;
  for (const b of TL.uiButtons()) {
    if (b.id === "hint") {
      TL.render.button(c, b, { text: "Hint  (H)", sub: g.hintsLeft + " lanterns · -150 pts", active: g.hintIndex >= 0 });
    } else if (b.id === "lens") {
      TL.render.button(c, b, { text: "Magnifier  (Z)", sub: g.magnifier ? "on — move over a picture" : "hold Z or tap to toggle", active: g.magnifier });
    } else if (b.id === "mute") {
      TL.render.button(c, b, { text: TL.audio.muted ? "Muted" : "Sound on", sub: "press M", active: TL.audio.muted });
    } else if (b.id === "pause") {
      TL.render.button(c, b, { text: "❚❚ Pause", sub: "press P" });
    } else if (b.id === "replay") {
      TL.render.button(c, b, { text: "↻ Restart", sub: "press R" });
    } else if (b.id === "menu") {
      TL.render.button(c, b, { text: "Scenes", sub: "press L" });
    }
  }
  c.fillStyle = "#8a86b8";
  c.font = "16px Georgia, serif";
  c.textAlign = "left";
  c.textBaseline = "middle";
  c.fillText("Click either picture", 1112, 712);
  c.fillText("to mark a change.", 1112, 736);
  c.fillText("Arrows + Enter work too.", 1112, 760);
};

// Toast message pill centred over the panels' lower edge.
TL.render.toast = function drawToast(c, now) {
  const g = TL.game;
  if (!g.message || now > g.messageUntil) return;
  c.font = "bold 22px Georgia, serif";
  const tw = c.measureText(g.message).width + 52;
  const x = 640 - tw / 2;
  const y = 622;
  c.save();
  c.shadowColor = "rgba(0,0,0,0.55)";
  c.shadowBlur = 12;
  TL.art.roundRect(c, x, y, tw, 46, 23);
  c.fillStyle = "rgba(24,20,56,0.92)";
  c.fill();
  c.shadowBlur = 0;
  c.strokeStyle = "#f5b921";
  c.lineWidth = 2.2;
  c.stroke();
  c.restore();
  c.fillStyle = "#fff6e0";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(g.message, 640, y + 24);
};

// Rising score floaters.
TL.render.floaters = function drawFloaters(c, now) {
  for (const f of TL.game.floaters) {
    const t = (now - f.born) / 1500;
    if (t < 0 || t > 1) continue;
    c.save();
    c.globalAlpha = 1 - t * t;
    c.font = "bold 30px Georgia, serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineWidth = 5;
    c.strokeStyle = "rgba(16,18,46,0.85)";
    const y = f.y - t * 56;
    c.strokeText(f.text, f.x, y);
    c.fillStyle = f.color;
    c.fillText(f.text, f.x, y);
    c.restore();
  }
};

// Keyboard crosshair on the active panel.
TL.render.crosshair = function drawCrosshair(c, now) {
  const g = TL.game;
  if (!g.crosshair.active || g.screen !== "playing") return;
  const x = TL.PANEL_X[g.crosshair.panel] + g.crosshair.x;
  const y = TL.PANEL_Y + g.crosshair.y;
  const r = 26 + Math.sin(now / 260) * 3;
  c.save();
  c.strokeStyle = "rgba(16,18,46,0.8)";
  c.lineWidth = 6;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = "#7ae0ff";
  c.lineWidth = 3.2;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    TL.art.line(c, x + dx * (r - 7), y + dy * (r - 7), x + dx * (r + 9), y + dy * (r + 9), "#7ae0ff", 3.2);
  }
  TL.art.circle(c, x, y, 3, "#ffffff");
  c.restore();
};

// Dimmed backdrop shared by pause / complete / timeout overlays.
TL.render.veil = function drawVeil(c, alpha) {
  c.fillStyle = "rgba(10,12,34," + alpha + ")";
  c.fillRect(0, 0, TL.STAGE_W, TL.STAGE_H);
};

// Level-select menu with a painted preview card per scene.
TL.render.menu = function drawMenu(c, now) {
  TL.render.prepareThumbs();
  c.textAlign = "center";
  c.textBaseline = "middle";
  TL.art.lantern(c, 330, 92, 30, "#d9402e");
  TL.art.lantern(c, 950, 92, 30, "#2ea8a0");
  c.fillStyle = "#ffd98a";
  c.font = "bold 64px Georgia, serif";
  c.fillText("Twin Lanterns", 640, 76);
  c.fillStyle = "#fff6e0";
  c.font = "26px Georgia, serif";
  c.fillText("Spot the difference — two pictures, a handful of quiet changes", 640, 128);
  c.fillStyle = "#c9bfe0";
  c.font = "19px Georgia, serif";
  c.fillText("Click either picture to mark a change. Wrong marks cost 5 seconds; hints cost 150 points.", 640, 164);
  c.fillText("Keyboard: arrows + Enter to mark · H hint · Z magnifier · P pause · M mute", 640, 192);
  const totalStars = TL.game.progress.reduce((sum, p) => sum + p.stars, 0);
  c.fillStyle = "#ffd98a";
  c.font = "bold 20px Georgia, serif";
  c.fillText("★ " + totalStars + " / " + TL.scenes.length * 3 + " stars earned", 640, 222);
  for (const b of TL.uiButtons()) {
    const i = Number(b.id.split("-")[1]);
    const scene = TL.scenes[i];
    const prog = TL.game.progress[i];
    c.save();
    c.shadowColor = "rgba(0,0,0,0.55)";
    c.shadowBlur = 14;
    c.shadowOffsetY = 5;
    TL.art.roundRect(c, b.x, b.y, b.w, b.h, 18);
    c.fillStyle = "#1d2050";
    c.fill();
    c.restore();
    c.save();
    TL.art.roundRect(c, b.x + 10, b.y + 10, b.w - 20, 140, 12);
    c.clip();
    c.drawImage(TL.render.thumbs[i], b.x + 10, b.y + 10, b.w - 20, 140);
    c.restore();
    TL.art.roundRect(c, b.x, b.y, b.w, b.h, 18);
    c.strokeStyle = prog.done ? "#f5b921" : "rgba(232,184,96,0.55)";
    c.lineWidth = prog.done ? 3.2 : 2;
    c.stroke();
    c.textAlign = "left";
    c.fillStyle = "#fff6e0";
    c.font = "bold 25px Georgia, serif";
    c.fillText((i + 1) + ". " + scene.name, b.x + 18, b.y + 176);
    c.fillStyle = "#c9bfe0";
    c.font = "17px Georgia, serif";
    c.fillText(scene.diffs.length + " differences · " + TL.formatTime(scene.seconds), b.x + 18, b.y + 204);
    c.textAlign = "right";
    c.font = "bold 24px Georgia, serif";
    c.fillStyle = "#ffd98a";
    c.fillText("★★★".slice(0, prog.stars) + "☆☆☆".slice(0, 3 - prog.stars), b.x + b.w - 18, b.y + 178);
    if (prog.best) {
      c.font = "16px Georgia, serif";
      c.fillStyle = "#c9bfe0";
      c.fillText("best " + prog.best, b.x + b.w - 18, b.y + 204);
    }
    c.textAlign = "center";
  }
};

// Celebration card over the finished panels (rings stay visible).
TL.render.complete = function drawComplete(c, now) {
  const g = TL.game;
  TL.render.veil(c, 0.42);
  c.save();
  c.shadowColor = "rgba(0,0,0,0.6)";
  c.shadowBlur = 24;
  TL.art.roundRect(c, 390, 196, 500, 500, 26);
  c.fillStyle = "rgba(24,22,60,0.96)";
  c.fill();
  c.shadowBlur = 0;
  c.strokeStyle = "#f5b921";
  c.lineWidth = 3;
  c.stroke();
  c.restore();
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "#ffd98a";
  c.font = "bold 46px Georgia, serif";
  c.fillText("Scene complete!", 640, 252);
  c.fillStyle = "#fff6e0";
  c.font = "23px Georgia, serif";
  c.fillText(TL.scene().name + " — every difference found", 640, 294);
  for (let i = 0; i < 3; i++) {
    const sx = 640 + (i - 1) * 92;
    const earned = i < g.lastStars;
    const pop = 1 + Math.max(0, Math.sin(now / 380 + i)) * 0.06;
    c.save();
    c.translate(sx, 356);
    c.scale(pop, pop);
    c.fillStyle = earned ? "#f5b921" : "rgba(255,255,255,0.16)";
    c.beginPath();
    for (let k = 0; k < 10; k++) {
      const ang = -Math.PI / 2 + k * Math.PI / 5;
      const rad = k % 2 ? 17 : 38;
      const px = Math.cos(ang) * rad;
      const py = Math.sin(ang) * rad;
      if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
    c.restore();
  }
  c.font = "22px Georgia, serif";
  c.fillStyle = "#c9bfe0";
  const rows = [
    ["Time left", TL.formatTime(g.timeLeft) + "  (+" + g.lastBonus + ")"],
    ["Best combo", "x" + Math.max(1, g.bestCombo)],
    ["Mistakes", String(g.mistakes)],
    ["Hints used", String(g.hintsUsed)],
  ];
  rows.forEach(([k, v], i) => {
    c.textAlign = "left";
    c.fillText(k, 470, 414 + i * 30);
    c.textAlign = "right";
    c.fillStyle = "#fff6e0";
    c.fillText(v, 810, 414 + i * 30);
    c.fillStyle = "#c9bfe0";
  });
  c.textAlign = "center";
  c.fillStyle = "#ffd98a";
  c.font = "bold 34px Georgia, serif";
  c.fillText("Score " + g.score, 640, 540);
  for (const b of TL.uiButtons()) TL.render.button(c, b, { active: b.id === "next" });
};

// Time-out card: how many were still hiding.
TL.render.timeout = function drawTimeout(c) {
  const g = TL.game;
  TL.render.veil(c, 0.5);
  TL.art.roundRect(c, 415, 240, 450, 380, 26);
  c.fillStyle = "rgba(24,22,60,0.96)";
  c.fill();
  c.strokeStyle = "#e8862e";
  c.lineWidth = 3;
  c.stroke();
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "#ffb08a";
  c.font = "bold 46px Georgia, serif";
  c.fillText("The lanterns dim…", 640, 312);
  c.fillStyle = "#fff6e0";
  c.font = "25px Georgia, serif";
  c.fillText(TL.remaining() + " difference" + (TL.remaining() === 1 ? " was" : "s were") + " still hiding", 640, 368);
  c.fillStyle = "#c9bfe0";
  c.font = "21px Georgia, serif";
  c.fillText("You found " + g.found.filter(Boolean).length + " of " + TL.scene().diffs.length + " · Score " + g.score, 640, 410);
  c.fillText("Try the magnifier (hold Z) on busy corners.", 640, 448);
  for (const b of TL.uiButtons()) TL.render.button(c, b, { active: b.id === "replay" });
};

// Pause card.
TL.render.paused = function drawPaused(c) {
  TL.render.veil(c, 0.55);
  TL.art.roundRect(c, 465, 268, 350, 356, 26);
  c.fillStyle = "rgba(24,22,60,0.96)";
  c.fill();
  c.strokeStyle = "#e8b860";
  c.lineWidth = 3;
  c.stroke();
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "#ffd98a";
  c.font = "bold 44px Georgia, serif";
  c.fillText("Paused", 640, 336);
  c.fillStyle = "#c9bfe0";
  c.font = "20px Georgia, serif";
  c.fillText(TL.remaining() + " remaining · " + TL.formatTime(TL.game.timeLeft) + " on the clock", 640, 382);
  for (const b of TL.uiButtons()) TL.render.button(c, b, { active: b.id === "resume" });
};

// One full frame.
TL.render.draw = function draw(c, now) {
  const g = TL.game;
  const bg = c.createLinearGradient(0, 0, 0, TL.STAGE_H);
  bg.addColorStop(0, "#171b42");
  bg.addColorStop(0.6, "#12163a");
  bg.addColorStop(1, "#0d1030");
  c.fillStyle = bg;
  c.fillRect(0, 0, TL.STAGE_W, TL.STAGE_H);
  TL.art.stars(c, 4242, 90, 800, "#aab8e8", 1.2);
  c.save();
  if (g.shake > 0) {
    c.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake);
  }
  if (g.screen === "menu") {
    TL.render.menu(c, now);
    c.restore();
    return;
  }
  TL.render.hud(c, now);
  TL.render.panel(c, 0, now);
  TL.render.panel(c, 1, now);
  // Twin-lantern emblem in the centre gap.
  TL.art.circle(c, 640, 408, 21, "#232650");
  c.strokeStyle = "#f5b921";
  c.lineWidth = 2.4;
  c.beginPath();
  c.arc(640, 408, 21, 0, Math.PI * 2);
  c.stroke();
  TL.art.lantern(c, 631, 408, 9, "#d9402e");
  TL.art.lantern(c, 650, 408, 9, "#2ea8a0");
  for (const b of g.bursts) TL.render.burst(c, b, now);
  TL.render.crosshair(c, now);
  if (g.magnifier && g.screen === "playing") TL.render.magnifier(c);
  TL.render.floaters(c, now);
  TL.render.toast(c, now);
  if (g.screen === "playing") TL.render.bottomBar(c);
  if (g.screen === "paused") TL.render.paused(c);
  if (g.screen === "complete") TL.render.complete(c, now);
  if (g.screen === "timeout") TL.render.timeout(c);
  c.restore();
};
