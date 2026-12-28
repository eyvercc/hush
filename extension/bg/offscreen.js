import { play, has } from '../ui/sound.js';

let audio;
// Clears the clipboard only if it still holds the value Hush copied (compared by SHA-256).
const box = document.getElementById('t');

async function sha256(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(d), b => b.toString(16).padStart(2, '0')).join('');
}

async function clearIf(hash) {
  box.value = '';
  box.focus();
  document.execCommand('paste');
  const current = box.value;
  box.value = '';
  if (!current || await sha256(current) !== hash) return;
  const onCopy = e => { e.clipboardData.setData('text/plain', ''); e.preventDefault(); };
  document.addEventListener('copy', onCopy);
  box.value = ' ';
  box.select();
  document.execCommand('copy');
  document.removeEventListener('copy', onCopy);
  box.value = '';
}

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (msg?.target !== 'offscreen' || sender.id !== chrome.runtime.id || sender.tab) return false;
  if (msg.sound) {
    if (has(msg.sound)) { audio ||= new AudioContext(); audio.resume(); play(audio, msg.sound); }
    reply({ ok: true });
    return false;
  }
  clearIf(msg.hash).then(() => reply({ ok: true }), () => reply({ ok: false }));
  return true;
});
