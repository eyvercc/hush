import { glass } from './shader.js';
import { refract, mascot } from './lens.js';
import { play } from './sound.js';

const $ = s => document.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, night = matchMedia('(prefers-color-scheme: dark)');
document.querySelectorAll('.lens').forEach(refract);

// ---------- hero: the volume ----------
const hero = $('#hero'), stage = $('#stage'), vol = $('#vol'), draw = glass(stage);
const nags = [...document.querySelectorAll('.nags span')];
const PLACES = [[8, 17, -5], [60, 13, 4], [77, 32, -3], [12, 38, 5], [70, 74, -4], [39, 26, -2], [80, 55, 6], [44, 66, 3]];
let v = 0, goal = 0, look = [0, 0], aim = [0, 0], seen = true, spot = [0, 0, .62], wink = 1, quality = .75;
if (!draw) { stage.hidden = true; $('.still').hidden = false; }

function place() {
  const w = hero.clientWidth, h = hero.clientHeight, a = w / h, tall = a < 1.05;
  stage.width = Math.round(w * quality); stage.height = Math.round(h * quality);
  spot = tall ? [0, .4, .4 * Math.min(1, a / .5)] : [Math.min(a * .5, a - .72), .1, .56];
  const cx = (spot[0] / a + 1) / 2 * w, cy = (1 - spot[1]) / 2 * h;
  nags.forEach((n, i) => {
    const [x, y, r] = PLACES[i], px = (tall ? [4, 46, 38, 6, 30, 12][i] ?? x : x) / 100 * w, py = (tall ? [14, 21, 47, 33, 54, 27][i] ?? y : y) / 100 * h;
    for (const [k, val] of [['--x', px + 'px'], ['--y', py + 'px'], ['--r', r + 'deg'], ['--at', .08 + i * .09], ['--tx', cx - px - n.offsetWidth / 2 + 'px'], ['--ty', cy - py - 22 + 'px']]) n.style.setProperty(k, val);
  });
}
function paint(t) {
  hero.style.setProperty('--v', v.toFixed(4));
  vol.style.setProperty('--p', v * 100 + '%');
  if (!draw) return;
  const shake = v * v * .02;
  draw({ t, vol: v, dark: +night.matches, wob: .45 + v * .55, body: [spot[0] + Math.sin(t * 37) * shake, spot[1] + Math.sin(t * .9) * .015 + Math.cos(t * 41) * shake, spot[2], 0], look, face: [1, v > .3 ? 1 : wink, Math.min(1, v * 1.8)] });
}
let last = 0, slow = 0;
function frame(ms) {
  if (!seen || document.hidden) { last = 0; return; }
  const dt = last ? Math.min(.05, (ms - last) / 1000) : .016;
  if (last && ms - last > 34 && ++slow > 40 && quality > .4) { slow = 0; quality -= .15; place(); } // a slow GPU gets fewer pixels, not fewer frames
  last = ms;
  v += (goal - v) * (1 - Math.exp(-dt * 7));
  if (Math.abs(goal - v) < .0005) v = goal;
  for (const i of [0, 1]) look[i] += (aim[i] - look[i]) * (1 - Math.exp(-dt * 8));
  const beat = ms / 1000 % 6; wink += ((beat > 4.6 && beat < 5.7 ? 0 : 1) - wink) * (1 - Math.exp(-dt * 22));
  paint(ms / 1000);
  requestAnimationFrame(frame);
}
const wake = () => { if (!last && seen && !document.hidden && !calm) requestAnimationFrame(frame); };
vol.addEventListener('input', () => { clearTimeout(intro); goal = vol.value / 100; if (calm) { v = goal; paint(3); } });
let intro;
if (!calm) { v = goal = 1; vol.value = 100; intro = setTimeout(() => { goal = 0; const down = () => { vol.value = Math.round(v * 100); if (goal === 0 && v > .004) requestAnimationFrame(down); else if (goal === 0) vol.value = 0; }; down(); }, 1500); }
addEventListener('pointermove', e => { const w = innerWidth, h = innerHeight, cx = (spot[0] / (w / h) + 1) / 2; aim = [Math.max(-1, Math.min(1, (e.clientX / w - cx) * 2.4)), Math.max(-1, Math.min(1, ((1 - spot[1]) / 2 - e.clientY / h) * 2.4))]; }, { passive: true });
new ResizeObserver(() => { place(); if (calm) paint(3); }).observe(hero);
new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(hero);
document.addEventListener('visibilitychange', wake);
night.addEventListener('change', () => calm && paint(3));
document.fonts.ready.then(place);
place(); paint(3); wake();

