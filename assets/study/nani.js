/* ==========================================================================
   THE LEARNING ZOO - 「今日は 何に なる？」 (study.html)
   A 16 x 16 picture is cut into blocks, which are scattered up and down 16 tall
   columns. A wall comes down slowly from the top and pushes every block down into
   place, and the picture appears. Just to watch - there is no quiz.
   There is a picture for every day of the year (366, in assets/study/nani-art.js),
   the same every year, and as far as possible about that day (12/25 クリスマスツリー).
   Days that move every year (節分, 春分, 母の日, 十五夜 ...) are put on that year's day.
   On a special day a short note is shown under the name: 「12月25日は クリスマス」.
   The pictures are loaded only when the button is pressed (they are about 125 KB).
   The day is checked each time the machine starts, so a page left open shows the new
   day's picture after midnight.
   ?nani=12 shows picture 12 (0 = 1/1), ?date=2026-05-05 shows that day's picture.
   ========================================================================== */

const GRID = 16;            // 16 x 16 blocks
const TOTAL_ROWS = 32;      // height of the shaft the blocks are scattered in
const ART_TOP = TOTAL_ROWS - GRID; // the finished picture fills the bottom 16 rows
const WALL_H = 2.2;         // thickness of the wall (in blocks)
const SPEED = 1.35;         // rows per second: slow, about 12 seconds from top to finish

const BOARD = '#2f5d4f';    // the blackboard green of study.html
const BG_BLOCK = '#A9CDBF'; // blocks that are not part of the picture
const INK = '#1c2a4a';

let COLORS = {};

/* ---------- Today's picture ---------- */

const pad = (n) => String(n).padStart(2, '0');

// 十五夜 (the 15th night of the 8th month of the old calendar), worked out from the new
// moons (Meeus) and checked against 2020-2026. 2033 is left out: the old calendar itself
// is not settled for that year (the "2033 problem").
const MOON = {
  2026: '09-25', 2027: '09-15', 2028: '10-03', 2029: '09-22', 2030: '09-12',
  2031: '10-01', 2032: '09-19', 2034: '09-27', 2035: '09-16', 2036: '10-04',
  2037: '09-24', 2038: '09-13', 2039: '10-02', 2040: '09-21', 2041: '09-10',
  2042: '09-28', 2043: '09-17', 2044: '10-05', 2045: '09-25',
};

/** 'MM-DD' of a day that moves every year, or null when it is not known for that year */
export function moveDay(rule, y) {
  const equinox = (base) => (y >= 1980 && y <= 2099
    ? Math.floor(base + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4)) : null);
  if (rule === 'setsubun' || rule === 'risshun') {
    if (y < 1985 || y > 2057) return null;
    const d = (y >= 2021 && (y - 2021) % 4 === 0) ? 2 : 3;   // 節分 is 2/2 every 4 years from 2021
    return `02-${pad(rule === 'setsubun' ? d : d + 1)}`;
  }
  if (rule === 'spring') { const d = equinox(20.8431); return d && `03-${pad(d)}`; }
  if (rule === 'autumn') { const d = equinox(23.2488); return d && `09-${pad(d)}`; }
  if (rule === 'moon') return MOON[y] || null;
  const m = /^(sun|mon)-(\d+)-(\d)$/.exec(rule);      // N-th Sunday / Monday of a month
  if (!m) return null;
  const wd = m[1] === 'sun' ? 0 : 1, month = +m[2], n = +m[3];
  const first = new Date(y, month - 1, 1).getDay();
  return `${pad(month)}-${pad(1 + ((wd - first + 7) % 7) + (n - 1) * 7)}`;
}

// The less important ones first: when two land on the same day, the later one wins
const MOVE_ORDER = ['mon-9-3', 'sun-6-3', 'sun-5-2', 'spring', 'autumn', 'risshun', 'setsubun', 'moon'];
const years = new Map();

