<div align="center">
  <img src=".github/logo.svg" alt="Hush" width="96">
  <h1>Hush</h1>
  <p><strong>Sabe guardar un secreto.</strong></p>
  <p>Un gestor de contraseñas para Chrome que vive en tu computador. Sin cuenta, sin servidor y sin suscripción: Chrome mismo bloquea cualquier conexión exterior desde sus páginas y su proceso de fondo.</p>

  <p>
    <a href="https://github.com/eyvercc/hush/releases/latest"><img src="https://img.shields.io/github/v/release/eyvercc/hush?style=flat-square&color=ff4560" alt="Última versión"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Plataformas">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyvercc/hush?style=flat-square&color=333" alt="Licencia: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/hush/es/">Web</a> ·
    <a href="https://github.com/eyvercc/hush/releases/latest/download/hush.zip">Descargar</a> ·
    <a href="https://eyver.top/p/hush/">Ver el video</a> ·
    <a href="#funciones">Funciones</a> ·
    <a href="#instalación">Instalación</a> ·
    <a href="#compilar-desde-el-código">Compilar</a> ·
    <a href="https://github.com/eyvercc/hush/issues">Problemas</a>
  </p>

  <p><sub><a href="README.md">English</a> · Español · <a href="README-ZH.md">中文</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-es.webp" alt="Hush, un gestor de contraseñas para Chrome: sabe guardar un secreto" width="100%">
</p>

## Por qué Hush

Casi todos los gestores de contraseñas guardan tu bóveda en sus servidores y piden una cuenta para abrirla. Hush la guarda en un solo sitio, tu computador, así que no hay nada en lo que registrarse ni nada que renovar.

| | Hush | Bitwarden | 1Password |
| --- | --- | --- | --- |
| Precio | **Gratis, sin plan de pago** | Plan gratis y Premium de pago | De pago, con 14 días de prueba |
| Cuenta | **Ninguna** | Obligatoria | Obligatoria |
| Dónde se guarda la bóveda | **En tu computador** | En su nube o en un servidor tuyo | En su nube |
| Códigos de un solo uso (TOTP) | **Incluidos** | Con Premium | Incluidos |
| Sincronización y app de teléfono | No | **Sí** | **Sí** |
| Auditoría de seguridad externa | No | **Sí** | **Sí** |

