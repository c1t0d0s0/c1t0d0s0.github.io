/* ==========================================================================
   THE LEARNING ZOO - animal calls (study.html)
   Tap an animal (the lions, the mouse, the birds in the sky, the owl, the ducks and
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

/* ---------- The calls ---------- */

const CALLS = {
  // Low, rumbling and falling; a breath of noise underneath
  lion(t) {
    tone(t, 1.0, [150, 175, 85], { type: 'sawtooth', peak: 0.16, attack: 0.08, filt: filter('lowpass', 650, 2), trem: [24, 0.35] });
    tone(t, 1.0, [75, 88, 44], { type: 'sawtooth', peak: 0.1, attack: 0.08, filt: filter('lowpass', 300) });
    noise(t, 0.9, filter('bandpass', 380, 0.8), 0.06, 0.1);
  },
  lioness(t) {
    tone(t, 0.65, [210, 240, 120], { type: 'sawtooth', peak: 0.14, attack: 0.05, filt: filter('lowpass', 850, 2), trem: [26, 0.3] });
    noise(t, 0.55, filter('bandpass', 500, 0.8), 0.045, 0.06);
  },
  // A kitten-like mew: rises, then falls
  cub(t) {
    tone(t, 0.42, [520, 820, 900, 560], { type: 'triangle', peak: 0.13, attack: 0.04, filt: filter('bandpass', 1100, 1.2) });
  },
  mouse(t) {
    tone(t, 0.09, [2600, 3300], { peak: 0.06, attack: 0.01 });
    tone(t + 0.13, 0.11, [2800, 3500, 3000], { peak: 0.06, attack: 0.01 });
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
  // A raspy "gwa!"
  duck(t) {
    tone(t, 0.2, [420, 380, 300], { type: 'square', peak: 0.08, attack: 0.01, filt: filter('bandpass', 950, 3) });
    tone(t + 0.26, 0.17, [400, 290], { type: 'square', peak: 0.07, attack: 0.01, filt: filter('bandpass', 900, 3) });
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

/** Play an animal's call (ignored if the same animal called less than 0.4 s ago) */
export function play(name) {
  const now = performance.now();
  if (now - (lastPlayed.get(name) || 0) < 400) return false;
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
