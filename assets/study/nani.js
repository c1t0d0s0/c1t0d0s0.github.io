/* ==========================================================================
   THE LEARNING ZOO - 「今日は 何に なる？」 (study.html)
   A 16 x 16 picture is cut into blocks, which are scattered up and down 16 tall
   columns. A wall comes down slowly from the top and pushes every block down into
   place, and the picture appears. Just to watch - there is no quiz.
   The picture changes every day (about 100 of them, in assets/study/nani-art.js):
   every 100 days they are shuffled into a new order (seeded, so everyone sees the same
   picture on the same day), and a picture never comes back within 30 days.
   ?nani=12 shows picture 12, ?date=2026-05-05 shows that day's picture.
   ========================================================================== */

import { ART, COLORS } from './nani-art.js';

const GRID = 16;            // 16 x 16 blocks
const TOTAL_ROWS = 32;      // height of the shaft the blocks are scattered in
const ART_TOP = TOTAL_ROWS - GRID; // the finished picture fills the bottom 16 rows
const WALL_H = 2.2;         // thickness of the wall (in blocks)
const SPEED = 1.35;         // rows per second: slow, about 12 seconds from top to finish

const BOARD = '#2f5d4f';    // the blackboard green of study.html
const BG_BLOCK = '#A9CDBF'; // blocks that are not part of the picture
const INK = '#1c2a4a';

/* ---------- Today's picture ---------- */

// Small seeded random number generator (mulberry32)
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The days are counted on without a break (no reset at New Year) and cut into rounds of
// ART.length days. Each round is a shuffle of all the pictures, seeded by the round number;
// the last pictures of one round are kept out of the start of the next, so a picture
// never comes back within KEEP_APART days.
const KEEP_APART = 30;
const orders = new Map();

function shuffled(round) {
  const order = ART.map((_, i) => i);
  const rnd = seeded(round * 7919 + 17);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function roundOrder(round) {
  if (orders.has(round)) return orders.get(round);
  const order = shuffled(round);
  const keep = Math.min(KEEP_APART, Math.floor(ART.length / 3));
  const tail = new Set(shuffled(round - 1).slice(-keep));
  // Swap any of those with a picture from the middle of the round (never with its end,
  // so the end of every round is just its plain shuffle, which the next round checks)
  let k = keep;
  const stop = order.length - keep;
  for (let i = 0; i < keep; i++) {
    if (!tail.has(order[i])) continue;
    while (k < stop && tail.has(order[k])) k++;
    if (k < stop) { [order[i], order[k]] = [order[k], order[i]]; k++; }
  }
  orders.set(round, order);
  return order;
}

/** Index into ART for a date (its local calendar day) */
export function pictureFor(date) {
  const day = Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  const round = Math.floor(day / ART.length);
  return roundOrder(round)[day - round * ART.length];
}

function todaysPicture() {
  const q = new URLSearchParams(location.search);
  const n = parseInt(q.get('nani'), 10);
  if (n >= 0 && n < ART.length) return n;
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(q.get('date') || '');
  const date = m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
  return pictureFor(date);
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
  const again = document.getElementById('nani-again');
  const closeBtn = document.getElementById('nani-close');
  if (!btn || !dialog || !canvas || typeof dialog.showModal !== 'function') return;
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  canvas.style.aspectRatio = `${GRID} / ${TOTAL_ROWS + WALL_H}`;
  const pic = ART[todaysPicture()];
  let blocks = [], wallY = 0, done = false, confetti = [], frame = 0, last = 0;

  function reset() {
    blocks = scatter(pic.grid);
    wallY = 0;
    done = false;
    confetti = [];
    result.textContent = 'なにが できるかな……';
    result.classList.remove('is-done');
    if (reduce.matches) finish(true);
  }

  function finish(quiet) {
    done = true;
    wallY = ART_TOP;
    blocks.forEach((b) => { b.y = b.target; b.settled = true; });
    result.textContent = `「${pic.name}」に なった！`;
    result.classList.add('is-done');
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
    if (!frame) frame = requestAnimationFrame(tick);
  }

  /* ----- the modal ----- */

  btn.hidden = false;
  btn.addEventListener('click', () => {
    sound.init();                        // tapping the button lets the page play sound
    root.classList.add('viewing');       // the animals around the page stop while it is open
    dialog.showModal();
    reset();
    run();
  });
  again.addEventListener('click', () => { sound.init(); reset(); run(); });
  closeBtn.addEventListener('click', () => dialog.close());
  // A tap on the dark area around the card closes it too
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    cancelAnimationFrame(frame);
    frame = 0;
    root.classList.remove('viewing');
    btn.focus({ preventScroll: true });
  });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}
