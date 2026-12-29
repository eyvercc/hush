import { send, h, icon, toast, promptPassword, select, toggle, copy, confirmDialog, applyTheme, totpView, avatar, enter, shake, unveil, refract, mascot, TYPES, CARD_KEYS, ID_KEYS, CARD_BRANDS } from '../ui/ui.js';
import { strength } from '../lib/generate.js';
import { expiry } from '../lib/card.js';

const app = document.getElementById('app');
const PAGE = 40;
const ERRORS = {
  locked: 'La bóveda está bloqueada.', bad_password: 'Contraseña incorrecta.', not_found: 'No se encontró el elemento.',
  forbidden: 'Acción no permitida.', reprompt: 'Contraseña maestra incorrecta.', exists: 'La bóveda ya existe.',
  bad_pin: 'PIN incorrecto.', pin_off: 'PIN desactivado hasta que entres con la contraseña maestra.', short_pin: 'Usa al menos 4 caracteres.',
  no_url: 'Este elemento no tiene una web guardada.', bio_unsupported: 'Este equipo no permite desbloquear con huella desde Chrome.',
  native_unavailable: 'El host local no está disponible. Ejecuta install.sh.',
};
const msg = e => ERRORS[e.message] || e.message;
const FILTERS = [['all', 'Todo'], ['login', 'Inicios'], ['card', 'Tarjetas'], ['identity', 'Identidad'], ['note', 'Notas']];
const TYPE_OF = { all: 1, login: 1, note: 2, card: 3, identity: 4 };
let status, tab = 'vault', query = '', filter = 'all', favorites = false;

function fail(e) {
  if (e.message === 'locked') return start();
  toast(msg(e));
}
const run = fn => async (...a) => { try { await fn(...a); } catch (e) { fail(e); } };
const openOptions = hash => { chrome.tabs.create({ url: chrome.runtime.getURL('options/options.html#' + hash) }); window.close(); };
const view = (...nodes) => { app.replaceChildren(...nodes); app.querySelectorAll('.navbar, .top .btn.icon, .search .input').forEach(refract); enter(nodes.filter(n => !n.matches('.top, .tabs'))); };
const iconBtn = (name, label, fn, cls = '') => h('button', {
  type: 'button', class: 'btn icon ' + cls, title: label, 'aria-label': label,
  on: { click: run(async e => { e.stopPropagation(); await fn(); }) },
}, icon(name));

async function start() {
  document.querySelectorAll('dialog').forEach(d => d.remove());
  try { status = await send('status'); } catch (e) { return view(h('div', { class: 'gate' }, h('p', { class: 'error' }, msg(e)))); }
  applyTheme(status.settings);
  if (!status.exists) gate(true);
  else if (status.locked) gate(false);
  else main();
}

