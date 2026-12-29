import { b64, unb64 } from '../lib/crypto.js';
import { play } from './sound.js';
import { refract, mascot } from './glass.js';

export { refract, mascot };

// Shared DOM helpers for popup and options. Never uses innerHTML with data.

export const TYPES = { 1: 'Inicio de sesión', 2: 'Nota segura', 3: 'Tarjeta', 4: 'Identidad', 5: 'Clave SSH' };
export const CARD_KEYS = [['cardholderName', 'Titular'], ['number', 'Número', true], ['expMonth', 'Mes de vencimiento'], ['expYear', 'Año de vencimiento'], ['code', 'CVV', true]];
export const ID_KEYS = [['title', 'Tratamiento'], ['firstName', 'Nombre'], ['middleName', 'Segundo nombre'], ['lastName', 'Apellidos'], ['username', 'Usuario'],
  ['email', 'Correo'], ['phone', 'Teléfono'], ['company', 'Empresa'], ['address1', 'Dirección 1'], ['address2', 'Dirección 2'], ['address3', 'Dirección 3'],
  ['city', 'Ciudad'], ['state', 'Estado o provincia'], ['postalCode', 'Código postal'], ['country', 'País'],
  ['ssn', 'Documento de identidad', true], ['passportNumber', 'Pasaporte', true], ['licenseNumber', 'Licencia', true]];
export const CARD_BRANDS = ['Visa', 'Mastercard', 'Amex', 'Discover', 'Diners Club', 'JCB', 'Maestro', 'UnionPay', 'RuPay', 'Other'];

export async function send(type, payload = {}) {
  const res = await chrome.runtime.sendMessage({ type, ...payload });
  if (['bad_password', 'bad_pin', 'pin_off'].includes(res?.error) || (res?.error === 'reprompt' && payload.password)) sound('error');
  if (!res?.ok) throw new Error(res?.error || 'Sin respuesta de Hush');
  if (Object.hasOwn(SENT, type)) sound(SENT[type]);
  return res;
}

/* ---------- sound ---------- */
const SENT = { setup: 'unlock', unlock: 'unlock', unlockPin: 'unlock', unlockBio: 'unlock', lock: 'lock', save: 'save', import: 'save', restore: 'save', saveFolder: 'save', setQuick: 'save', changePassword: 'save', archive: 'off', delete: 'remove', deleteFolder: 'remove', setSettings: 'change', clearGenHistory: 'remove' };
let audio, soundsOn = false, lastSound = 0;
export function sound(name) {
  // 'change' only covers changes whose control made no sound of its own
  if (!soundsOn || (name === 'change' && performance.now() - lastSound < 400)) return;
  lastSound = performance.now();
  audio ||= new AudioContext();
  audio.resume();
  play(audio, name);
}
if (typeof document !== 'undefined') document.addEventListener('click', e => {
  if (e.isTrusted && e.target.closest?.('.navlink:not(.lock), .tabs button, .seg button, .row, .select-option')) sound('tap');
}, true);

/* ---------- motion ---------- */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// Entrance of one block or a short cascade. Never blocks input.
export function enter(nodes, { x = 0, y = 10 } = {}) {
  if (calm()) return;
  [nodes].flat().filter(n => n?.animate).slice(0, 8).forEach((n, i) => n.animate(
    [{ opacity: 0, transform: `translate(${x}px, ${y}px)`, filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
    { duration: 380, delay: i * 35, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }));
}
export const shake = n => calm() || n.animate({ transform: [0, -8, 7, -4, 2, 0].map(v => `translateX(${v}px)`) }, { duration: 360, easing: 'ease-out' });
export const unveil = n => calm() || n.animate({ filter: ['blur(7px)', 'blur(0)'], opacity: [.3, 1] }, { duration: 260, easing: 'ease-out' });

export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  let value;
  for (const [k, v] of Object.entries(props || {})) {
    if (v === undefined || v === null) continue;
    if (k === 'class') el.className = v;
    else if (k === 'on') for (const [evt, fn] of Object.entries(v)) el.addEventListener(evt, fn);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k === 'value') value = v;
    else if (k === 'attributes') for (const [a, x] of Object.entries(v)) el.setAttribute(a, x);
    else if (v !== false) el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...children.flat(Infinity).filter(c => c !== null && c !== undefined && c !== false));
  if (value !== undefined) el.value = value; // after children, so <select> works
  return el;
}

