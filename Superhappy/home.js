/* At home: save the whole game on the phone so it plays with no internet. */
(() => {
  const n = document.getElementById('note'), say = (t, ms) => { n.textContent = t; n.hidden = false; clearTimeout(say.t); if (ms) say.t = setTimeout(() => { n.hidden = true; }, ms); }; n.onclick = () => { n.hidden = true; };
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), icon = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches;
  if (!ios) { const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.json'; document.head.append(l); }
  if (ios && !icon) say('To keep the game: tap Share, then “Add to Home Screen”. Then open it once from the new icon.', 12000);
  if (!('serviceWorker' in navigator)) return; let told = false; try { told = !!localStorage.getItem('happy-saved'); } catch (e) { }
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { window.SAVED = true; if (!told && (icon || !ios)) { say('Saved! Now it works with no internet, too.', 6000); try { localStorage.setItem('happy-saved', '1'); } catch (e) { } } }).catch(() => { });
})();
