// Isolated world: relays passkey requests to the worker and owns the confirmation prompt.
(() => {
  const origin = location.origin;
  let current = null; // {rid, host, timer}
  let waiting = null; // conditional request: the page offers passkeys without a click
  let signedIn = false; // one automatic sign-in per document

  // Wake the worker now: opening the vault takes longer than anything else.
  chrome.runtime.sendMessage({ type: 'page.warm' }).catch(() => {});

  const reply = (rid, data) => window.postMessage({ __hush: 'res', rid, ...data }, origin);
  const call = async (type, payload) => {
    const r = await chrome.runtime.sendMessage({ type, ...payload });
    if (!r?.ok) throw new Error(r?.error || 'error');
    return r;
  };

  function close() {
    if (!current) return;
    clearInterval(current.timer);
    current.host?.remove();
    current = null;
  }
  function finish(rid, data = { fallback: true }) {
    if (current?.rid !== rid) return;
    close();
    reply(rid, data);
  }

  window.addEventListener('message', e => {
    if (e.source !== window || e.origin !== origin) return;
    const d = e.data;
    if (d?.__hush === 'abort') {
      if (waiting?.rid === d.rid) waiting = null;
      if (current?.rid === d.rid) close();
      return;
    }
    if (d?.__hush !== 'req' || typeof d.rid !== 'string' || (d.op !== 'get' && d.op !== 'create') || !d.options) return;
    window.postMessage({ __hush: 'ack', rid: d.rid }, origin);
    if (d.op === 'get' && d.options.mediation === 'conditional') {
      waiting = d;
      return void conditional();
    }
    if (current) return reply(d.rid, { fallback: true });
    current = { rid: d.rid };
    start(d).catch(() => finish(d.rid));
  });

  const auto = async options => signedIn ? {} : call('passkey.auto', { options }).catch(() => ({}));

  // Silent: the browser's own request keeps running until Hush answers. If locked, retried on unlock.
  async function conditional() {
    const req = waiting;
    const r = await auto(req.options);
    if (waiting !== req || r.locked) return;
    waiting = null;
    signedIn ||= !!r.response;
    reply(req.rid, r.response ? { response: r.response } : { fallback: true });
  }
  chrome.runtime.onMessage.addListener(msg => { if (msg?.type === 'cs.lockState' && !msg.locked && waiting) conditional(); });

  async function start(req) {
    const { rid, op, options } = req;
    if (op === 'get') {
      const { response } = await auto(options);
      if (current?.rid !== rid) return;
      if (response) { signedIn = true; return finish(rid, { response }); }
    }
    const q = await call('passkey.query', { op, options });
    if (current?.rid !== rid) return;
    if (!q.handled || (!q.locked && op === 'get' && !q.candidates?.length)) return finish(rid);
    render(req, q);
  }

  const CSS = `
:host{all:initial}
.card{--rim:rgba(255,255,255,.98);--rim2:rgba(255,255,255,.34);--text2:#5a3140;position:fixed;top:16px;right:16px;width:340px;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;padding:20px;border:0;border-radius:28px;
 font:14px/1.4 system-ui,-apple-system,"SF Pro Text",sans-serif;color:#2b0b1c;background:linear-gradient(180deg,transparent 60%,var(--rim2)),rgba(255,246,243,.82);
 backdrop-filter:blur(16px) saturate(170%);
 box-shadow:inset 1.2px 1.4px 1px -.4px var(--rim),inset -1px -1.2px 1px -.4px var(--rim2),inset 0 0 14px var(--rim2),0 0 0 .5px rgba(43,11,28,.14),0 18px 48px rgba(90,6,36,.28)}
h2{margin:0 0 4px;font-size:18px;font-weight:700}
p{margin:0 0 14px;color:var(--text2);overflow-wrap:anywhere}
button{font:inherit;color:inherit;cursor:pointer;border:0;border-radius:18px;width:100%;min-height:44px;padding:10px 14px;margin-top:8px;background:rgba(127,60,80,.12);box-shadow:inset 1px 1.2px 1px -.4px var(--rim),inset -1px -1px 1px -.4px var(--rim2)}
button:hover{filter:brightness(1.06)}
button:focus-visible{outline:3px solid currentColor;outline-offset:2px}
button.primary{background:linear-gradient(160deg,#ff9a78,#ff5e6e 52%,#ff4a66);color:#2b0b1c;font-weight:700;box-shadow:inset 1px 1.6px 1.4px -.4px rgba(255,255,255,.85),inset 0 -7px 12px -6px rgba(255,214,186,.85),0 6px 18px rgba(255,74,102,.3)}
button.account{display:block;text-align:left;overflow-wrap:anywhere}
button.account small{display:block;color:inherit;opacity:.85}
button.plain{background:none;box-shadow:none;color:#9c0f33}
.list{max-height:240px;overflow:auto;padding:2px}
@media (prefers-color-scheme:dark){
 .card{--rim:rgba(255,214,206,.5);--rim2:rgba(255,214,206,.10);--text2:#dcb8bb;color:#fff1ee;background:linear-gradient(180deg,transparent 60%,var(--rim2)),rgba(44,10,27,.88)}
 button.plain{color:#ffa3a6}}
@media (prefers-reduced-transparency:reduce){
 .card{background:#fff6f3;backdrop-filter:none}}
@media (prefers-reduced-transparency:reduce) and (prefers-color-scheme:dark){.card{background:#2a0f1e}}
`;

  function el(tag, text, cls) {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  }

  function render(req, q) {
    const { rid, op, options } = req;
    const host = document.createElement('div');
    host.setAttribute('popover', 'manual');
    host.style.cssText = 'all:initial!important;position:fixed!important;top:0!important;right:0!important;z-index:2147483647!important;opacity:1!important';
    const root = host.attachShadow({ mode: 'closed' });
    const card = el('div', '', 'card');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', 'Hush');
    const style = el('style', CSS);
    root.append(style, card);

    let shownAt = performance.now();
    let busy = false;
    const button = (label, cls, action) => {
      const b = el('button', label, cls);
      b.type = 'button';
      b.addEventListener('click', e => {
        // Trusted, not instant (click-jacking by surprise), and the page has not faded the prompt out.
        if (!e.isTrusted || busy || performance.now() - shownAt < 350) return;
        if (getComputedStyle(host).opacity !== '1' || getComputedStyle(document.documentElement).opacity !== '1') return;
        action();
      });
      return b;
    };
    const sign = async (type, payload) => {
      busy = true;
      try {
        const r = await call(type, payload);
        finish(rid, { response: r.response });
      } catch { finish(rid); }
    };

    const draw = () => {
      shownAt = performance.now();
      const rp = q.rpId || options.rpId || options.rp?.id || location.hostname;
      card.replaceChildren();
      if (q.locked) {
        card.append(el('h2', 'Hush está bloqueado'), el('p', `Desbloquéalo para usar una passkey en ${rp}.`),
          button('Desbloquear', 'primary', () => {
            call('page.openPopup').catch(() => {});
            clearInterval(current.timer);
            current.timer = setInterval(async () => {
              const next = await call('passkey.query', { op, options }).catch(() => null);
              if (current?.rid !== rid || !next || next.locked) return;
              clearInterval(current.timer);
              if (!next.handled || (op === 'get' && !next.candidates?.length)) return finish(rid);
              q = next;
              draw();
            }, 1000);
          }));
      } else if (op === 'get') {
        card.append(el('h2', 'Iniciar sesión con passkey'), el('p', `Elige una cuenta para ${rp}.`));
        const list = el('div', '', 'list');
        for (const c of q.candidates) {
          const b = button(c.userName || c.name || 'Cuenta', 'account', () =>
            sign('passkey.get', { options, id: c.id, credentialId: c.credentialId }));
          if (c.name && c.userName) b.append(el('small', c.name));
          list.append(b);
        }
        card.append(list);
      } else {
        const user = options.user?.name || options.user?.displayName || '';
        card.append(el('h2', 'Guardar passkey en Hush'), el('p', user ? `${user} en ${rp}` : rp));
        const list = el('div', '', 'list');
        for (const c of q.candidates || []) {
          const b = button(c.name || c.userName || 'Elemento', 'account', () =>
            sign('passkey.create', { options, itemId: c.id }));
          b.append(el('small', c.userName ? `Añadir a ${c.userName}` : 'Añadir a este elemento'));
          list.append(b);
        }
        card.append(list, button(q.candidates?.length ? 'Guardar como nuevo' : 'Guardar passkey', 'primary',
          () => sign('passkey.create', { options })));
      }
      card.append(button('Usar el navegador', 'plain', () => finish(rid)));
    };

    current.host = host;
    draw();
    document.documentElement.append(host);
    try { host.showPopover(); } catch { /* z-index is enough */ }
  }
})();
