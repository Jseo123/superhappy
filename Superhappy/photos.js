/* Loads the family photos. At home (GitHub) they are scrambled and open only with the secret from the link. */
const PH = {};
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function unscramble(pack, secret) { const e = new TextEncoder(), k0 = await crypto.subtle.importKey('raw', e.encode(secret.trim().toLowerCase()), 'PBKDF2', false, ['deriveKey']), k = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: b64(pack.salt), iterations: 210000 }, k0, { name: 'AES-GCM', length: 256 }, false, ['decrypt']); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(pack.iv) }, k, b64(pack.data)))); }
async function loadPhotos() {
  let j = null; try {
    if (!window.HOME) j = await (await fetch('photos.json')).json();
    else { const pack = await (await fetch('photos.locked.json')).json(), tryIt = async s => { if (!s) return null; try { const r = await unscramble(pack, s); try { localStorage.setItem('happy-secret', s); } catch (e) { } return r; } catch (e) { return null; } }; let kept = ''; try { kept = localStorage.getItem('happy-secret') || ''; } catch (e) { } j = await tryIt(decodeURIComponent(location.hash.slice(1))) || await tryIt(kept); if (!j) j = await askSecret(tryIt); }
  } catch (e) { }
  if (j) await Promise.all(Object.entries(j).map(([n, s]) => new Promise(ok => { const i = new Image(); i.onload = () => { PH[n] = i; ok(); }; i.onerror = ok; i.src = s; })));
}
function askSecret(tryIt) { return new Promise(ok => { const c = document.getElementById('secret'), f = c.querySelector('form'), i = c.querySelector('input'), m = c.querySelector('p.no'); c.hidden = false; f.onsubmit = async e => { e.preventDefault(); const r = await tryIt(i.value); if (r) { c.hidden = true; ok(r); } else m.hidden = false; }; c.querySelector('.skip').onclick = () => { c.hidden = true; ok(null); }; }); }
/* paint a photo to fill a box */
function pic(n, x, y, w, h) { const i = PH[n]; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); if (i) { const k = Math.max(w / i.naturalWidth, h / i.naturalHeight), a = i.naturalWidth * k, b = i.naturalHeight * k; g.drawImage(i, x + (w - a) / 2, y + (h - b) / 2, a, b); g.fillStyle = 'rgba(150,90,30,.10)'; g.fillRect(x, y, w, h); } else { g.fillStyle = '#efe0b8'; g.fillRect(x, y, w, h); g.fillStyle = '#c9a56a'; E(x + w / 2, y + h * .58, w * .16, h * .11); g.fill(); for (const d of [-.2, -.07, .07, .2]) { E(x + w / 2 + d * w, y + h * (.42 - .03 * (Math.abs(d) < .1)), w * .055, h * .06); g.fill(); } } g.restore(); }
