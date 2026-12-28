// Native messaging client for the file host.
import { b64, unb64 } from './crypto.js';

const HOST = 'top.eyver.hush';
const CHUNK = 524288;

export async function native(msg) {
  let res;
  try {
    res = await chrome.runtime.sendNativeMessage(HOST, msg);
  } catch {
    throw new Error('native_unavailable');
  }
  if (!res?.ok) {
    const e = String(res?.error || 'native_error');
    throw new Error(/os error [23]\b|no such file|cannot find/i.test(e) ? 'not_found' : e);
  }
  return res;
}

export async function stat(path) {
  const { size, mtime, path: full } = await native({ op: 'stat', path });
  return { size, mtime, path: full };
}

export async function readFile(path) {
  const parts = [];
  let offset = 0;
  for (;;) {
    const res = await native({ op: 'read', path, offset, len: CHUNK });
    const bytes = unb64(res.data);
    parts.push(bytes);
    offset += bytes.length;
    if (res.eof || !bytes.length) break;
  }
  const all = new Uint8Array(offset);
  let at = 0;
  for (const p of parts) { all.set(p, at); at += p.length; }
  return new TextDecoder().decode(all);
}

export async function writeFile(path, text) {
  return native({ op: 'write', path, data: b64(new TextEncoder().encode(text)) });
}
