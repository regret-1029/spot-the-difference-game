// Twin Lanterns scenes 1-2: Night Market and Harbor Dawn.
// Each painter draws the original (alt=false) or its twin (alt=true);
// the twin branches at exactly the spots listed in `diffs`.
"use strict";
window.TL = window.TL || {};
TL.scenes = TL.scenes || [];

function paintNightMarket(c, alt) {
  const A = TL.art;
  A.sky(c, [[0, "#141a3d"], [0.45, "#2b2a5e"], [0.78, "#5a3560"], [1, "#7a4460"]]);
  A.stars(c, 1101, 130, 300, "#ffeec4", 1.7);
  // D1: the moon is full in the original, a crescent in the twin.
  A.moon(c, 502, 80, 34, alt ? 0.32 : 1, "#f7ead0", "#262a5c");
  A.bulbString(c, -10, 36, 300, 66, 46, 11, ["#ffd98a", "#ff9d7a", "#a8e6cf"], 31);
  A.bulbString(c, 300, 66, 612, 30, 40, 11, ["#ffd98a", "#ffb3c8", "#ffe9a8"], 47);
  // Distant rooftops and chimneys.
  A.poly(c, [[0, 252], [0, 196], [70, 168], [150, 196], [150, 252]], "#23204a");
  A.poly(c, [[140, 252], [140, 182], [235, 150], [330, 182], [330, 252]], "#2a2654");
  A.poly(c, [[330, 252], [330, 190], [430, 158], [540, 190], [600, 172], [600, 252]], "#211e46");
  A.rect(c, 96, 150, 16, 34, "#1c1940");
  A.rect(c, 470, 140, 16, 36, "#1c1940");
  for (const [wx, wy] of [[44, 214], [104, 222], [196, 206], [262, 216], [386, 214], [500, 220], [556, 208]]) {
    A.rect(c, wx, wy, 13, 17, "#ffcf7d");
    A.glow(c, wx + 6, wy + 8, 18, "rgba(255,205,110,0.5)", 0.5);
  }
  // D3: a cat sits on the right rooftop; the twin roof is empty.
  if (!alt) A.cat(c, 448, 196, 1.05, "#17142e", false);
  // Hanging lanterns over the lane.
  A.line(c, 110, 96, 110, 118, "#17142e", 2.4);
  // D2: the big left lantern burns red, or teal in the twin.
  A.lantern(c, 110, 152, 33, alt ? "#2ea8a0" : "#d9402e");
  A.line(c, 492, 150, 492, 170, "#17142e", 2.4);
  A.lantern(c, 492, 198, 26, "#e8862e");
  A.line(c, 302, 108, 302, 126, "#17142e", 2.2);
  A.lantern(c, 302, 150, 22, "#e8b860");
  // Left stall: tea house counter.
  A.rect(c, 26, 300, 228, 196, "#4a2c3a");
  A.rect(c, 26, 300, 228, 14, "#5d3849");
  // D7: awning stripe count changes in the twin.
  A.awning(c, 18, 258, 244, 40, "#c93b2e", "#f3e5c3", alt ? 5 : 8);
  // D4: the stall sign reads TEA, or SOUP in the twin.
  A.sign(c, 78, 322, 124, 38, alt ? "SOUP" : "TEA", "#2c1e33", "#ffd98a");
  A.rect(c, 40, 392, 200, 12, "#7a4a2a");
  for (let i = 0; i < 5; i++) { // teapots and cups on the shelf
    const px = 58 + i * 40;
    A.ellipse(c, px, 382, 13, 10, ["#2ea8a0", "#e8b860", "#c95d8a", "#7ab648", "#5d8ac9"][i]);
    A.circle(c, px, 371, 4, "#2c1e33");
    A.line(c, px + 12, 380, px + 20, 374, "#2c1e33", 3);
  }
  A.rect(c, 34, 448, 212, 48, "#6b3f2a");
  A.rect(c, 34, 448, 212, 9, "#8a5a34");
  for (let i = 0; i < 6; i++) A.ellipse(c, 58 + i * 34, 440, 13, 9, i % 2 ? "#e8d9b8" : "#d9c49a");
  A.person(c, 140, 448, 92, "#7a4a8a", "#eec39a", false, "#3a2a4a");
  // Right stall: fruit and lanterns.
  A.rect(c, 352, 300, 222, 196, "#3d2c4a");
  A.rect(c, 352, 300, 222, 14, "#4e3a5e");
  A.awning(c, 344, 258, 238, 40, "#2e7a6b", "#f3e5c3", 8);
  A.sign(c, 404, 322, 118, 38, "FRUIT", "#2c1e33", "#a8e6cf");
  A.rect(c, 360, 448, 206, 48, "#6b3f2a");
  A.rect(c, 360, 448, 206, 9, "#8a5a34");
  // D5: the orange pyramid loses its top row in the twin.
  const rows = alt ? [5, 4] : [5, 4, 3];
  rows.forEach((n, rI) => {
    for (let i = 0; i < n; i++) {
      A.circle(c, 428 + i * 26 + rI * 13, 436 - rI * 21, 12, "#f08a2e");
      A.circle(c, 424 + i * 26 + rI * 13, 432 - rI * 21, 3.4, "rgba(255,255,255,0.5)");
    }
  });
  for (let i = 0; i < 4; i++) { // melons beside the oranges
    A.ellipse(c, 388 + i * 8, 434 - (i % 2) * 20, 15, 12, "#4d8a4a");
    A.line(c, 380 + i * 8, 424 - (i % 2) * 20, 396 + i * 8, 444 - (i % 2) * 20, "rgba(30,80,40,0.6)", 2);
  }
  A.person(c, 532, 448, 92, "#2e6b8a", "#d9a878", true, "#20303a");
  // Centre lane, shoppers and a child with a balloon.
  A.poly(c, [[246, 540], [282, 380], [330, 380], [366, 540]], "#3a2a4e");
  A.poly(c, [[282, 540], [300, 380], [316, 380], [330, 540]], "rgba(255,205,110,0.16)");
  A.person(c, 272, 512, 104, "#c95d3a", "#eec39a", false, "#5a2e1e");
  A.person(c, 348, 520, 110, "#3a6b4f", "#c98a5e", true, null);
  A.person(c, 306, 506, 64, "#e8b860", "#eec39a", false, "#c93b2e");
  // D6: the child's balloon drifts right in the twin.
  const bx = alt ? 352 : 318;
  A.line(c, 312, 462, bx, 392, "rgba(255,240,210,0.85)", 1.6);
  A.ellipse(c, bx, 368, 19, 24, "#e84a6b");
  A.ellipse(c, bx - 6, 358, 6, 10, "rgba(255,255,255,0.45)");
  A.poly(c, [[bx - 4, 392], [bx + 4, 392], [bx, 398]], "#b82e4e");
  // Ground, crates, stools and a sleeping dog.
  A.rect(c, 0, 496, 600, 44, "#2c2140");
  A.crate(c, 16, 498, 38);
  A.crate(c, 546, 500, 36);
  A.rect(c, 196, 506, 34, 8, "#8a5a34");
  A.rect(c, 202, 514, 6, 18, "#6b3f2a");
  A.rect(c, 218, 514, 6, 18, "#6b3f2a");
  A.ellipse(c, 420, 522, 30, 12, "#8a6a4a");
  A.circle(c, 448, 516, 11, "#8a6a4a");
  A.ellipse(c, 444, 508, 5, 9, "#6b4a2f");
  A.line(c, 392, 518, 378, 508, "#8a6a4a", 6);
  A.bulbString(c, 20, 238, 580, 238, 30, 15, ["#ffd98a", "#ff9d7a", "#a8e6cf", "#ffb3c8"], 83);
}