// ---------- demo ----------
const demo = $('#demo'), pw = $('#d-pw'), pw2 = $('#d-pw2'), menu = $('#d-menu'), toast = $('#d-toast');
let ctx, gone;
const sound = n => { try { ctx ||= new AudioContext(); ctx.resume(); play(ctx, n); } catch {} };
const show = el => { menu.style.top = el.offsetTop + el.offsetHeight + 8 + 'px'; menu.hidden = false; };
for (const el of [pw, pw2]) { el.addEventListener('focus', () => show(el)); el.addEventListener('click', () => show(el)); }
document.addEventListener('pointerdown', e => { if (!menu.contains(e.target) && e.target !== pw && e.target !== pw2) menu.hidden = true; });
demo.addEventListener('keydown', e => { if (e.key === 'Escape') menu.hidden = true; });
demo.addEventListener('focusout', e => { if (e.relatedTarget && !menu.contains(e.relatedTarget) && e.relatedTarget !== pw && e.relatedTarget !== pw2) menu.hidden = true; });
demo.addEventListener('submit', e => e.preventDefault());
function note(title, line, undo) {
  clearTimeout(gone);
  const text = document.createElement('div'), sub = document.createElement('span'), face = mascot().mood(undo ? 'awake' : 'oh');
  text.append(Object.assign(document.createElement('b'), { textContent: title })); sub.textContent = line; text.append(sub);
  toast.replaceChildren(face, text);
  if (undo) {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: demo.dataset.undo });
    b.onclick = undo; toast.append(b, document.createElement('i'));
    setTimeout(() => face.mood('wink'), 320);
  }
  toast.hidden = true; void toast.offsetWidth; toast.hidden = false;
  gone = setTimeout(() => { toast.hidden = true; }, undo ? 8000 : 2200);
}
$('#d-gen').addEventListener('click', () => {
  const set = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*';
  const value = Array.from(crypto.getRandomValues(new Uint32Array(20)), n => set[n % set.length]).join('');
  for (const el of [pw, pw2]) { el.value = value; el.classList.remove('lit'); void el.offsetWidth; el.classList.add('lit'); }
  menu.hidden = true;
  sound('save');
  note(demo.dataset.saved, $('#d-mail').value || 'ana@example.com', () => { pw.value = pw2.value = ''; sound('undo'); note(demo.dataset.undone, $('#d-mail').value); });
});

// ---------- film ----------
const screen_ = $('.screen'), film = screen_.querySelector('video'), playb = $('.play'), seek = $('.seek input');
let still;
const stir = () => { screen_.classList.remove('idle'); clearTimeout(still); still = setTimeout(() => screen_.classList.add('idle'), 1600); };
const toggle = () => film.paused ? film.play() : film.pause();
playb.onclick = film.onclick = toggle;
for (const n of ['play', 'pause', 'ended']) film.addEventListener(n, () => { screen_.classList.toggle('playing', !film.paused); playb.setAttribute('aria-label', film.paused ? screen_.dataset.play : screen_.dataset.pause); stir(); });
film.addEventListener('timeupdate', () => { if (film.duration) { seek.value = film.currentTime / film.duration * 1000; seek.style.setProperty('--p', seek.value / 10 + '%'); } });
seek.addEventListener('input', () => { if (film.duration) film.currentTime = seek.value / 1000 * film.duration; });
$('.full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : screen_.requestFullscreen ? screen_.requestFullscreen() : film.webkitEnterFullscreen();
for (const n of ['pointermove', 'pointerdown', 'focusin']) screen_.addEventListener(n, stir);

$('#asleep').append(mascot().mood('away'));
