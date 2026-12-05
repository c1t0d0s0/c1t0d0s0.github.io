/* ==========================================================================
   THE LEARNING ZOO - today's date and the clock (study.html)
     The plaque under the gate sign shows today: 「2026年 12月25日 金曜日 クリスマス」.
       Only national holidays (祝日, as the law sets them, with 振替休日 and 国民の休日) and
       big events (節分, ひなまつり, 七夕, クリスマス ...) are named.
     A round wooden clock hangs on the left gate post.
   Both follow the real date and time while the page stays open.
   ?date=2026-12-25 shows that day on the plaque (and in 「何に なる？」);
   ?month=5 shows today's day of that month; ?time=14:30 sets the clock (stopped).
   moveDay() is also used by nani.js for the days that move every year.
   ========================================================================== */

export const pad = (n) => String(n).padStart(2, '0');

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

/* ---------- Holidays and events ---------- */

// National holidays (as from 2022): a fixed day, or a rule for moveDay()
const HOLIDAYS = [
  ['01-01', '元日'], ['mon-1-2', '成人の日'], ['02-11', '建国記念の日'], ['02-23', '天皇誕生日'],
  ['spring', '春分の日'], ['04-29', '昭和の日'], ['05-03', '憲法記念日'], ['05-04', 'みどりの日'],
  ['05-05', 'こどもの日'], ['mon-7-3', '海の日'], ['08-11', '山の日'], ['mon-9-3', '敬老の日'],
  ['autumn', '秋分の日'], ['mon-10-2', 'スポーツの日'], ['11-03', '文化の日'], ['11-23', '勤労感謝の日'],
];
// Big events that are not holidays
const EVENTS = [
  ['setsubun', '節分'], ['02-14', 'バレンタインデー'], ['03-03', 'ひなまつり'], ['03-14', 'ホワイトデー'],
  ['sun-5-2', '母の日'], ['sun-6-3', '父の日'], ['07-07', '七夕'], ['moon', '十五夜'],
  ['10-31', 'ハロウィン'], ['11-15', '七五三'], ['12-24', 'クリスマスイブ'], ['12-25', 'クリスマス'],
  ['12-31', '大みそか'],
];

