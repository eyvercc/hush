import { b64 } from './crypto.js';
import { bitwardenKeys } from './import.js';

const enc = new TextEncoder();
const HEADERS = 'folder,favorite,type,name,notes,fields,reprompt,login_uri,login_username,login_password,login_totp,archivedDate';
const cell = v => {
  const s = v == null ? '' : String(v);
  return /[",\r\n]|^\s|\s$/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

function toCSV({ folders = [], items = [] }) {
  const names = new Map(folders.map(f => [f.id, f.name]));
  const lines = [HEADERS];
  for (const i of items) {
    if ((i.type !== 1 && i.type !== 2) || i.deletedDate) continue;
    const l = i.login || {};
    lines.push([
      names.get(i.folderId), i.favorite ? 1 : '', i.type === 1 ? 'login' : 'note', i.name, i.notes,
      (i.fields || []).map(f => `${f.name ?? ''}: ${f.value ?? ''}`).join('\n'), i.reprompt || 0,
      (l.uris || []).map(u => u.uri).join(','), l.username, l.password, l.totp, i.archivedDate,
    ].map(cell).join(','));
  }
  return lines.join('\r\n') + '\r\n';
}

async function encString(keys, text) {
  const iv = crypto.getRandomValues(new Uint8Array(16));
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-CBC', iv }, keys.enc, enc.encode(text)));
  const data = new Uint8Array(16 + ct.length);
  data.set(iv); data.set(ct, 16);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', keys.mac, data));
  return `2.${b64(iv)}|${b64(ct)}|${b64(mac)}`;
}

export async function exportVault(vault, format = 'json', password) {
  const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 14);
  const file = (ext, mime, text) => ({ filename: `hush_export_${stamp}.${ext}`, mime, text });
  if (format === 'csv') return file('csv', 'text/csv', toCSV(vault));
  const json = JSON.stringify({ encrypted: false, folders: vault.folders || [], items: vault.items || [] }, null, 2);
  if (format === 'json') return file('json', 'application/json', json);
  if (format !== 'encrypted_json') throw new Error('unknown_format');
  if (!password) throw new Error('need_password');
  const salt = b64(crypto.getRandomValues(new Uint8Array(16))), kdfIterations = 600000;
  const keys = await bitwardenKeys(password, salt, 0, kdfIterations);
  return file('json', 'application/json', JSON.stringify({
    encrypted: true, passwordProtected: true, salt, kdfType: 0, kdfIterations,
    encKeyValidation_DO_NOT_EDIT: await encString(keys, crypto.randomUUID()),
    data: await encString(keys, json),
  }, null, 2));
}
