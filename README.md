# Hush

![Hush](.github/banner-en.webp)

**It can keep a secret.** · [Hush page](https://eyvercc.github.io/hush/) · [Español](README-ES.md) · [中文](README-ZH.md)

A password manager for Chrome that lives on your computer. No account, no server, no subscription. Chrome itself blocks every outside connection from its pages and background process.

[![Watch the film, with sound](docs/film-en.jpg)](https://eyvercc.github.io/hush/#film)

[Watch the film, with sound](https://eyvercc.github.io/hush/#film)

## Install

1. Download the ZIP from the [latest Release](https://github.com/eyvercc/hush/releases/latest) and unzip it. Or clone the repository.
2. Open `chrome://extensions`, turn on Developer mode, choose **Load unpacked** and pick the folder (`extension/` if you cloned).
3. Create a master password. It cannot be recovered.
4. In Settings, enter your **default user** (`defaultUsers`). It ships empty.
5. Optional, to read a file as **source path**: clone, run `./install.sh` and set the path in Settings.

## One-click sign-up

![One-click sign-up](.github/signup-en.webp)

- On any password field, the list ends with **Generate and save password**.
- It fills password and confirmation, adds the username if empty, saves and offers **Undo**.
- On a sign-up form with no saved accounts, it suggests your user and a password, and saves on submit.
- It can be turned off in Settings.
- Notices and changes are animated and have sound. Sounds can be turned off in Settings; animations follow “reduce motion”.

## Autofill

- Fills on page load, in two-step forms too, from the field menu, the right-click menu or `Ctrl+Shift+L`.
- Picks the account of your first default user.

## Quick finder

<img src="docs/vault-l.webp" width="380" alt="Quick finder">

`Ctrl+Shift+Y`, a few letters and `Enter`. It opens the site and fills the account.

## It looks away

![Unlocking Hush](.github/unlock-en.webp)

Hush closes its eyes while you type your master password. The interface is Liquid Glass, in light and dark, and it goes solid if your system asks for less transparency.

## What it does

- Fills logins on page load, in two-step forms too, from the in-page menu, the right-click menu or `Ctrl+Shift+L`.
- Completes the username or email as you type and adds its password. For cards and identities, `Tab` fills the first suggestion.
- In incognito, signs in with your default user's passkey on sites that ask for one as they load, once per site. First turn on "Allow in Incognito" in `chrome://extensions`. With no passkey, it fills that account.
- Unlocks with a PIN, or with fingerprint or face where Chrome allows it (Windows Hello, Touch ID). After Chrome closes, the PIN needs the master password once first.
- Stores and uses passkeys, TOTP codes, cards, identities, notes and SSH keys.
- Reads Bitwarden JSON (plain or password-protected) and CSV, plus Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane and Proton Pass.
- Shows each site’s icon, read from Chrome’s own store of the sites you have visited. Nothing is downloaded; a site with no icon there keeps its letter.
- Generates passwords, passphrases and usernames. Reports weak, reused and `http` logins.

## Source path

| File | Behaviour |
|---|---|
| `.json`, `.csv` | Read again when it changes. Hush never writes to it. It is plain text: anyone with access to the file can read it. |
| `.hush` | Encrypted vault, read and written. Recommended. |

## Security

The vault is encrypted with AES-256-GCM. Its key comes from the master password through Argon2id (64 MiB, 3 passes) in Rust/WebAssembly. Pages only receive the one credential being filled, and only when the browser-reported origin matches.

## Limits

- No sync between computers.
- No external security audit.
- Settings are in Spanish. The field menu is in Spanish and English.
- Sites with unusual forms may fail.

## License

[MIT](LICENSE). It includes the Public Suffix List (MPL-2.0, publicsuffix.org) and Google Sans Flex (OFL, `extension/ui/hush-font-OFL.txt`). Film music: [“Dance the Night Away”](https://freemusicarchive.org/music/beat-mekanik/single/dance-the-night-away/) by Beat Mekanik, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), shortened and mixed with sound effects.
