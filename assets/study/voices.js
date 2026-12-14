/* ==========================================================================
   THE LEARNING ZOO - animal calls (study.html)
   Tap an animal (the lions, the mouse, the mole, the birds in the sky, the owl, the ducks and
   gulls on the beach) and it calls out: a short synthesized sound (Web Audio, no
   sound files), a little hop and a speech bubble (「ガオー」).
   The AudioContext is made on the first tap, so browsers allow the sound.
   The animals on the signboard (オオヤマネコ, スズメ, リスザル, 柴犬) do not call.
   ========================================================================== */

let ctx = null, out = null, noiseBuf = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    out = ctx.createGain();
    out.gain.value = 0.7;
    out.connect(ctx.destination);
    // One second of white noise, reused for breathy parts (the lions' growl, the crow)
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

/* ---------- Building blocks ---------- */

// An envelope: quick rise to `peak`, hold, then fade out by t0 + dur
function env(t0, dur, peak, attack = 0.02) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
  g.gain.setValueAtTime(peak, t0 + Math.max(attack, dur * 0.6));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  return g;
}

function filter(type, freq, q = 1) {
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  return f;
}

/**
 * A tone whose pitch moves through `freqs` (evenly over `dur`).
 * opt: type, peak, attack, filt (a filter node), vib ([rate Hz, depth Hz]), trem ([rate Hz, depth 0..1])
 */