const NS = 'http://www.w3.org/2000/svg';
const ICONS = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  plus: 'M12 5v14M5 12h14',
  key: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11 12l8-8M16 7l3 3M14 9l2 2',
  card: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M7 15h4',
  person: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 20c1-4 4-6 8-6s7 2 8 6',
  note: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
  terminal: 'M3 5h18v14H3zM7 9l3 3-3 3M13 15h4',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z',
  starFill: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z',
  copy: 'M9 9h10v11H9zM15 9V4H5v11h4',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  eyeOff: 'M4 4l16 16M9.5 5.4A10 10 0 0 1 12 5c6 0 10 7 10 7a18 18 0 0 1-3 3.7M6.5 6.8C3.700 8.700 2 12 2 12s4 7 10 7a10 10 0 0 0 4-.8M10 10a3 3 0 0 0 4 4',
  lock: 'M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3M12 15v2',
  gear: 'M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM10.500 3h3l.5 2.500 1.700.700 2.100-1.400 2.100 2.100-1.400 2.100.700 1.700 2.500.500v3l-2.500.500-.700 1.700 1.400 2.100-2.100 2.100-2.100-1.400-1.700.7-.5 2.500h-3l-.5-2.500-1.7-.7-2.100 1.400-2.100-2.100 1.400-2.100-.7-1.700-2.500-.5v-3l2.500-.5.700-1.700-1.400-2.100 2.100-2.100 2.100 1.400 1.700-.7z',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
  archive: 'M3 4h18v4H3zM5 8v12h14V8M9 12h6',
  folder: 'M3 6h6l2 2h10v11H3z',
  chevron: 'M9 5l7 7-7 7',
  check: 'M4 12.500l5 5L20 6.500',
  close: 'M6 6l12 12M18 6L6 18',
  edit: 'M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19zM14 6.500l3.500 3.500',
  refresh: 'M20 11a8 8 0 1 0-2 6M20 4v7h-7',
  download: 'M12 3v12M7 10l5 5 5-5M4 20h16',
  upload: 'M12 15V3M7 8l5-5 5 5M4 20h16',
  shield: 'M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6z',
  finger: 'M7 19c1-2 1.500-4 1.500-7a3.500 3.500 0 0 1 7 0c0 3-.3 5-1 7.500M12 12c0 3.500-.5 6-1.500 8.500M5 16c.4-1.200.5-2.500.5-4a6.500 6.500 0 0 1 13 0c0 1.800-.1 3.300-.4 5M7 5.500a9 9 0 0 1 10 0',
  passkey: 'M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 20c0-4 3-6 7-6 1.500 0 3 .3 4 1M17.500 9a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM17.500 14v6l2-1.500-1.500-1.500',
  external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 3',
  wand: 'M4 20L15 9M17 3v3M17 12v1M12 6h1M20 7h1M20 12l-1-1',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  warning: 'M12 4L2.500 20h19zM12 10v4M12 17h.01',
};

export function icon(name) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'ic ic-' + name);
  svg.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS(NS, 'path');
  p.setAttribute('d', ICONS[name] || ICONS.more);
  if (name === 'starFill') p.setAttribute('fill', 'currentColor');
  svg.append(p);
  return svg;
}

let toastEl, toastTimer;
// ok: a change that worked, shown with a check that draws itself.
export function toast(text, ok = false) {
  if (!toastEl) toastEl = refract(h('div', { class: 'toast glass', role: 'status', popover: 'manual' }));
  // an open modal dialog would hide anything outside it, so live in the top layer
  document.body.append(toastEl);
  toastEl.replaceChildren(...(ok ? [icon('check')] : []), text);
  toastEl.hidePopover?.();
  toastEl.showPopover?.();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.hidePopover?.(), 2200);
}

function dialog(title, text, body, ok, cancel, danger, result) {
  return new Promise(resolve => {
    const dlg = refract(h('dialog', { class: 'dialog glass' }));
    const done = v => { dlg.close(); setTimeout(() => dlg.remove(), 250); resolve(v); };
    dlg.append(h('form', { on: { submit: e => { e.preventDefault(); done(result(true)); } } },
      h('h2', null, title || ''),
      text ? h('p', { class: 'muted' }, text) : null,
      body,
      h('div', { class: 'dialog-actions' },
        h('button', { type: 'button', class: 'btn', on: { click: () => done(result(false)) } }, cancel),
        h('button', { type: 'submit', class: 'btn ' + (danger ? 'danger' : 'primary') }, ok))));
    dlg.addEventListener('cancel', e => { e.preventDefault(); done(result(false)); });
    document.body.append(dlg);
    dlg.showModal();
    (body || dlg.querySelector('button')).focus();
  });
}

