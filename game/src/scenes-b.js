// Twin Lanterns scenes 3-4: Pine Cabin and Bakery Lane.
"use strict";
window.TL = window.TL || {};
TL.scenes = TL.scenes || [];

function paintPineCabin(c, alt) {
  const A = TL.art;
  A.sky(c, [[0, "#1d2a52"], [0.5, "#3d4a7a"], [0.8, "#7a86b0"], [1, "#a8b4d4"]]);
  A.stars(c, 3303, 110, 280, "#ffffff", 1.6);
  A.moon(c, 88, 78, 30, 0.82, "#f2f4fa", "#2c3a68");
  // Far snowy ridge and pine forest layers.
  A.hills(c, 300, 26, "#5a6b9a", 17);
  for (let i = 0; i < 11; i++) A.pine(c, 24 + i * 56, 338 + (i % 3) * 10, 118 + (i % 4) * 18, "#33507a", true);
  A.hills(c, 392, 20, "#dfe8f5", 29);
  A.rect(c, 0, 430, 600, 110, "#eef3fb");
  const rnd = TL.seeded(55);
  for (let i = 0; i < 46; i++) { // snow sparkles, same in both panels
    A.circle(c, rnd() * 600, 400 + rnd() * 132, 1.6 + rnd() * 1.8, "rgba(255,255,255,0.9)");
  }
  // Decorated pine, left foreground.
  A.pine(c, 72, 478, 252, "#24503c", true);
  const baubles = [[52, 300, "#d9402e"], [92, 318, "#e8b860"], [64, 352, "#5d8ac9"], [96, 376, "#c95d8a"], [44, 398, "#e8b860"], [80, 424, "#d9402e"], [58, 448, "#7ab648"]];
  for (const [bx2, by2, col] of baubles) {
    A.glow(c, bx2, by2, 13, "rgba(255,220,160,0.5)", 0.7);
    A.circle(c, bx2, by2, 6, col);
    A.circle(c, bx2 - 2, by2 - 2, 1.8, "rgba(255,255,255,0.85)");
  }
  // D6: the golden star crowns the tree, or is missing in the twin.
  if (!alt) {
    A.glow(c, 72, 222, 30, "rgba(255,220,140,0.8)", 0.9);
    c.fillStyle = "#ffd98a";
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i * Math.PI / 5;
      const rad = i % 2 ? 7 : 16;
      const px = 72 + Math.cos(ang) * rad;
      const py = 222 + Math.sin(ang) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
  }
  // Log cabin, centre-right.
  A.rect(c, 238, 318, 252, 152, "#7a5230");
  for (let i = 0; i < 7; i++) A.line(c, 238, 340 + i * 20, 490, 340 + i * 20, "rgba(60,36,18,0.55)", 3);
  A.poly(c, [[218, 322], [364, 238], [510, 322]], "#5a3d26");
  A.poly(c, [[218, 322], [364, 238], [510, 322], [486, 322], [364, 256], [242, 322]], "#f2f6fc");
  // D7: icicles fringe the eave; the twin has far fewer.
  const icicles = alt ? [268, 364, 452] : [252, 288, 324, 364, 404, 440, 472];
  for (const ix of icicles) A.poly(c, [[ix - 5, 322], [ix + 5, 322], [ix, 348]], "rgba(210,235,250,0.92)");
  // Chimney with drifting smoke.
  A.rect(c, 428, 232, 30, 52, "#8a4a3a");
  A.rect(c, 424, 226, 38, 12, "#f2f6fc");
  // D1: three smoke puffs rise, only two in the twin.
  const puffs = alt ? [[448, 200, 15], [462, 168, 20]] : [[448, 200, 15], [462, 168, 20], [484, 132, 26]];
  for (const [sx, sy, sr] of puffs) {
    A.circle(c, sx, sy, sr, "rgba(235,240,250,0.75)");
    A.circle(c, sx - sr * 0.5, sy + 4, sr * 0.66, "rgba(235,240,250,0.6)");
  }
  // Windows: D4 darkens the right-hand window in the twin.
  for (const [wx, dark] of [[272, false], [418, alt]]) {
    A.rect(c, wx, 348, 46, 52, dark ? "#2c3a5a" : "#ffd98a");
    c.strokeStyle = "#4a3226";
    c.lineWidth = 4;
    c.strokeRect(wx, 348, 46, 52);
    A.line(c, wx + 23, 348, wx + 23, 400, "#4a3226", 3);
    A.line(c, wx, 374, wx + 46, 374, "#4a3226", 3);
    if (!dark) A.glow(c, wx + 23, 374, 44, "rgba(255,205,110,0.55)", 0.8);
  }
  // Door with wreath. D8: the wreath is missing in the twin.
  A.roundRect(c, 342, 384, 48, 86, 14);
  c.fillStyle = "#5d8a4a";
  c.fill();
  c.strokeStyle = "#3d5a30";
  c.lineWidth = 3;
  c.stroke();
  A.circle(c, 380, 430, 3.4, "#e8b860");
  if (!alt) {
    c.strokeStyle = "#2e6b3a";
    c.lineWidth = 9;
    c.beginPath();
    c.arc(366, 412, 14, 0, Math.PI * 2);
    c.stroke();
    for (let i = 0; i < 6; i++) {
      const ang = i * Math.PI / 3;
      A.circle(c, 366 + Math.cos(ang) * 14, 412 + Math.sin(ang) * 14, 3.2, "#d9402e");
    }
    A.poly(c, [[366, 428], [356, 440], [362, 428]], "#c93b2e");
    A.poly(c, [[366, 428], [376, 440], [370, 428]], "#c93b2e");
  }
  A.rect(c, 330, 470, 72, 10, "#c9d6ea");
  // Snowman, left of the cabin. D2: his scarf changes colour.
  A.circle(c, 172, 452, 34, "#f7fafd");
  A.circle(c, 172, 402, 24, "#f7fafd");
  A.circle(c, 172, 364, 17, "#ffffff");
  A.circle(c, 166, 360, 2.6, "#22263a");
  A.circle(c, 178, 360, 2.6, "#22263a");
  A.poly(c, [[172, 364], [196, 368], [172, 371]], "#f08a2e");
  A.rect(c, 154, 338, 36, 8, "#33354d");
  A.rect(c, 160, 314, 24, 26, "#33354d");
  A.rect(c, 160, 332, 24, 7, "#c93b2e");
  A.line(c, 150, 404, 116, 376, "#6b4a2f", 4.4);
  A.line(c, 194, 404, 226, 382, "#6b4a2f", 4.4);
  A.circle(c, 172, 396, 3.4, "#22263a");
  A.circle(c, 172, 414, 3.4, "#22263a");
  A.circle(c, 172, 432, 3.4, "#22263a");
  const scarf = alt ? "#7a4a9a" : "#d9402e";
  A.roundRect(c, 152, 376, 40, 13, 6);
  c.fillStyle = scarf;
  c.fill();
  A.rect(c, 182, 386, 12, 34, scarf);
  A.line(c, 184, 420, 184, 428, scarf, 2.4);
  A.line(c, 190, 420, 190, 428, scarf, 2.4);
  // Deer at the treeline. D3: it faces the other way in the twin.
  const f = alt ? -1 : 1;
  const dx0 = 536;
  A.ellipse(c, dx0, 442, 34, 20, "#9a6a42");
  A.line(c, dx0 - 24, 456, dx0 - 26, 492, "#8a5a34", 6);
  A.line(c, dx0 + 24, 456, dx0 + 26, 492, "#8a5a34", 6);
  A.line(c, dx0 + 28 * f, 432, dx0 + 42 * f, 402, "#9a6a42", 11);
  A.ellipse(c, dx0 + 48 * f, 398, 13, 9, "#a8784c", 0.4 * f);
  A.circle(c, dx0 + 52 * f, 394, 2.4, "#22263a");
  A.line(c, dx0 + 42 * f, 390, dx0 + 34 * f, 366, "#6b4a2f", 3.4);
  A.line(c, dx0 + 38 * f, 378, dx0 + 26 * f, 372, "#6b4a2f", 2.8);
  A.line(c, dx0 + 48 * f, 388, dx0 + 50 * f, 362, "#6b4a2f", 3.4);
  A.line(c, dx0 + 49 * f, 376, dx0 + 60 * f, 368, "#6b4a2f", 2.8);
  A.circle(c, dx0 - 36 * f, 434, 7, "#f2e8d8");
  // Sled and woodpile in the foreground. D5: the sled is gone in the twin.
  if (!alt) {
    A.line(c, 228, 512, 308, 512, "#8a4a2e", 5);
    A.line(c, 308, 512, 322, 500, "#8a4a2e", 5);
    A.rect(c, 238, 492, 62, 9, "#c93b2e");
    for (let i = 0; i < 4; i++) A.rect(c, 244 + i * 15, 492, 6, 18, "#a85e38");
    A.line(c, 316, 502, 344, 486, "#8a6a4a", 2.6);
  }
  // Woodpile beside the cabin (identical in both panels).
  const logRows = [4, 3, 2];
  logRows.forEach((n, rI) => {
    for (let i = 0; i < n; i++) {
      const lx = 428 + i * 27 + rI * 13;
      const ly = 502 - rI * 24;
      A.circle(c, lx, ly, 13, "#c9a06a");
      c.strokeStyle = "#8a5a34";
      c.lineWidth = 2.4;
      c.beginPath();
      c.arc(lx, ly, 8, 0, Math.PI * 2);
      c.stroke();
      A.circle(c, lx, ly, 2.6, "#8a5a34");
    }
  });
  A.pine(c, 580, 500, 168, "#24503c", true);
  A.pine(c, 18, 520, 128, "#2e5d46", true);
}