function tone(t0, dur, freqs, opt = {}) {
  const o = ctx.createOscillator();
  o.type = opt.type || 'sine';
  o.frequency.setValueAtTime(freqs[0], t0);
  const step = dur / Math.max(1, freqs.length - 1);
  freqs.slice(1).forEach((f, i) => o.frequency.exponentialRampToValueAtTime(f, t0 + step * (i + 1)));
  const g = env(t0, dur, opt.peak || 0.12, opt.attack);
  let node = o;
  if (opt.filt) { node.connect(opt.filt); node = opt.filt; }
  if (opt.trem) {
    // A fast wobble of the loudness: makes a roar rumble
    const tg = ctx.createGain();
    tg.gain.value = 1 - opt.trem[1];
    const lfo = ctx.createOscillator(), depth = ctx.createGain();
    lfo.frequency.value = opt.trem[0];
    depth.gain.value = opt.trem[1];
    lfo.connect(depth).connect(tg.gain);
    lfo.start(t0); lfo.stop(t0 + dur + 0.05);
    node.connect(tg); node = tg;
  }
  if (opt.vib) {
    const lfo = ctx.createOscillator(), depth = ctx.createGain();
    lfo.frequency.value = opt.vib[0];
    depth.gain.value = opt.vib[1];
    lfo.connect(depth).connect(o.frequency);
    lfo.start(t0); lfo.stop(t0 + dur + 0.05);
  }
  node.connect(g).connect(out);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

function noise(t0, dur, filt, peak = 0.05, attack = 0.03) {
  const s = ctx.createBufferSource();
  s.buffer = noiseBuf;
  s.connect(filt).connect(env(t0, dur, peak, attack)).connect(out);
  s.start(t0, Math.random() * 0.4);
  s.stop(t0 + dur + 0.05);
}

// Soft clipping: makes the voice gravelly
let gravel = null;
function gravelCurve() {
  if (!gravel) {
    gravel = new Float32Array(1024);
    for (let i = 0; i < gravel.length; i++) { const x = (i / 511.5 - 1) * 3; gravel[i] = Math.tanh(x); }
  }
  return gravel;
}

/**
 * A rough animal voice. pitch: [[seconds, Hz], ...]
 * A buzzy wave (and one an octave lower), shaken quickly and unevenly so it sounds hoarse,
 * with some breath, soft-clipped for grit, then sent through the "throat": resonances whose
 * frequencies move along their own [[seconds, Hz], ...] paths (the shape of the mouth).
 * opt: peak, formants [{ path, q, level }], sub (octave below), shake [[rate Hz, depth]],
 *      breath, body (lowpass Hz for the felt low sound, 0 = none), envelope 'swell' | 'snap', attack
 */
function voiced(t0, dur, pitch, opt) {
  const peak = opt.peak, attack = opt.attack, end = t0 + dur;
  const along = (param, path, k = 1) => {
    param.setValueAtTime(path[0][1] * k, t0);
    path.slice(1).forEach(([s, f]) => param.exponentialRampToValueAtTime(f * k, t0 + Math.min(s, dur)));
  };
  const voice = ctx.createGain();
  const saw = ctx.createOscillator(); saw.type = 'sawtooth'; along(saw.frequency, pitch);
  const sub = ctx.createOscillator(); sub.type = 'sawtooth'; along(sub.frequency, pitch, 0.5);
  const subGain = ctx.createGain(); subGain.gain.value = opt.sub;
  saw.connect(voice); sub.connect(subGain).connect(voice);
  opt.shake.forEach(([rate, depth]) => {
    const lfo = ctx.createOscillator(), g = ctx.createGain();
    lfo.frequency.value = rate; g.gain.value = pitch[0][1] * depth * 2;
    lfo.connect(g); g.connect(saw.frequency); g.connect(sub.frequency);
    lfo.start(t0); lfo.stop(end + 0.05);
  });
  const br = ctx.createBufferSource(); br.buffer = noiseBuf;
  const brGain = ctx.createGain(); brGain.gain.value = opt.breath;
  br.connect(brGain).connect(voice);
  const shaper = ctx.createWaveShaper(); shaper.curve = gravelCurve();
  const pre = ctx.createGain(); pre.gain.value = 1.6;
  voice.connect(pre).connect(shaper);
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0.0001, t0);
  if (opt.envelope === 'snap') {
    // Bursts out at once, holds, and is cut off short (「グワッ」)
    amp.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    amp.gain.setValueAtTime(peak, t0 + dur * 0.5);
    amp.gain.exponentialRampToValueAtTime(peak * 0.25, t0 + dur * 0.88);
  } else {
    // Swells up to its loudest about a third of the way in, then slowly dies away
    amp.gain.exponentialRampToValueAtTime(peak * 0.45, t0 + attack);
    amp.gain.linearRampToValueAtTime(peak, t0 + Math.max(attack + 0.02, dur * 0.32));
    amp.gain.exponentialRampToValueAtTime(peak * 0.3, t0 + dur * 0.82);
  }
  amp.gain.exponentialRampToValueAtTime(0.0001, end);
  opt.formants.forEach(({ path, q, level }) => {
    const f = filter('bandpass', path[0][1], q);
    along(f.frequency, path);
    const g = ctx.createGain(); g.gain.value = level * 2.2;
    shaper.connect(f).connect(g).connect(amp);
  });
  if (opt.body) {
    const body = filter('lowpass', opt.body, 0.7), bodyGain = ctx.createGain(); bodyGain.gain.value = 0.6;
    shaper.connect(body).connect(bodyGain).connect(amp);
  }
  amp.connect(out);
  [saw, sub].forEach((o) => { o.start(t0); o.stop(end + 0.05); });
  br.start(t0, Math.random() * 0.3); br.stop(end + 0.05);
}

/**
 * A big cat's roar: low, hoarse, the mouth closing from 「ア」 to 「ウ」.
 * opt: peak, formant (higher = smaller cat), attack
 */
function roar(t0, dur, pitch, opt = {}) {
  const fm = opt.formant || 1;
  const throat = (open, closed, q, level) => ({ path: [[0, open * fm], [dur * 0.3, open * fm], [dur, closed * fm]], q, level });
  voiced(t0, dur, pitch, {
    peak: opt.peak || 0.2, attack: opt.attack || 0.12, envelope: 'swell',
    sub: 0.7, shake: [[33, 0.09], [47, 0.06]], breath: 0.55, body: 220 * fm,
    formants: [throat(620, 280, 5, 1), throat(1150, 620, 6, 0.55), throat(2500, 2000, 7, 0.2)],
  });
}

