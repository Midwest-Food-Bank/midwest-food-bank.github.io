// Shift music: a small Web Audio chiptune loop (no audio files) + shared sound effects.
// window.Music.start() / .stop() / .toggle() / .on ; window.Music.sfx.good() etc.
// Browsers only allow sound after a tap or key press, so call start() from one.
window.Music = (() => {
  const KEY = "mfb-games-sound";
  let ctx = null, master = null, on = true, playing = false, timer = null, step = 0, nextT = 0;
  try { on = localStorage.getItem(KEY) !== "off"; } catch (_) {}

  function ensure() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (_) { return null; }
      master = ctx.createGain(); master.gain.value = on ? 1 : 0; master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function note(f, t, dur, type, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(master); o.start(t); o.stop(t + dur + .02);
  }
  function hat(t) {
    const len = ctx.sampleRate * .04, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = "highpass"; f.frequency.value = 7000; g.gain.value = .05;
    s.connect(f).connect(g).connect(master); s.start(t);
  }

  // C – G – Am – F, eighth notes. Bass on beats, arpeggio lead on top.
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const CHORDS = [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]];
  const LEAD = [0, 1, 2, 3, 2, 1, 2, 3];
  let bpm = 132;
  function schedule() {
    const eighth = 60 / bpm / 2;
    while (nextT < ctx.currentTime + .15) {
      const bar = Math.floor(step / 8) % 4, s = step % 8, ch = CHORDS[bar];
      if (s % 2 === 0) note(hz(ch[0]), nextT, eighth * 1.8, "triangle", .16);
      note(hz(ch[LEAD[s]] + 12), nextT, eighth * .9, "square", .028);
      if (s % 2 === 1) hat(nextT);
      nextT += eighth; step++;
    }
  }

  const api = {
    get on() { return on; },
    get playing() { return playing; },
    start(tempo) {
      if (!ensure()) return;
      if (tempo) bpm = tempo;
      if (playing) return;
      playing = true; step = 0; nextT = ctx.currentTime + .05;
      timer = setInterval(schedule, 50); schedule();
    },
    stop() { playing = false; clearInterval(timer); },
    tempo(b) { bpm = b; },
    toggle() {
      on = !on; ensure();
      if (master) master.gain.setTargetAtTime(on ? 1 : 0, ctx.currentTime, .05);
      try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (_) {}
      return on;
    },
    sfx: {
      good() { if (!ensure()) return; const t = ctx.currentTime; note(660, t, .08, "square", .06); note(990, t + .08, .14, "square", .06); },
      bad() { if (!ensure()) return; note(180, ctx.currentTime, .22, "sawtooth", .05); },
      tick() { if (!ensure()) return; note(1200, ctx.currentTime, .03, "square", .025); },
      pick() { if (!ensure()) return; note(880, ctx.currentTime, .05, "triangle", .08); },
      end() { if (!ensure()) return; const t = ctx.currentTime; [523, 659, 784, 1047].forEach((f, i) => note(f, t + i * .1, .18, "square", .06)); },
      pour() {
        if (!ensure()) return;
        const len = ctx.sampleRate * .22, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) * (Math.random() < .3 ? 1 : .3);
        const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        s.buffer = b; f.type = "bandpass"; f.frequency.value = 2400; g.gain.value = .25;
        s.connect(f).connect(g).connect(master); s.start();
      },
    },
  };
  return api;
})();
