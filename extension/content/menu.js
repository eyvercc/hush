// Inline menu and save prompt: closed shadow root, Liquid Glass.
(() => {
  const H = (globalThis.__hush ||= {});
  if (H.menu) return;

  const CSS = `
  :host{color-scheme:light dark}
  *{box-sizing:border-box;margin:0;padding:0}
  .glass{--text:#2b0b1c;--text2:#5a3140;--tint:rgba(255,246,243,.82);--hover:rgba(255,74,102,.16);--rim:rgba(255,255,255,.98);--rim2:rgba(255,255,255,.34);--line:rgba(43,11,28,.12);--accent:#9c0f33;
    --fill:linear-gradient(160deg,#ff9a78,#ff5e6e 52%,#ff4a66);--on:#2b0b1c;
    color:var(--text);background:linear-gradient(180deg,transparent 60%,var(--rim2)),var(--tint);backdrop-filter:blur(14px) saturate(170%);-webkit-backdrop-filter:blur(14px) saturate(170%);
    border:0;border-radius:24px;box-shadow:inset 1.2px 1.4px 1px -.4px var(--rim),inset -1px -1.2px 1px -.4px var(--rim2),inset 0 0 14px var(--rim2),0 0 0 .5px rgba(43,11,28,.14),0 16px 44px rgba(90,6,36,.26);
    font:13px/1.35 system-ui,-apple-system,"SF Pro Text","Segoe UI",sans-serif;text-align:left;padding:7px;overflow:auto;animation:in .26s cubic-bezier(.23,1,.32,1)}
  @media (prefers-color-scheme:dark){.glass{--text:#fff1ee;--text2:#dcb8bb;--tint:rgba(44,10,27,.88);--hover:rgba(255,110,124,.26);--rim:rgba(255,214,206,.5);--rim2:rgba(255,214,206,.10);--line:rgba(255,226,222,.16);--accent:#ffa3a6}}
  @media (prefers-reduced-transparency:reduce){.glass{--tint:#fff6f3;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}}
  @media (prefers-reduced-transparency:reduce) and (prefers-color-scheme:dark){.glass{--tint:#2a0f1e}}
  @keyframes in{from{opacity:0;transform:translateY(-4px) scale(.98)}}
  .gen{position:sticky;bottom:0;justify-content:center;font-weight:600;color:var(--on);background:var(--fill);border-radius:17px;box-shadow:inset 1px 1.6px 1.4px -.4px rgba(255,255,255,.85),inset 0 -7px 12px -6px rgba(255,214,186,.85),0 6px 18px rgba(255,74,102,.3);min-height:42px;margin-top:4px}
  .gen:hover,.gen:focus{background:var(--fill);filter:brightness(1.06)}
  .head{font-size:11px;font-weight:600;color:var(--text2);padding:4px 10px 6px}
  button{all:unset;box-sizing:border-box;cursor:pointer;border-radius:17px}
  button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
  .item{display:flex;gap:10px;align-items:center;width:100%;padding:7px 10px}
  .item:hover,.item:focus,.item.first{background:var(--hover)}
  .av{flex:none;width:32px;height:32px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(160deg,#ffd2bb,#ff9a92);color:#2b0b1c;font-weight:700;box-shadow:inset 1px 1.2px 1px -.3px rgba(255,255,255,.95),inset 0 -5px 8px -4px rgba(255,255,255,.7)}
  .t{min-width:0;flex:1}
  .t div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .n{font-weight:600}.s{color:var(--text2);font-size:12px}
  .act{display:flex;flex-wrap:wrap;gap:8px;padding:8px 6px 4px;justify-content:flex-end}
  .btn{padding:8px 15px;font-weight:600;background:rgba(127,60,80,.12);border-radius:999px;box-shadow:inset 1px 1.2px 1px -.4px var(--rim),inset -1px -1px 1px -.4px var(--rim2)}
  .btn:hover{background:var(--hover)}
  .primary,.primary:hover{background:var(--fill);color:var(--on)}
  .body{padding:8px 10px}
  h2{font-size:15px;margin-bottom:4px}
  .btn,.item{transition:transform .16s cubic-bezier(.23,1,.32,1),background .15s}
  .btn:active{transform:scale(.95)}.item:active{transform:scale(.985)}
  .note{overflow:hidden;animation:drop .52s cubic-bezier(.3,1.36,.5,1)}
  .note.done{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:4px;padding:12px}
  .note.done .body{padding:0 8px;min-width:0}.note.done h2{margin:0}.note.done .s{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.note.done .act{padding:0}
  .badge{position:relative;width:46px;height:46px;display:grid;place-items:center;animation:pop .5s .1s cubic-bezier(.3,1.6,.5,1) backwards}
  .badge::after{content:"";position:absolute;inset:2px;border-radius:44%;border:2px solid #ff5e6e;opacity:0;animation:ring .8s .28s cubic-bezier(.23,1,.32,1)}
  .badge svg{width:46px;height:46px;filter:drop-shadow(0 5px 7px rgba(200,30,70,.3))}
  .badge .eye{animation:wink .9s .2s cubic-bezier(.23,1,.32,1) backwards;transform-box:fill-box;transform-origin:center}.badge .arc{animation:arc .9s .2s backwards}
  .note.done .body>*{animation:rise .42s .16s cubic-bezier(.23,1,.32,1) backwards}.note.done .body>.s{animation-delay:.21s}.note.done .act{animation:rise .42s .27s cubic-bezier(.23,1,.32,1) backwards}
  .time{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--fill);opacity:.8;transform-origin:left;transform:scaleX(0);animation:time linear}
  @keyframes drop{from{opacity:0;transform:translateY(-22px) scale(.94)}}
  @keyframes pop{from{opacity:0;transform:scale(.5)}}
  @keyframes ring{from{opacity:.8}to{opacity:0;transform:scale(1.7)}}
  @keyframes wink{0%,45%{transform:none;opacity:1}60%{opacity:1;transform:scaleY(.1)}}
  @keyframes arc{0%,58%{opacity:0}}
  @keyframes rise{from{opacity:0;transform:translateY(7px)}}
  @keyframes time{from{transform:scaleX(1)}}
  @media (prefers-reduced-motion:reduce){*,*::after{animation:none!important;transition:none!important}}`;

  const T = /^es/i.test(navigator.language)
    ? { gen: 'Generar y guardar contraseña', save: 'Guardada', update: 'Actualizada', undo: 'Deshacer', undone: 'Deshecho', locked: 'Hush está bloqueado',
      tab: 'Tab para rellenar', noname: 'Sin nombre', master: 'pide contraseña maestra', askSave: '¿Guardar contraseña en Hush?', askUpdate: '¿Actualizar contraseña en Hush?',
      never: 'Nunca en este sitio', later: 'Ahora no', doSave: 'Guardar', doUpdate: 'Actualizar', close: 'Cerrar', reprompt: 'Este elemento pide la contraseña maestra: rellénalo desde el icono de Hush.' }
    : { gen: 'Generate and save password', save: 'Saved', update: 'Updated', undo: 'Undo', undone: 'Undone', locked: 'Hush is locked',
      tab: 'Tab to fill', noname: 'No name', master: 'asks for master password', askSave: 'Save password in Hush?', askUpdate: 'Update password in Hush?',
      never: 'Never on this site', later: 'Not now', doSave: 'Save', doUpdate: 'Update', close: 'Close', reprompt: 'This item asks for the master password: fill it from the Hush icon.' };

  const h = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };

  function layer(parent) {
    const host = document.createElement('div');
    host.style.cssText = 'all:initial!important;display:block!important;position:fixed!important;z-index:2147483647!important;margin:0!important;';
    const root = host.attachShadow({ mode: 'closed' });
    const style = h('style', null, CSS);
    const box = h('div', 'glass');
    root.append(style, box);
    parent.append(host);
    if (host.showPopover) { host.popover = 'manual'; try { host.showPopover(); } catch {} }
    return { host, root, box };
  }

  function button(cls, fn, host) {
    const b = h('button', cls);
    b.type = 'button';
    b.addEventListener('pointerdown', (e) => e.preventDefault()); // keep focus on the field
    b.addEventListener('click', (e) => {
      e.preventDefault(); e.stopPropagation();
      // ignore synthetic clicks and pages that made the overlay invisible
      if (!e.isTrusted || (host.checkVisibility && !host.checkVisibility({ checkOpacity: true, opacityProperty: true }))) return;
      fn();
    });
    return b;
  }

  let menu = null;
  let toast = null;

  function hide() {
    if (!menu) return;
    menu.off.abort();
    menu.host.remove();
    menu = null;
  }

  // typing: the list follows what the user writes, and Tab takes the first entry.
  function show(anchor, { matches = [], locked, typing, onPick, onGenerate, onUnlock }) {
    const key = JSON.stringify([!!locked, !!typing, matches.map((m) => m.id)]);
    const again = menu?.anchor === anchor;
    if (again && menu.key === key) return;
    hide();
    if (!locked && !matches.length && !onGenerate) return;
    const l = layer(anchor.closest('dialog[open]') || document.documentElement);
    const off = new AbortController();
    menu = { ...l, anchor, off, key };
    if (again) l.box.style.animation = 'none';
    const first = typing && !matches[0]?.reprompt ? matches[0] : null;
    const buttons = [];
    const item = (mark, name, sub, fn) => {
      const b = button('item', fn, l.host);
      const t = h('div', 't');
      t.append(h('div', 'n', name), h('div', 's', sub));
      b.append(h('span', 'av', mark), t);
      buttons.push(b);
      l.box.append(b);
    };
    l.box.append(h('div', 'head', first ? `Hush · ${T.tab}` : 'Hush'));
    if (locked) item('•', T.locked, '', () => { hide(); onUnlock?.(); });
    else for (const m of matches.slice(0, 20)) {
      item((m.name || '?').trim().charAt(0).toUpperCase(), m.name || T.noname,
        (m.username || m.subtitle || '') + (m.reprompt ? ` · ${T.master}` : ''), () => { hide(); onPick?.(m.id); });
    }
    if (first) buttons[0].classList.add('first');
    if (onGenerate && !locked) {
      const b = button('item gen', () => { hide(); onGenerate(); }, l.host);
      b.textContent = T.gen;
      buttons.push(b);
      l.box.append(b); // sticky at the bottom of the scrolling box
    }

    let raf = 0;
    const place = () => {
      raf = 0;
      if (!anchor.isConnected) return hide();
      const r = anchor.getBoundingClientRect();
      const w = Math.min(Math.max(r.width, 260), 340, innerWidth - 16);
      const below = innerHeight - r.bottom - 14;
      const up = below < 180 && r.top > below;
      const max = Math.max(90, Math.min(320, up ? r.top - 14 : below));
      l.box.style.width = w + 'px';
      l.box.style.maxHeight = max + 'px';
      l.host.style.setProperty('left', Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px', 'important');
      refract(l);
      l.host.style.setProperty('top', (up ? Math.max(8, r.top - l.box.offsetHeight - 6) : r.bottom + 6) + 'px', 'important');
    };
    const later = () => { raf ||= requestAnimationFrame(place); };
    place();
    const o = { capture: true, signal: off.signal };
    addEventListener('scroll', later, { ...o, passive: true });
    addEventListener('resize', later, o);
    const outside = (e) => { const p = e.composedPath(); if (!p.includes(anchor) && !p.includes(l.host)) hide(); };
    addEventListener('pointerdown', outside, o);
    addEventListener('focusin', outside, o);
    addEventListener('keydown', (e) => {
      if (!e.isTrusted) return;
      if (e.key === 'Escape') { e.stopPropagation(); anchor.focus(); hide(); return; }
      if (e.key === 'Tab') {
        const take = first && !e.shiftKey && !e.ctrlKey && !e.altKey && !e.metaKey && e.composedPath()[0] === anchor;
        hide();
        if (take) onPick?.(first.id);
        return;
      }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      const i = buttons.indexOf(l.root.activeElement);
      if (i < 0 && !e.composedPath().includes(anchor)) return;
      e.preventDefault(); e.stopPropagation();
      const n = e.key === 'ArrowDown' ? i + 1 : (i < 0 ? buttons.length : i) - 1;
      buttons[(n + buttons.length) % buttons.length]?.focus();
    }, o);
  }

  // Leaves the way it came; a notice that replaces it does not wait.
  function closeToast(now) {
    const t = toast;
    toast = null;
    if (!t) return;
    if (now === true || matchMedia('(prefers-reduced-motion: reduce)').matches) return t.host.remove();
    t.host.style.setProperty('pointer-events', 'none', 'important');
    t.box.animate({ opacity: 0, transform: 'translateY(-14px) scale(.96)' }, { duration: 180, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' })
      .finished.finally(() => t.host.remove());
  }

  function card(title, lines) {
    closeToast(true);
    toast = layer(document.querySelector('dialog:modal') || document.documentElement);
    toast.host.style.setProperty('top', '14px', 'important');
    toast.host.style.setProperty('right', '14px', 'important');
    toast.box.classList.add('note');
    toast.box.style.width = Math.min(380, innerWidth - 28) + 'px';
    const body = h('div', 'body');
    body.setAttribute('role', 'alertdialog');
    body.setAttribute('aria-label', title);
    body.append(h('h2', null, title));
    for (const t of lines) if (t) body.append(h('div', 's', t));
    const act = h('div', 'act');
    toast.box.append(body, act);
    const mine = toast;
    requestAnimationFrame(() => refract(mine));
    return act;
  }

  function prompt(p, onAction) {
    const update = p.mode === 'update';
    const act = card(update ? T.askUpdate : T.askSave, [p.name || p.host, p.username, p.name && p.name !== p.host ? p.host : '']);
    for (const [label, action, cls] of [[T.never, 'never', 'btn'], [T.later, 'dismiss', 'btn'], [update ? T.doUpdate : T.doSave, update ? 'update' : 'save', 'btn primary']]) {
      const b = button(cls, () => { closeToast(); onAction(action); }, toast.host);
      b.textContent = label;
      act.append(b);
    }
  }

  function note(text) {
    const act = card('Hush', [text]);
    const mine = toast;
    const b = button('btn', closeToast, mine.host);
    b.textContent = T.close;
    act.append(b);
    setTimeout(() => { if (toast === mine) closeToast(); }, 5000);
  }

  const node = (tag, attrs, ...kids) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const a in attrs) n.setAttribute(a, attrs[a]); n.append(...kids); return n; };
  // Hush winks when it keeps something, and says "oh" when that is undone.
  function face(mark) {
    const id = 'g' + Math.random().toString(36).slice(2), ink = '#2b0b1c', wink = mark === 'check';
    return node('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' },
      node('linearGradient', { id, x1: 0, y1: 0, x2: 1, y2: 1 }, node('stop', { offset: 0, 'stop-color': '#ff9a78' }), node('stop', { offset: .5, 'stop-color': '#ff5468' }), node('stop', { offset: 1, 'stop-color': '#ec2c5e' })),
      node('path', { d: 'M50 4C78 4 96 22 96 50S78 96 50 96 4 78 4 50 22 4 50 4Z', fill: `url(#${id})` }),
      node('path', { d: 'M22 27C28 15 41 11 56 12 44 15 34 20 28 30 25 34 20 32 22 27Z', fill: '#fff', opacity: .92 }),
      node('g', { transform: 'rotate(-6 50 50)', fill: 'none', stroke: ink, 'stroke-width': 7.5, 'stroke-linecap': 'round' },
        node('circle', { cx: 31, cy: 45, r: 9, fill: ink, stroke: 'none' }),
        node('circle', { class: wink ? 'eye' : '', cx: 69, cy: 45, r: 9, fill: ink, stroke: 'none', opacity: wink ? 0 : 1 }),
        ...(wink ? [node('path', { class: 'arc', d: 'M59 48q10-11 20 0' })] : []),
        wink ? node('path', { d: 'M42 64q9 6 18 0' }) : node('circle', { cx: 51, cy: 66, r: 3.5, 'stroke-width': 5 })));
  }

  // Real refraction at the rim: a displacement map the size of the piece.
  const refract = (l) => {
    const w = l.box.offsetWidth, hh = l.box.offsetHeight;
    if (!w || !hh || l.lens === w + 'x' + hh || matchMedia('(prefers-reduced-transparency: reduce)').matches) return;
    l.lens = w + 'x' + hh;
    const c = h('canvas'), k = .5, W = c.width = Math.round(w * k), H = c.height = Math.round(hh * k), g = c.getContext('2d'), im = g.createImageData(W, H), rad = Math.min(24, hh / 2), bez = Math.min(24, hh * .4);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const px = (x + .5) / k - w / 2, py = (y + .5) / k - hh / 2, qx = Math.abs(px) - w / 2 + rad, qy = Math.abs(py) - hh / 2 + rad, mx = Math.max(qx, 0), my = Math.max(qy, 0), len = Math.hypot(mx, my);
      const t = Math.max(0, 1 - (rad - len - Math.min(Math.max(qx, qy), 0)) / bez), p = t * t * (1.6 - .6 * t), nx = len ? mx / len : +(qx > qy), ny = len ? my / len : +(qx <= qy), i = (y * W + x) * 4;
      im.data[i] = 128 + 127 * nx * Math.sign(px) * p; im.data[i + 1] = 128 + 127 * ny * Math.sign(py) * p; im.data[i + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    const box = { x: 0, y: 0, width: w, height: hh };
    l.svg?.remove();
    l.svg = node('svg', { width: 0, height: 0, style: 'position:absolute' }, node('filter', { id: 'lens', ...box, filterUnits: 'userSpaceOnUse', primitiveUnits: 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB' },
      node('feImage', { href: c.toDataURL(), ...box, preserveAspectRatio: 'none', result: 'm' }), node('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: 6, result: 'b' }),
      node('feDisplacementMap', { in: 'b', in2: 'm', scale: -Math.round(bez * 2.2), xChannelSelector: 'R', yChannelSelector: 'G' })));
    l.root.append(l.svg);
    l.box.style.backdropFilter = 'url(#lens) saturate(1.7)';
  };

  // Confirmation with a drawn badge that closes by itself.
  function done(title, sub, mark, ms) {
    const act = card(title, [sub]);
    const mine = toast;
    const badge = h('div', 'badge');
    const svg = face(mark);
    badge.append(svg);
    mine.box.classList.add('done');
    mine.box.prepend(badge);
    mine.box.firstElementChild.nextElementSibling.setAttribute('role', 'status');
    const time = h('div', 'time');
    time.style.animationDuration = ms + 'ms';
    mine.box.append(time);
    setTimeout(() => { if (toast === mine) closeToast(); }, ms);
    return act;
  }

  function saved({ mode, username }, onUndo) {
    const act = done(T[mode], [location.hostname.replace(/^www\./, ''), username].filter(Boolean).join(' · '), 'check', 8000);
    const b = button('btn', async () => { if (await onUndo()) done(T.undone, '', 'back', 2600); }, toast.host);
    b.textContent = T.undo;
    act.append(b);
  }

  H.menu = { show, hide, prompt, note, saved, reprompt: T.reprompt };
})();