/**
 * One duck's 「グワッ」: nasal and raspy, the bill opening fast (「グ」→「ワ」) and the sound
 * stopping short. f: its pitch (Hz)
 */
function quack(t0, dur, f, peak) {
  const open = 0.035;
  voiced(t0, dur, [[0, f * 0.92], [open, f * 1.05], [dur, f * 0.82]], {
    peak, attack: 0.012, envelope: 'snap',
    sub: 0.3, shake: [[41, 0.035], [67, 0.025]], breath: 0.3, body: 0,
    formants: [
      { path: [[0, 480], [open, 900], [dur, 760]], q: 3.5, level: 1 },
      { path: [[0, 1050], [open, 1550], [dur, 1350]], q: 5, level: 0.8 },
      { path: [[0, 2400], [dur, 2250]], q: 6, level: 0.35 },
    ],
  });
}

/* ---------- The calls ---------- */

const CALLS = {
  // Low, rumbling and falling; a breath of noise underneath
  lion(t) {
    // A long roar: swells up, the pitch rises a little then sinks, the vowel goes 「ア」→「オ」→「ウ」
    roar(t, 1.7, [[0, 95], [0.28, 175], [0.75, 135], [1.7, 62]], { peak: 0.24, formant: 1 });
    // ... and the grunts that follow it
    roar(t + 1.95, 0.32, [[0, 120], [0.32, 70]], { peak: 0.17, formant: 0.8, attack: 0.04 });
    roar(t + 2.4, 0.28, [[0, 110], [0.28, 65]], { peak: 0.13, formant: 0.8, attack: 0.04 });
  },
  lioness(t) {
    roar(t, 1.0, [[0, 130], [0.2, 230], [0.55, 180], [1.0, 95]], { peak: 0.2, formant: 1.25 });
    roar(t + 1.2, 0.26, [[0, 160], [0.26, 95]], { peak: 0.12, formant: 1.1, attack: 0.04 });
  },
  // A kitten-like mew: rises, then falls
  cub(t) {
    tone(t, 0.42, [520, 820, 900, 560], { type: 'triangle', peak: 0.13, attack: 0.04, filt: filter('bandpass', 1100, 1.2) });
  },
  mouse(t) {
    tone(t, 0.09, [2600, 3300], { peak: 0.06, attack: 0.01 });
    tone(t + 0.13, 0.11, [2800, 3500, 3000], { peak: 0.06, attack: 0.01 });
  },
  // One short, high squeak
  mole(t) {
    tone(t, 0.16, [1500, 2300, 1700], { type: 'triangle', peak: 0.08, attack: 0.01 });
  },
  bird(t) {
    tone(t, 0.07, [3200, 4300], { peak: 0.055, attack: 0.008 });
    tone(t + 0.1, 0.07, [3400, 4500], { peak: 0.055, attack: 0.008 });
  },
  // Sharp "kek kek kek"
  falcon(t) {
    for (let i = 0; i < 3; i++) {
      tone(t + i * 0.15, 0.09, [2300, 1900], { type: 'sawtooth', peak: 0.07, attack: 0.006, filt: filter('bandpass', 2400, 3) });
    }
  },
  // A nasal "kaa ... kaa"
  crow(t) {
    for (let i = 0; i < 2; i++) {
      const s = t + i * 0.42;
      tone(s, 0.3, [720, 760, 560], { type: 'sawtooth', peak: 0.12, attack: 0.02, filt: filter('bandpass', 1300, 4) });
      noise(s, 0.28, filter('bandpass', 1500, 2), 0.035, 0.02);
    }
  },
  // Soft and low "hoo ... hoooo"
  owl(t) {
    tone(t, 0.32, [390, 370], { peak: 0.14, attack: 0.08 });
    tone(t + 0.48, 0.6, [380, 395, 340], { peak: 0.14, attack: 0.1 });
  },
  // 「グワッ、グワッグワッ」: three quacks, each a little lower and quieter
  duck(t) {
    quack(t, 0.22, 340, 0.17);
    quack(t + 0.34, 0.18, 320, 0.15);
    quack(t + 0.56, 0.17, 295, 0.12);
  },
  // "piyo piyo"
  duckling(t) {
    tone(t, 0.1, [2900, 3500], { peak: 0.06, attack: 0.01 });
    tone(t + 0.13, 0.13, [3400, 2700], { peak: 0.06, attack: 0.01 });
  },
  // A long, high "kyuu-"
  gull(t) {
    tone(t, 0.5, [1150, 1550, 1050], { type: 'sawtooth', peak: 0.07, attack: 0.03, filt: filter('bandpass', 1700, 3), vib: [9, 25] });
  },
};

