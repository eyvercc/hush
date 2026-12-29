# Hush build contract

Chrome MV3, plain ES modules, no build, no npm, no network. UI text in Spanish. Root `.`. Only write your own files. `extension/lib/core.wasm`, `rust/`, `install.sh` belong to the lead.

## 0. Owners and files (paths under extension/)
- A1: manifest.json, bg/worker.js, lib/vault.js, lib/match.js, lib/psl.js, lib/passkey.js, lib/source.js
- A2: lib/crypto.js, lib/totp.js, lib/generate.js, lib/import.js, lib/export.js, /test/*.mjs
- B: content/detect.js, content/autofill.js, content/menu.js, content/passkey-bridge.js, content/passkey-page.js (classic scripts, no import)
- C: popup/{popup.html,popup.js,popup.css}, options/{options.html,options.js,options.css}, ui/{base.css,ui.js}, icons/{16,32,48,128}.png

lib/* except source.js and passkey.js are DOM- and chrome-free (run in Node 20+ for tests). No inline scripts or handlers in HTML. Never innerHTML with vault data.

## 1. Data
Item = Bitwarden export item: `{id,organizationId:null,folderId,type,reprompt:0|1,name,notes,favorite,fields:[{name,value,type:0text|1hidden|2bool|3linked,linkedId}],login?:{uris:[{uri,match:null|0..5}],username,password,totp,fido2Credentials:[],passwordRevisionDate},secureNote?:{type:0},card?:{cardholderName,brand,number,expMonth,expYear,code},identity?:{title,firstName,middleName,lastName,address1,address2,address3,city,state,postalCode,country,company,email,phone,ssn,username,passportNumber,licenseNumber},sshKey?:{privateKey,publicKey,keyFingerprint},collectionIds:null,passwordHistory:[{lastUsedDate,password}],creationDate,revisionDate,deletedDate:null,archivedDate:null}`. type 1 login,2 note,3 card,4 identity,5 sshKey. Dates ISO strings. Unknown keys are preserved untouched.
Vault = `{folders:[{id,name}],items:[Item]}`.
fido2Credential (all strings): `{credentialId,keyType:"public-key",keyAlgorithm:"ECDSA",keyCurve:"P-256",keyValue,rpId,userHandle,userName,counter,rpName,userDisplayName,discoverable:"true"|"false",creationDate}`. keyValue = base64url PKCS8; userHandle base64url; credentialId = UUID string (=16 raw bytes) or "b64."+base64url.

## 2. Exports (exact)
crypto.js (A2)
```
b64(u8):string  unb64(str):Uint8Array  b64url(u8):string  unb64url(str):Uint8Array   // unb64 accepts both alphabets
async argon2id(pwU8,saltU8,{memKiB,iters,lanes,len}):Uint8Array  // fetches core.wasm via new URL('./core.wasm',import.meta.url); Node: fs fallback
async deriveKey(password, saltU8, kdf={memKiB:65536,iters:3,lanes:4}):Uint8Array(32)
async encryptJSON(key32U8, obj):{iv,ct}   // b64, AES-256-GCM
async decryptJSON(key32U8, {iv,ct}):obj   // throws Error('bad_password')
makeEnvelope(kdf,saltU8,{iv,ct}):{hush:1,kdf:{alg:'argon2id',memKiB,iters,lanes,salt},iv,ct}
```
core.wasm ABI: exports memory, alloc(len)->ptr, dealloc(ptr,len), argon2id(pwPtr,pwLen,saltPtr,saltLen,memKiB,iters,lanes,outPtr,outLen)->0 ok. Re-create memory views after each alloc/call (memory grows). No WASM imports.
totp.js (A2): `async totp(secretOrUri, nowMs=Date.now()):{code,period,remaining}|null` (base32, otpauth:// with SHA1/256/512/digits/period, steam:// = 5 chars from "23456789BCDFGHJKMNPQRTVWXY")
generate.js (A2)
```
generate(opts):string
 {type:'password',length:20,upper:true,lower:true,digits:true,symbols:true,avoidAmbiguous:true,minDigits:1,minSymbols:1}
 {type:'passphrase',words:4,separator:'-',capitalize:true,number:true}   // bundled list >=1000 words
 {type:'username',style:'word'|'random'|'plus'|'catchall',email:'',domain:''}
strength(pw):0..4
```
crypto.getRandomValues with rejection sampling only.
import.js (A2): `async parseImport(text, {password, filename}={}):{folders,items,format}`. Throws Error('need_password'|'bad_password'|'unknown_format'|'account_restricted'). Formats: Bitwarden json, password-protected json (`{encrypted:true,passwordProtected:true,salt,kdfType:0 PBKDF2|1 Argon2id,kdfIterations,kdfMemory(MiB),kdfParallelism,encKeyValidation_DO_NOT_EDIT,data}`; EncStrings "2.iv|ct|mac"; master = PBKDF2-SHA256(pw, utf8(salt string)) or argon2id(pw, sha256(salt string), mem*1024); HKDF-Expand only (info "enc" and "mac") -> AES-256-CBC + HMAC-SHA256(iv||ct)). `encrypted:true` without passwordProtected => account_restricted. CSV/JSON by header: Bitwarden, Chrome/Edge/Brave (name,url,username,password,note), Firefox, Safari, 1Password, LastPass, KeePass, Dashlane, Proton Pass. RFC4180 parser (multiline quotes, BOM). Missing id/dates get crypto.randomUUID()/now; dates from source preserved.
export.js (A2): `async exportVault(vault, format:'json'|'encrypted_json'|'csv', password?):{filename,mime,text}`. json = `{encrypted:false,folders,items}` lossless; encrypted_json = Bitwarden password-protected, PBKDF2 600000, must round-trip through parseImport.
vault.js (A1)
```
emptyVault():Vault
upsertItem(vault,item):Item        // fills id/dates, bumps revisionDate, pushes old password to passwordHistory (max 5)
removeItem(vault,id,permanent):void   // trash sets deletedDate; restoreItem(vault,id)
mergeImport(vault,parsed):{added,updated}  // match by id, else (host+username lowercased) for logins; else (type+name); newer revisionDate wins; never deletes; keeps local passkeys; remaps folders by name
summarize(item):Summary
report(vault):{weak:[id],reused:[[id,id]],http:[id]}
```
match.js (A1): `matchesUri(uriEntry,pageUrl,defaultMatch=0):bool`, `matchLogins(items,pageUrl,settings):Item[]` (excludes deleted/archived; sorted: defaultUsers prefix rank, then lastUsed desc, then name), `pickDefault(matches,settings,lastUsed):Item|null`: (1) first item of the earliest prefix in settings.defaultUsers that case-insensitively starts login.username (identity email counts as username); (2) else if exactly one match, it; (3) else most recently used among matches; (4) else null (do not guess).
psl.js (A1): `registrableDomain(host):string` bundled suffix subset (all common multi-level: com.co, co.uk, com.ar, github.io, vercel.app, pages.dev, etc.); IPs/localhost return host.
passkey.js (A1): `validRpId(rpId,origin):bool`, `async createCredential({options,origin}):{fido2Credential,response}`, `async getAssertion({fido2Credential,options,origin}):response`. ES256, DER signature, attestation "none" (CBOR), authData flags UP|UV|BE|BS (|AT on create), signCount 0, AAGUID zeros, clientDataJSON built in worker.
source.js (A1): `native(msg):Promise` (chrome.runtime.sendNativeMessage('top.eyver.hush',msg), throws on ok:false), `stat(path)`, `readFile(path):string` (chunks len 524288 until eof; decode after concatenating bytes), `writeFile(path,string)`. Host ops: ping->{ok,version}; stat{path}->{ok,size,mtime,path}; read{path,offset,len}->{ok,data b64,eof}; write{path,data b64}->{ok,mtime} (atomic 0600). Only .json .csv .hush; host expands ~. Write messages to host are limited by Chrome to 64 MiB, so a single write is fine.

## 3. Settings, storage
settings defaults:
```
{sourcePath:'', defaultUsers:[], quickSignup:true, autofillOnLoad:true, inlineMenu:true, savePrompt:true, passkeys:true,
 defaultMatch:0, lockMinutes:15 /*0=never*/, lockOnIdle:true, lockOnRestart:true, clipboardSeconds:30,
 blockedDomains:[], theme:'auto', generator:{type:'password',...defaults}}