const at = (rule, y) => (/^\d\d-\d\d$/.test(rule) ? rule : moveDay(rule, y));
const key = (d) => `${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const years = new Map();

/** Map 'MM-DD' -> holiday name for year y, with 振替休日 and 国民の休日 */
function holidays(y) {
  if (years.has(y)) return years.get(y);
  const map = new Map();
  HOLIDAYS.forEach(([rule, name]) => { const d = at(rule, y); if (d) map.set(d, name); });
  // 国民の休日: a weekday (not Sunday) between two holidays
  for (const d of [...map.keys()]) {
    const [m, dd] = d.split('-').map(Number);
    const mid = new Date(y, m - 1, dd + 1), next = new Date(y, m - 1, dd + 2);
    if (!map.has(key(mid)) && map.has(key(next)) && mid.getDay() !== 0) map.set(key(mid), '国民の休日');
  }
  // 振替休日: a holiday on a Sunday moves the day off to the next day that is not a holiday
  for (const d of [...map.keys()]) {
    const [m, dd] = d.split('-').map(Number);
    if (new Date(y, m - 1, dd).getDay() !== 0) continue;
    let k = 1;
    while (map.has(key(new Date(y, m - 1, dd + k)))) k++;
    const sub = new Date(y, m - 1, dd + k);
    if (sub.getFullYear() === y) map.set(key(sub), '振替休日');
  }
  years.set(y, map);
  return map;
}

/** What day it is: { holiday, events: [...] } (holiday is '' on ordinary days) */
export function dayEvent(date) {
  const y = date.getFullYear(), k = key(date);
  const holiday = holidays(y).get(k) || '';
  const events = EVENTS.filter(([rule]) => at(rule, y) === k).map(([, name]) => name);
  return { holiday, events };
}

const WEEK = ['日', '月', '火', '水', '木', '金', '土'];

/** 「2026年 12月25日 金曜日」 */
export function dateLabel(date) {
  return `${date.getFullYear()}年 ${date.getMonth() + 1}月${date.getDate()}日 ${WEEK[date.getDay()]}曜日`;
}

/* ---------- The plaque ---------- */

/** The day to show: today, or the one asked for with ?date= / ?month= */
function shownDate() {
  const q = new URLSearchParams(location.search);
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(q.get('date') || '');
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  const now = new Date();
  const month = parseInt(q.get('month'), 10);
  if (month >= 1 && month <= 12) {
    const last = new Date(now.getFullYear(), month, 0).getDate();
    return new Date(now.getFullYear(), month - 1, Math.min(now.getDate(), last));
  }
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function plaque() {
  const el = document.getElementById('season');
  if (!el) return;
  let shown = '';
  const update = () => {
    const date = shownDate();
    const k = date.toDateString();
    if (k === shown) return;
    shown = k;
    const { holiday, events } = dayEvent(date);
    const names = [holiday, ...events].filter(Boolean);
    const dow = date.getDay();
    el.textContent = '';
    const d = document.createElement('span');
    d.className = 'season-date';
    const label = dateLabel(date);
    const cut = label.lastIndexOf(' ');
    d.append(label.slice(0, cut + 1));
    const w = document.createElement('span');
    w.className = 'season-dow' + (dow === 0 || holiday ? ' is-holiday' : dow === 6 ? ' is-sat' : '');
    w.textContent = label.slice(cut + 1);
    d.append(w);
    el.append(d);
    if (names.length) {
      const e = document.createElement('span');
      e.className = 'season-event' + (holiday ? ' is-holiday' : '');
      e.textContent = names.join('・');
      el.append(' ', e);
    }
  };
  update();
  setInterval(update, 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') update(); });
}

/* ---------- The clock on the gate post ---------- */

function clockSVG() {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const big = i % 3 === 0;
    return `<line x1="50" y1="${big ? 15 : 16.5}" x2="50" y2="${big ? 22 : 20}" stroke-width="${big ? 3 : 1.6}" transform="rotate(${i * 30} 50 50)"/>`;
  }).join('');
  const num = (n, x, y) => `<text x="${x}" y="${y}">${n}</text>`;
  return `<svg viewBox="0 0 100 112" aria-hidden="true" focusable="false">
    <path class="ck-cord" d="M38 21L50 2L62 21" fill="none"/>
    <circle class="ck-nail" cx="50" cy="3" r="3.2"/>
    <g transform="translate(0 12)">
      <circle cx="50" cy="50" r="47" class="ck-frame"/>
      <circle cx="50" cy="50" r="40" class="ck-face"/>
      <g class="ck-ticks">${ticks}</g>
      <g class="ck-num">${num(12, 50, 34)}${num(3, 69, 54.5)}${num(6, 50, 75)}${num(9, 31, 54.5)}</g>
      <line class="ck-hour" x1="50" y1="54" x2="50" y2="31"/>
      <line class="ck-min" x1="50" y1="56" x2="50" y2="20"/>
      <line class="ck-sec" x1="50" y1="59" x2="50" y2="17"/>
      <circle cx="50" cy="50" r="3.4" class="ck-pin"/>
    </g>
  </svg>`;
}

function clock() {
  const sign = document.querySelector('.gate .sign');
  if (!sign) return;
  const el = document.createElement('div');
  el.className = 'gate-clock';
  el.setAttribute('role', 'img');
  el.innerHTML = clockSVG();
  sign.after(el);
  const hour = el.querySelector('.ck-hour'), min = el.querySelector('.ck-min'), sec = el.querySelector('.ck-sec');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fixed = /[?&](?:time|hour)=/.test(decodeURIComponent(location.search)) && typeof window.nowHours === 'function';
  const turn = (hand, deg) => hand.setAttribute('transform', `rotate(${deg.toFixed(2)} 50 50)`);
  let label = '';
  const update = () => {
    let h, m, s;
    if (fixed) {
      const t = window.nowHours();
      h = Math.floor(t); m = Math.round((t - h) * 60); s = 0;
      if (m === 60) { h = (h + 1) % 24; m = 0; }
    } else {
      const now = new Date();
      h = now.getHours(); m = now.getMinutes(); s = now.getSeconds();
    }
    const showSec = !fixed && !reduce.matches;
    el.classList.toggle('no-sec', !showSec);
    turn(hour, ((h % 12) + m / 60) * 30);
    turn(min, (m + (showSec ? s / 60 : 0)) * 6);
    turn(sec, s * 6);
    const text = `いま ${h}時${m}分`;
    if (text !== label) { label = text; el.setAttribute('aria-label', text); }
  };
  update();
  if (fixed) return;
  // Every second while it can be seen; every minute while a window is open over the page
  let timer = 0;
  const schedule = () => {
    clearTimeout(timer);
    const quiet = reduce.matches || document.documentElement.classList.contains('viewing') || document.visibilityState !== 'visible';
    const ms = Date.now() % 1000;
    timer = setTimeout(() => { update(); schedule(); }, quiet ? 60000 - (Date.now() % 60000) + 20 : 1000 - ms + 20);
  };
  schedule();
  document.addEventListener('visibilitychange', () => { update(); schedule(); });
  reduce.addEventListener('change', () => { update(); schedule(); });
  new MutationObserver(() => { update(); schedule(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
}

function start() {
  plaque();
  clock();
}

if (typeof document !== 'undefined' && document.getElementById('season')) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
}
