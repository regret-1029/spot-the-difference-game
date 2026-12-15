// Twin Lanterns — canvas drawing primitives shared by every scene painter.
// All art is vector shapes drawn in code; there are no image assets.
"use strict";
window.TL = window.TL || {};
TL.PANEL_W = 600;
TL.PANEL_H = 540;

// Deterministic pseudo-random generator so both panels (and every run)
// scatter stars, bricks and sparkles in exactly the same places.
TL.seeded = function seeded(seed) {
  let s = (seed >>> 0) || 1;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};

TL.art = {
  // Vertical gradient sky/water filling the whole panel.
  sky: function sky(c, stops) {
    const g = c.createLinearGradient(0, 0, 0, TL.PANEL_H);
    for (const [at, col] of stops) g.addColorStop(at, col);
    c.fillStyle = g;
    c.fillRect(0, 0, TL.PANEL_W, TL.PANEL_H);
  },

  // Soft radial glow (lantern light, moon halo, window spill).
  glow: function glow(c, x, y, r, color, alpha) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    c.save();
    c.globalAlpha = alpha;
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
    c.restore();
  },

  circle: function circle(c, x, y, r, fill) {
    c.fillStyle = fill;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  },

  ellipse: function ellipse(c, x, y, rx, ry, fill, rot) {
    c.fillStyle = fill;
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    c.fill();
  },

  rect: function rect(c, x, y, w, h, fill) {
    c.fillStyle = fill;
    c.fillRect(x, y, w, h);
  },

  // Rounded rectangle path (caller fills or strokes).
  roundRect: function roundRect(c, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.lineTo(x + w - rr, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rr);
    c.lineTo(x + w, y + h - rr);
    c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    c.lineTo(x + rr, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rr);
    c.lineTo(x, y + rr);
    c.quadraticCurveTo(x, y, x + rr, y);
    c.closePath();
  },

  poly: function poly(c, pts, fill) {
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath();
    c.fill();
  },

  line: function line(c, x1, y1, x2, y2, stroke, width) {
    c.strokeStyle = stroke;
    c.lineWidth = width || 2;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
  },

  // Deterministic starfield / speckle scatter inside a band.
  stars: function stars(c, seed, count, yMax, color, maxR) {
    const rnd = TL.seeded(seed);
    for (let i = 0; i < count; i++) {
      const x = rnd() * TL.PANEL_W;
      const y = rnd() * yMax;
      const r = 0.7 + rnd() * (maxR || 1.6);
      c.save();
      c.globalAlpha = 0.35 + rnd() * 0.65;
      TL.art.circle(c, x, y, r, color || "#fff6d8");
      c.restore();
    }
  },

  // Crescent or full moon with halo; phase 0..1 (1 = full).
  moon: function moon(c, x, y, r, phase, tint, shadow) {
    TL.art.glow(c, x, y, r * 3.4, "rgba(255,240,190,0.55)", 0.8);
    TL.art.circle(c, x, y, r, tint || "#f7ead0");
    TL.art.circle(c, x - r * 0.34, y - r * 0.22, r * 0.16, "rgba(210,190,150,0.55)");
    TL.art.circle(c, x + r * 0.3, y + r * 0.34, r * 0.12, "rgba(210,190,150,0.5)");
    TL.art.circle(c, x + r * 0.12, y - r * 0.42, r * 0.09, "rgba(210,190,150,0.45)");
    if (phase < 1) {
      // Shadow disc in sky colour (destination-out would punch a hole
      // through the panel and show the page behind it).
      c.save();
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.clip();
      c.fillStyle = shadow || "#232650";
      c.beginPath();
      c.arc(x + r * (1.7 - phase * 1.55), y - r * 0.12, r * 0.94, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  },

  // Layered rolling hill silhouette along the bottom of a band.
  hills: function hills(c, baseY, amp, color, seed) {
    const rnd = TL.seeded(seed);
    const pts = [];
    for (let x = 0; x <= TL.PANEL_W; x += 40) {
      pts.push([x, baseY + Math.sin(x * 0.011 + seed) * amp + (rnd() - 0.5) * amp * 0.5]);
    }
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(0, TL.PANEL_H);
    c.lineTo(0, pts[0][1]);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    c.lineTo(TL.PANEL_W, pts[pts.length - 1][1]);
    c.lineTo(TL.PANEL_W, TL.PANEL_H);
    c.closePath();
    c.fill();
  },

  // Paper lantern with ribs, caps and a tassel.
  lantern: function lantern(c, x, y, r, body, rib) {
    TL.art.glow(c, x, y, r * 2.6, "rgba(255,190,90,0.5)", 0.75);
    TL.art.ellipse(c, x, y, r * 0.86, r, body);
    c.strokeStyle = rib || "rgba(120,40,20,0.45)";
    c.lineWidth = 1.4;
    for (const f of [-0.55, -0.28, 0, 0.28, 0.55]) {
      c.beginPath();
      c.ellipse(x, y, Math.abs(r * 0.86 * Math.cos(f * 1.9)) + 0.6, r, 0, 0, Math.PI * 2);
      c.stroke();
    }
    TL.art.rect(c, x - r * 0.34, y - r - 4, r * 0.68, 6, "#8a5a2b");
    TL.art.rect(c, x - r * 0.34, y + r - 2, r * 0.68, 6, "#8a5a2b");
    TL.art.line(c, x, y + r + 4, x, y + r + 13, "#c93b2e", 2.4);
    TL.art.circle(c, x, y + r + 16, 3.4, "#e8b860");
  },

  // Sagging string of small round bulbs between two points.
  bulbString: function bulbString(c, x1, y1, x2, y2, sag, count, palette, seed) {
    const rnd = TL.seeded(seed || 7);
    c.strokeStyle = "rgba(30,24,40,0.8)";
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(x1, y1);
    c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
    c.stroke();
    for (let i = 1; i < count; i++) {
      const t = i / count;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
      const col = palette[Math.floor(rnd() * palette.length)];
      TL.art.line(c, x, y, x, y + 6, "rgba(30,24,40,0.8)", 1.6);
      TL.art.glow(c, x, y + 11, 15, "rgba(255,205,110,0.55)", 0.8);
      TL.art.circle(c, x, y + 11, 5, col);
      TL.art.circle(c, x - 1.6, y + 9, 1.6, "rgba(255,255,255,0.85)");
    }
  },
};

// More primitives: buildings, trees, boats, people and small props.
Object.assign(TL.art, {
  // House with tiled roof, lit windows and a door. opts: roof, wall, lit[]
  house: function house(c, x, y, w, h, opts) {
    const o = opts || {};
    TL.art.rect(c, x, y, w, h, o.wall || "#e8d9b8");
    TL.art.poly(c, [[x - 8, y], [x + w / 2, y - h * 0.42], [x + w + 8, y]], o.roof || "#a4442f");
    c.strokeStyle = "rgba(0,0,0,0.18)";
    c.lineWidth = 1.4;
    for (let i = 1; i <= 3; i++) {
      const t = i / 4;
      TL.art.line(c, x - 8 + (w / 2 + 8) * t, y - h * 0.42 * t, x + w + 8 - (w / 2 + 8) * t, y - h * 0.42 * t, "rgba(0,0,0,0.16)", 1.4);
    }
    const cols = o.cols || 2;
    const rows = o.rows || 1;
    for (let rI = 0; rI < rows; rI++) {
      for (let cI = 0; cI < cols; cI++) {
        const wx = x + 12 + cI * ((w - 24) / Math.max(1, cols - 1 || 1)) - (cols === 1 ? 0 : 11);
        const wy = y + 14 + rI * (h * 0.42);
        const lit = !o.dark || o.dark.indexOf(rI * cols + cI) < 0;
        TL.art.rect(c, wx, wy, 22, 28, lit ? "#ffd98a" : "#3c4666");
        c.strokeStyle = "#6b4a2f";
        c.lineWidth = 2.4;
        c.strokeRect(wx, wy, 22, 28);
        TL.art.line(c, wx + 11, wy, wx + 11, wy + 28, "#6b4a2f", 1.8);
        TL.art.line(c, wx, wy + 14, wx + 22, wy + 14, "#6b4a2f", 1.8);
        if (lit) TL.art.glow(c, wx + 11, wy + 14, 26, "rgba(255,205,110,0.5)", 0.55);
      }
    }
    const dx = x + w / 2 - 13;
    TL.art.roundRect(c, dx, y + h - 46, 26, 46, 10);
    c.fillStyle = o.door || "#7a4a2a";
    c.fill();
    TL.art.circle(c, dx + 20, y + h - 23, 2.6, "#e8b860");
  },

  // Pine tree with layered branches; snow dusts the top edges.
  pine: function pine(c, x, y, h, color, snow) {
    TL.art.rect(c, x - 4, y - h * 0.16, 8, h * 0.16, "#5a3d26");
    const tiers = 4;
    for (let i = 0; i < tiers; i++) {
      const t = i / tiers;
      const wHalf = h * 0.30 * (1 - t * 0.62);
      const ty = y - h * 0.12 - t * h * 0.72;
      TL.art.poly(c, [[x - wHalf, ty], [x + wHalf, ty], [x, ty - h * 0.34]], color || "#2e5d46");
      if (snow) {
        TL.art.poly(c, [[x - wHalf * 0.55, ty - h * 0.15], [x + wHalf * 0.55, ty - h * 0.15], [x, ty - h * 0.34]], "rgba(240,248,255,0.85)");
      }
    }
  },

  // Round leafy tree with fruit dots.
  leafTree: function leafTree(c, x, y, r, leaf, fruit) {
    TL.art.poly(c, [[x - 6, y], [x + 6, y], [x + 3, y - r * 1.15], [x - 3, y - r * 1.15]], "#6b4a2f");
    TL.art.line(c, x, y - r * 0.8, x - r * 0.55, y - r * 1.35, "#6b4a2f", 6);
    TL.art.line(c, x, y - r * 0.85, x + r * 0.6, y - r * 1.4, "#6b4a2f", 6);
    const blobs = [[0, -1.75, 1], [-0.72, -1.35, 0.72], [0.72, -1.35, 0.72], [-0.35, -2.05, 0.66], [0.4, -2.1, 0.62]];
    for (const [dx, dy, s] of blobs) TL.art.circle(c, x + dx * r, y + dy * r, r * s, leaf || "#4d8a4a");
    for (const [dx, dy, s] of blobs) TL.art.circle(c, x + dx * r - r * 0.22, y + dy * r - r * 0.24, r * s * 0.55, "rgba(255,255,255,0.13)");
    if (fruit) {
      const rnd = TL.seeded(Math.round(x * 3 + y));
      for (let i = 0; i < 14; i++) {
        const a = rnd() * Math.PI * 2;
        const d = rnd() * r * 0.95;
        TL.art.circle(c, x + Math.cos(a) * d, y - r * 1.68 + Math.sin(a) * d * 0.8, 4, fruit);
      }
    }
  },

  // Simple standing person: head, coat body, legs; flip mirrors the pose.
  person: function person(c, x, y, h, coat, skin, flip, hat) {
    const f = flip ? -1 : 1;
    TL.art.line(c, x, y - h * 0.42, x - 7 * f, y, "#33354d", 6);
    TL.art.line(c, x, y - h * 0.42, x + 8 * f, y, "#3d3f59", 6);
    TL.art.poly(c, [[x - h * 0.17, y - h * 0.34], [x + h * 0.17, y - h * 0.34], [x + h * 0.13, y - h * 0.78], [x - h * 0.13, y - h * 0.78]], coat);
    TL.art.line(c, x - h * 0.12, y - h * 0.72, x - h * 0.26 * f, y - h * 0.44, coat, 7);
    TL.art.line(c, x + h * 0.12, y - h * 0.72, x + h * 0.27 * f, y - h * 0.5, coat, 7);
    TL.art.circle(c, x, y - h * 0.88, h * 0.115, skin || "#eec39a");
    TL.art.ellipse(c, x, y - h * 0.955, h * 0.125, h * 0.07, hat || "#4a3226");
    if (hat) TL.art.rect(c, x - h * 0.17, y - h * 0.93, h * 0.34, 4, hat);
  },

  // Cat sitting, tail curled; flip mirrors it.
  cat: function cat(c, x, y, s, color, flip) {
    const f = flip ? -1 : 1;
    c.strokeStyle = color;
    c.lineWidth = 5 * s;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x - 12 * s * f, y - 3 * s);
    c.quadraticCurveTo(x - 30 * s * f, y - 6 * s, x - 27 * s * f, y - 26 * s);
    c.stroke();
    TL.art.ellipse(c, x, y - 13 * s, 15 * s, 14 * s, color);
    TL.art.circle(c, x + 4 * s * f, y - 31 * s, 10.5 * s, color);
    TL.art.poly(c, [[x - 4 * s * f, y - 39 * s], [x - 1 * s * f, y - 50 * s], [x + 4 * s * f, y - 40 * s]], color);
    TL.art.poly(c, [[x + 6 * s * f, y - 40 * s], [x + 12 * s * f, y - 50 * s], [x + 14 * s * f, y - 38 * s]], color);
    TL.art.circle(c, x + 8 * s * f, y - 32 * s, 1.7 * s, "#ffe9a8");
    TL.art.rect(c, x + 8 * s * f - 2 * s, y - 16 * s, 4.5 * s, 16 * s, color);
  },

  // Bird in flight: two arcs; gull adds a body.
  bird: function bird(c, x, y, s, color) {
    c.strokeStyle = color || "#2c3350";
    c.lineWidth = 2.6 * s;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x - 13 * s, y);
    c.quadraticCurveTo(x - 6 * s, y - 7 * s, x, y);
    c.quadraticCurveTo(x + 6 * s, y - 7 * s, x + 13 * s, y);
    c.stroke();
  },

  // Striped awning with scalloped edge.
  awning: function awning(c, x, y, w, h, colA, colB, stripes) {
    const n = stripes || 7;
    const sw = w / n;
    for (let i = 0; i < n; i++) {
      TL.art.poly(c, [[x + i * sw, y], [x + (i + 1) * sw, y], [x + (i + 1) * sw + 5, y + h], [x + i * sw + 5, y + h]], i % 2 ? colB : colA);
      TL.art.circle(c, x + i * sw + sw / 2 + 5, y + h, sw / 2, i % 2 ? colB : colA);
    }
    TL.art.rect(c, x - 3, y - 5, w + 6, 7, "rgba(0,0,0,0.22)");
  },

  // Wooden crate with cross brace.
  crate: function crate(c, x, y, s, tint) {
    TL.art.rect(c, x, y, s, s, tint || "#a97a48");
    c.strokeStyle = "rgba(80,50,25,0.75)";
    c.lineWidth = 3;
    c.strokeRect(x + 2, y + 2, s - 4, s - 4);
    TL.art.line(c, x + 3, y + 3, x + s - 3, y + s - 3, "rgba(80,50,25,0.6)", 3);
    TL.art.line(c, x + s - 3, y + 3, x + 3, y + s - 3, "rgba(80,50,25,0.6)", 3);
  },

  // Text sign board with border; font sized to fit.
  sign: function sign(c, x, y, w, h, text, bg, fg) {
    TL.art.roundRect(c, x, y, w, h, 7);
    c.fillStyle = bg;
    c.fill();
    c.strokeStyle = fg;
    c.lineWidth = 2.4;
    c.stroke();
    c.fillStyle = fg;
    c.font = "bold " + Math.min(24, h * 0.58) + "px Georgia, serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, x + w / 2, y + h / 2 + 1);
  },
});