/** Where every picture is in year y: Map 'MM-DD' -> index, and which notes may be shown */
function yearCalendar(art, y) {
  if (years.has(y)) return years.get(y);
  const where = art.map((p) => p.day);
  const at = new Map(where.map((d, i) => [d, i]));
  const target = [];
  const movers = art.map((p, i) => i).filter((i) => art[i].move)
    .sort((a, b) => MOVE_ORDER.indexOf(art[a].move) - MOVE_ORDER.indexOf(art[b].move));
  for (const i of movers) {
    const d = moveDay(art[i].move, y);
    target[i] = d;
    if (!d || d === where[i]) continue;
    const j = at.get(d);                 // the picture of that day goes to this one's place
    at.set(where[i], j); where[j] = where[i];
    at.set(d, i); where[i] = d;
  }
  // A note is true only on its own day (a picture moved away by a holiday keeps quiet)
  const noteOk = art.map((p, i) => !!p.note && (p.move ? where[i] === target[i] : where[i] === p.day));
  const cal = { at, noteOk };
  years.set(y, cal);
  return cal;
}

/** The picture for a date (its local calendar day): { index, note } */
export function pictureFor(art, date) {
  const y = date.getFullYear(), m = date.getMonth() + 1, d = date.getDate();
  const cal = yearCalendar(art, y);
  const index = cal.at.get(`${pad(m)}-${pad(d)}`);
  const note = cal.noteOk[index] ? `${m}月${d}日は ${art[index].note}` : '';
  return { index, note };
}

function todaysPicture(art) {
  const q = new URLSearchParams(location.search);
  const n = parseInt(q.get('nani'), 10);
  if (n >= 0 && n < art.length) return { index: n, note: '' };
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(q.get('date') || '');
  const date = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
  return pictureFor(art, date);
}

/* ---------- Sound (wooden blocks knocking, and a little fanfare) ---------- */

const sound = {
  ctx: null,
  last: 0,
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  knock(seed) {
    if (!this.ctx) return;
    const ms = performance.now();
    if (ms - this.last < 45) return;      // not too many at once
    this.last = ms;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
      const f = 460 + (seed % 7) * 45;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.35, now + 0.035);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch (e) { /* no sound */ }
  },
  fanfare() {
    if (!this.ctx) return;
    [[523.25, 0, 0.13], [659.25, 0.12, 0.13], [783.99, 0.24, 0.13], [1046.5, 0.37, 0.45]].forEach(([f, t, d]) => {
      try {
        const now = this.ctx.currentTime + t;
        const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.09, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + d);
        osc.connect(gain).connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + d + 0.02);
      } catch (e) { /* no sound */ }
    });
  },
};

/* ---------- BGM (a simple "zun-cha zun-cha" while the wall comes down) ----------
   Played with Web Audio, like the sounds above: "zun" is a low bass note on the beat,
   "cha" a short noise hit with a light chord on the off-beat. The bass walks C-G-F-G.
   Notes are booked a little ahead (look-ahead scheduler) so the beat stays steady. */

const BGM_BPM = 120;
const BGM_BASS = [65.41, 98.0, 87.31, 98.0];               // C2 G2 F2 G2, one per bar
const BGM_CHORD = [
  [261.63, 329.63, 392.0], [246.94, 293.66, 392.0],         // C, G
  [261.63, 349.23, 440.0], [246.94, 293.66, 392.0],         // F, G
];

