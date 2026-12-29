# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| [Latest release](https://github.com/eyvercc/hush/releases/latest) | Yes |
| Anything older | No |

Hush is installed by hand, so it does not update itself: get the [latest release](https://github.com/eyvercc/hush/releases/latest) before you report.

## Reporting a Vulnerability

Please don't report security vulnerabilities through public GitHub issues or pull requests.

Instead, report them through GitHub's [private vulnerability reporting](https://github.com/eyvercc/hush/security/advisories/new). You can find out more about the process [here](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability).

Say which version you used, the steps to repeat it and what someone could get from it. Use a made-up vault: never send your own, or anyone's real passwords.

You should get a reply within 7 days. If the vulnerability is accepted, a fix will be released and a security advisory published, crediting you unless you ask not to be. If it's declined, you'll be told why.

Please don't disclose the vulnerability publicly until a fix has been released.

## What counts

- A web page or a frame that gets a login, a card, a code or a passkey that is not for it, or without the click it needs.
- A way to open the vault, or to learn something of what is inside, without the master password.
- A way around the PIN, its limit of 5 tries or the lock.
- Any connection from Hush to an outside address.
- The program that reads local files (`hush-host`) touching a file that is not `.json`, `.csv` or `.hush`, or answering another extension.
- Code that runs in Hush because of what a page, an imported file or a vault carries.

## What doesn't

- A computer that is already under someone else's control, or an unlocked vault in front of another person.
- A `.json` or `.csv` source file that someone reads from your disk. It is plain text, and a Bitwarden `.json` source always holds your current vault, as the README says: use a `.hush` file.
- A weak master password. Argon2id slows guessing down; it does not make it impossible.
- A form that does not fill, or fills badly on its own site. That is a [normal bug](https://github.com/eyvercc/hush/issues/new).

Hush has not had an outside security audit. The [Security](README.md#security) section of the README says how the vault is encrypted.