<sub>Comprobado el 28 de diciembre de 2026: [planes](https://bitwarden.com/help/password-manager-plans/) y [auditorías](https://bitwarden.com/help/is-bitwarden-audited/) de Bitwarden, [precios](https://1password.com/pricing/password-manager) y [evaluaciones](https://support.1password.com/security-assessments/) de 1Password. Si necesitas sincronizar o una app de teléfono, Bitwarden tiene las dos cosas y un plan gratis.</sub>

| Qué hace | Tiempo |
| --- | --- |
| Rellenar un formulario que aparece tarde | **18 ms** |
| Guardar una cuenta | **20 ms** |
| Abrir con 1.000 cuentas | **87 ms** |
| Desbloquear, lento a propósito para frenar a quien adivine | 233 ms |

<sub>Medido en Chrome, en un portátil con un Core i5 de 1 GHz y cuentas inventadas.</sub>

## Contenido

- [Por qué Hush](#por-qué-hush)
- [Funciones](#funciones)
- [Capturas](#capturas)
- [Instalación](#instalación)
- [Uso](#uso)
- [Seguridad](#seguridad)
- [Compilar desde el código](#compilar-desde-el-código)
- [Notas](#notas)
- [Contribuir](#contribuir)
- [Licencia](#licencia)
- [Agradecimientos](#agradecimientos)
- [Historial de estrellas](#historial-de-estrellas)

## Funciones

**Rellenar**
- **Autorrelleno:** rellena al abrir la página, también en formularios de dos pasos, desde el menú del campo, el clic derecho o `Ctrl+Shift+L`. Elige primero la cuenta de tu primer usuario por defecto.
- **Mientras escribes:** completa el usuario o el correo y pone su contraseña. Con tarjetas e identidades, `Tab` rellena la primera sugerencia.
- **Tus datos:** con una identidad guardada, los formularios que piden nombre, dirección, teléfono y demás se rellenan solos. El número de documento y las tarjetas esperan a tu clic.
- **Buscador rápido:** `Ctrl+Shift+Y`, unas letras y `Enter`. Abre la web y rellena la cuenta.
- **Passkeys en incógnito:** entra solo con la passkey de tu usuario por defecto en las webs que la piden al cargar, una vez por web. Activa antes «Permitir en modo Incógnito» en `chrome://extensions`. Si no hay passkey, rellena esa cuenta.

**Registrarse**
- **En un clic:** en cualquier campo de contraseña, la lista termina con **Generar y guardar contraseña**. Rellena contraseña y confirmación, completa el usuario si está vacío, guarda y ofrece **Deshacer**.
- **El siguiente de la lista:** en un registro escribe tus datos y el primero de tus usuarios predeterminados que no tenga cuenta en esa web. Si el primero ya la tiene, usa el segundo, y así en orden. Los inicios de sesión siguen igual.
- **Sugerencias:** en un registro sin cuentas guardadas, propone tu usuario y una contraseña, y guarda al enviar. Se activa o desactiva en Ajustes.
- **Generador:** contraseñas, frases y usuarios. Señala claves débiles, repetidas y webs `http`.

**La bóveda**
- **Desde el popup:** filtra por tipo o por favoritos, copia el número, la fecha o el CVC de una tarjeta en un clic, y crea, edita o elimina sin abrir la bóveda.
- **Más que contraseñas:** guarda y usa passkeys, códigos TOTP, tarjetas, identidades, notas y claves SSH.
- **Desbloqueo:** con PIN, o con huella o rostro donde Chrome lo permite (Windows Hello, Touch ID). Tras cerrar Chrome, el PIN pide antes la contraseña maestra una vez.
- **Mudanza:** lee JSON de Bitwarden (normal o con contraseña) y CSV, además de Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane y Proton Pass.
- **Iconos de las webs:** se leen de los que Chrome ya guarda de las webs que visitas. No descarga nada; si Chrome no lo tiene, queda la inicial.

**Aspecto**
- **Mira a otro lado:** Hush cierra los ojos mientras escribes tu contraseña maestra.
- **Liquid Glass:** en claro y oscuro, y se vuelve opaco si tu sistema pide menos transparencia.
- **Movimiento y sonido:** los avisos y los cambios tienen animación y sonido. Los sonidos se apagan en Ajustes, y las animaciones respetan «reducir movimiento».

## Capturas

<p align="center">
  <a href="https://eyver.top/p/hush/"><img src="docs/film-es.jpg" alt="Ver el video" width="100%"></a>
  <br><sub><a href="https://eyver.top/p/hush/">▶ Ver el video</a></sub>
</p>

<p align="center">
  <img src=".github/signup-es.webp" alt="Registro en un clic: Hush genera y guarda la contraseña" width="100%">
</p>

<p align="center">
  <img src=".github/unlock-es.webp" alt="Hush cierra los ojos mientras se escribe la contraseña maestra" width="100%">
</p>

<p align="center">
  <img src="docs/vault-l.webp" width="380" alt="La bóveda, con su buscador rápido">
</p>

## Instalación

Hush no está en la Chrome Web Store, así que las versiones nuevas se instalan a mano.

<details open>
<summary><b>Chrome, Edge, Brave y Chromium</b></summary>

1. Descarga [**hush.zip**](https://github.com/eyvercc/hush/releases/latest/download/hush.zip), siempre la última versión, y descomprímelo en una carpeta que vayas a conservar. O clona el repositorio.
2. Abre `chrome://extensions`, activa el modo de desarrollador, pulsa **Cargar descomprimida** y elige la carpeta (`extension/` si clonaste).
3. Crea una contraseña maestra. No se puede recuperar.
4. En Ajustes, escribe tu **usuario por defecto** (`defaultUsers`). Viene vacío.

</details>

<details>
<summary><b>Leer un archivo de tu disco</b> (opcional, Linux y macOS)</summary>

Para usar un archivo como **ruta de origen**, clona el repositorio, ejecuta `./install.sh` (necesita [Rust](https://rustup.rs/)) y pon la ruta en Ajustes.

| Archivo | Comportamiento |
| --- | --- |
| `.json` (Bitwarden) | Siempre la copia actual de tu bóveda: Hush escribe en él cada cambio y lee lo que cambies tú. Es texto plano: quien acceda al archivo puede leerlo. |
| `.csv`, `.json` cifrado | Se vuelve a leer cuando cambia. Hush nunca escribe en él. |
| `.hush` | Bóveda cifrada, de lectura y escritura. Recomendada. |

</details>

Todas las versiones, con las novedades de cada una, están en [Releases](https://github.com/eyvercc/hush/releases). Para comprobar una descarga, compárala con `SHA256SUMS.txt`: `sha256sum --check --ignore-missing SHA256SUMS.txt`.

Para actualizar, cambia los archivos de la carpeta por los del ZIP nuevo y pulsa recargar en `chrome://extensions`. Lo que tengas guardado se queda.

## Uso

| Para… | Haz esto |
| --- | --- |
| **Rellenar una cuenta** | Abre la página. Si no se rellena, haz clic en el campo o pulsa `Ctrl+Shift+L`. |
| **Buscar una cuenta** | `Ctrl+Shift+Y`, unas letras y `Enter`. |
| **Crear una cuenta** | Haz clic en el campo de contraseña y elige **Generar y guardar contraseña**. |
| **Rellenar una tarjeta o una identidad** | Empieza a escribir y pulsa `Tab`. |
| **Copiar el número, la fecha o el CVC** | Abre Hush, elige **Tarjetas** y pulsa el botón de la tarjeta. |
| **Traer tus contraseñas** | Expórtalas desde tu gestor actual e importa el archivo en Hush. Después borra ese archivo: es texto plano. |
| **Llevar la bóveda a otro computador** | Llévala en un archivo `.hush` cifrado. |

## Seguridad

La bóveda se cifra con AES-256-GCM. La clave sale de la contraseña maestra con Argon2id (64 MiB, 3 pasadas) en Rust/WebAssembly. Las páginas solo reciben la credencial que se rellena, y solo si coincide el origen que indica el navegador.

El [manifiesto](extension/manifest.json) lleva `connect-src 'self'`, la línea con la que Chrome bloquea las conexiones de Hush a cualquier dirección exterior.

## Compilar desde el código

La extensión funciona tal como está en `extension/`. Solo se compilan sus partes en Rust: el cifrado (WebAssembly) y el programa que lee archivos locales. Necesitas [Rust](https://rustup.rs/).

```sh
git clone https://github.com/eyvercc/hush.git
cd hush
rustup target add wasm32-unknown-unknown
./install.sh
```

Las pruebas solo necesitan Node.js:

```sh
node --test test/*.mjs
```

## Notas

- No sincroniza entre equipos ni tiene app de teléfono.
- No tiene auditoría de seguridad externa. El código es abierto, así que cualquiera puede revisarlo.
- Si pierdes la contraseña maestra, pierdes la bóveda.
- Los ajustes están en español. El menú del campo, en español e inglés.
- En webs con formularios poco comunes puede fallar.

## Contribuir

¿Encontraste un fallo o una web donde Hush no rellena? [Abre un issue](https://github.com/eyvercc/hush/issues) con la dirección de la página, nunca con tus datos. Los pull requests son bienvenidos. Cómo hacerlo está en [Contributing](CONTRIBUTING.md) (en inglés). Para avisar de una vulnerabilidad, sigue la [política de seguridad](SECURITY.md): en privado, nunca en un issue.

## Licencia

Hush tiene licencia [MIT](LICENSE).

## Agradecimientos

- La [Public Suffix List](https://publicsuffix.org) (MPL-2.0), para saber a qué web pertenece cada cuenta.
- Google Sans Flex, con licencia [OFL](extension/ui/hush-font-OFL.txt).
- Música del video: [«Dance the Night Away»](https://freemusicarchive.org/music/beat-mekanik/single/dance-the-night-away/), de Beat Mekanik, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recortada y mezclada con efectos.
- Los nombres de los productos son de sus dueños, que no tienen relación con Hush.

## Historial de estrellas

<a href="https://www.star-history.com/?repos=eyvercc%2Fhush&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyvercc/hush&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyvercc/hush&type=date&legend=bottom-right" />
   <img alt="Historial de estrellas" src="https://api.star-history.com/chart?repos=eyvercc/hush&type=date&legend=bottom-right" />
 </picture>
</a>