const bgm = {
  out: null, timer: 0, next: 0, beat: 0, noise: null,
  start() {
    const ac = sound.ctx;
    if (!ac) return;
    this.stop(0);
    try {
      this.out = ac.createGain();
      this.out.gain.value = 0.5;
      this.out.connect(ac.destination);
      if (!this.noise) {
        const len = Math.floor(ac.sampleRate * 0.1);
        this.noise = ac.createBuffer(1, len, ac.sampleRate);
        const d = this.noise.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      }
    } catch (e) { this.out = null; return; }
    this.beat = 0;
    this.next = ac.currentTime + 0.08;
    const tick = () => {
      if (!this.out) return;
      const half = 60 / BGM_BPM / 2;                       // zun and cha are an eighth apart
      while (this.next < ac.currentTime + 0.12) {
        const bar = Math.floor(this.beat / 4) % BGM_BASS.length;
        if (this.beat % 2 === 0) this.zun(this.next, BGM_BASS[bar]);
        else this.cha(this.next, BGM_CHORD[bar]);
        this.beat++;
        this.next += half;
      }
      this.timer = setTimeout(tick, 25);
    };
    tick();
  },
  zun(t, f) {
    const ac = sound.ctx;
    try {
      const osc = ac.createOscillator(), gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * 2, t);
      osc.frequency.exponentialRampToValueAtTime(f, t + 0.04);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain).connect(this.out);
      osc.start(t);
      osc.stop(t + 0.24);
    } catch (e) { /* no sound */ }
  },
  cha(t, chord) {
    const ac = sound.ctx;
    try {
      const src = ac.createBufferSource(), hp = ac.createBiquadFilter(), g = ac.createGain();
      src.buffer = this.noise;
      hp.type = 'highpass';
      hp.frequency.value = 5000;
      g.gain.setValueAtTime(0.05, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      src.connect(hp).connect(g).connect(this.out);
      src.start(t);
      src.stop(t + 0.08);
      chord.forEach((f) => {
        const osc = ac.createOscillator(), cg = ac.createGain();
        osc.type = 'triangle';
        osc.frequency.value = f;
        cg.gain.setValueAtTime(0.001, t);
        cg.gain.linearRampToValueAtTime(0.025, t + 0.008);
        cg.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        osc.connect(cg).connect(this.out);
        osc.start(t);
        osc.stop(t + 0.14);
      });
    } catch (e) { /* no sound */ }
  },
  /** stop, fading out over `fade` seconds */
  stop(fade = 0.3) {
    clearTimeout(this.timer);
    this.timer = 0;
    const out = this.out;
    this.out = null;
    if (!out || !sound.ctx) return;
    try {
      const now = sound.ctx.currentTime;
      out.gain.cancelScheduledValues(now);
      out.gain.setValueAtTime(out.gain.value, now);
      out.gain.linearRampToValueAtTime(0, now + Math.max(0.01, fade));
      setTimeout(() => out.disconnect(), (fade + 0.3) * 1000);
    } catch (e) { out.disconnect(); }
  },
};

/* ---------- Scattering the blocks (from kabe.html) ----------
   Each column gets its 16 blocks spread over the shaft with gaps of different sizes.
   32 candidate layouts are tried per column; the one where colored blocks are least
   bunched up and least level with the colored blocks of the columns beside it wins,
   so the picture can't be guessed before the wall comes down. */

function normalizeGaps(gaps, total) {
  const sum = gaps.reduce((a, b) => a + b, 0);
  if (sum <= 0.0001) { gaps[Math.floor(Math.random() * gaps.length)] = total; return; }
  for (let i = 0; i < gaps.length; i++) gaps[i] *= total / sum;
}

function scatteredGaps(col, total) {
  const gaps = new Array(GRID + 1).fill(0);
  const active = 5 + Math.floor(Math.random() * 6);
  const chosen = new Set();
  const inner = [];
  for (let i = 1; i < GRID; i++) if (!col[i - 1].bg && !col[i].bg) inner.push(i);
  const split = Math.min(inner.length, Math.ceil(active * 0.6));
  for (let k = 0; k < split; k++) chosen.add(inner[Math.floor(Math.random() * inner.length)]);
  while (chosen.size < active) chosen.add(Math.floor(Math.random() * (GRID + 1)));
  chosen.forEach((i) => { gaps[i] = 0.4 + -Math.log(Math.max(0.05, Math.random())) * 1.4; });
  for (let i = 0; i <= GRID; i++) if (!chosen.has(i) && Math.random() < 0.35) gaps[i] = Math.random() * 0.45;
  normalizeGaps(gaps, total);
  return gaps;
}

