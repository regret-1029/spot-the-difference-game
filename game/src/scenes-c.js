// Twin Lanterns scenes 5-6: Coral Reef and Star Observatory.
"use strict";
window.TL = window.TL || {};
TL.scenes = TL.scenes || [];

function paintCoralReef(c, alt) {
  const A = TL.art;
  A.sky(c, [[0, "#7fd4e8"], [0.35, "#3aa8c9"], [0.75, "#1d7a9e"], [1, "#14607f"]]);
  // Sun rays slanting through the water.
  for (let i = 0; i < 6; i++) {
    A.poly(c, [[40 + i * 96, 0], [96 + i * 96, 0], [30 + i * 96, 430], [-30 + i * 96, 430]], "rgba(255,255,220,0.10)");
  }
  const rnd = TL.seeded(777);
  for (let i = 0; i < 70; i++) { // drifting plankton motes, identical panels
    A.circle(c, rnd() * 600, rnd() * 470, 1 + rnd() * 2, "rgba(255,255,255,0.5)");
  }
  // Sandy floor with ripples and shells.
  A.poly(c, [[0, 540], [0, 486], [150, 468], [330, 482], [480, 466], [600, 484], [600, 540]], "#ecd9a8");
  for (let i = 0; i < 8; i++) {
    c.strokeStyle = "rgba(190,160,100,0.55)";
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(16 + i * 74, 512 + (i % 2) * 12);
    c.quadraticCurveTo(46 + i * 74, 502 + (i % 2) * 12, 76 + i * 74, 512 + (i % 2) * 12);
    c.stroke();
  }
  for (const [sx, sy, col] of [[120, 516, "#f2b8c6"], [356, 524, "#ffffff"], [520, 514, "#f7d9a8"]]) {
    A.ellipse(c, sx, sy, 13, 9, col);
    A.line(c, sx - 9, sy - 6, sx - 9, sy + 6, "rgba(160,110,90,0.6)", 1.8);
    A.line(c, sx, sy - 8, sx, sy + 8, "rgba(160,110,90,0.6)", 1.8);
    A.line(c, sx + 9, sy - 6, sx + 9, sy + 6, "rgba(160,110,90,0.6)", 1.8);
  }
  // Seaweed fronds swaying from the sand.
  for (const [wx, wh, col] of [[36, 150, "#2e9e6b"], [66, 110, "#3ab87e"], [548, 140, "#2e9e6b"], [574, 104, "#57c98e"], [250, 84, "#3ab87e"]]) {
    c.strokeStyle = col;
    c.lineWidth = 9;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(wx, 500);
    c.bezierCurveTo(wx - 22, 500 - wh * 0.4, wx + 22, 500 - wh * 0.7, wx - 6, 500 - wh);
    c.stroke();
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(wx + 14, 502);
    c.bezierCurveTo(wx + 30, 502 - wh * 0.35, wx - 4, 502 - wh * 0.6, wx + 12, 502 - wh * 0.82);
    c.stroke();
  }
  // Branching coral, left. D4: it turns purple in the twin.
  const coralCol = alt ? "#9a5dc9" : "#f27a9a";
  c.strokeStyle = coralCol;
  c.lineCap = "round";
  const branches = [[92, 492, 92, 420, 13], [92, 452, 58, 410, 9], [92, 440, 128, 402, 9], [58, 410, 44, 380, 6], [128, 402, 146, 372, 6], [92, 420, 84, 384, 7]];
  for (const [x1, y1, x2, y2, w] of branches) {
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
    A.circle(c, x2, y2, w * 0.62, coralCol);
  }
  // Anemone cluster, right of the coral.
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI - Math.PI;
    A.line(c, 168, 492, 168 + Math.cos(ang) * 30, 492 + Math.sin(ang) * 34, "#c95d8a", 4.4);
    A.circle(c, 168 + Math.cos(ang) * 30, 492 + Math.sin(ang) * 34, 3.6, "#f2a8c0");
  }
  A.ellipse(c, 168, 496, 30, 12, "#a84a72");
  // Treasure chest, bottom-left centre. D6: its gems change colour.
  A.rect(c, 216, 466, 76, 42, "#7a4a2a");
  A.poly(c, [[216, 466], [292, 466], [284, 442], [224, 442]], "#8a5a34");
  A.rect(c, 216, 466, 76, 8, "#e8b860");
  A.rect(c, 246, 442, 16, 66, "#e8b860");
  A.circle(c, 254, 482, 8, "#ffd98a");
  A.circle(c, 254, 482, 3.4, "#8a5a2b");
  const gemCols = alt ? ["#5d8ac9", "#5d8ac9", "#5d8ac9"] : ["#e84a6b", "#2ea8a0", "#c95d8a"];
  gemCols.forEach((col, i) => {
    A.poly(c, [[228 + i * 24, 452], [238 + i * 24, 440], [248 + i * 24, 452], [238 + i * 24, 460]], col);
  });
  // Clam with a pearl, centre sand. D9: the pearl is gone in the twin.
  A.ellipse(c, 384, 502, 36, 15, "#c9a8d8");
  A.ellipse(c, 384, 478, 34, 14, "#e0c8ee", -0.32);
  A.ellipse(c, 384, 494, 28, 11, "#f7d9e8");
  if (!alt) {
    A.glow(c, 384, 486, 26, "rgba(255,240,250,0.8)", 0.9);
    A.circle(c, 384, 486, 11, "#fffaf2");
    A.circle(c, 380, 482, 3.6, "rgba(200,220,240,0.9)");
  }
  // Sunken anchor, right. D3: it is missing in the twin.
  if (!alt) {
    c.strokeStyle = "#4a4a5e";
    c.lineCap = "round";
    c.lineWidth = 9;
    c.beginPath();
    c.moveTo(500, 404);
    c.lineTo(500, 492);
    c.stroke();
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(468, 428);
    c.lineTo(532, 428);
    c.stroke();
    c.beginPath();
    c.arc(500, 470, 34, 0.25 * Math.PI, 0.75 * Math.PI);
    c.stroke();
    A.poly(c, [[462, 492], [486, 478], [480, 504]], "#4a4a5e");
    A.poly(c, [[538, 492], [514, 478], [520, 504]], "#4a4a5e");
    c.lineWidth = 6;
    c.beginPath();
    c.arc(500, 392, 12, 0, Math.PI * 2);
    c.stroke();
    A.line(c, 512, 384, 548, 348, "rgba(90,90,110,0.8)", 4);
  }
  // Starfish on the sand. D5: an extra one appears in the twin.
  function starfish(sx, sy, s, col) {
    c.fillStyle = col;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i * Math.PI / 5;
      const rad = i % 2 ? s * 0.48 : s;
      const px = sx + Math.cos(ang) * rad;
      const py = sy + Math.sin(ang) * rad * 0.82;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
    A.circle(c, sx, sy, 3, "rgba(255,255,255,0.65)");
  }
  starfish(112, 522, 20, "#f08a4e");
  if (alt) starfish(452, 522, 18, "#e86b9a");
  // Sea turtle, centre. D1: a shell spot is missing in the twin.
  A.ellipse(c, 262, 268, 30, 13, "#4d9e7e", 0.7);
  A.ellipse(c, 352, 268, 30, 13, "#4d9e7e", -0.7);
  A.ellipse(c, 276, 206, 26, 11, "#57b08c", -0.6);
  A.ellipse(c, 306, 238, 62, 44, "#2e7a5e");
  A.ellipse(c, 306, 232, 52, 36, "#3d9e78");
  const spots = [[282, 216], [312, 208], [338, 224], [292, 246], [326, 250]];
  spots.forEach(([sx, sy], i) => {
    if (alt && i === 1) return;
    A.ellipse(c, sx, sy, 13, 10, "#2e7a5e");
    A.ellipse(c, sx, sy, 8, 6, "#57b08c");
  });
  A.circle(c, 380, 226, 17, "#57b08c");
  A.circle(c, 386, 222, 3, "#17352a");
  A.ellipse(c, 392, 234, 6, 4, "#4d9e7e");
  // Clownfish school, top-left. D2: one fish is missing in the twin.
  function clownfish(fx, fy, s, flip) {
    const f = flip ? -1 : 1;
    A.poly(c, [[fx - 16 * s * f, fy], [fx - 30 * s * f, fy - 11 * s], [fx - 30 * s * f, fy + 11 * s]], "#f0782e");
    A.ellipse(c, fx, fy, 20 * s, 12 * s, "#f78a3a");
    A.ellipse(c, fx + 6 * s * f, fy, 5 * s, 11.4 * s, "#ffffff");
    A.ellipse(c, fx - 8 * s * f, fy, 4.4 * s, 10.6 * s, "#ffffff");
    A.circle(c, fx + 13 * s * f, fy - 3 * s, 2.6 * s, "#22263a");
  }
  const school = [[92, 128, 1], [150, 104, 0.85], [196, 140, 0.95], [128, 172, 0.8], [214, 96, 0.7]];
  school.forEach(([fx, fy, fs], i) => {
    if (alt && i === 2) return;
    clownfish(fx, fy, fs, false);
  });
  clownfish(470, 300, 0.9, true);
  clownfish(522, 338, 0.75, true);
  clownfish(118, 306, 0.72, false);
  clownfish(176, 340, 0.6, false);
  clownfish(84, 356, 0.55, false);
  // Tube sponges and a sea fan fill the right-hand sand (both panels).
  for (const [tx3, th3, col3] of [[560, 74, "#e8a83a"], [584, 52, "#c95d8a"]]) {
    A.poly(c, [[tx3 - 13, 502], [tx3 + 13, 502], [tx3 + 9, 502 - th3], [tx3 - 9, 502 - th3]], col3);
    A.ellipse(c, tx3, 502 - th3, 10, 5, "#5a3d26");
  }
  // Small yellow reef fish drifting mid-water (identical in both panels).
  for (const [fx3, fy3] of [[238, 120], [286, 148], [206, 168]]) {
    A.poly(c, [[fx3 - 13, fy3], [fx3 - 24, fy3 - 8], [fx3 - 24, fy3 + 8]], "#f7d948");
    A.ellipse(c, fx3, fy3, 15, 9, "#f7e26b");
    A.circle(c, fx3 + 8, fy3 - 2, 2.2, "#5a4a10");
  }
  // Blue tang pair, mid-right.
  for (const [fx, fy] of [[452, 196], [508, 168]]) {
    A.poly(c, [[fx + 18, fy], [fx + 34, fy - 12], [fx + 34, fy + 12]], "#f7d948");
    A.ellipse(c, fx, fy, 23, 14, "#2e6bd9");
    A.ellipse(c, fx - 2, fy - 3, 15, 7, "#17352a");
    A.circle(c, fx - 15, fy - 3, 2.8, "#ffffff");
  }
  // Jellyfish, top-right. D7: it glows pink, or blue in the twin.
  const jelly = alt ? "#5d9ee8" : "#f28ab8";
  A.glow(c, 516, 96, 56, "rgba(255,200,230,0.45)", 0.8);
  c.fillStyle = jelly;
  c.beginPath();
  c.arc(516, 100, 34, Math.PI, 0);
  c.quadraticCurveTo(516, 116, 482, 100);
  c.closePath();
  c.fill();
  A.ellipse(c, 500, 82, 12, 8, "rgba(255,255,255,0.5)");
  c.strokeStyle = jelly;
  c.lineWidth = 4;
  c.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const tx = 490 + i * 11;
    c.beginPath();
    c.moveTo(tx, 104);
    c.bezierCurveTo(tx - 8, 132, tx + 8, 152, tx - 3, 182);
    c.stroke();
  }
  // Seahorse by the seaweed. D8: it faces the other way in the twin.
  const sf = alt ? -1 : 1;
  const shx = 420;
  c.strokeStyle = "#e8a83a";
  c.lineCap = "round";
  c.lineWidth = 13;
  c.beginPath();
  c.moveTo(shx, 330);
  c.bezierCurveTo(shx + 26 * sf, 356, shx - 20 * sf, 384, shx + 8 * sf, 404);
  c.stroke();
  c.lineWidth = 7;
  c.beginPath();
  c.arc(shx + 2 * sf, 412, 13, 0.4, Math.PI * 1.7, sf < 0);
  c.stroke();
  A.ellipse(c, shx + 6 * sf, 322, 15, 12, "#f0b84e", 0.5 * sf);
  A.poly(c, [[shx + 16 * sf, 318], [shx + 36 * sf, 326], [shx + 16 * sf, 332]], "#e8a83a");
  A.circle(c, shx + 10 * sf, 316, 3, "#5a3d10");
  for (let i = 0; i < 4; i++) A.line(c, shx - 8 * sf, 344 + i * 16, shx + 12 * sf, 340 + i * 16, "rgba(160,100,30,0.65)", 3);
  A.poly(c, [[shx - 12 * sf, 352], [shx - 30 * sf, 340], [shx - 26 * sf, 366]], "rgba(247,217,138,0.85)");
  // Bubble columns rising from the chest and clam.
  for (const [bx3, base] of [[254, 430], [384, 462]]) {
    for (let i = 0; i < 6; i++) {
      const by3 = base - i * 34;
      c.strokeStyle = "rgba(255,255,255,0.75)";
      c.lineWidth = 1.8;
      c.beginPath();
      c.arc(bx3 + Math.sin(i * 1.7) * 7, by3, 4 + (i % 3) * 2.2, 0, Math.PI * 2);
      c.stroke();
      A.circle(c, bx3 + Math.sin(i * 1.7) * 7 - 2, by3 - 2, 1.4, "rgba(255,255,255,0.9)");
    }
  }
}