/* ---------- create / unlock ---------- */
function gate(create, usePin = !create && status.quick.pin) {
  const name = usePin ? 'PIN' : 'Contraseña maestra';
  const pw = h('input', { class: 'input', type: 'password', id: 'pw', required: true, autocomplete: create ? 'new-password' : 'current-password' });
  const face = mascot().guard(pw);
  const pw2 = create ? h('input', { class: 'input', type: 'password', id: 'pw2', required: true, autocomplete: 'new-password' }) : null;
  const bars = [0, 1, 2, 3].map(() => h('i'));
  const label = h('span', { class: 'muted' });
  const meter = h('div', { class: 'meter' }, bars, label);
  const error = h('p', { class: 'error', role: 'alert' });
  const submit = h('button', { class: 'btn primary', type: 'submit' }, create ? 'Crear bóveda' : 'Desbloquear');
  pw.addEventListener('input', () => {
    error.textContent = '';
    if (!create) return;
    const s = pw.value ? strength(pw.value) : 0;
    bars.forEach((b, i) => b.classList.toggle('on', i < s));
    meter.style.setProperty('--level', s < 2 ? 'var(--danger)' : s < 3 ? '#c77700' : 'var(--ok)');
    label.textContent = pw.value ? ['Muy débil', 'Débil', 'Regular', 'Buena', 'Excelente'][s] : '';
  });
  const form = h('form', { class: 'gate', on: { submit: async e => {
    e.preventDefault();
    if (create && pw.value.length < 8) return (error.textContent = 'Usa al menos 8 caracteres.');
    if (create && pw.value !== pw2.value) return (error.textContent = 'Las contraseñas no coinciden.');
    submit.disabled = true;
    submit.textContent = create ? 'Creando…' : 'Desbloqueando…';
    try {
      await send(create ? 'setup' : usePin ? 'unlockPin' : 'unlock', usePin ? { pin: pw.value } : { password: pw.value });
      face.mood('wink');
      await start();
    } catch (err) {
      if (err.message === 'pin_off') { gate(false, false); return toast(msg(err)); }
      submit.disabled = false;
      submit.textContent = create ? 'Crear bóveda' : 'Desbloquear';
      error.textContent = msg(err);
      shake(form);
      face.mood('oh', 1200);
      pw.select();
    }
  } } },
    h('div', { class: 'brand' },
      face,
      h('h1', null, 'Hush'),
      h('p', { class: 'muted' }, create ? 'Sé guardar un secreto. Elige tu contraseña maestra.' : 'Escribe tranquilo, no miro.')),
    h('div', { class: 'field' }, h('label', { for: 'pw' }, name), pw),
    create ? [meter,
      h('div', { class: 'field' }, h('label', { for: 'pw2' }, 'Repite la contraseña'), pw2),
      h('div', { class: 'notice' }, icon('warning'), h('span', null, 'No se puede recuperar. Si la olvidas, pierdes el acceso a tu bóveda.'))] : null,
    error, submit,
    // its own window: the system prompt takes the focus and would close this popup
    !create && status.quick.bio ? h('button', { type: 'button', class: 'btn', on: { click: () => { chrome.windows.create({ url: chrome.runtime.getURL('options/options.html#huella'), type: 'popup', width: 440, height: 560 }); window.close(); } } }, icon('finger'), 'Usar huella') : null,
    usePin ? h('button', { type: 'button', class: 'btn', on: { click: () => gate(false, false) } }, 'Usar contraseña maestra') : null,
    h('button', { type: 'button', class: 'btn', on: { click: () => openOptions('settings') } }, icon('gear'), 'Ajustes'));
  view(form);
  pw.focus();
}

/* ---------- shell ---------- */
function tabbar() {
  const item = (id, name, text, fn) => h('button', { type: 'button', 'aria-current': tab === id ? 'page' : null, on: { click: fn } }, icon(name), text);
  return h('nav', { class: 'navbar tabs', 'aria-label': 'Secciones' },
    item('vault', 'shield', 'Bóveda', () => { tab = 'vault'; main(); }),
    item('gen', 'wand', 'Generador', () => { tab = 'gen'; main(); }),
    item('settings', 'gear', 'Ajustes', () => openOptions('settings')));
}
const main = () => (tab === 'gen' ? generator() : vault());
const lockButton = () => iconBtn('lock', 'Bloquear', async () => { await send('lock'); await start(); });

/* ---------- vault ---------- */
async function reveal(summary) {
  // returns {item,password}; asks for the master password when the item requires it
  let password;
  if (summary.reprompt) {
    password = await promptPassword({ title: 'Confirma tu identidad', text: `"${summary.name}" pide la contraseña maestra.` });
    if (password === null) return null;
  }
  const { item } = await send('get', { id: summary.id, password });
  return { item, password };
}

async function fill(s, type = 'fillTab') {
  let password;
  if (s.reprompt) {
    password = await promptPassword({ title: 'Confirma tu identidad', text: `"${s.name}" pide la contraseña maestra.` });
    if (password === null) return;
  }
  await send(type, { id: s.id, password });
  window.close();
}