function scatter(grid) {
  const blocks = [];
  const total = TOTAL_ROWS - GRID;
  let prev = [], prev2 = [];
  for (let x = 0; x < GRID; x++) {
    const col = [];
    for (let row = 0; row < GRID; row++) {
      const ch = grid[row][x];
      const color = COLORS[ch];
      col.push({ color: color || BG_BLOCK, bg: !color });
    }
    let best = null, bestYs = [], bestScore = -Infinity;
    for (let c = 0; c < 32; c++) {
      const gaps = scatteredGaps(col, total);
      const pos = [], ys = [];
      let y = gaps[0];
      for (let row = 0; row < GRID; row++) {
        pos.push(y);
        if (!col[row].bg) ys.push(y);
        y += 1 + gaps[row + 1];
      }
      let score = Math.random() * 2;
      for (let row = 1; row < GRID; row++) {
        if (!col[row - 1].bg && !col[row].bg) {
          const gap = pos[row] - (pos[row - 1] + 1);
          if (gap < 0.35) score -= 2.8; else if (gap < 0.8) score -= 0.7;
        }
      }
      for (const cy of ys) {
        for (const py of prev) { const d = Math.abs(cy - py); if (d < 1.15) score -= (1.15 - d) * 3.2; }
        for (const py of prev2) { const d = Math.abs(cy - py); if (d < 0.9) score -= (0.9 - d) * 1.1; }
      }
      if (ys.length >= 2) score += (ys[ys.length - 1] - ys[0]) * 0.45;
      if (score > bestScore) { bestScore = score; best = pos; bestYs = ys; }
    }
    prev2 = prev; prev = bestYs;
    for (let row = 0; row < GRID; row++) {
      blocks.push({ x, target: ART_TOP + row, y: best[row], color: col[row].color, bg: col[row].bg, pushed: false, settled: false });
    }
  }
  return blocks;
}

/* ---------- The machine ---------- */