TL.scenes.push({
  id: "pine-cabin",
  name: "Pine Cabin",
  tagline: "Snowfall, lamplight and a visiting deer",
  seconds: 165,
  particle: "snow",
  paint: paintPineCabin,
  diffs: [
    { x: 484, y: 132, r: 38, label: "A smoke puff drifted away" },
    { x: 172, y: 396, r: 40, label: "The snowman's scarf changed colour" },
    { x: 536, y: 420, r: 48, label: "The deer turned around" },
    { x: 441, y: 374, r: 40, label: "A cabin window went dark" },
    { x: 272, y: 502, r: 44, label: "The sled vanished" },
    { x: 72, y: 222, r: 36, label: "The tree-top star is missing" },
    { x: 364, y: 334, r: 46, label: "The icicles thinned out" },
    { x: 366, y: 412, r: 36, label: "The door wreath is missing" },
  ],
});

function paintBakeryLane(c, alt) {
  const A = TL.art;
  A.sky(c, [[0, "#8ec9e8"], [0.55, "#c9e6f2"], [0.8, "#f7e8c9"], [1, "#f7e8c9"]]);
  A.glow(c, 540, 66, 110, "rgba(255,230,160,0.8)", 0.9);
  A.circle(c, 540, 66, 30, "#ffe9a8");
  for (const [cx, cy, s] of [[110, 62, 1], [330, 44, 0.8], [452, 104, 0.65]]) {
    A.ellipse(c, cx, cy, 54 * s, 16 * s, "rgba(255,255,255,0.92)");
    A.ellipse(c, cx - 30 * s, cy + 8 * s, 36 * s, 12 * s, "rgba(255,255,255,0.9)");
    A.ellipse(c, cx + 34 * s, cy + 7 * s, 40 * s, 13 * s, "rgba(255,255,255,0.9)");
  }
  A.bird(c, 206, 96, 0.9, "#3d5a7a");
  A.bird(c, 258, 78, 0.7, "#3d5a7a");
  // Bunting across the lane. D7: one pennant changes colour in the twin.
  c.strokeStyle = "rgba(90,60,40,0.8)";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-6, 118);
  c.quadraticCurveTo(300, 176, 606, 112);
  c.stroke();
  const flagCols = ["#d9402e", "#e8b860", "#2ea8a0", "#c95d8a", "#5d8ac9", "#7ab648"];
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13;
    const fx = (1 - t) * (1 - t) * -6 + 2 * (1 - t) * t * 300 + t * t * 606;
    const fy = (1 - t) * (1 - t) * 118 + 2 * (1 - t) * t * 176 + t * t * 112;
    let col = flagCols[i % flagCols.length];
    if (alt && i === 3) col = "#33354d";
    A.poly(c, [[fx - 13, fy], [fx + 13, fy], [fx, fy + 30]], col);
  }
  // Three shopfronts.
  const shops = [
    { x: 14, w: 178, wall: "#f2d8b8", roof: "#a4442f" },
    { x: 206, w: 196, wall: "#f7ead0", roof: "#7a4a6b" },
    { x: 416, w: 170, wall: "#d8e8d0", roof: "#3d6b5a" },
  ];
  for (const s of shops) {
    A.rect(c, s.x, 196, s.w, 300, s.wall);
    A.poly(c, [[s.x - 8, 198], [s.x + s.w / 2, 142], [s.x + s.w + 8, 198]], s.roof);
    for (let i = 1; i <= 3; i++) {
      const t = i / 4;
      A.line(c, s.x - 8 + (s.w / 2 + 8) * t, 198 - 56 * t, s.x + s.w + 8 - (s.w / 2 + 8) * t, 198 - 56 * t, "rgba(0,0,0,0.16)", 1.6);
    }
    for (const wx of [s.x + 22, s.x + s.w - 52]) { // upstairs windows with flower boxes
      A.rect(c, wx, 216, 30, 42, "#bfe0f2");
      c.strokeStyle = "#6b4a2f";
      c.lineWidth = 3;
      c.strokeRect(wx, 216, 30, 42);
      A.line(c, wx + 15, 216, wx + 15, 258, "#6b4a2f", 2);
      A.rect(c, wx - 3, 258, 36, 10, "#8a5a34");
      for (let i = 0; i < 4; i++) A.circle(c, wx + 4 + i * 8, 256, 4.4, ["#e84a6b", "#e8b860", "#c95d8a", "#f08a2e"][i]);
    }
  }
  // Clock on the middle gable. D6: the hands tell a different time.
  A.circle(c, 304, 176, 21, "#fffaf0");
  c.strokeStyle = "#4a3226";
  c.lineWidth = 3.4;
  c.beginPath();
  c.arc(304, 176, 21, 0, Math.PI * 2);
  c.stroke();
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI / 2;
    A.line(c, 304 + Math.cos(ang) * 16, 176 + Math.sin(ang) * 16, 304 + Math.cos(ang) * 19, 176 + Math.sin(ang) * 19, "#4a3226", 2.6);
  }
  const hourAng = alt ? -Math.PI / 2 + 2.6 : -Math.PI / 2 + 0.9;
  A.line(c, 304, 176, 304 + Math.cos(hourAng) * 11, 176 + Math.sin(hourAng) * 11, "#22263a", 3.6);
  A.line(c, 304, 176, 304 + 6, 176 - 15, "#22263a", 2.6);
  A.circle(c, 304, 176, 2.8, "#c93b2e");
  // Left shop: florist. D2: its awning turns mint in the twin.
  A.awning(c, 22, 292, 162, 34, alt ? "#2ea8a0" : "#e84a6b", "#fff6e8", 7);
  A.sign(c, 48, 338, 110, 32, "FLORIST", "#3d5a30", "#f7ead0");
  A.rect(c, 30, 384, 146, 86, "#cfe8f2");
  c.strokeStyle = "#6b4a2f";
  c.lineWidth = 4;
  c.strokeRect(30, 384, 146, 86);
  for (let i = 0; i < 5; i++) { // bouquets in the window
    const px = 52 + i * 28;
    A.poly(c, [[px - 9, 462], [px + 9, 462], [px, 424]], "#e8d9b8");
    A.circle(c, px - 6, 418, 7, ["#e84a6b", "#e8b860", "#c95d8a", "#f08a2e", "#d9402e"][i]);
    A.circle(c, px + 6, 414, 7, ["#c95d8a", "#e84a6b", "#e8b860", "#d9402e", "#f08a2e"][i]);
    A.circle(c, px, 406, 7, ["#f08a2e", "#d9402e", "#e84a6b", "#e8b860", "#c95d8a"][i]);
  }
  // Middle shop: the bakery. D1: its sign is repainted in the twin.
  A.awning(c, 214, 292, 180, 34, "#c98a3a", "#fff6e8", 8);
  A.sign(c, 238, 338, 132, 34, alt ? "CAFE" : "BAKERY", "#5a3d26", "#ffd98a");
  A.rect(c, 222, 384, 164, 86, "#f7e0b8");
  c.strokeStyle = "#6b4a2f";
  c.lineWidth = 4;
  c.strokeRect(222, 384, 164, 86);
  A.rect(c, 230, 424, 148, 7, "#8a5a34");
  // D4: a loaf is missing from the shelf in the twin.
  const loaves = alt ? 4 : 5;
  for (let i = 0; i < loaves; i++) {
    const lx = 250 + i * 30;
    A.ellipse(c, lx, 412, 14, 10, "#d99a4e");
    A.line(c, lx - 7, 406, lx - 2, 412, "#a86b2e", 2.4);
    A.line(c, lx, 404, lx + 5, 410, "#a86b2e", 2.4);
  }
  for (let i = 0; i < 4; i++) { // croissants below
    const px = 252 + i * 36;
    A.ellipse(c, px, 452, 15, 8, "#e0aa58");
    A.ellipse(c, px, 450, 8, 6, "#c98a3a");
  }
  // Right shop: bookshop with a striped door.
  A.awning(c, 424, 292, 154, 34, "#3d6b8a", "#fff6e8", 7);
  A.sign(c, 448, 338, 106, 32, "BOOKS", "#2c3a5a", "#f7ead0");
  A.rect(c, 432, 384, 62, 86, "#bfe0f2");
  c.strokeStyle = "#6b4a2f";
  c.lineWidth = 4;
  c.strokeRect(432, 384, 62, 86);
  for (let i = 0; i < 6; i++) A.rect(c, 438 + i * 9, 414 + (i % 2) * 4, 7, 42, ["#c93b2e", "#2e7a6b", "#e8b860", "#5d8ac9", "#c95d8a", "#7ab648"][i]);
  A.rect(c, 512, 384, 52, 112, "#7a4a2a");
  A.rect(c, 520, 394, 36, 44, "#bfe0f2");
  A.circle(c, 556, 448, 3.2, "#e8b860");
  // Pavement, people, bicycle and flower pots.
  A.rect(c, 0, 496, 600, 44, "#c9b8a0");
  for (let i = 0; i < 10; i++) A.line(c, i * 64, 496, i * 64 - 18, 540, "rgba(120,95,70,0.4)", 2.4);
  A.person(c, 118, 522, 96, "#c95d8a", "#eec39a", false, "#f7ead0");
  A.person(c, 330, 526, 102, "#3a6b8a", "#c98a5e", true, "#33354d");
  A.person(c, 366, 520, 62, "#e8b860", "#eec39a", false, "#c93b2e");
  // D5: the baker's hat changes colour in the twin (figure by the bakery).
  A.person(c, 262, 524, 98, "#f2ead8", "#d9a878", false, alt ? "#2ea8a0" : "#ffffff");
  A.rect(c, 248, 478, 28, 10, "#c93b2e");
  // Bicycle leaning by the bookshop. D3: its flower basket is gone.
  c.strokeStyle = "#33354d";
  c.lineWidth = 3.4;
  for (const wx of [452, 522]) {
    c.beginPath();
    c.arc(wx, 502, 21, 0, Math.PI * 2);
    c.stroke();
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI / 4;
      A.line(c, wx - Math.cos(ang) * 20, 502 - Math.sin(ang) * 20, wx + Math.cos(ang) * 20, 502 + Math.sin(ang) * 20, "rgba(51,53,77,0.5)", 1.4);
    }
  }
  A.line(c, 452, 502, 484, 470, "#c93b2e", 4);
  A.line(c, 484, 470, 522, 502, "#c93b2e", 4);
  A.line(c, 484, 470, 478, 502, "#c93b2e", 4);
  A.line(c, 470, 462, 486, 462, "#33354d", 4.4);
  A.line(c, 514, 466, 530, 460, "#33354d", 4);
  if (!alt) {
    A.poly(c, [[528, 470], [556, 470], [550, 492], [534, 492]], "#a97a48");
    A.circle(c, 536, 464, 7, "#e84a6b");
    A.circle(c, 548, 460, 7, "#e8b860");
    A.circle(c, 542, 470, 6, "#c95d8a");
  }
  // D8: an extra sunflower pot stands by the florist in the twin.
  const pots = alt ? [36, 176, 404] : [36, 404];
  for (const px of pots) {
    A.poly(c, [[px, 496], [px + 30, 496], [px + 25, 524], [px + 5, 524]], "#b85e38");
    A.line(c, px + 15, 496, px + 15, 466, "#3d7a3a", 3.6);
    for (let i = 0; i < 8; i++) {
      const ang = i * Math.PI / 4;
      A.ellipse(c, px + 15 + Math.cos(ang) * 12, 458 + Math.sin(ang) * 12, 7, 4.4, "#f7c948", ang);
    }
    A.circle(c, px + 15, 458, 8, "#6b4a2f");
  }
  A.cat(c, 206, 528, 0.9, "#e8862e", false);
}

TL.scenes.push({
  id: "bakery-lane",
  name: "Bakery Lane",
  tagline: "Fresh loaves, bunting and a bicycle",
  seconds: 165,
  particle: "petal",
  paint: paintBakeryLane,
  diffs: [
    { x: 304, y: 355, r: 42, label: "The bakery sign was repainted" },
    { x: 103, y: 310, r: 44, label: "The florist awning changed colour" },
    { x: 542, y: 476, r: 38, label: "The bicycle basket vanished" },
    { x: 316, y: 412, r: 42, label: "A loaf is missing from the shelf" },
    { x: 262, y: 436, r: 44, label: "The baker's hat changed colour" },
    { x: 304, y: 176, r: 36, label: "The clock tells a different time" },
    { x: 159, y: 152, r: 40, label: "A bunting pennant turned dark" },
    { x: 191, y: 486, r: 40, label: "An extra sunflower appeared" },
  ],
});