const lastPlayed = new Map();
// Long calls are not started again until they are (nearly) over; others wait 0.4 s
const REST = { lion: 2600, lioness: 1400, duck: 750 };

/** Play an animal's call (ignored if the same animal is still calling) */
export function play(name) {
  const now = performance.now();
  if (lastPlayed.has(name) && now - lastPlayed.get(name) < (REST[name] || 400)) return false;
  lastPlayed.set(name, now);
  if (Array.isArray(window.__voiceLog)) window.__voiceLog.push(name);   // for tests
  if (!CALLS[name] || !audio()) return true;
  try { CALLS[name](ctx.currentTime + 0.01); } catch (e) { /* no sound */ }
  return true;
}

/* ---------- The hop and the speech bubble ---------- */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

function react(el, word) {
  if (!reduce.matches) {
    el.classList.remove('is-voice');
    void el.offsetWidth;              // restart the hop
    el.classList.add('is-voice');
    clearTimeout(el._voiceHop);
    el._voiceHop = setTimeout(() => el.classList.remove('is-voice'), 500);
  }
  if (!word) return;
  let b = el.querySelector(':scope > .voice-bubble');
  if (!b) {
    b = document.createElement('span');
    b.className = 'voice-bubble';
    b.setAttribute('aria-hidden', 'true');
    el.append(b);
  }
  b.textContent = word;
  b.classList.remove('is-on');
  void b.offsetWidth;
  b.classList.add('is-on');
  clearTimeout(el._voiceBubble);
  el._voiceBubble = setTimeout(() => b.classList.remove('is-on'), 1100);
}

/**
 * Make an animal call when it is clicked / tapped.
 * opt.word   - text of the speech bubble (omit when the drawing has its own, like the crow's 「カー」)
 * opt.label  - when given, the animal can also be reached with the keyboard (Tab, Enter / Space)
 * opt.hit    - grow the tappable area of a small animal by this many drawing units around it
 * opt.onCall - called after the call, for animals that show their own bubble
 */
export function attach(el, name, opt = {}) {
  if (!el || el._voice) return;
  el._voice = name;
  el.classList.add('can-call');
  if (opt.hit) {
    const svg = el.querySelector('svg');
    const vb = svg && svg.viewBox.baseVal;
    if (vb && vb.width) {
      const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      const p = opt.hit;
      r.setAttribute('class', 'voice-hit');
      r.setAttribute('x', vb.x - p); r.setAttribute('y', vb.y - p);
      r.setAttribute('width', vb.width + p * 2); r.setAttribute('height', vb.height + p * 2);
      r.setAttribute('fill', 'transparent');
      svg.prepend(r);
    }
  }
  const call = () => {
    if (document.documentElement.classList.contains('viewing')) return;
    if (!play(name)) return;
    react(el, opt.word);
    if (opt.onCall) opt.onCall();
  };
  el.addEventListener('click', call);
  if (opt.label) {
    el.removeAttribute('aria-hidden');
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', opt.label);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); call(); }
    });
  }
}
