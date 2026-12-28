// Liquid Glass for the extension pages: each piece gets a displacement map of its own size, so its rim bends what is behind it.
const NS = 'http://www.w3.org/2000/svg';
const done = new Map();
let defs;

// Rounded box: how far each pixel is from the rim decides how much of the inside it shows (a backdrop filter cannot see past its own box).
export function rimMap(w, h, r, bezel) {
  const k = Math.min(1, 480 / Math.max(w, h)), W = Math.max(8, Math.round(w * k)), H = Math.max(8, Math.round(h * k));
  const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d'), im = g.createImageData(W, H);
  const hx = w / 2, hy = h / 2, rad = Math.min(r, hx, hy);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const px = (x + .5) / k - hx, py = (y + .5) / k - hy, qx = Math.abs(px) - hx + rad, qy = Math.abs(py) - hy + rad;
    const mx = Math.max(qx, 0), my = Math.max(qy, 0), len = Math.hypot(mx, my), dist = rad - len - Math.min(Math.max(qx, qy), 0);
    let nx = 0, ny = 0;
    if (len > 0) { nx = mx / len; ny = my / len; } else if (qx > qy) nx = 1; else ny = 1;
    const t = Math.max(0, 1 - dist / bezel), p = t * t * (1.6 - .6 * t), i = (y * W + x) * 4;
    im.data[i] = 128 + 127 * nx * Math.sign(px) * p; im.data[i + 1] = 128 + 127 * ny * Math.sign(py) * p; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  return c.toDataURL();
}

function lens(w, h, r) {
  const key = `${w}x${h}x${r}`;
  if (done.has(key)) return done.get(key);
  const node = (tag, attrs, ...kids) => { const n = document.createElementNS(NS, tag); for (const a in attrs) n.setAttribute(a, attrs[a]); n.append(...kids); return n; };
  if (!defs) { defs = node('svg', { width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute' }); document.body.append(defs); }
  const id = 'lg' + done.size, bezel = Math.min(26, Math.min(w, h) * .46);
  defs.append(node('filter', { id, x: 0, y: 0, width: w, height: h, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' },
    node('feImage', { href: rimMap(w, h, r, bezel), x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'm' }),
    node('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: 5, result: 'b' }),
    node('feDisplacementMap', { in: 'b', in2: 'm', scale: -Math.round(bezel * 2.2), xChannelSelector: 'R', yChannelSelector: 'G' })));
  const css = `url(#${id}) saturate(1.7)`;
  done.set(key, css);
  return css;
}

const sizes = new ResizeObserver(list => {
  for (const { target: el } of list) {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (w && h) el.style.backdropFilter = lens(w, h, Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, h / 2));
  }
});
export function refract(el) {
  if (!matchMedia('(prefers-reduced-transparency: reduce)').matches) sizes.observe(el);
  return el;
}

// Hush itself. Its eyes are password dots: they follow the pointer, and close while a password is being typed.
export function mascot() {
  const box = document.createElement('div');
  box.className = 'hush';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = `<svg viewBox="0 0 100 100"><defs>
    <linearGradient id="hb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff9a78"/><stop offset=".5" stop-color="#ff5468"/><stop offset="1" stop-color="#ec2c5e"/></linearGradient>
    <radialGradient id="hl" cx=".5" cy="1.02" r=".62"><stop offset="0" stop-color="#ffd0b4" stop-opacity=".9"/><stop offset="1" stop-color="#ffd0b4" stop-opacity="0"/></radialGradient></defs>
    <path d="M50 4C78 4 96 22 96 50S78 96 50 96 4 78 4 50 22 4 50 4Z" fill="url(#hb)"/>
    <path d="M50 4C78 4 96 22 96 50S78 96 50 96 4 78 4 50 22 4 50 4Z" fill="url(#hl)"/>
    <path d="M22 27C28 15 41 11 56 12 44 15 34 20 28 30 25 34 20 32 22 27Z" fill="#fff" opacity=".92"/><ellipse cx="85" cy="44" rx="4" ry="12" fill="#fff" opacity=".36"/>
    <g transform="rotate(-6 50 50)" fill="none" stroke="#2b0b1c" stroke-width="7" stroke-linecap="round"><g class="hf">
      <g class="he l"><circle cx="31" cy="45" r="8.5" fill="#2b0b1c" stroke="none"/><circle cx="28.500" cy="42" r="2.400" fill="#fff" stroke="none"/></g><path class="ha l" d="M21 48q10-11 20 0"/>
      <g class="he r"><circle cx="69" cy="45" r="8.5" fill="#2b0b1c" stroke="none"/><circle cx="66.500" cy="42" r="2.400" fill="#fff" stroke="none"/></g><path class="ha r" d="M59 48q10-11 20 0"/>
      <path class="hm" d="M42 64q9 6 18 0"/><circle class="ho" cx="51" cy="66" r="3.500" stroke-width="5"/></g></g></svg>`;
  const face = box.querySelector('.hf');
  const move = e => { const r = box.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, d = Math.hypot(x, y) || 1, k = Math.min(1, d / 160); face.style.transform = `translate(${x / d * 6 * k}px, ${y / d * 5 * k}px)`; };
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) addEventListener('pointermove', e => box.isConnected && move(e), { passive: true });
  let timer;
  box.mood = (m, ms) => { clearTimeout(timer); box.dataset.mood = m; if (ms) timer = setTimeout(() => box.mood('awake'), ms); return box; };
  // looks away while the field has something in it
  box.guard = input => { const f = () => box.mood(input.value ? 'away' : 'awake'); input.addEventListener('input', f); input.addEventListener('blur', () => box.mood('awake')); input.addEventListener('focus', f); return box; };
  return box.mood('wink', 1400);
}