function row(s, suggested) {
  const open = run(() => (suggested ? fill(s) : detail(s)));
  const actions = [];
  if (s.type === 1 && s.username) actions.push(iconBtn('person', 'Copiar usuario', () => copy(s.username)));
  if (s.type === 1 && s.hasPassword) actions.push(iconBtn('key', 'Copiar contraseña', async () => {
    const r = await reveal(s);
    if (r) await copy(r.item.login.password);
  }));
  if (s.type === 4 && s.username) actions.push(iconBtn('person', 'Copiar correo', () => copy(s.username)));
  // text instead of icons: a card has three numbers and they must not be confused
  const quick = (label, name, value) => h('button', { type: 'button', class: 'btn mini', title: name, 'aria-label': name, on: { click: run(async e => {
    e.stopPropagation();
    const r = await reveal(s);
    if (r) await copy(value(r.item.card));
  }) } }, label);
  if (s.hasNumber) actions.push(quick('Número', 'Copiar número', c => c.number.replace(/[\s-]/g, '')));
  if (s.exp) actions.push(quick('Fecha', 'Copiar fecha de vencimiento', expiry));
  if (s.hasCode) actions.push(quick('CVC', 'Copiar CVC', c => c.code));
  if (s.hasTotp) actions.push(iconBtn('clock', 'Copiar código TOTP', async () => {
    if (s.reprompt && !(await reveal(s))) return;
    await copy((await send('totp', { id: s.id })).code);
  }));
  if (suggested || !actions.length) actions.push(iconBtn('chevron', 'Ver detalles', () => detail(s)));
  return h('div', {
    class: 'row', tabindex: 0, role: 'button', title: suggested ? 'Rellenar en esta página' : null,
    'aria-label': (suggested ? 'Rellenar ' : 'Abrir ') + s.name,
    on: { click: open, keydown: e => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(); } } },
  }, avatar(s), h('div', null, h('span', { class: 'title' }, s.name), h('span', { class: 'sub' }, s.subtitle || s.host || '')),
  h('div', { class: s.type === 3 ? 'actions fixed' : 'actions' }, actions));
}