```
chrome.storage.local: `vault` (envelope), `settings`, `sourceState`{mtime,lastSync,error}, `lastUsed`{[itemId]:ms}. chrome.storage.session (setAccessLevel TRUSTED_CONTEXTS): `key`(b64), `lastActive`, `pendingSaves`{[tabId]:{...,ts}}, `genHistory`[{value,ts}] (max 20; never in local). lockOnRestart false => also keep `key` in storage.local `persistKey` (options must warn).
.hush source = the envelope JSON; its salt differs possibly from local: on unlock derive with the file's salt too (keep password only during that unlock call). Newest revisionDate per item wins; permanent deletes recorded in vault.tombstones{id:iso} so they do not resurrect. A plain Bitwarden .json source mirrors the vault: every mutation is written back, unknown top-level keys are kept, and a missing file is an error, never created. Csv and encrypted json are never written; import errors go to sourceState.error (password-protected source: tried with master password at unlock).

## 4. Messages
`chrome.runtime.sendMessage({type, ...payload})` -> `{ok:true,...}` or `{ok:false,error}`. Errors: locked, bad_password, not_found, forbidden, reprompt, exists, unknown_format, need_password, account_restricted, native_unavailable, or free text. Payload fields are top-level.
Summary = `{id,type,name,username,subtitle,uri,host,favorite,folderId,reprompt,hasTotp,hasPasskey,hasPassword,deleted,archived,revisionDate}` (subtitle: username | "Visa *1234" | email | ""). No secrets.

Sender classes: UI = sender.url starts with chrome.runtime.getURL('') and sender.id===runtime.id. CS = sender.tab present, page URL = sender.url (never from payload). Worker rejects others with forbidden.

UI only:
| type / payload | response data |
|---|---|
| status | {exists,locked,settings,count,sourceState,version,native:bool} (also allowed when locked) |
| setup {password} | {} creates vault |
| unlock {password} | {count} |
| lock | {} |
| changePassword {oldPassword,newPassword} | {} |
| list {query?,filter?:'all'|'favorites'|'login'|'card'|'identity'|'note'|'sshKey'|'passkey'|'trash'|'archive',folderId?,favorites?:bool} | {items:[Summary],folders} |
| forTab {tabId?} | {items:[Summary],url,host,blocked} (active tab) |
| get {id,password?} | {item} full; if reprompt===1 and wrong/missing password -> reprompt |
| save {item,password?} | {id} |
| delete {id,permanent?} / restore {id} / archive {id,archived:bool} | {} |
| saveFolder {folder:{id?,name}} / deleteFolder {id} | {id} / {} |
| fillTab {id,password?} | {} fills active tab |
| totp {id} | {code,period,remaining} |
| generate {opts?} | {value,strength} (also records history; allowed when locked) |
| genHistory / clearGenHistory | {history} / {} |
| import {text,filename,password?} | {added,updated,format} |
| export {format,password?,masterPassword} | {filename,mime,text} |
| report | {weak,reused,http,items:[Summary]} |
| setSettings {settings:partial} | {settings} |
| sync | {added,updated,sourceState} |
| testSource {path} | {size,mtime,path} |
| copied | {} schedules clipboard clear |
| wipe {password} | {} erases local vault and settings |

CS only (content scripts):
| type / payload | response data |
|---|---|
| page.ready {hasLogin,hasUsernameOnly,hasTotp,hasCard,hasIdentity} | {locked,autofill:Fill|null,matches:[Mini],inlineMenu,savePrompt,passkeys,blocked,pending:SavePrompt|null} |
| page.matches {kind:'login'|'card'|'identity'|'totp'} | {locked,matches:[Mini]} |
| page.fill {id,kind} | {fill:Fill}; only if the item matches sender.url (card/identity: any, secure page, after user click); reprompt items -> reprompt |
| page.generate | {value} |
| page.submitted {username,password,newPassword?} | {prompt:SavePrompt|null} (also stored in pendingSaves[tabId], survives navigation, 2 min) |
| page.saveDecision {action:'save'|'update'|'never'|'dismiss'} | {} uses pendingSaves |
| page.openPopup | {} opens popup, else options.html in a tab |
| passkey.query {op:'create'|'get',options} | {handled:bool,locked,rpId,candidates:[{id,credentialId,userName,name}]} |
| passkey.create {options,itemId?} | {response} |
| passkey.get {options,id,credentialId} | {response} |

Mini = `{id,name,username,subtitle,hasTotp,reprompt}`. Fill = `{id,kind:'login',username,password,totp:'123456'|''}` | `{kind:'card',id,card:{cardholderName,brand,number,expMonth,expYear,code}}` | `{kind:'identity',id,identity:{...}}` | `{kind:'totp',id,totp}`. Fill.password is '' for reprompt items (they are never autofilled). SavePrompt = `{mode:'save'|'update',name,username,host}` (no password).

Worker -> content (`chrome.tabs.sendMessage(tabId,msg,{frameId})`), handled by autofill.js, reply {ok}:
`{type:'cs.fill',fill:Fill,origin}` (script aborts if location.origin!==origin) · `{type:'cs.shortcutFill'}` (script then calls page.matches + page.fill of matches[0]) · `{type:'cs.generate',value}` · `{type:'cs.lockState',locked}`.
fillTab/commands/context menu: worker picks frame 0 (and same-origin frames) via tab url, matches, sends cs.fill.

## 5. Manifest
MV3, name "Hush", default_locale none, minimum_chrome_version "116". permissions: storage, tabs, activeTab, scripting, alarms, idle, contextMenus, nativeMessaging, clipboardWrite, offscreen is NOT used (clipboard clear: worker sends from the open UI; ui.js clears with a timer, and popup warns it must stay open — plus worker tries scripting.executeScript in active tab writing ''). optional_permissions: privacy. host_permissions: ["<all_urls>"].
background {service_worker:"bg/worker.js",type:"module"}. action.default_popup popup/popup.html. options_ui {page:"options/options.html",open_in_tab:true}.
content_scripts: (1) matches http/https, run_at document_idle, all_frames true, js [content/detect.js,content/menu.js,content/autofill.js]; (2) content/passkey-bridge.js run_at document_start all_frames false; (3) content/passkey-page.js run_at document_start, world "MAIN", all_frames false.
commands: `_execute_action` (Ctrl+Shift+Y), `fill` Ctrl+Shift+L, `generate` Ctrl+Shift+9.
content_security_policy.extension_pages: `default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; connect-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:`
No web_accessible_resources. No key field. Lead reads extension id at install time for the native host manifest.

## 6. Content scripts internals (B)
Isolated world shared namespace `globalThis.__hush`.
detect.js: `__hush.detect(root=document):{username,password,newPasswords:[],totp,card:{number,name,expMonth,expYear,exp,code},identity:{...}}` (input elements or null), `__hush.visible(el)`, `__hush.observe(cb)` (MutationObserver debounced 300ms, plus open shadow roots, history changes).
menu.js: `__hush.menu.show(anchorEl,{matches,locked,onPick(id),onGenerate?,onUnlock})`, `.hide()`, `__hush.menu.prompt(SavePrompt,onAction)`; closed shadow root, Liquid Glass, light/dark, reduce-transparency/motion, textContent only, ignore untrusted (`!e.isTrusted`) clicks, keyboard navigable.
autofill.js: orchestrates. Set values with native HTMLInputElement value setter + input/change events. Never overwrite a user-typed value on autofill; explicit fill overwrites. Autofill on load only top frame or same-origin with top; only visible fields; only https or localhost/127.0.0.1; once per field element. Two-step login: fill username-only step, fill password when it appears. TOTP field filled from fill.totp. Capture submit, Enter and click on submit-like buttons. Survive "Extension context invalidated" silently.
Passkeys: page<->bridge via window.postMessage `{__hush:'req',rid,op:'create'|'get',options}` / `{__hush:'res',rid,response?,fallback?:true,error?}`; check event.source===window and same origin. All BufferSources serialized as base64url strings in options: get {rpId,challenge,allowCredentials:[{id}],userVerification,mediation}; create {rp:{id,name},user:{id,name,displayName},challenge,pubKeyCredParams,excludeCredentials,authenticatorSelection,attestation}. response create {id,rawId,type,clientDataJSON,attestationObject,authenticatorData,publicKey(SPKI),publicKeyAlgorithm:-7,transports:['internal','hybrid']}; get {id,rawId,type,clientDataJSON,authenticatorData,signature,userHandle}. passkey-page.js rebuilds a PublicKeyCredential-like object (ArrayBuffers, prototype set, getClientExtensionResults->{}, getPublicKey etc.). Fallback to the saved native method if not handled, cancelled, error, mediation==='conditional', alg -7 absent, or passkeys off. The bridge draws the confirmation UI itself (closed shadow root, trusted click required); nothing is signed without it. If locked: prompt offers unlock (page.openPopup) or "usar el navegador".

## 7. Edge cases
A1: service worker dies any time: rebuild cache from session key; serialize writes (promise queue) so concurrent saves never lose data; register all listeners synchronously at top level. 1804 items/93 passkeys: list and match under 50 ms (precompute hosts). Auto-lock via alarm + lastActive + chrome.idle 'locked'; lock clears key and cache and notifies tabs. Source sync: alarm 1 min, on unlock and status; skip if mtime unchanged; native host missing => native_unavailable, never crash; never write csv or encrypted json; never overwrite a .hush that fails to decrypt. Match types: domain=registrableDomain, host includes port, regex invalid => false, never => never; androidapp:// ignored; uri without scheme treated as https. http page never receives https-only item. Passkey: rpId must equal host or be its suffix not shorter than registrable domain; honor excludeCredentials/allowCredentials; if no item chosen on create, make a new login item. blockedDomains disables autofill, menu, prompt, passkeys.
A2: huge CSV; empty fields null; csv export of logins and notes only with Bitwarden headers `folder,favorite,type,name,notes,fields,reprompt,login_uri,login_username,login_password,login_totp,archivedDate`. Tests in /test run with `node --test`.
B: many forms (pick the form around focused/first visible password), signup/change forms (new-password => offer generate, do not autofill old into new), iframes, SPA, cross-origin frames only on explicit user click and only if frame origin matches.
C: popup 380x560: setup / unlock / locked states, tabs Vault (suggestions for current tab first), Generador, Ajustes link; item detail with copy/reveal/TOTP countdown; reprompt dialog; custom confirm dialogs and selects (no native confirm/alert). Options hash routes #vault #import #export #reports #generator #settings: full vault CRUD with all 5 types, custom fields, folders, trash, archive; virtualize or page the list (1804); settings include sourcePath with "Probar" (testSource) and native-host help ("ejecuta install.sh"), defaultUsers as ordered chips, blocked domains, lock, clipboard, toggle "desactivar guardado de Chrome" (chrome.permissions.request privacy then chrome.privacy.services.passwordSavingEnabled.set({value:false}), done in the UI page itself). Apple HIG, Liquid Glass surfaces, light/dark via prefers-color-scheme + settings.theme (data-theme), prefers-reduced-transparency and -motion, AA contrast, SF/system font stack, no remote assets or favicons. ui.js exports `send(type,payload)` (throws Error(error)).

## 8. Amendments by the lead (these win over anything above)
- Owners are now six. ENGINE: manifest.json, bg/worker.js, lib/vault.js, lib/match.js, lib/source.js, bg/offscreen.html, bg/offscreen.js. DATA: A2's files. FILL: content/detect.js, menu.js, autofill.js. PASSKEY: lib/passkey.js, content/passkey-bridge.js, content/passkey-page.js, test/passkey.test.mjs. POPUP: ui/base.css, ui/ui.js, popup/*, icons/*. OPTIONS: options/*. LEAD: lib/psl.js (full Public Suffix List, `registrableDomain(host)`), core.wasm, rust, install.sh, README.
- Manifest DOES have the fixed "key": MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEApDf5GLUZYIlhqvGEyfBbmJKPV2FIJXfWaOuTmenbXBPjBGLQYeXJYfuLsHYnf+nXdTKdW3xjkgIGjF+O8yPPhCHEhFEgtKDz32wlIRcAqOg+gYOb3DxlknSeqDyrN1jrN3xyum14k4pWEfmDalvBH+P0JnpfHhXvzG5OHld9/Fv/2egiLkcHophH+sNXr/a/WksswFohRcfZeLV2F/cd+PXDNJsImoTJ9mmak1BBlmeJtZSr03c5boyOBSTo8apve3or/7Xk/yFdETEzl51zBfnd1UTvIiDCYskoIOHV1QjPyTl26fbgoMxsWkH6EotoBNzIpa4sGLpMv4lXkVU9mwIDAQAB
- Clipboard: permission `offscreen` + `clipboardWrite` + `clipboardRead` ARE used. On `copied {value}` the worker keeps only a SHA-256 of value, and after settings.clipboardSeconds (chrome.alarms if >=30 s, else setTimeout) an offscreen document (reason CLIPBOARD, execCommand copy/paste) clears the clipboard only if it still holds that value. The popup does not need to stay open.
- changePassword re-encrypts the .hush source too, with the new password, under the same write queue.
- mergeImport matches only against items that existed before this import: two items of the same import never collapse into one. With ids absent (csv), host+username.
- mergeImport must be O(n) with maps. If a source item is older or equal, count nothing.
- Only one of `autofill` on load per page.ready, and only for https/localhost top frame. In subframes return autofill null unless the frame's origin equals the tab's origin.
- ui/ui.js exports (classic DOM helpers, ES module): `send(type,payload={})`; `h(tag,props,...children)` builds DOM (props: class, on:{evt:fn}, dataset, attributes; strings become text nodes); `icon(name)` returns inline SVG element, names: search,plus,key,card,person,note,terminal,star,starFill,copy,eye,eyeOff,lock,gear,trash,archive,folder,chevron,check,close,refresh,download,upload,shield,passkey,external,clock,wand,more,warning; `toast(text)`; `confirmDialog({title,text,ok,cancel,danger}):Promise<bool>`; `promptPassword({title,text}):Promise<string|null>`; `select({options:[{value,label}],value,onChange}):HTMLElement` (with .value getter/setter); `toggle({checked,onChange,label}):HTMLElement`; `copy(text)` (clipboard + send('copied',{value:text}) + toast); `applyTheme(settings)`; `totpView(id):HTMLElement` live countdown; `avatar(summary):HTMLElement` letter tile with colour from name hash.
- ui/base.css classes: `.glass` (Liquid Glass surface), `.btn` `.btn.primary` `.btn.danger` `.btn.icon`, `.field` (label+input), `.input`, `.row` (list row: avatar, two lines, actions), `.list`, `.group` (inset grouped card), `.seg` (segmented control, buttons with aria-pressed), `.chip`, `.muted`, `.navbar` (floating glass capsule), `.empty`. Tokens: --bg --bg2 --surface --text --text2 --sep --accent --danger --ok --glass --glass-edge --r-sm:10px --r:16px --r-lg:24px --ease. Glass: translucent tint + blur(24px) saturate(180%), inner specular edge highlights, soft shadow, over a subtle coloured gradient backdrop so the glass has something to bend; the navbar additionally may use an SVG feDisplacementMap backdrop-filter (Chromium). Opaque under prefers-reduced-transparency. Accent: watermelon, plum ink on filled buttons (4.5:1 at least). The rim refraction comes from `ui/glass.js` (`refract(el)`), which also draws the mascot (`mascot()`).
- typing: `page.matches` also takes {field,query} for card/identity and returns {matches,exact:id|null}; exact = card number typed in full. `page.fill` takes {quiet} (does not touch lastUsed). autofill.js completes the username (not in type=email, which has no selection) and keeps the password in step with it; a password the user typed is never replaced.
- passkeys: `passkey.auto {options}` -> {locked,response|null}: incognito tabs only, first defaultUsers prefix, no reprompt items, once per rpId until the last incognito window closes (`autoPasskeys` in storage.session). Conditional get runs the native request in parallel; Hush replaces it only if it has a response.
- ui: `ui.js` also exports `sound(name)` (Web Audio, setting `sounds:true`), `enter(nodes)`, `shake(n)`, `unveil(n)`. `send` plays the sound of each action. Filters and folders live in one picker; Importar and Exportar open from Ajustes.
- quick unlock: `status.quick {pinSet,pin,bio}`; `setQuick {password,pin?,bio?}` (null turns it off), `unlockPin {pin}`, `unlockBio {secret}`. local.quick holds the PIN encrypted with the vault key and the vault key encrypted with the WebAuthn PRF secret; the PIN-wrapped vault key is only in storage.session (`pinKey`), 5 tries. Errors: bad_pin, pin_off, short_pin.
- finder: `openAndFill {id,password?}` fills the current tab if it matches, else opens the site; `openFills` in storage.session makes page.ready choose that item in that tab for 2 min. `list {query}` ranks by prefix, then last use.

## Enmiendas
- `settings.quickSignup` (true); `defaultUsers` de fábrica `[]`.
- `page.quickSave {username, wantsEmail}` -> `{value, username, mode, undo}`; `page.quickUndo {undo}` (token por pestaña y origen, 60 s).
- `page.ready` acepta `signup`, `wantsEmail` y puede devolver `quick {username, email, password}`; esa contraseña se guarda al enviar. El usuario es el primero de `defaultUsers` sin cuenta en la web (`pickSignup`); null si todos la tienen. `identity` llega sin documento, pasaporte, licencia ni usuario, y solo si hay una identidad sin contraseña maestra.

## Enmiendas (velocidad)
- Items are replaced, never edited in place: `summarize`, `byName` and `searchText` are cached by object identity.
- `vault` envelope may carry `z:1` (gzip before AES). The .hush file never does.
- `status {native:true}` also pings the local reader; without it `native` is null.
- `page.warm` (document_start, top frame) opens the vault early. The form scripts run at document_end.
- `page.submitted` and the next `page.ready` may return `saved {username, mode, undo}` after an automatic save.
- Sounds live in `ui/sound.js`. In pages only the worker plays them, through the offscreen document, which closes after 5 s.
- `avatar()` shows the site icon through the `favicon` permission (`_favicon/`, Chrome’s local store, no network) and falls back to the letter.
