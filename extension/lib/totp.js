const STEAM = '23456789BCDFGHJKMNPQRTVWXY';

function base32(s) {
  s = s.replace(/[\s-]/g, '').replace(/=+$/, '').toUpperCase();
  if (!s || /[^A-Z2-7]/.test(s)) return null;
  const out = [];
  let bits = 0, val = 0;
  for (const c of s) {
    val = ((val << 5) | 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'.indexOf(c)) & 0xffff;
    bits += 5;
    if (bits >= 8) { bits -= 8; out.push((val >> bits) & 255); }
  }
  return out.length ? new Uint8Array(out) : null;
}

export async function totp(secretOrUri, nowMs = Date.now()) {
  let secret = String(secretOrUri || '').trim(), algo = 'SHA-1', digits = 6, period = 30, steam = false;
  if (/^steam:\/\//i.test(secret)) { steam = true; secret = secret.slice(8); }
  else if (/^otpauth:/i.test(secret)) {
    let u;
    try { u = new URL(secret); } catch { return null; }
    const q = u.searchParams;
    secret = q.get('secret') || '';
    const a = (q.get('algorithm') || 'SHA1').toUpperCase().replace('-', '');
    algo = { SHA1: 'SHA-1', SHA256: 'SHA-256', SHA512: 'SHA-512' }[a];
    digits = Number(q.get('digits')) || 6;
    period = Number(q.get('period')) || 30;
    steam = (q.get('encoder') || '').toLowerCase() === 'steam';
    if (!algo || digits < 4 || digits > 10 || period < 1) return null;
  }
  const key = base32(secret);
  if (!key) return null;
  const sec = Math.floor(nowMs / 1000);
  const msg = new DataView(new ArrayBuffer(8));
  msg.setBigUint64(0, BigInt(Math.floor(sec / period)));
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: algo }, false, ['sign']);
  const h = new Uint8Array(await crypto.subtle.sign('HMAC', k, msg.buffer));
  const o = h[h.length - 1] & 15;
  let n = ((h[o] & 127) << 24 | h[o + 1] << 16 | h[o + 2] << 8 | h[o + 3]) >>> 0;
  let code = '';
  if (steam) for (let i = 0; i < 5; i++) { code += STEAM[n % 26]; n = Math.floor(n / 26); }
  else code = String(n % 10 ** digits).padStart(digits, '0');
  return { code, period, remaining: period - (sec % period) };
}