async function vault() {
  const search = h('input', { class: 'input', type: 'search', placeholder: 'Busca y pulsa Enter', 'aria-label': 'Buscar', value: query, autocomplete: 'off', spellcheck: 'false' });
  const scroll = h('div', { class: 'scroll' });
  const refresh = run(() => drawn = update());
  const types = h('div', { class: 'seg', role: 'group', 'aria-label': 'Tipo' }, FILTERS.map(([id, label]) => h('button', {
    type: 'button', 'aria-pressed': String(filter === id), on: { click: e => {
      filter = id;
      for (const b of types.children) b.setAttribute('aria-pressed', String(b === e.currentTarget));
      refresh();
    } },
  }, label)));
  const star = h('button', { type: 'button', class: 'btn icon star', title: 'Solo favoritos', 'aria-label': 'Solo favoritos', 'aria-pressed': String(favorites), on: { click: () => {
    favorites = !favorites;
    star.setAttribute('aria-pressed', String(favorites));
    star.replaceChildren(icon(favorites ? 'starFill' : 'star'));
    refresh();
  } } }, icon(favorites ? 'starFill' : 'star'));
  view(h('header', { class: 'top' },
    h('div', { class: 'search' }, icon('search'), search),
    iconBtn('external', 'Abrir la bóveda completa', () => openOptions('vault')),
    lockButton()), h('div', { class: 'filters' }, types, star), scroll, tabbar());
  search.focus();

  const list = () => send('list', { query, filter, favorites });
  let ahead = list(), token = 0, observer, forTab = { items: [] }, first = null, drawn = Promise.resolve();
  async function update() {
    const mine = ++token;
    const { items } = await (ahead || list());
    ahead = null;
    if (mine !== token || !scroll.isConnected) return;
    first = query ? items[0] : null;
    observer?.disconnect();
    const parts = [];
    if (status.sourceState?.error) parts.push(h('div', { class: 'notice' }, icon('warning'), h('span', null, 'Fuente: ' + msg({ message: status.sourceState.error }))));
    const here = !query && TYPE_OF[filter] === 1 ? forTab.items.filter(s => !favorites || s.favorite) : [];
    if (here.length) parts.push(h('section', { class: 'section' },
      h('h3', null, 'Para este sitio'), h('div', { class: 'group list' }, here.map(s => row(s, true)))));
    const add = h('button', { type: 'button', class: 'chip', on: { click: run(() => editor({ type: TYPE_OF[filter], name: '', favorite: favorites, ...(TYPE_OF[filter] === 1 && { name: forTab.host?.replace(/^www\./, '') || '', login: { uris: forTab.host ? [{ uri: new URL(forTab.url).origin, match: null }] : [] } }) })) } }, icon('plus'), 'Nuevo');
    if (items.length) {
      const list = h('div', { class: 'group list' });
      const sentinel = h('div', { class: 'sentinel' });
      let shown = 0;
      const more = () => {
        list.append(...items.slice(shown, shown + PAGE).map(s => row(s)));
        shown += PAGE;
        if (shown >= items.length) { observer.disconnect(); sentinel.remove(); }
        else { observer.unobserve(sentinel); observer.observe(sentinel); }
      };
      observer = new IntersectionObserver(es => es.some(e => e.isIntersecting) && more(), { root: scroll, rootMargin: '400px' });
      parts.push(h('section', { class: 'section' }, h('div', { class: 'head' }, h('h3', null, `${query ? 'Resultados' : favorites ? 'Favoritos' : FILTERS.find(f => f[0] === filter)[1]} · ${items.length}`), add), list, sentinel));
      more();
      if (first?.type === 1 && first.host) {
        list.firstChild.classList.add('first');
        list.firstChild.querySelector('.sub').textContent = 'Enter abre y rellena · ' + (first.username || first.host);
      }
    } else {
      const some = query || favorites || filter !== 'all';
      parts.push(h('div', { class: 'empty' }, some ? mascot().mood('oh') : mascot(),
        h('p', null, favorites && !query ? 'Aún no hay favoritos aquí. Márcalos con la estrella.' : some ? 'Sin resultados.' : 'Tu bóveda está vacía.'), add,
        some ? null : h('button', { type: 'button', class: 'btn primary', on: { click: () => openOptions('import') } }, icon('upload'), 'Importar')));
    }
    scroll.replaceChildren(...parts);
    scroll.scrollTop = 0;
  }
  search.addEventListener('input', run(() => { query = search.value; return drawn = update(); }));
  search.addEventListener('keydown', e => {
    if (e.key === 'Enter') run(async () => {
      await drawn;
      if (first?.type === 1 && first.host) await fill(first, 'openAndFill');
      else scroll.querySelector('.row')?.click();
    })();
    if (e.key === 'ArrowDown') { e.preventDefault(); scroll.querySelector('.row')?.focus(); }
  });
  scroll.addEventListener('keydown', e => {
    const r = e.target.closest?.('.row');
    if (!r || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    e.preventDefault();
    const all = [...scroll.querySelectorAll('.row')];
    (all[all.indexOf(r) + (e.key === 'ArrowDown' ? 1 : -1)] || search).focus();
  });
  try {
    ahead.catch(() => {});
    forTab = await send('forTab').catch(e => { if (e.message === 'locked') throw e; return { items: [] }; });
    await update();
  } catch (e) { fail(e); }
}

/* ---------- detail ---------- */
function kv(label, value, { secret, mono, link, copyable = true } = {}) {
  if (value === undefined || value === null || value === '') return null;
  const hidden = '••••••••••';
  const text = h('span', { class: 'text' + (secret || mono ? ' mono' : '') }, secret ? hidden : String(value));
  let shown = false;
  const eye = secret ? iconBtn('eye', 'Mostrar u ocultar', () => {
    shown = !shown;
    text.textContent = shown ? String(value) : hidden;
    unveil(text);
    eye.replaceChildren(icon(shown ? 'eyeOff' : 'eye'));
  }) : null;
  return h('div', { class: 'kv' }, h('div', { class: 'val' }, h('small', null, label), text), eye,
    link ? iconBtn('external', 'Abrir', () => chrome.tabs.create({ url: link })) : null,
    copyable ? iconBtn('copy', 'Copiar ' + label.toLowerCase(), () => copy(String(value))) : null);
}
const webUrl = u => {
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(u) ? u : 'https://' + u);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch { return null; }
};
const hostOf = u => (u && webUrl(u) ? new URL(webUrl(u)).hostname : '');
const section = (title, rows) => {
  const list = rows.filter(Boolean);
  return list.length ? h('section', { class: 'section' }, title ? h('h3', null, title) : null, h('div', { class: 'group' }, list)) : null;
};

const backButton = fn => {
  const b = iconBtn('chevron', 'Volver', fn, 'back');
  b.firstChild.style.transform = 'rotate(180deg)';
  return b;
};