function start() {
  const btn = document.getElementById('nani-btn');
  const dialog = document.getElementById('nani');
  const canvas = document.getElementById('nani-canvas');
  const result = document.getElementById('nani-result');
  const noteEl = document.getElementById('nani-note');
  const again = document.getElementById('nani-again');
  const closeBtn = document.getElementById('nani-close');
  if (!btn || !dialog || !canvas || typeof dialog.showModal !== 'function') return;
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  canvas.style.aspectRatio = `${GRID} / ${TOTAL_ROWS + WALL_H}`;
  let art = null, pic = null, note = '', loading = null;
  let blocks = [], wallY = 0, done = false, confetti = [], frame = 0, last = 0;

  // The pictures are loaded the first time the button is pressed
  function load() {
    loading = loading || import('./nani-art.js').then((mod) => {
      COLORS = mod.COLORS;
      art = mod.ART;
    });
    return loading;
  }

  // Today's picture is looked up every time it is shown, not once when the page opened:
  // a page left open over midnight shows the new day's picture next time.
  function pickToday() {
    const today = todaysPicture(art);
    pic = art[today.index];
    note = today.note;
  }

  function reset() {
    blocks = scatter(pic.grid);
    wallY = 0;
    done = false;
    confetti = [];
    result.textContent = 'なにが できるかな……';
    result.classList.remove('is-done');
    noteEl.textContent = '';
    if (reduce.matches) finish(true);
  }

  function finish(quiet) {
    done = true;
    wallY = ART_TOP;
    blocks.forEach((b) => { b.y = b.target; b.settled = true; });
    result.textContent = `「${pic.name}」に なった！`;
    result.classList.add('is-done');
    noteEl.textContent = note;
    bgm.stop(quiet ? 0 : 0.3);
    if (quiet) return;
    sound.fanfare();
    const colors = ['#D94E3B', '#2E9E5B', '#F59E0B', '#56B4E9', '#F472B6', '#FFFFFF'];
    confetti = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width, y: -15 - Math.random() * 120,
      vx: (Math.random() - 0.5) * 130, vy: 85 + Math.random() * 145,
      size: (6 + Math.random() * 5) * (canvas.width / 300), color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2, vr: (Math.random() - 0.5) * 8,
    }));
  }

  // The wall pushes down the first block it meets in each column, that one the next ...
  function step(dt) {
    if (done) return;
    wallY = Math.min(ART_TOP, wallY + SPEED * dt);
    let knock = false;
    for (let x = 0; x < GRID; x++) {
      let pusher = wallY;
      for (let i = 0; i < GRID; i++) {
        const b = blocks[x * GRID + i];
        if (pusher > b.y) { if (!b.pushed) { b.pushed = true; knock = true; } b.y = pusher; }
        if (b.y >= b.target) { b.y = b.target; if (!b.settled) { b.settled = true; knock = true; } }
        pusher = b.y + 1;
      }
    }
    if (knock) sound.knock(Math.floor(wallY * 3));
    if (wallY >= ART_TOP - 0.0001) finish(false);
  }

  /* ----- drawing ----- */

  function fitCanvas() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(Math.max(10, r.width) * dpr), h = Math.round(Math.max(10, r.height) * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }

  function drawBlock(px, py, s, color, bg, settled) {
    const m = Math.max(0.5, s * 0.05), w = Math.max(1, s - m * 2), x = px + m, y = py + m, r = Math.min(s * 0.16, 4);
    ctx.fillStyle = settled ? 'rgba(0,0,0,.12)' : 'rgba(0,0,0,.22)';
    ctx.beginPath(); ctx.roundRect(x, y + Math.max(1, s * 0.07), w, w, r); ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.roundRect(x, y, w, w, r); ctx.fill();
    if (bg) return;
    ctx.fillStyle = 'rgba(255,255,255,.28)';
    ctx.beginPath(); ctx.roundRect(x + w * 0.1, y + w * 0.08, w * 0.8, w * 0.22, r * 0.5); ctx.fill();
  }

  // The wall: a heavy wooden beam, like the frames of the blackboards
  function drawWall(top, s, W) {
    const h = WALL_H * s, y0 = top + wallY * s - h, y1 = top + wallY * s;
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.fillRect(0, y1, W, Math.max(2, s * 0.22));
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, '#c8925c'); g.addColorStop(0.55, '#b9824e'); g.addColorStop(1, '#8c5a33');
    ctx.fillStyle = g;
    ctx.fillRect(0, y0, W, h);
    ctx.strokeStyle = 'rgba(255,255,255,.3)';
    ctx.lineWidth = Math.max(1.5, s * 0.08);
    ctx.beginPath(); ctx.moveTo(s * 0.5, y0 + h * 0.35); ctx.lineTo(W - s * 0.5, y0 + h * 0.35); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.fillRect(0, y1 - Math.max(3, s * 0.26), W, Math.max(3, s * 0.26));
  }

  function draw() {
    fitCanvas();
    const W = canvas.width, H = canvas.height;
    const s = Math.min(W / GRID, H / (TOTAL_ROWS + WALL_H));
    const top = H - TOTAL_ROWS * s;      // the shaft sits at the bottom; the wall waits above it
    ctx.fillStyle = BOARD;
    ctx.fillRect(0, 0, W, H);
    // Where the picture will be: a faint chalk box
    const artY = top + ART_TOP * s;
    ctx.fillStyle = 'rgba(255,255,255,.05)';
    ctx.fillRect(0, artY, W, GRID * s);
    ctx.save();
    ctx.setLineDash([s * 0.4, s * 0.4]);
    ctx.strokeStyle = done ? '#ffd84a' : 'rgba(253,253,250,.45)';
    ctx.lineWidth = Math.max(1.5, s * 0.1);
    ctx.beginPath(); ctx.moveTo(0, artY); ctx.lineTo(W, artY); ctx.stroke();
    ctx.restore();
    for (const b of blocks) drawBlock(b.x * s, top + b.y * s, s, b.color, b.bg, b.settled);
    drawWall(top, s, W);
    for (const p of confetti) {
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }
  }

  function tick(now) {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    step(dt);
    if (confetti.length) {
      confetti.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; });
      confetti = confetti.filter((p) => p.y < canvas.height + 30);
    }
    draw();
    frame = dialog.open ? requestAnimationFrame(tick) : 0;
  }

  function run() {
    last = 0;
    if (!done) bgm.start();

    if (!frame) frame = requestAnimationFrame(tick);
  }

  /* ----- the modal ----- */

  btn.hidden = false;
  btn.addEventListener('click', async () => {
    sound.init();                        // tapping the button lets the page play sound
    root.classList.add('viewing');       // the animals around the page stop while it is open
    blocks = [];
    noteEl.textContent = '';
    result.classList.remove('is-done');
    result.textContent = 'じゅんびちゅう……';
    dialog.showModal();
    draw();
    try { await load(); } catch (e) {
      loading = null;
      result.textContent = 'よみこめませんでした。もう一回 ためしてね';
      return;
    }
    if (!dialog.open) return;
    pickToday();
    reset();
    run();
  });
  again.addEventListener('click', () => { if (!art) return; sound.init(); pickToday(); reset(); run(); });
  closeBtn.addEventListener('click', () => dialog.close());
  // A tap on the dark area around the card closes it too
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    cancelAnimationFrame(frame);
    frame = 0;
    bgm.stop(0);
    root.classList.remove('viewing');
    btn.focus({ preventScroll: true });
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}
