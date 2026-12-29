<div align="center">
  <img src=".github/logo.svg" alt="Hush" width="96">
  <h1>Hush</h1>
  <p><strong>It can keep a secret.</strong></p>
  <p>A password manager for Chrome that lives on your computer. No account, no server, no subscription: Chrome itself blocks every outside connection from its pages and background process.</p>

  <p>
    <a href="https://github.com/eyvercc/hush/releases/latest"><img src="https://img.shields.io/github/v/release/eyvercc/hush?style=flat-square&color=ff4560" alt="Latest release"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Platforms">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyvercc/hush?style=flat-square&color=333" alt="License: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/hush/">Website</a> ·
    <a href="https://github.com/eyvercc/hush/releases/latest/download/hush.zip">Download</a> ·
    <a href="https://eyver.top/p/hush/">Watch the film</a> ·
    <a href="#features">Features</a> ·
    <a href="#installation">Installation</a> ·
    <a href="#building-from-source">Building from source</a> ·
    <a href="https://github.com/eyvercc/hush/issues">Issues</a>
  </p>

  <p><sub>English · <a href="README-ES.md">Español</a> · <a href="README-ZH.md">中文</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Hush, a password manager for Chrome: it can keep a secret" width="100%">
</p>

## Why Hush

Most password managers keep your vault on their servers and need an account to open it. Hush keeps it in one place, your computer, so there is nothing to sign up for and nothing to renew.

| | Hush | Bitwarden | 1Password |
| --- | --- | --- | --- |
| Price | **Free, no paid plan** | Free plan and paid Premium | Paid, with a 14-day trial |
| Account | **None** | Required | Required |
| Where the vault is kept | **Your computer** | Its cloud, or a server you host | Its cloud |
| One-time codes (TOTP) | **Included** | With Premium | Included |
| Sync and phone app | No | **Yes** | **Yes** |
| Outside security audit | No | **Yes** | **Yes** |