// known: the master password already given for this item, so it is not asked twice
async function detail(s, known) {
  const r = known === undefined ? await reveal(s) : { ...await send('get', { id: s.id, password: known }), password: known };
  if (!r) return;
  const { item, password } = r;
  const { login: l, card: c, identity: i, sshKey: k } = item;
  const back = backButton(() => vault());
  const totp = l?.totp ? h('div', { class: 'kv' }, h('div', { class: 'val' }, h('small', null, 'Código de verificación'), totpView(item.id))) : null;
  const favorite = iconBtn(item.favorite ? 'starFill' : 'star', item.favorite ? 'Quitar de favoritos' : 'Añadir a favoritos', async () => {
    await send('save', { item: { ...item, favorite: !item.favorite }, password });
    await detail(s, password);
  }, 'star');
  favorite.setAttribute('aria-pressed', String(!!item.favorite));
  view(h('header', { class: 'top' }, back, avatar(s), h('h2', null, item.name), favorite, lockButton()),
    h('div', { class: 'scroll' },
      l || c || i ? h('button', { type: 'button', class: 'btn primary', on: { click: run(async () => { await send('fillTab', { id: item.id, password }); window.close(); }) } }, 'Rellenar en esta página') : null,
      l && section('Acceso', [kv('Usuario', l.username), kv('Contraseña', l.password, { secret: true }), totp,
        l.fido2Credentials?.length ? kv('Passkeys', l.fido2Credentials.map(f => f.rpId + (f.userName ? ' · ' + f.userName : '')).join('\n'), { copyable: false }) : null]),
      l && section('Sitios web', (l.uris || []).map(u => kv('URL', u.uri, { link: webUrl(u.uri) }))),
      c && section('Tarjeta', [kv('Titular', c.cardholderName), kv('Número', c.number?.replace(/[\s-]/g, ''), { secret: true }),
        kv('Fecha', expiry(c) || c.expMonth || c.expYear), kv('CVC', c.code, { secret: true }), kv('Marca', c.brand)]),
      i && section('Identidad', Object.entries({
        title: 'Tratamiento', firstName: 'Nombre', middleName: 'Segundo nombre', lastName: 'Apellido', username: 'Usuario', company: 'Empresa',
        email: 'Correo', phone: 'Teléfono', ssn: 'Documento', passportNumber: 'Pasaporte', licenseNumber: 'Licencia',
        address1: 'Dirección', address2: 'Dirección 2', address3: 'Dirección 3', city: 'Ciudad', state: 'Departamento', postalCode: 'Código postal', country: 'País',
      }).map(([key, label]) => kv(label, i[key], { secret: ['ssn', 'passportNumber', 'licenseNumber'].includes(key) }))),
      k && section('Clave SSH', [kv('Clave privada', k.privateKey, { secret: true }), kv('Clave pública', k.publicKey, { mono: true }), kv('Huella', k.keyFingerprint, { mono: true })]),
      item.fields?.length ? section('Campos personalizados', item.fields.map(f => {
        if (f.type === 3) return null;
        return kv(f.name || 'Campo', f.type === 2 ? (String(f.value) === 'true' ? 'Sí' : 'No') : f.value, { secret: f.type === 1 });
      })) : null,
      section('Notas', [kv('Notas', item.notes)]),
      h('div', { class: 'gen-actions' },
        h('button', { type: 'button', class: 'btn', on: { click: () => editor(item, password) } }, icon('edit'), 'Editar'),
        h('button', { type: 'button', class: 'btn danger', on: { click: run(async () => {
          if (!await confirmDialog({ title: 'Mover a la papelera', text: `«${item.name}» se puede recuperar desde la bóveda completa.`, ok: 'Mover', danger: true })) return;
          await send('delete', { id: item.id });
          toast('Movido a la papelera', true);
          await vault();
        }) } }, icon('trash'), 'Eliminar'))),
    tabbar());
  back.focus();
}

