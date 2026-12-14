/* ==========================================================================
   THE LEARNING ZOO - モグラ (study.html)
   About once every 5 minutes the ground stirs, a little heap of earth comes up and a mole
   puts its head out. It sniffs, looks left and right, and goes back down.
   It only comes up on bare ground that is on screen: beside a blackboard above the subject's
   animal, or (on wide screens) outside the boards, clear of the lions' walkway.
   It comes in any season, day or night; not with prefers-reduced-motion, and it waits while
   a window is open over the page. ?animal=mole (or mogura, all) brings it every few seconds.
   Tap it and it squeaks (assets/study/voices.js).
   ========================================================================== */

import { forcedAnimals } from './lions.js';
import { attach } from './voices.js';

const INK = '#1c2a4a';
const FUR = '#6b5148', FUR_DEEP = '#543e37', PINK = '#f2a9a0';
const EARTH = '#9a6b47', EARTH_DEEP = '#7d5336';
const S = (w = 2.5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- Drawing (100 x 84; everything below the ground line is clipped away) ---------- */

let serial = 0;

export function moleSVG() {
  const clip = `ml-clip-${++serial}`;
  const paw = `<path d="M15 66C9 60 10 50 18 48C27 46 33 53 31 62C30 67 20 70 15 66Z" fill="${PINK}" ${S(2.2)}/>
      <path d="M13 63L9 68M18 66L16 72M24 66L24 72" fill="none" stroke="#fff6ea" stroke-width="3.4" stroke-linecap="round"/>`;
  const eye = (x) => `<circle cx="${x}" cy="29" r="3" fill="${INK}"/><circle cx="${x + 1}" cy="28" r="1" fill="#fff"/>`;
  return `<svg viewBox="0 0 100 84" aria-hidden="true" focusable="false">
    <clipPath id="${clip}"><path d="M-20 -30H120V68H-20Z"/></clipPath>
    <g class="ml-earth"><path d="M10 72C12 60 24 60 30 56C38 50 44 54 50 52C58 50 64 53 70 56C78 60 88 60 90 72Z" fill="${EARTH_DEEP}" ${S()}/></g>
    <g clip-path="url(#${clip})">
      <g class="ml-rise">
        <path d="M22 100V64C22 50 34 44 50 44C66 44 78 50 78 64V100Z" fill="${FUR}" ${S()}/>
        <g class="ml-head">
          <path d="M25 38C25 18 35 8 50 8C65 8 75 18 75 38C75 52 65 58 50 58C35 58 25 52 25 38Z" fill="${FUR}" ${S()}/>
          <path d="M37 18Q43 13 51 12.500" fill="none" stroke="#8d7166" stroke-width="3" stroke-linecap="round"/>
          <g class="ml-look">
            <g class="ml-eyes">${eye(37)}${eye(63)}</g>
            <g class="ml-snout">
              <g transform="translate(0 -7)">
              <path d="M36 52C36 43 42 38 50 38C58 38 64 43 64 52C64 59 58 62 50 62C42 62 36 59 36 52Z" fill="#a8877a" ${S(2)}/>
              <path d="M36 50L26 47M36 54L26 55M64 50L74 47M64 54L74 55" fill="none" stroke="${FUR_DEEP}" stroke-width="1.6" stroke-linecap="round"/>
              <ellipse class="ml-nose" cx="50" cy="47" rx="7.500" ry="5.600" fill="${PINK}" ${S(2)}/>
              <ellipse cx="48" cy="45.500" rx="2" ry="1.100" fill="#fff" opacity=".75"/>
              <path d="M50 52.600V55.500M45 56.500Q50 60 55 56.500" fill="none" ${S(1.8)}/>
              </g>
            </g>
          </g>
        </g>
        <g transform="translate(-4 3)">${paw}</g><g transform="translate(104 3) scale(-1 1)">${paw}</g>
      </g>
    </g>
    <g class="ml-earth">
      <path d="M3 76C5 68 12 70 17 65C23 60 29 66 36 64C43 61 48 66 55 64C62 61 68 66 76 62C83 60 86 69 92 69C97 70 99 76 96 79C88 84 12 84 5 80C3 79 2 78 3 76Z" fill="${EARTH}" ${S()}/>
      <path d="M20 73H26M44 75H52M72 71H77" fill="none" stroke="${EARTH_DEEP}" stroke-width="2.600" stroke-linecap="round"/>
    </g>
    <g class="ml-clods" fill="${EARTH}" ${S(1.6)}><circle cx="20" cy="54" r="3.400"/><circle cx="40" cy="48" r="2.800"/><circle cx="60" cy="47" r="3.200"/><circle cx="80" cy="54" r="2.800"/></g>
  </svg>`;
}

/* ---------- Where ---------- */

const rand = (a, b) => a + Math.random() * (b - a);
const CLEAR = 10;      // px kept free around the mole

/** Bare ground on screen where a w x h mole fits: { habitat, x, y } in the habitat's own px, or null */
function findPlace(w, h) {
  const zoo = document.querySelector('.zoo');
  if (!zoo) return null;
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const habitats = Array.from(zoo.querySelectorAll('.habitat')).map((el) => ({ el, r: el.getBoundingClientRect() }));
  const path = document.getElementById('lion-path');
  const pathRect = path && path.offsetWidth ? path.getBoundingClientRect() : null;
  const areas = [];
  const add = (habitat, l, t, r, b) => {
    // Keep what is on screen, and what leaves room for the whole mole
    const a = { habitat, l: Math.max(l, 2), t: Math.max(t, CLEAR), r: Math.min(r, vw - 2), b: Math.min(b, vh - CLEAR) };
    if (a.r - a.l >= w && a.b - a.t >= h) areas.push(a);
  };
  const addOutside = (hab, l, r) => {
    const t = hab.r.top + CLEAR, b = hab.r.bottom - CLEAR;
    if (!pathRect || pathRect.bottom < t || pathRect.top > b) { add(hab, l, t, r, b); return; }
    add(hab, l, t, r, pathRect.top - CLEAR);          // above and below the lions' walkway
    add(hab, l, pathRect.bottom + CLEAR, r, b);
  };
  for (const hab of habitats) {
    const board = hab.el.querySelector('.board'), animal = hab.el.querySelector('.animal');
    if (!board || !animal) continue;
    const br = board.getBoundingClientRect(), ar = animal.getBoundingClientRect();
    // Beside the board, above the animal (with room for its hops)
    const left = ar.left < br.left;
    // (the lions' walkway reaches a little into the top of the second row)
    const under = pathRect && pathRect.top < hab.r.top ? pathRect.bottom : 0;
    add(hab, left ? ar.left : br.right + CLEAR, Math.max(hab.r.top, under) + CLEAR, left ? br.left - CLEAR : ar.right, ar.top - 24);
    // Outside the boards, when nothing else is there
    if (!habitats.some((o) => o !== hab && o.r.right <= hab.r.left && o.r.top < hab.r.bottom && o.r.bottom > hab.r.top)) addOutside(hab, 0, hab.r.left - 18);
    if (!habitats.some((o) => o !== hab && o.r.left >= hab.r.right && o.r.top < hab.r.bottom && o.r.bottom > hab.r.top)) addOutside(hab, hab.r.right + 18, vw);
  }
  if (!areas.length) return null;
  const a = areas[Math.floor(Math.random() * areas.length)];
  return { habitat: a.habitat.el, x: rand(a.l, a.r - w) - a.habitat.r.left, y: rand(a.t, a.b - h) - a.habitat.r.top };
}

/* ---------- What it does ---------- */

/** One visit: [seconds, class changes]. Classes: is-nose, is-up, look-l, look-r, is-blink */
function visit() {
  const steps = [];
  let t = 0;
  const then = (wait, on = [], off = []) => { t += wait; steps.push({ t, on, off }); };
  const first = Math.random() < 0.5 ? 'look-l' : 'look-r';
  const other = first === 'look-l' ? 'look-r' : 'look-l';
  then(0.1, ['is-stirring']);                       // the earth heaps up
  then(rand(1.4, 1.9), ['is-nose'], ['is-stirring']); // only the nose, sniffing
  then(rand(1.2, 1.7), ['is-up']);
  then(rand(0.7, 1), [first]);
  then(rand(1.1, 1.6), [], [first]);
  then(rand(0.3, 0.6), [other]);
  then(rand(1.1, 1.6), [], [other]);
  then(0.45, ['is-blink']);
  then(0.16, [], ['is-blink']);
  then(0.3, [first]);
  then(rand(0.7, 1.1), [other], [first]);
  then(rand(0.7, 1.1), [], [other]);
  then(0.4, [], ['is-up', 'is-nose']);              // down it goes
  then(3.4);                                        // the heap stays a moment, then settles
  return steps;
}

function start() {
  if (!document.querySelector('.zoo')) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const FORCED = forcedAnimals().some((n) => n === 'mole' || n === 'mogura' || n === 'all');
  const paused = () => document.visibilityState !== 'visible' || document.documentElement.classList.contains('viewing');
  const nowSec = () => performance.now() / 1000;

  let mole = null;        // { el, steps, t, last }
  let next = nowSec() + (FORCED ? 1 : rand(60, 300));

  function leave() {
    if (!mole) return;
    mole.el.remove();
    mole = null;
    next = nowSec() + (FORCED ? rand(2, 4) : rand(240, 360));
  }

  function come() {
    const w = window.innerWidth < 700 ? 56 : 68, h = w * 0.84;
    const place = findPlace(w, h);
    if (!place) { next = nowSec() + 4; return; }     // no bare ground on screen: try again soon
    const el = document.createElement('div');
    el.className = 'mole';
    el.setAttribute('aria-hidden', 'true');
    el.style.width = `${w}px`;
    el.style.left = `${place.x.toFixed(1)}px`;
    el.style.top = `${place.y.toFixed(1)}px`;
    el.innerHTML = moleSVG();
    place.habitat.append(el);                        // moves with the ground it is in
    attach(el, 'mole', { word: 'キュッ' });
    mole = { el, steps: visit(), t: 0, last: 0 };
    requestAnimationFrame(tick);
  }

  // Its time stands still while the page is covered or hidden
  function tick(now) {
    if (!mole) return;
    const dt = mole.last ? Math.min(0.1, (now - mole.last) / 1000) : 0;
    mole.last = now;
    if (!paused()) mole.t += dt;
    while (mole.steps.length && mole.t >= mole.steps[0].t) {
      const step = mole.steps.shift();
      mole.el.classList.remove(...step.off);
      mole.el.classList.add(...step.on);
    }
    if (!mole.steps.length) { leave(); return; }
    requestAnimationFrame(tick);
  }

  setInterval(() => {
    if (mole || reduce.matches || paused() || nowSec() < next) return;
    come();
  }, 1000);
  // The bare ground may be somewhere else after the layout changes (width only: phones
  // change the height while scrolling)
  let width = window.innerWidth;
  window.addEventListener('resize', () => { if (window.innerWidth !== width) { width = window.innerWidth; leave(); } });
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}