export function confirmDialog({ title, text, ok = 'Aceptar', cancel = 'Cancelar', danger = false } = {}) {
  return dialog(title, text, null, ok, cancel, danger, v => v);
}

export function promptPassword({ title = 'Contraseña maestra', text, label = 'Contraseña maestra' } = {}) {
  const input = h('input', { class: 'input', type: 'password', autocomplete: 'current-password', 'aria-label': label, required: true });
  return dialog(title, text, input, 'Aceptar', 'Cancelar', false, v => (v ? input.value : null));
}

/* ---------- fingerprint or face: WebAuthn PRF gives a secret only after the system check ---------- */
export const bioAvailable = async () => !!(await window.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable?.());
const random = n => crypto.getRandomValues(new Uint8Array(n));

export async function bioSecret({ credentialId, salt }) {
  const cred = await navigator.credentials.get({ publicKey: {
    challenge: random(32), userVerification: 'required', allowCredentials: [{ type: 'public-key', id: unb64(credentialId), transports: ['internal'] }],
    extensions: { prf: { eval: { first: unb64(salt) } } },
  } });
  const secret = cred.getClientExtensionResults().prf?.results?.first;
  if (!secret) throw new Error('bio_unsupported');
  return b64(new Uint8Array(secret));
}

export async function bioCreate() {
  const cred = await navigator.credentials.create({ publicKey: {
    challenge: random(32), rp: { name: 'Hush' }, user: { id: random(16), name: 'Hush', displayName: 'Hush' },
    pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
    authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' },
    extensions: { prf: {} },
  } });
  const bio = { credentialId: b64(new Uint8Array(cred.rawId)), salt: b64(random(32)) };
  return { ...bio, secret: await bioSecret(bio) };
}

export function select({ options = [], value, onChange } = {}) {
  let current = value ?? options[0]?.value;
  const text = h('span', null);
  const list = refract(h('div', { class: 'select-list glass', popover: 'auto', role: 'listbox' }));
  const button = h('button', { type: 'button', class: 'input select-button', 'aria-haspopup': 'listbox' }, text, icon('chevron'));
  const el = h('div', { class: 'select' }, button, list);
  const items = options.map(o => h('button', {
    type: 'button', class: 'select-option', role: 'option',
    on: { click: () => { const changed = o.value !== current; set(o.value); list.hidePopover(); button.focus(); if (changed) onChange?.(o.value); } },
  }, h('span', null, o.label), icon('check')));
  list.append(...items);
  function set(v) {
    current = v;
    text.textContent = options.find(o => o.value === v)?.label ?? '';
    items.forEach((b, i) => b.setAttribute('aria-selected', options[i].value === v));
  }
  function open() {
    list.showPopover();
    const r = button.getBoundingClientRect();
    list.style.width = r.width + 'px';
    list.style.left = r.left + 'px';
    const below = innerHeight - r.bottom - 16;
    const up = below < Math.min(list.scrollHeight, 200) && r.top > below;
    list.style.maxHeight = Math.min(280, up ? r.top - 16 : below) + 'px';
    list.style.top = (up ? Math.max(8, r.top - 8 - list.offsetHeight) : r.bottom + 8) + 'px';
    (items.find(b => b.getAttribute('aria-selected') === 'true') || items[0])?.focus();
  }
  button.addEventListener('click', () => (list.matches(':popover-open') ? list.hidePopover() : open()));
  button.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
  list.addEventListener('keydown', e => {
    const i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
    }
  });
  Object.defineProperty(el, 'value', { get: () => current, set });
  set(current);
  return el;
}