/* ---------- editor: the everyday fields. The rest (folders, custom fields, match rules) is kept as it is and edited in the full vault ---------- */
function editor(source, password) {
  const d = structuredClone(source);
  const part = { 1: 'login', 2: 'secureNote', 3: 'card', 4: 'identity', 5: 'sshKey' }[d.type];
  const data = d[part] ||= part === 'secureNote' ? { type: 0 } : {};
  let dirty = false;
  const text = (label, obj, key, props = {}) => {
    const n = h(props.rows ? 'textarea' : 'input', { class: 'input', autocomplete: 'off', spellcheck: 'false', ...props, value: obj[key] ?? '' });
    n.addEventListener('input', () => { obj[key] = n.value === '' ? null : n.value; dirty = true; });
    return n;
  };
  const field = (label, ...a) => h('label', { class: 'field' }, h('span', null, label), text(label, ...a));
  const hidden = (label, obj, key, generate) => {
    const n = text(label, obj, key, { type: 'password', autocomplete: 'new-password', 'aria-label': label });
    return h('div', { class: 'field' }, h('span', null, label), h('div', { class: 'with' }, n,
      iconBtn('eye', 'Mostrar u ocultar ' + label.toLowerCase(), () => { n.type = n.type === 'password' ? 'text' : 'password'; }),
      generate ? iconBtn('wand', 'Generar contraseña', async () => { n.value = obj[key] = (await send('generate', {})).value; n.type = 'text'; dirty = true; }) : null));
  };
  const rows = [];
  if (part === 'login') {
    const uris = data.uris = data.uris?.length ? data.uris : [{ uri: '', match: null }];
    rows.push(field('Usuario', data, 'username'), hidden('Contraseña', data, 'password', true),
      uris.map((u, i) => field(i ? `Sitio web ${i + 1}` : 'Sitio web', u, 'uri', { placeholder: 'https://ejemplo.com' })), hidden('Clave TOTP', data, 'totp'));
  }
  if (part === 'card') {
    const brands = [...new Set([...CARD_BRANDS, data.brand].filter(Boolean))];
    rows.push(CARD_KEYS.map(([k, label, secret]) => secret ? hidden(label, data, k) : field(label, data, k, k.startsWith('exp') ? { inputmode: 'numeric', maxlength: k === 'expYear' ? 4 : 2, placeholder: k === 'expYear' ? 'AAAA' : 'MM' } : {})),
      h('div', { class: 'field' }, h('span', null, 'Marca'), select({ value: data.brand || '', onChange: v => { data.brand = v || null; dirty = true; }, options: [{ value: '', label: 'Sin marca' }, ...brands.map(b => ({ value: b, label: b }))] })));
  }
  if (part === 'identity') rows.push(ID_KEYS.map(([k, label, secret]) => secret ? hidden(label, data, k) : field(label, data, k)));
  const leave = () => (d.id ? detail({ id: d.id, name: source.name, host: hostOf(d.login?.uris?.[0]?.uri), reprompt: 0 }, password) : vault());
  const cancel = run(async () => {
    if (dirty && !await confirmDialog({ title: 'Descartar cambios', text: 'Lo que escribiste no se guardará.', ok: 'Descartar', danger: true })) return;
    await leave();
  });
  const save = h('button', { type: 'submit', class: 'btn primary' }, 'Guardar');
  const form = h('form', { class: 'editor', on: { submit: async e => {
    e.preventDefault();
    if (!d.name?.trim()) { toast('Escribe un nombre'); return form.querySelector('input').focus(); }
    const item = structuredClone(d);
    if (item.login) item.login.uris = item.login.uris.filter(u => u.uri?.trim());
    save.disabled = true;
    try {
      d.id = (await send('save', { item, password })).id;
      source = d;
      toast('Guardado', true);
      await leave();
    } catch (err) { save.disabled = false; fail(err); }
  } } },
    d.id ? null : h('div', { class: 'field' }, h('span', null, 'Tipo'), select({ value: d.type, options: [1, 3, 4, 2].map(t => ({ value: t, label: TYPES[t] })),
      onChange: t => editor({ type: t, name: d.name, notes: d.notes, favorite: d.favorite }) })),
    field('Nombre', d, 'name'), rows, field('Notas', d, 'notes', { rows: 3 }),
    toggle({ label: 'Favorito', checked: d.favorite, onChange: v => { d.favorite = v; dirty = true; } }),
    h('div', { class: 'gen-actions sticky' }, h('button', { type: 'button', class: 'btn', on: { click: cancel } }, 'Cancelar'), save));
  view(h('header', { class: 'top' }, backButton(cancel), h('h2', null, d.id ? 'Editar' : 'Nuevo elemento'), lockButton()), h('div', { class: 'scroll' }, form));
  form.querySelector('input').focus();
}

