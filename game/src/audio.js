// Twin Lanterns sound: every effect is synthesised with WebAudio.
// No audio files, no network; the context starts on the first gesture.
"use strict";
window.TL = window.TL || {};

TL.audio = {
  ctx: null,
  muted: false,

  ensure: function ensureAudio() {
    if (TL.audio.ctx) {
      if (TL.audio.ctx.state === "suspended") TL.audio.ctx.resume();
      return TL.audio.ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    TL.audio.ctx = new AC();
    return TL.audio.ctx;
  },

  // One enveloped oscillator note; slideTo glides the pitch.
  tone: function tone(freq, seconds, type, gain, slideTo, delay) {
    if (TL.audio.muted) return;
    const ctx = TL.audio.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + seconds);
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(gain || 0.16, t0 + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + seconds);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + seconds + 0.05);
  },

  // Pentatonic chime that climbs with the combo multiplier.
  find: function findSound(combo) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const base = scale[Math.min(combo, scale.length - 1)];
    TL.audio.tone(base, 0.34, "sine", 0.2);
    TL.audio.tone(base * 1.5, 0.42, "sine", 0.13, null, 0.07);
    TL.audio.tone(base * 2, 0.5, "triangle", 0.08, null, 0.14);
    if (combo >= 3) TL.audio.tone(base * 3, 0.45, "sine", 0.05, null, 0.2);
  },

  wrong: function wrongSound() {
    TL.audio.tone(196, 0.28, "triangle", 0.18, 130);
    TL.audio.tone(98, 0.32, "sine", 0.14, 73, 0.02);
  },

  hint: function hintSound() {
    TL.audio.tone(1318.5, 0.5, "sine", 0.1, 1760);
    TL.audio.tone(1975.5, 0.6, "sine", 0.06, null, 0.12);
  },

  click: function clickSound() {
    TL.audio.tone(740, 0.07, "triangle", 0.07, 620);
  },

  tick: function tickSound() {
    TL.audio.tone(1180, 0.05, "square", 0.035);
  },

  win: function winSound() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, i) => TL.audio.tone(n, 0.55, "sine", 0.16, null, i * 0.11));
    TL.audio.tone(1568, 0.9, "triangle", 0.1, null, 0.58);
  },

  timeout: function timeoutSound() {
    TL.audio.tone(392, 0.5, "triangle", 0.15, 370);
    TL.audio.tone(311, 0.7, "triangle", 0.15, 262, 0.28);
  },

  toggleMute: function toggleMute() {
    TL.audio.muted = !TL.audio.muted;
    return TL.audio.muted;
  },
};
