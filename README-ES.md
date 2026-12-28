# Hush

![Hush](.github/banner-es.webp)

**Sabe guardar un secreto.** · [Página de Hush](https://eyvercc.github.io/hush/es/) · [English](README.md) · [中文](README-ZH.md)

Un gestor de contraseñas para Chrome que vive en tu computador. Sin cuenta, sin servidor y sin suscripción. Chrome mismo bloquea cualquier conexión exterior desde sus páginas y su proceso de fondo.

[![Ver el video, con sonido](docs/film-es.jpg)](https://eyvercc.github.io/hush/es/#film)

[Ver el video, con sonido](https://eyvercc.github.io/hush/es/#film)

## Instalar

1. Descarga el ZIP de la [última Release](https://github.com/eyvercc/hush/releases/latest) y descomprímelo. O clona el repositorio.
2. Abre `chrome://extensions`, activa el modo de desarrollador, pulsa **Cargar descomprimida** y elige la carpeta (`extension/` si clonaste).
3. Crea una contraseña maestra. No se puede recuperar.
4. En Ajustes, escribe tu **usuario por defecto** (`defaultUsers`). Viene vacío.
5. Opcional, para leer un archivo como **ruta de origen**: clona, ejecuta `./install.sh` y pon la ruta en Ajustes.

## Registro en un clic

![Registro en un clic](.github/signup-es.webp)

- En cualquier campo de contraseña, la lista termina con **Generar y guardar contraseña**.
- Rellena contraseña y confirmación, completa el usuario si está vacío, guarda y ofrece **Deshacer**.
- En un registro sin cuentas guardadas, propone tu usuario y una contraseña, y guarda al enviar.
- Se activa o desactiva en Ajustes.
- Los avisos y los cambios tienen animación y sonido. Los sonidos se apagan en Ajustes, y las animaciones respetan «reducir movimiento».

## Autorrelleno

- Rellena al abrir la página, también en dos pasos, desde el menú del campo, el clic derecho o `Ctrl+Shift+L`.
- Elige primero la cuenta de tu primer usuario por defecto.

## Buscador rápido

<img src="docs/vault-l.webp" width="380" alt="Buscador rápido">

`Ctrl+Shift+Y`, unas letras y `Enter`. Abre la web y rellena la cuenta.

## Mira a otro lado

![Desbloquear Hush](.github/unlock-es.webp)

Hush cierra los ojos mientras escribes tu contraseña maestra. La interfaz es Liquid Glass, en claro y oscuro, y se vuelve opaca si tu sistema pide menos transparencia.

## Qué hace

- Rellena al abrir la página, también en formularios de dos pasos, desde el menú del campo, el clic derecho o `Ctrl+Shift+L`.
- Mientras escribes, completa el usuario o el correo y pone su contraseña. Con tarjetas e identidades, `Tab` rellena la primera sugerencia.
- En incógnito, entra solo con la passkey de tu usuario por defecto en las webs que la piden al cargar, una vez por web. Activa antes «Permitir en modo Incógnito» en `chrome://extensions`. Si no hay passkey, rellena esa cuenta.
- Se desbloquea con PIN, o con huella o rostro donde Chrome lo permite (Windows Hello, Touch ID). Tras cerrar Chrome, el PIN pide antes la contraseña maestra una vez.
- Guarda y usa passkeys, códigos TOTP, tarjetas, identidades, notas y claves SSH.
- Lee JSON de Bitwarden (normal o con contraseña) y CSV, además de Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane y Proton Pass.
- Muestra el icono de cada web, leído de los que Chrome ya guarda de las webs que visitas. No descarga nada; si Chrome no lo tiene, queda la inicial.
- Genera contraseñas, frases y usuarios. Señala claves débiles, repetidas y webs `http`.

## Ruta de origen

| Archivo | Comportamiento |
|---|---|
| `.json`, `.csv` | Se vuelve a leer cuando cambia. Hush nunca escribe en él. Es texto plano: quien acceda al archivo puede leerlo. |
| `.hush` | Bóveda cifrada, de lectura y escritura. Recomendada. |

## Seguridad

La bóveda se cifra con AES-256-GCM. La clave sale de la contraseña maestra con Argon2id (64 MiB, 3 pasadas) en Rust/WebAssembly. Las páginas solo reciben la credencial que se rellena, y solo si coincide el origen que indica el navegador.

## Límites

- No sincroniza entre equipos.
- No tiene auditoría de seguridad externa.
- Los ajustes están en español. El menú del campo, en español e inglés.
- En webs con formularios poco comunes puede fallar.

## Licencia

[MIT](LICENSE). Incluye la Public Suffix List (MPL-2.0, publicsuffix.org) y Google Sans Flex (OFL, `extension/ui/hush-font-OFL.txt`). Música del video: [«Dance the Night Away»](https://freemusicarchive.org/music/beat-mekanik/single/dance-the-night-away/), de Beat Mekanik, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recortada y mezclada con efectos.