<sub>Checked on 28 December 2026: Bitwarden [plans](https://bitwarden.com/help/password-manager-plans/) and [audits](https://bitwarden.com/help/is-bitwarden-audited/), 1Password [prices](https://1password.com/pricing/password-manager) and [assessments](https://support.1password.com/security-assessments/). If you need sync or a phone app, Bitwarden has both and a free plan.</sub>

| What it does | Time |
| --- | --- |
| Fill a form that shows up late | **18 ms** |
| Save a login | **20 ms** |
| Open with 1,000 logins | **87 ms** |
| Unlock, slow on purpose to slow down guessing | 233 ms |

<sub>Measured in Chrome on a laptop with a 1 GHz Core i5, with made-up logins.</sub>

## Table of contents

- [Why Hush](#why-hush)
- [Features](#features)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Usage](#usage)
- [Security](#security)
- [Building from source](#building-from-source)
- [Notes](#notes)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Star History](#star-history)

## Features

**Filling in**
- **Autofill:** fills logins on page load, in two-step forms too, from the in-page menu, the right-click menu or `Ctrl+Shift+L`. It picks the account of your first default user.
- **As you type:** completes the username or email and adds its password. For cards and identities, `Tab` fills the first suggestion.
- **Your details:** with one identity saved, forms that ask for your name, address, phone and the like fill in by themselves. The document number, and any card, waits for your click.
- **Quick finder:** `Ctrl+Shift+Y`, a few letters and `Enter`. It opens the site and fills the account.
- **Passkeys in incognito:** signs in with your default user's passkey on sites that ask for one as they load, once per site. First turn on "Allow in Incognito" in `chrome://extensions`. With no passkey, it fills that account.

**Signing up**
- **One click:** on any password field, the list ends with **Generate and save password**. It fills password and confirmation, adds the username if empty, saves and offers **Undo**.
- **The next user in line:** on a sign-up form it writes your details and the first of your default users with no account on that site. If the first already has one, it takes the second, and so on. Login forms stay as they are.
- **Suggestions:** on a sign-up form with no saved accounts, it suggests your user and a password, and saves on submit. It can be turned off in Settings.
- **Generator:** passwords, passphrases and usernames. Reports weak, reused and `http` logins.

**The vault**
- **From the popup:** filter by type or favourites, copy a card's number, date or CVC in one click, and create, edit or delete without opening the vault.
- **More than passwords:** stores and uses passkeys, TOTP codes, cards, identities, notes and SSH keys.
- **Unlocking:** with a PIN, or with fingerprint or face where Chrome allows it (Windows Hello, Touch ID). After Chrome closes, the PIN needs the master password once first.
- **Moving in:** reads Bitwarden JSON (plain or password-protected) and CSV, plus Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane and Proton Pass.
- **Site icons:** read from Chrome's own store of the sites you have visited. Nothing is downloaded; a site with no icon there keeps its letter.

**Looks**
- **It looks away:** Hush closes its eyes while you type your master password.
- **Liquid Glass:** in light and dark, and it goes solid if your system asks for less transparency.
- **Motion and sound:** notices and changes are animated and have sound. Sounds can be turned off in Settings; animations follow “reduce motion”.

## Screenshots

<p align="center">
  <a href="https://eyver.top/p/hush/"><img src="docs/film-en.jpg" alt="Watch the film" width="100%"></a>
  <br><sub><a href="https://eyver.top/p/hush/">▶ Watch the film</a></sub>
</p>

<p align="center">
  <img src=".github/signup-en.webp" alt="One-click sign-up: Hush generates and saves the password" width="100%">
</p>

<p align="center">
  <img src=".github/unlock-en.webp" alt="Hush closes its eyes while the master password is typed" width="100%">
</p>

<p align="center">
  <img src="docs/vault-l.webp" width="380" alt="The vault, with its quick finder">
</p>

## Installation

Hush is not in the Chrome Web Store, so new versions are installed by hand.

<details open>
<summary><b>Chrome, Edge, Brave and Chromium</b></summary>

1. Download [**hush.zip**](https://github.com/eyvercc/hush/releases/latest/download/hush.zip), always the latest version, and unzip it in a folder you will keep. Or clone the repository.
2. Open `chrome://extensions`, turn on Developer mode, choose **Load unpacked** and pick the folder (`extension/` if you cloned).
3. Create a master password. It cannot be recovered.
4. In Settings, enter your **default user** (`defaultUsers`). It ships empty.

</details>

<details>
<summary><b>Reading a file from your disk</b> (optional, Linux and macOS)</summary>

To use a file as **source path**, clone the repository, run `./install.sh` (it needs [Rust](https://rustup.rs/)) and set the path in Settings.

| File | Behaviour |
| --- | --- |
| `.json` (Bitwarden) | Always the current copy of your vault: Hush writes every change to it and reads what you change in it. It is plain text: anyone with access to the file can read it. |
| `.csv`, encrypted `.json` | Read again when it changes. Hush never writes to it. |
| `.hush` | Encrypted vault, read and written. Recommended. |

</details>

All the versions, with what is new in each one, are in [Releases](https://github.com/eyvercc/hush/releases). To check a download, compare it with `SHA256SUMS.txt`: `sha256sum --check --ignore-missing SHA256SUMS.txt`.

To update, replace the files in the folder with the ones of the new ZIP and press reload in `chrome://extensions`. What you have saved stays.

## Usage

| To… | Do this |
| --- | --- |
| **Fill a login** | Open the page. If it does not fill, click the field or press `Ctrl+Shift+L`. |
| **Find an account** | `Ctrl+Shift+Y`, a few letters and `Enter`. |
| **Create an account** | Click the password field and choose **Generate and save password**. |
| **Fill a card or an identity** | Start typing and press `Tab`. |
| **Copy a card's number, date or CVC** | Open Hush, choose **Tarjetas** and press the button on the card. |
| **Bring your passwords** | Export them from your current manager and import the file in Hush. Then delete that file: it is plain text. |
| **Carry the vault to another computer** | Take it in an encrypted `.hush` file. |

## Security

The vault is encrypted with AES-256-GCM. Its key comes from the master password through Argon2id (64 MiB, 3 passes) in Rust/WebAssembly. Pages only receive the one credential being filled, and only when the browser-reported origin matches.

The [manifest](extension/manifest.json) carries `connect-src 'self'`, the line that makes Chrome block connections from Hush to any outside address.

## Building from source

The extension runs as it is in `extension/`. Only its Rust parts are compiled: the encryption (WebAssembly) and the program that reads local files. You need the [Rust toolchain](https://rustup.rs/).

```sh
git clone https://github.com/eyvercc/hush.git
cd hush
rustup target add wasm32-unknown-unknown
./install.sh
```

The tests need Node.js and nothing else:

```sh
node --test test/*.mjs
```

## Notes

- No sync between computers, and no phone app.
- No external security audit. The code is open, so anyone can review it.
- If you lose the master password, the vault is gone.
- Settings are in Spanish. The field menu is in Spanish and English.
- Sites with unusual forms may fail.

## Contributing

Found a bug, or a site where Hush does not fill? [Open an issue](https://github.com/eyvercc/hush/issues) with the address of the page, never with your data. Pull requests are welcome. How to do it is in [Contributing](CONTRIBUTING.md). To report a vulnerability, follow the [security policy](SECURITY.md): in private, never in an issue.

## License

Hush is licensed under [MIT](LICENSE).

## Acknowledgements

- The [Public Suffix List](https://publicsuffix.org) (MPL-2.0), to know which site each login belongs to.
- Google Sans Flex, under the [OFL](extension/ui/hush-font-OFL.txt).
- Film music: [“Dance the Night Away”](https://freemusicarchive.org/music/beat-mekanik/single/dance-the-night-away/) by Beat Mekanik, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), shortened and mixed with sound effects.
- Product names belong to their owners, who have nothing to do with Hush.

## Star History

<a href="https://www.star-history.com/?repos=eyvercc%2Fhush&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyvercc/hush&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyvercc/hush&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyvercc/hush&type=date&legend=bottom-right" />
 </picture>
</a>