export function toggle({ checked = false, onChange, label } = {}) {
  const sw = h('button', { type: 'button', class: 'switch', role: 'switch', 'aria-label': label });
  const el = h('div', { class: 'toggle' }, label ? h('span', null, label) : null, sw);
  const set = v => sw.setAttribute('aria-checked', !!v);
  sw.addEventListener('click', () => { const v = sw.getAttribute('aria-checked') !== 'true'; set(v); sound(v ? 'on' : 'off'); onChange?.(v); });
  Object.defineProperty(el, 'checked', { get: () => sw.getAttribute('aria-checked') === 'true', set });
  set(checked);
  return el;
}

export async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = h('textarea', { class: 'offscreen', value: text });
    (document.querySelector('dialog[open]') || document.body).append(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (!ok) return toast('No se pudo copiar');
  }
  send('copied', { value: text }).catch(() => {});
  sound('copy');
  const old = document.activeElement?.querySelector?.('.ic-copy');
  if (old) {
    const done = icon('check');
    old.replaceWith(done);
    setTimeout(() => done.replaceWith(old), 1200);
  }
  toast('Copiado', true);
}

export function applyTheme(settings) {
  const t = settings?.theme;
  soundsOn = settings?.sounds ?? true;
  if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  else delete document.documentElement.dataset.theme;
}

export function totpView(id) {
  const code = h('span', { class: 'totp-code' }, '··· ···');
  const left = h('span', { class: 'totp-left muted' });
  let raw = '', remaining = 0, mounted = false, busy = false, timer;
  const btn = h('button', { type: 'button', class: 'btn icon', 'aria-label': 'Copiar código', title: 'Copiar código', on: { click: () => raw && copy(raw) } }, icon('copy'));
  const el = h('div', { class: 'totp' }, code, left, btn);
  async function load() {
    if (busy) return;
    busy = true;
    try {
      const r = await send('totp', { id });
      raw = r.code; remaining = r.remaining;
      const mid = Math.ceil(raw.length / 2);
      code.textContent = raw.slice(0, mid) + ' ' + raw.slice(mid);
      left.textContent = remaining + ' s';
    } catch {
      raw = ''; code.textContent = 'Código no disponible'; left.textContent = ''; clearInterval(timer);
    }
    busy = false;
  }
  timer = setInterval(() => {
    if (el.isConnected) mounted = true;
    else if (mounted) return clearInterval(timer);
    if (--remaining <= 0) load();
    else left.textContent = remaining + ' s';
  }, 1000);
  load();
  return el;
}

export function avatar(summary) {
  const name = (summary?.name || '?').trim();
  let hash = 0;
  for (const c of name) hash = (hash * 31 + c.codePointAt(0)) % 360;
  const el = h('div', { class: 'avatar', 'aria-hidden': 'true' }, (Array.from(name)[0] || '?').toUpperCase());
  el.style.setProperty('--hue', hash);
  if (summary?.host) {
    const show = src => { if (src) { el.replaceChildren(h('img', { src, alt: '' })); el.classList.add('site'); } };
    const known = siteIcons.get(summary.host);
    if (typeof known === 'string') show(known); else siteIcon(summary.host).then(show);
  }
  return el;
}

// Site icons come from Chrome's own favicon store, so nothing is asked over the network. A site Chrome has no icon for keeps its letter.
const siteIcons = new Map(); // host -> data URL ('' if none), or its promise
let blank;
const stored = async host => {
  const res = await fetch(chrome.runtime.getURL(`_favicon/?pageUrl=${encodeURIComponent(`https://${host}/`)}&size=48`));
  const bytes = new Uint8Array(await res.arrayBuffer());
  return res.ok && bytes.length ? 'data:image/png;base64,' + b64(bytes) : '';
};
function siteIcon(host) {
  if (!siteIcons.has(host)) siteIcons.set(host, (async () => {
    await new Promise(r => requestIdleCallback(r, { timeout: 800 })); // the list paints first
    blank ||= stored('none.invalid'); // Chrome answers with a grey globe when it has no icon
    const hosts = [host];
    // accounts.example.com -> example.com, and each with www; IP addresses have no parent
    if (!/^[\d.]+$|:/.test(host)) for (let p = host; p.includes('.'); p = p.slice(p.indexOf('.') + 1)) hosts.push(p, 'www.' + p);
    for (const x of new Set(hosts)) { const src = await stored(x); if (src && src !== await blank) return src; }
    return '';
  })().catch(() => '').then(src => { siteIcons.set(host, src); return src; }));
  return Promise.resolve(siteIcons.get(host));
}