/* ---------- generator ---------- */
async function generator() {
  const base = { type: 'password', length: 20, upper: true, lower: true, digits: true, symbols: true, avoidAmbiguous: true, minDigits: 1, minSymbols: 1,
    words: 4, separator: '-', capitalize: true, number: true, style: 'word', email: '', domain: '' };
  const opts = { ...base, ...status.settings?.generator };
  const output = h('div', { class: 'group output' });
  const rating = h('p', { class: 'muted', style: 'text-align:center' });
  const controls = h('div', { class: 'section' });
  const history = h('div', { class: 'group' });
  const details = h('details', null, h('summary', null, 'Historial de esta sesión'), history);
  let value = '', token = 0, saveTimer;

  async function loadHistory() {
    if (!details.open) return;
    const { history: list } = await send('genHistory');
    history.replaceChildren(...(list.length
      ? [...list.map(x => kv(new Date(x.ts).toLocaleTimeString('es'), x.value, { mono: true })),
        h('div', { class: 'kv' }, h('button', { type: 'button', class: 'btn', on: { click: run(async () => { await send('clearGenHistory'); await loadHistory(); }) } }, 'Borrar historial'))]
      : [h('div', { class: 'empty' }, 'Sin historial.')]));
  }
  const regen = run(async () => {
    const mine = ++token;
    const r = await send('generate', { opts });
    if (mine !== token) return;
    value = r.value;
    output.textContent = value;
    unveil(output);
    rating.textContent = opts.type === 'username' ? '' : 'Seguridad: ' + ['muy débil', 'débil', 'regular', 'buena', 'excelente'][r.strength];
    await loadHistory();
  });
  const changed = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => send('setSettings', { settings: { generator: opts } }).then(() => { status.settings.generator = { ...opts }; }).catch(() => {}), 300);
    regen();
  };
  const sw = (key, label) => toggle({ label, checked: opts[key], onChange: v => {
    opts[key] = v;
    // never leave every character set off
    if (opts.type === 'password' && !(opts.upper || opts.lower || opts.digits || opts.symbols)) { opts.lower = true; renderControls(); }
    changed();
  } });
  const range = (key, label, min, max) => {
    const num = h('span', null, opts[key]);
    const input = h('input', { type: 'range', min, max, value: opts[key], 'aria-label': label });
    input.addEventListener('input', () => { num.textContent = input.value; });
    input.addEventListener('change', () => { opts[key] = Number(input.value); changed(); });
    return h('div', { class: 'range' }, h('label', null, label, num), input);
  };
  const text = (key, label, type = 'text') => {
    const input = h('input', { class: 'input', type, value: opts[key], 'aria-label': label });
    input.addEventListener('change', () => { opts[key] = input.value; changed(); });
    return h('div', { class: 'field' }, h('span', null, label), input);
  };
  function renderControls() {
    let rows;
    if (opts.type === 'password') rows = [range('length', 'Longitud', 8, 128), sw('upper', 'Mayúsculas (A-Z)'), sw('lower', 'Minúsculas (a-z)'),
      sw('digits', 'Números (0-9)'), sw('symbols', 'Símbolos (!@#$)'), sw('avoidAmbiguous', 'Evitar caracteres ambiguos')];
    else if (opts.type === 'passphrase') rows = [range('words', 'Palabras', 3, 12), text('separator', 'Separador'), sw('capitalize', 'Mayúscula inicial'), sw('number', 'Incluir número')];
    else rows = [h('div', { class: 'field' }, h('span', null, 'Estilo'), select({
      value: opts.style, onChange: v => { opts.style = v; renderControls(); changed(); },
      options: [{ value: 'word', label: 'Palabra' }, { value: 'random', label: 'Aleatorio' }, { value: 'plus', label: 'Correo con +' }, { value: 'catchall', label: 'Catch-all de dominio' }],
    })), opts.style === 'plus' ? text('email', 'Tu correo', 'email') : null, opts.style === 'catchall' ? text('domain', 'Tu dominio') : null];
    controls.replaceChildren(h('div', { class: 'group' }, rows.filter(Boolean)));
  }
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Tipo' },
    [['password', 'Contraseña'], ['passphrase', 'Frase'], ['username', 'Usuario']].map(([id, label]) => h('button', {
      type: 'button', 'aria-pressed': String(opts.type === id), dataset: { id },
      on: { click: () => {
        opts.type = id;
        for (const b of seg.children) b.setAttribute('aria-pressed', String(b.dataset.id === id));
        renderControls(); changed();
      } },
    }, label)));
  details.addEventListener('toggle', run(loadHistory));
  renderControls();
  view(h('header', { class: 'top' }, h('h1', null, 'Generador'), lockButton()),
    h('div', { class: 'scroll' }, seg, output, rating,
      h('div', { class: 'gen-actions' },
        h('button', { type: 'button', class: 'btn', on: { click: regen } }, icon('refresh'), 'Otra'),
        h('button', { type: 'button', class: 'btn primary', on: { click: () => value && copy(value) } }, icon('copy'), 'Copiar')),
      controls, details),
    tabbar());
  regen();
}

start();