TL.scenes.push({
  id: "coral-reef",
  name: "Coral Reef",
  tagline: "A turtle, a treasure chest and one shy pearl",
  seconds: 180,
  particle: "bubble",
  paint: paintCoralReef,
  diffs: [
    { x: 312, y: 214, r: 42, label: "A turtle shell spot vanished" },
    { x: 196, y: 140, r: 38, label: "A clownfish left the school" },
    { x: 500, y: 448, r: 46, label: "The sunken anchor vanished" },
    { x: 92, y: 428, r: 46, label: "The coral changed colour" },
    { x: 452, y: 522, r: 36, label: "An extra starfish appeared" },
    { x: 254, y: 452, r: 42, label: "The chest gems changed colour" },
    { x: 516, y: 112, r: 46, label: "The jellyfish changed colour" },
    { x: 420, y: 366, r: 44, label: "The seahorse turned around" },
    { x: 384, y: 486, r: 38, label: "The clam's pearl is missing" },
  ],
});

function paintObservatory(c, alt) {
  const A = TL.art;
  A.sky(c, [[0, "#0d1233"], [0.5, "#1d2652"], [0.82, "#3a3a6e"], [1, "#4a4478"]]);
  A.stars(c, 4404, 220, 420, "#ffffff", 1.8);
  A.stars(c, 5505, 60, 300, "#ffd98a", 1.3);
  // Milky-way band.
  c.save();
  c.translate(300, 150);
  c.rotate(-0.42);
  const mw = c.createLinearGradient(0, -56, 0, 56);
  mw.addColorStop(0, "rgba(200,210,255,0)");
  mw.addColorStop(0.5, "rgba(200,210,255,0.20)");
  mw.addColorStop(1, "rgba(200,210,255,0)");
  c.fillStyle = mw;
  c.fillRect(-380, -56, 760, 112);
  c.restore();
  // Constellation, top-left. D1: one star is missing in the twin.
  const con = [[66, 120], [118, 84], [176, 104], [222, 64], [268, 96]];
  c.strokeStyle = "rgba(168,200,255,0.55)";
  c.lineWidth = 1.8;
  c.beginPath();
  con.forEach(([px, py], i) => { if (i === 0) c.moveTo(px, py); else c.lineTo(px, py); });
  c.stroke();
  con.forEach(([px, py], i) => {
    if (alt && i === 2) return;
    A.glow(c, px, py, 16, "rgba(190,215,255,0.7)", 0.9);
    A.circle(c, px, py, 4.2, "#eaf2ff");
  });
  // Ringed planet, left. D4: its ring is missing in the twin.
  A.glow(c, 96, 226, 58, "rgba(240,200,150,0.45)", 0.8);
  A.circle(c, 96, 226, 27, "#e8b878");
  A.ellipse(c, 96, 218, 27, 8, "#d99a58");
  A.ellipse(c, 96, 234, 27, 7, "#f2d0a0");
  A.circle(c, 86, 220, 6, "rgba(200,130,70,0.6)");
  if (!alt) {
    c.strokeStyle = "#f2d9a8";
    c.lineWidth = 6;
    c.beginPath();
    c.ellipse(96, 228, 48, 13, -0.28, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = "rgba(217,154,88,0.8)";
    c.lineWidth = 2.6;
    c.beginPath();
    c.ellipse(96, 228, 56, 16, -0.28, 0, Math.PI * 2);
    c.stroke();
  }
  // Comet, top-right. D2: its tail is much shorter in the twin.
  const tailLen = alt ? 52 : 128;
  const tail = c.createLinearGradient(486, 84, 486 + tailLen, 84 - tailLen * 0.42);
  tail.addColorStop(0, "rgba(190,230,255,0.9)");
  tail.addColorStop(1, "rgba(190,230,255,0)");
  c.strokeStyle = tail;
  c.lineCap = "round";
  c.lineWidth = 13;
  c.beginPath();
  c.moveTo(486, 84);
  c.lineTo(486 + tailLen, 84 - tailLen * 0.42);
  c.stroke();
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(486, 88);
  c.lineTo(486 + tailLen * 0.8, 92 - tailLen * 0.34);
  c.stroke();
  A.glow(c, 486, 84, 40, "rgba(190,230,255,0.8)", 0.95);
  A.circle(c, 486, 84, 11, "#eaf6ff");
  A.circle(c, 482, 80, 4, "#ffffff");
  A.moon(c, 556, 196, 22, 0.55, "#f2ead8", "#1d2652");
  // Hill and observatory building.
  A.hills(c, 448, 22, "#23204a", 41);
  A.rect(c, 0, 478, 600, 62, "#1c1940");
  A.rect(c, 196, 356, 212, 128, "#e8dcc4");
  A.rect(c, 196, 356, 212, 16, "#c9b892");
  for (let i = 0; i < 6; i++) A.line(c, 196, 386 + i * 17, 408, 386 + i * 17, "rgba(150,125,90,0.35)", 2);
  // Dome with its slit. D10: the slit stands wider in the twin.
  c.fillStyle = "#8a9ab8";
  c.beginPath();
  c.arc(302, 356, 104, Math.PI, 0);
  c.closePath();
  c.fill();
  c.strokeStyle = "rgba(60,72,102,0.6)";
  c.lineWidth = 2.4;
  for (const rr of [78, 52]) {
    c.beginPath();
    c.arc(302, 356, rr, Math.PI, 0);
    c.stroke();
  }
  const slitW = alt ? 44 : 24;
  A.poly(c, [[302 - slitW / 2, 356], [302 - slitW / 2 + 12, 258], [302 + slitW / 2 + 12, 258], [302 + slitW / 2, 356]], "#141a3d");
  A.rect(c, 196, 348, 212, 12, "#6b7a9a");
  // Telescope poking from the slit. D3: it aims lower in the twin.
  const aim = alt ? -0.52 : -0.92;
  const tx2 = 314 + Math.cos(aim) * 96;
  const ty2 = 300 + Math.sin(aim) * 96;
  A.line(c, 314, 300, tx2, ty2, "#8a9ab8", 17);
  A.line(c, 322, 292, tx2, ty2, "#dfe8f5", 9);
  A.circle(c, tx2, ty2, 11, "#5a6b8a");
  A.circle(c, tx2, ty2, 6, "#bfe0f2");
  A.line(c, 306, 308, 292, 352, "#4a4a5e", 6);
  A.line(c, 322, 308, 338, 352, "#4a4a5e", 6);
  // Flag on the dome. D5: it changes colour in the twin.
  A.line(c, 238, 272, 238, 232, "#dfe8f5", 3.4);
  A.poly(c, [[238, 232], [238, 250], [270, 241]], alt ? "#2ea8a0" : "#e84a6b");
  A.circle(c, 250, 241, 3.4, "#ffd98a");
  // Windows. D6: the middle window is dark in the twin.
  const winLit = [true, !alt, true];
  [228, 286, 344].forEach((wx, i) => {
    A.roundRect(c, wx, 396, 34, 48, 15);
    c.fillStyle = winLit[i] ? "#ffd98a" : "#2c3a5a";
    c.fill();
    c.strokeStyle = "#8a6a44";
    c.lineWidth = 3;
    c.stroke();
    A.line(c, wx + 17, 396, wx + 17, 444, "#8a6a44", 2.4);
    if (winLit[i]) A.glow(c, wx + 17, 420, 36, "rgba(255,205,110,0.5)", 0.75);
  });
  // Festival sign over the door. D9: its words change in the twin.
  A.roundRect(c, 272, 448, 62, 36, 12);
  c.fillStyle = "#5a3d26";
  c.fill();
  A.sign(c, 224, 330, 156, 30, alt ? "MOON FEST" : "STAR FEST", "#2c1e4a", "#ffd98a");
  // Path with lamp posts. D8: one lamp is dark in the twin.
  A.poly(c, [[282, 540], [296, 484], [316, 484], [340, 540]], "#3a3462");
  const lamps = [[238, 500], [368, 500], [196, 524], [416, 524]];
  lamps.forEach(([lx, ly], i) => {
    A.line(c, lx, ly + 26, lx, ly - 22, "#2c2c40", 4.4);
    const lit = !(alt && i === 1);
    if (lit) A.glow(c, lx, ly - 30, 34, "rgba(255,220,140,0.65)", 0.9);
    A.circle(c, lx, ly - 30, 8, lit ? "#ffe9a8" : "#3c4666");
    A.poly(c, [[lx - 11, ly - 36], [lx + 11, ly - 36], [lx, ly - 48]], "#2c2c40");
  });
  // Pines framing the hill. D7: an extra pine stands right in the twin.
  A.pine(c, 52, 500, 190, "#1d3a34", false);
  A.pine(c, 122, 516, 132, "#24503c", false);
  A.pine(c, 478, 512, 150, "#1d3a34", false);
  A.pine(c, 556, 498, 200, "#24503c", false);
  if (alt) A.pine(c, 516, 530, 104, "#2e5d46", false);
  // Astronomer with a chart, and a cat on the steps.
  A.person(c, 158, 522, 92, "#5a4a8a", "#eec39a", false, "#2c1e4a");
  A.rect(c, 168, 478, 30, 22, "#f7ead0");
  A.circle(c, 178, 486, 2.4, "#5d8ac9");
  A.circle(c, 188, 492, 2, "#c95d8a");
  A.line(c, 178, 486, 188, 492, "rgba(90,110,160,0.7)", 1.6);
  A.cat(c, 352, 492, 0.95, "#17142e", false);
  A.person(c, 452, 528, 96, "#8a3a4a", "#c98a5e", true, "#e8b860");
  A.line(c, 438, 492, 420, 462, "#c9d4e8", 7);
  A.circle(c, 418, 458, 6, "#5a6b8a");
}

TL.scenes.push({
  id: "star-observatory",
  name: "Star Observatory",
  tagline: "Star Fest night at the old observatory",
  seconds: 195,
  particle: "stardust",
  paint: paintObservatory,
  diffs: [
    { x: 176, y: 104, r: 38, label: "A constellation star went out" },
    { x: 548, y: 58, r: 44, label: "The comet's tail shrank" },
    { x: 356, y: 258, r: 48, label: "The telescope aims lower" },
    { x: 96, y: 228, r: 50, label: "The planet lost its ring" },
    { x: 252, y: 241, r: 36, label: "The dome flag changed colour" },
    { x: 303, y: 420, r: 40, label: "A window went dark" },
    { x: 516, y: 478, r: 44, label: "An extra pine appeared" },
    { x: 368, y: 470, r: 38, label: "A path lamp went dark" },
    { x: 302, y: 345, r: 44, label: "The festival sign was repainted" },
    { x: 308, y: 306, r: 42, label: "The dome slit opened wider" },
  ],
});