TL.scenes.push({
  id: "night-market",
  name: "Night Market",
  tagline: "Lanterns, tea steam and one rooftop cat",
  seconds: 150,
  particle: "firefly",
  paint: paintNightMarket,
  diffs: [
    { x: 502, y: 80, r: 44, label: "The moon changed its phase" },
    { x: 110, y: 152, r: 42, label: "The big lantern changed colour" },
    { x: 448, y: 172, r: 38, label: "The rooftop cat vanished" },
    { x: 140, y: 341, r: 40, label: "The stall sign was repainted" },
    { x: 468, y: 412, r: 42, label: "The orange pyramid shrank" },
    { x: 335, y: 368, r: 42, label: "The balloon drifted sideways" },
    { x: 140, y: 278, r: 44, label: "The awning stripes changed" },
  ],
});

function paintHarborDawn(c, alt) {
  const A = TL.art;
  A.sky(c, [[0, "#2e4a7a"], [0.38, "#7a7ab0"], [0.62, "#e89a7a"], [0.74, "#f7c98a"], [1, "#f7c98a"]]);
  A.stars(c, 2202, 46, 150, "#ffeec4", 1.4);
  A.glow(c, 150, 330, 190, "rgba(255,190,110,0.65)", 0.9);
  A.circle(c, 150, 336, 42, "#ffd98a");
  A.circle(c, 150, 336, 34, "#ffe9b0");
  // Clouds catching the dawn.
  for (const [cx, cy, s, col] of [[90, 96, 1, "#8a7ab0"], [300, 70, 1.25, "#9a86b8"], [470, 120, 0.9, "#7a6ba8"], [210, 160, 0.8, "#b08aa8"]]) {
    A.ellipse(c, cx, cy, 56 * s, 21 * s, col);
    A.ellipse(c, cx - 32 * s, cy + 8 * s, 38 * s, 15 * s, col);
    A.ellipse(c, cx + 36 * s, cy + 7 * s, 42 * s, 16 * s, col);
    A.ellipse(c, cx - 8 * s, cy - 13 * s, 34 * s, 15 * s, col);
    A.ellipse(c, cx, cy + 11 * s, 58 * s, 10 * s, "rgba(247,180,130,0.55)");
  }
  // D3: one gull of the flock is missing in the twin.
  const gulls = [[120, 140, 1], [196, 112, 0.8], [268, 146, 1.1], [356, 104, 0.75], [420, 158, 0.9]];
  gulls.forEach(([gx, gy, gs], i) => {
    if (alt && i === 2) return;
    A.bird(c, gx, gy, gs, "#2c3350");
  });
  // Far headland and sea.
  A.poly(c, [[0, 356], [120, 322], [260, 348], [380, 356], [380, 380], [0, 380]], "#4a4a7a");
  A.sky(c, [[0.66, "rgba(0,0,0,0)"], [0.665, "#3a6b8a"], [0.82, "#2e5a7a"], [1, "#244a68"]]);
  const rnd = TL.seeded(99);
  for (let i = 0; i < 90; i++) { // wave sparkles, identical in both panels
    const wx = rnd() * 600;
    const wy = 368 + rnd() * 162;
    const len = 8 + rnd() * 26;
    A.line(c, wx, wy, wx + len, wy, rnd() > 0.6 ? "rgba(255,217,138,0.55)" : "rgba(200,230,245,0.4)", 2.2);
  }
  for (let i = 0; i < 16; i++) { // sun path glitter
    const gy = 376 + i * 10;
    A.line(c, 150 - 14 - rnd() * 30, gy, 150 + 14 + rnd() * 30, gy, "rgba(255,217,138,0.75)", 3);
  }
  // Big sailboat, centre-left.
  A.line(c, 196, 262, 196, 402, "#4a3226", 5);
  A.poly(c, [[202, 272], [202, 392], [268, 392]], "#f7f0dc");
  A.poly(c, [[190, 284], [190, 392], [138, 392]], "#e8dcc0");
  // D2: the sail's red sun emblem is gone in the twin.
  if (!alt) {
    A.circle(c, 222, 344, 17, "#c93b2e");
    A.circle(c, 216, 338, 5, "rgba(255,255,255,0.5)");
  }
  // D7: the mast pennant flies the other way in the twin.
  A.poly(c, alt ? [[196, 258], [196, 274], [162, 266]] : [[196, 258], [196, 274], [232, 266]], "#e8862e");
  A.poly(c, [[128, 402], [282, 402], [256, 434], [152, 434]], "#8a4a2e");
  A.rect(c, 128, 402, 154, 9, "#a85e38");
  A.circle(c, 176, 420, 7, "#ffd98a");
  A.circle(c, 208, 420, 7, "#ffd98a");
  A.circle(c, 240, 420, 7, "#ffd98a");
  A.person(c, 214, 402, 52, "#2e6b8a", "#eec39a", false, "#c93b2e");
  // Small fishing boat, left.
  A.poly(c, [[28, 452], [138, 452], [118, 478], [48, 478]], "#2e7a6b");
  A.rect(c, 28, 452, 110, 8, "#3a9682");
  A.line(c, 84, 452, 84, 398, "#4a3226", 4);
  A.poly(c, [[88, 404], [88, 448], [122, 448]], "#f3e5c3");
  A.person(c, 62, 452, 46, "#c95d3a", "#c98a5e", true, "#e8b860");
  A.line(c, 52, 424, 16, 452, "#2c3350", 2.2);
  // Lighthouse on its rocks, right.
  A.poly(c, [[420, 540], [452, 452], [560, 452], [600, 540]], "#3d3f59");
  A.poly(c, [[452, 452], [500, 470], [470, 540], [420, 540]], "#33354d");
  A.poly(c, [[492, 452], [518, 160], [548, 160], [566, 452]], "#f3ead8");
  // D1: lighthouse bands are red, or teal in the twin.
  const band = alt ? "#2ea8a0" : "#c93b2e";
  A.poly(c, [[498, 392], [503, 330], [558, 330], [561, 392]], band);
  A.poly(c, [[508, 272], [513, 214], [552, 214], [555, 272]], band);
  A.rect(c, 520, 288, 18, 26, "#ffd98a");
  c.strokeStyle = "#4a3226";
  c.lineWidth = 2.6;
  c.strokeRect(520, 288, 18, 26);
  A.roundRect(c, 516, 402, 26, 50, 11);
  c.fillStyle = "#5a3d26";
  c.fill();
  A.rect(c, 506, 142, 54, 20, "#33354d");
  // D6: the lamp is lit, or dark in the twin.
  if (!alt) {
    A.glow(c, 533, 128, 74, "rgba(255,220,140,0.8)", 0.95);
    A.poly(c, [[512, 118], [380, 84], [384, 140], [512, 140]], "rgba(255,230,160,0.28)");
  }
  A.rect(c, 514, 108, 38, 36, alt ? "#3c4666" : "#ffe9a8");
  c.strokeStyle = "#33354d";
  c.lineWidth = 3;
  c.strokeRect(514, 108, 38, 36);
  A.line(c, 533, 108, 533, 144, "#33354d", 2.4);
  A.poly(c, [[504, 108], [533, 78], [562, 108]], "#c93b2e");
  A.circle(c, 533, 74, 5, "#33354d");
  // Pier, crates and barrels, bottom-left foreground.
  A.rect(c, 0, 492, 300, 14, "#6b4a2f");
  for (let i = 0; i < 6; i++) A.rect(c, 14 + i * 52, 506, 10, 34, "#54382a");
  for (let i = 0; i < 9; i++) A.line(c, 8 + i * 34, 492, 8 + i * 34, 506, "rgba(0,0,0,0.25)", 2);
  A.crate(c, 36, 448, 44);
  A.crate(c, 84, 456, 36);
  // D5: an extra crate is stacked on top in the twin.
  if (alt) A.crate(c, 44, 408, 36);
  A.ellipse(c, 170, 470, 20, 24, "#8a5a34");
  A.rect(c, 150, 458, 40, 6, "#5a3d26");
  A.rect(c, 150, 478, 40, 6, "#5a3d26");
  A.ellipse(c, 222, 474, 17, 20, "#7a4a2a");
  A.rect(c, 205, 464, 34, 5, "#4a3226");
  A.cat(c, 268, 492, 0.95, "#2c2c40", true);
  // D4: the harbour buoy changes colour in the twin.
  A.glow(c, 356, 478, 30, "rgba(255,205,110,0.4)", 0.6);
  A.poly(c, [[340, 496], [372, 496], [362, 462], [350, 462]], alt ? "#e8b860" : "#d9402e");
  A.rect(c, 346, 474, 20, 8, "#f7f0dc");
  A.circle(c, 356, 454, 7, "#ffd98a");
  A.ellipse(c, 356, 502, 30, 6, "rgba(200,230,245,0.45)");
}

TL.scenes.push({
  id: "harbor-dawn",
  name: "Harbor Dawn",
  tagline: "First light, gulls and a lighthouse",
  seconds: 150,
  particle: "sparkle",
  paint: paintHarborDawn,
  diffs: [
    { x: 531, y: 300, r: 46, label: "The lighthouse bands changed colour" },
    { x: 222, y: 344, r: 38, label: "The sail emblem vanished" },
    { x: 268, y: 146, r: 36, label: "A gull left the flock" },
    { x: 356, y: 478, r: 38, label: "The buoy changed colour" },
    { x: 62, y: 430, r: 42, label: "An extra crate appeared" },
    { x: 533, y: 126, r: 40, label: "The lighthouse lamp went dark" },
    { x: 198, y: 266, r: 38, label: "The pennant flipped direction" },
  ],
});
