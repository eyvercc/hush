// Writes docs/ (GitHub Pages) in English and Spanish: node site/build.mjs
import fs from 'node:fs';
const at = p => new URL(p, import.meta.url), out = '../docs/';
const REPO = 'https://github.com/eyvercc/hush', ZIP = `${REPO}/releases/latest/download/hush.zip`;
const BW1 = 'https://community.bitwarden.com/t/chrome-extension-takes-forever-to-load-ui-after-authenticating-and-is-extremely-slow-and-unresponsive/68522';
const BW2 = 'https://community.bitwarden.com/t/extension-causes-severe-page-load-slowdowns-on-unrelated-sites-not-an-autofill-issue/101115';
const OP = 'https://www.1password.community/1password-at-home-31/what-justifies-the-huge-subscription-price-increase-24103/index1.html';
const LP = 'https://en.wikipedia.org/wiki/LastPass_2022_data_breach';

const T = {
  en: {
    lang: 'en', other: 'es', otherName: 'Español', home: './', otherHome: 'es/', root: '',
    title: 'Hush · A password manager that keeps quiet', desc: 'A password manager for Chrome that lives on your computer. No account, no server, no subscription.',
    skip: 'Skip to content', nav: [['try', 'Try it'], ['speed', 'Speed'], ['safe', 'Safety'], ['limits', 'Limits']], get: 'Get Hush',
    h1: ['It can keep', 'a secret.'], sub: 'Hush is a password manager for Chrome that lives on your computer. There is no account and no server, so nobody can email you about upgrading.',
    cta: 'Get Hush for Chrome', film: 'Watch the film', vol: 'Volume', quiet: 'Hush', loud: 'Everyone else',
    nags: ['Upgrade to Premium', 'Rate us five stars', 'Please sign in again', 'Your plan renews at a higher price', 'Meet our new AI agent', 'Vault is loading…', 'Update your payment method', 'Invite your team'],
    h2a: 'What people say about the loud ones',
    said: [
      ['Vault takes 20 - 30 seconds to load.', 'Bitwarden forum, June 2024', BW1, 'Hush opens its list in 87 ms with a thousand logins inside.', 'Two people in that thread did not have the problem.'],
      ['page loads became severely slow on unrelated sites with no login form present', 'Bitwarden forum, August 2026', BW2, 'We loaded a page with 4,000 rows and no form. It painted just as soon with Hush as without it.', 'Chrome’s load event did end about 70 ms later. An empty extension costs the same.'],
      ['This is just greed, considering the product has got worse in my opinion.', '1Password forum, February 2026, on a yearly price going from €31.80 to €43.80', OP, 'Hush is free and has no paid plan. The code is MIT, so a price can’t be added to the copy you have.', ''],
    ],
    lp: ['In 2022, attackers copied LastPass customers’ encrypted vaults from its cloud backups.', 'Read what happened', 'Hush has no cloud. Your vault is on your computer and nowhere else.'],
    h2b: 'Go on, sign up for something', tryp: 'Click the password field. This is the menu Hush shows on real sites, and nothing you type here leaves the page.',
    form: ['Create your account', 'Email', 'Password', 'Confirm password', 'Create account'], gen: 'Generate and save password', saved: 'Saved', undo: 'Undo', undone: 'Undone',
    h2c: 'Sound on, just this once', play: 'Play the film', pause: 'Pause the film', seek: 'Position in the film', full: 'Full screen',
    h2h: 'This is all of it', allp: 'A list, a generator and a few settings. Hush closes its eyes while you type your master password.', alts: ['Unlock screen: Hush with its eyes closed while the master password is typed', 'The vault: a search field and the list of logins', 'The password generator'],
    h2d: 'The dot is Hush', speedp: 'Both are drawn to the same scale: the dot is 87 ms, the time Hush takes to open. The line is the 20 seconds from that first complaint.',
    ms: [['18 ms', 'to fill a form that shows up late'], ['20 ms', 'to save a login'], ['87 ms', 'to open with 1,000 logins'], ['233 ms', 'to unlock. This one is slow on purpose, because it slows down anyone guessing your master password too']],
    speedn: 'Measured in Chrome on a laptop with a 1 GHz Core i5, with made-up logins.',
    h2e: 'It couldn’t tell if it wanted to', safep: 'This line is in the extension’s manifest. It makes Chrome block any connection from Hush’s own pages and background process to an outside address.', safel: 'Check it in the code',
    safe: [['Locked with', 'AES-256-GCM. The key comes from your master password through Argon2id, which needs 64 MiB of memory for every guess.'], ['Fills only on', 'secure pages, and only on the site the login belongs to.'], ['Never keeps', 'your master password. If you forget it, not even Hush can open the vault.']],
    h2f: 'What it won’t do',
    limits: [['Sync.', 'Your vault lives on one computer. You can carry it to another in an encrypted .hush file.'], ['Follow you to your phone.', 'It is a Chrome extension and nothing more.'], ['Show you an audit.', 'Nobody outside has reviewed it. The code is open, so anyone can.'], ['Remember your master password for you.', 'If you lose it, the vault is gone.'], ['Speak English in Settings.', 'They are in Spanish for now. The menu on web pages speaks both.']],
    limitn: 'If you need sync or a phone app, Bitwarden has both and a free plan.',
    h2g: 'Three steps and no sign-up',
    steps: [['Download it', 'and unzip the file somewhere it can stay.'], ['Open chrome://extensions', 'and turn on Developer mode, at the top right.'], ['Press Load unpacked', 'and choose the folder. Hush will ask you for a master password.']],
    stepn: 'It isn’t in the Chrome Web Store, so new versions are installed by hand. It imports from Bitwarden, 1Password, LastPass, Dashlane, Proton Pass, KeePass, Chrome, Firefox and Safari.',
    end: 'Shh.', links: [['Source code', REPO], ['Other things I’ve made', 'https://eyvercc.github.io/'], ['MIT licence', `${REPO}/blob/main/LICENSE`]],
    credits: 'Letter: Google Sans Flex (OFL). Film music: “Dance the Night Away” by Beat Mekanik (CC BY 4.0). Product names belong to their owners, who have nothing to do with Hush.',
  },
  es: {
    lang: 'es', other: 'en', otherName: 'English', home: './', otherHome: '../', root: '../',
    title: 'Hush · El gestor de contraseñas que se calla', desc: 'Un gestor de contraseñas para Chrome que vive en tu computador. Sin cuenta, sin servidor y sin suscripción.',
    skip: 'Saltar al contenido', nav: [['try', 'Pruébalo'], ['speed', 'Velocidad'], ['safe', 'Seguridad'], ['limits', 'Límites']], get: 'Descargar',
    h1: ['Sabe guardar', 'un secreto.'], sub: 'Hush es un gestor de contraseñas para Chrome que vive en tu computador. No hay cuenta ni servidor, así que nadie te va a escribir para que te pases a Premium.',
    cta: 'Descargar para Chrome', film: 'Ver el video', vol: 'Volumen', quiet: 'Hush', loud: 'Los demás',
    nags: ['Pásate a Premium', 'Califícanos con cinco estrellas', 'Vuelve a iniciar sesión', 'Tu plan se renueva a un precio mayor', 'Conoce a nuestro agente de IA', 'Cargando la bóveda…', 'Actualiza tu método de pago', 'Invita a tu equipo'],
    h2a: 'Lo que la gente dice de los ruidosos',
    said: [
      ['La bóveda tarda de 20 a 30 segundos en cargar.', 'Foro de Bitwarden, junio de 2024 (traducido)', BW1, 'Hush abre su lista en 87 ms con mil cuentas dentro.', 'A dos personas de ese hilo no les pasaba.'],
      ['Las páginas empezaron a cargar lentísimo en sitios sin ningún formulario de acceso.', 'Foro de Bitwarden, agosto de 2026 (traducido)', BW2, 'Cargamos una página con 4.000 filas y sin formularios. Se pintó igual de rápido con Hush que sin él.', 'El evento de carga de Chrome sí terminó unos 70 ms después. Una extensión vacía cuesta lo mismo.'],
      ['Esto es pura codicia, sobre todo porque el producto ha empeorado, en mi opinión.', 'Foro de 1Password, febrero de 2026, sobre un precio anual que pasó de 31,80 € a 43,80 € (traducido)', OP, 'Hush es gratis y no tiene plan de pago. El código es MIT: a la copia que ya tienes nadie le puede poner precio.', ''],
    ],
    lp: ['En 2022, unos atacantes copiaron las bóvedas cifradas de los clientes de LastPass desde sus respaldos en la nube.', 'Lee qué pasó', 'Hush no tiene nube. Tu bóveda está en tu computador y en ningún otro sitio.'],
    h2b: 'Anda, regístrate en algo', tryp: 'Haz clic en el campo de contraseña. Este es el menú que Hush muestra en las webs de verdad, y nada de lo que escribas aquí sale de la página.',
    form: ['Crea tu cuenta', 'Correo', 'Contraseña', 'Confirma la contraseña', 'Crear cuenta'], gen: 'Generar y guardar contraseña', saved: 'Guardada', undo: 'Deshacer', undone: 'Deshecho',
    h2c: 'Sube el volumen, solo por esta vez', play: 'Reproducir el video', pause: 'Pausar el video', seek: 'Momento del video', full: 'Pantalla completa',
    h2h: 'Esto es todo', allp: 'Una lista, un generador y unos pocos ajustes. Hush cierra los ojos mientras escribes tu contraseña maestra.', alts: ['Pantalla de desbloqueo: Hush con los ojos cerrados mientras se escribe la contraseña maestra', 'La bóveda: un buscador y la lista de cuentas', 'El generador de contraseñas'],
    h2d: 'El punto es Hush', speedp: 'Los dos están a la misma escala: el punto son 87 ms, lo que tarda Hush en abrirse. La línea son los 20 segundos de la primera queja.',
    ms: [['18 ms', 'para rellenar un formulario que aparece tarde'], ['20 ms', 'para guardar una cuenta'], ['87 ms', 'para abrirse con 1.000 cuentas'], ['233 ms', 'para desbloquear. Es lento a propósito, porque también frena a quien intente adivinar tu contraseña maestra']],
    speedn: 'Medido en Chrome, en un portátil con un Core i5 de 1 GHz y cuentas inventadas.',
    h2e: 'No podría contarlo ni aunque quisiera', safep: 'Esta línea está en el manifiesto de la extensión. Con ella, Chrome bloquea cualquier conexión de las páginas y del proceso de fondo de Hush con una dirección externa.', safel: 'Compruébalo en el código',
    safe: [['Se cierra con', 'AES-256-GCM. La clave sale de tu contraseña maestra con Argon2id, que exige 64 MiB de memoria por cada intento.'], ['Rellena solo en', 'páginas seguras, y solo en el sitio al que pertenece la cuenta.'], ['No guarda', 'tu contraseña maestra. Si la olvidas, ni Hush puede abrir la bóveda.']],
    h2f: 'Lo que no hace',
    limits: [['Sincronizar.', 'Tu bóveda vive en un solo computador. Puedes llevarla a otro en un archivo .hush cifrado.'], ['Acompañarte en el celular.', 'Es una extensión de Chrome y nada más.'], ['Enseñarte una auditoría.', 'Nadie externo lo ha revisado. El código está abierto para quien quiera hacerlo.'], ['Recordar por ti la contraseña maestra.', 'Si la pierdes, pierdes la bóveda.'], ['Entender formularios muy raros.', 'En algunas webs tendrás que copiar y pegar.']],
    limitn: 'Si necesitas sincronizar o una app para el celular, Bitwarden tiene las dos cosas y un plan gratuito.',
    h2g: 'Tres pasos y ningún registro',
    steps: [['Descárgalo', 'y descomprime el archivo donde se vaya a quedar.'], ['Abre chrome://extensions', 'y activa el modo de desarrollador, arriba a la derecha.'], ['Pulsa «Cargar descomprimida»', 'y elige la carpeta. Hush te pedirá una contraseña maestra.']],
    stepn: 'No está en la Chrome Web Store, así que las versiones nuevas se instalan a mano. Importa desde Bitwarden, 1Password, LastPass, Dashlane, Proton Pass, KeePass, Chrome, Firefox y Safari.',
    end: 'Shh.', links: [['Código fuente', REPO], ['Otras cosas que he hecho', 'https://eyvercc.github.io/'], ['Licencia MIT', `${REPO}/blob/main/LICENSE`]],
    credits: 'Letra: Google Sans Flex (OFL). Música del video: «Dance the Night Away», de Beat Mekanik (CC BY 4.0). Los nombres de otros productos son de sus dueños, que no tienen relación con Hush.',
  },
};

const page = t => { const r = t.root, url = 'https://eyvercc.github.io/hush/'; return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title}</title><meta name="description" content="${t.desc}">
<link rel="canonical" href="${url}${t.lang === 'es' ? 'es/' : ''}"><link rel="alternate" hreflang="en" href="${url}"><link rel="alternate" hreflang="es" href="${url}es/">
<meta property="og:title" content="${t.title}"><meta property="og:description" content="${t.desc}"><meta property="og:image" content="${url}film-${t.lang}.jpg"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffb3b8" media="(prefers-color-scheme:light)"><meta name="theme-color" content="#16060f" media="(prefers-color-scheme:dark)">
<link rel="icon" href="${r}icon.png"><link rel="preload" href="${r}hush.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${r}style.css">
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<nav class="bar lens" aria-label="Hush"><a class="logo" href="${t.home}"><img src="${r}icon.png" alt="" width="30" height="30">Hush</a><span class="links">${t.nav.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('')}</span><a class="tongue" href="${t.otherHome}" hreflang="${t.other}" lang="${t.other}">${t.otherName}</a><a class="btn small" href="#get">${t.get}</a></nav>
<header class="hero" id="hero"><canvas id="stage" aria-hidden="true"></canvas><img class="still" src="${r}hush.webp" alt="" hidden>
<div class="nags" aria-hidden="true">${t.nags.map(n => `<span>${n}</span>`).join('')}</div>
<div class="say"><h1>${t.h1.map(l => `<span>${l}</span>`).join(' ')}</h1><p>${t.sub}</p><p class="acts"><a class="btn" href="${ZIP}">${t.cta}</a><a class="btn ghost" href="#film">${t.film}</a></p></div>
<label class="volume lens"><span>${t.quiet}</span><input id="vol" type="range" min="0" max="100" value="0" aria-label="${t.vol}"><span>${t.loud}</span></label></header>
<main id="main">
<section class="said"><h2>${t.h2a}</h2>
${t.said.map(([q, who, href, a, note]) => `<article><blockquote cite="${href}"><p>${q}</p><footer><a href="${href}">${who}</a></footer></blockquote><div class="calm"><p>${a}</p>${note ? `<small>${note}</small>` : ''}</div></article>`).join('\n')}
<article class="fact"><p>${t.lp[0]} <a href="${LP}">${t.lp[1]}</a></p><div class="calm"><p>${t.lp[2]}</p></div></article></section>
<section class="try" id="try"><div><h2>${t.h2b}</h2><p>${t.tryp}</p></div>
<form class="sheet" id="demo" autocomplete="off" data-saved="${t.saved}" data-undo="${t.undo}" data-undone="${t.undone}"><h3>${t.form[0]}</h3>
<label>${t.form[1]}<input id="d-mail" type="email" value="ana@example.com" autocomplete="off"></label><label>${t.form[2]}<input id="d-pw" type="password" autocomplete="off"></label><label>${t.form[3]}<input id="d-pw2" type="password" autocomplete="off"></label><button type="submit">${t.form[4]}</button>
<div class="menu lens" id="d-menu" hidden><b>Hush</b><button type="button" class="btn" id="d-gen">${t.gen}</button></div></form>
<div class="toast lens" id="d-toast" role="status" hidden></div></section>
<section class="film" id="film"><h2>${t.h2c}</h2><div class="screen" data-play="${t.play}" data-pause="${t.pause}"><video playsinline preload="none" poster="${r}film-${t.lang}.jpg" src="${r}film-${t.lang}.mp4" aria-label="${t.h2c}"></video><button type="button" class="play lens" aria-label="${t.play}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="go" d="M8 5.500v13a1 1 0 0 0 1.500.86l10.500-6.500a1 1 0 0 0 0-1.720L9.500 4.640A1 1 0 0 0 8 5.500Z"/><path class="stop" d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg></button><div class="seek lens"><input type="range" min="0" max="1000" value="0" aria-label="${t.seek}"><button type="button" class="full" aria-label="${t.full}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div></div></section>
<section class="all"><h2>${t.h2h}</h2><p>${t.allp}</p><div class="shots">${['lock', 'vault', 'gen'].map((n, i) => `<picture><source srcset="${r}${n}-d.webp" media="(prefers-color-scheme:dark)"><img src="${r}${n}-l.webp" width="760" height="1120" loading="lazy" alt="${t.alts[i]}"></picture>`).join('')}</div></section>
<section class="speed" id="speed"><h2>${t.h2d}</h2><p>${t.speedp}</p><div class="scale" aria-hidden="true"><i></i><b></b></div>
<dl>${t.ms.map(([n, d]) => `<div><dt>${n}</dt><dd>${d}</dd></div>`).join('')}</dl><small>${t.speedn}</small></section>
<section class="safe" id="safe"><div><h2>${t.h2e}</h2><pre><code>connect-src <mark>'self'</mark></code></pre><p>${t.safep} <a href="${REPO}/blob/main/extension/manifest.json">${t.safel}</a></p></div>
<dl>${t.safe.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
<section class="limits" id="limits"><h2>${t.h2f}</h2><ul>${t.limits.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul><p>${t.limitn}</p></section>
<section class="get" id="get"><h2>${t.h2g}</h2><ol>${t.steps.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ol><a class="btn" href="${ZIP}">${t.cta}</a><p>${t.stepn}</p></section>
</main>
<footer class="end"><div id="asleep"></div><p class="shh">${t.end}</p><p class="out">${t.links.map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}</p><small>${t.credits}</small></footer>
<script type="module" src="${r}page.js"></script>
</body>
</html>
`; };

fs.mkdirSync(at(out + 'es/'), { recursive: true });
fs.writeFileSync(at(out + 'index.html'), page(T.en));
fs.writeFileSync(at(out + 'es/index.html'), page(T.es));
for (const [a, b] of [['page.js'], ['style.css'], ['shader.js'], ['hush.woff2'], ['../extension/ui/glass.js', 'lens.js'], ['../extension/ui/sound.js', 'sound.js'], ['../extension/ui/silk-l.webp', 'silk-l.webp'], ['../extension/ui/silk-d.webp', 'silk-d.webp'], ['../extension/icons/128.png', 'icon.png'], ['../extension/ui/hush-font-OFL.txt', 'hush-font-OFL.txt']])
  fs.copyFileSync(at(a), at(out + (b || a)));
fs.writeFileSync(at(out + '.nojekyll'), '');
