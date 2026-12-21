const query = new URLSearchParams(location.search);
const url = new URL(location.pathname, location.origin);
const title = document.querySelector('h1');
let path = 'download';
for (const [key, route, label] of [
  ['p', 'product', 'Ürün fiyatlarını karşılaştır'],
  ['c', 'campaign', 'Broşürü incele'],
  ['explore', 'explore', 'Günün fırsatlarını keşfet'],
]) {
  if (!query.has(key)) continue;
  const id = query.get(key);
  if (key !== 'explore' && !/^[a-z0-9_-]{1,64}$/i.test(id)) continue;
  path = key === 'explore' ? route : `${route}/${id}`;
  url.searchParams.set(key, key === 'explore' ? '1' : id);
  title.textContent = label;
  break;
}

const ua = navigator.userAgent;
const android = /Android/i.test(ua);
const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
if (!android && !ios) {
  import('./qrcode.mjs').then(({ default: qrcode }) => {
    const qr = qrcode(0, 'M');
    qr.addData(url.href);
    qr.make();
    document.querySelector('#qr').innerHTML = '<p>Telefonunun kamerasıyla QR kodu okut.</p>' + qr.createSvgTag(4);
  });
} else {
  const store = document.querySelector(android ? '#android' : '#ios');
  const actions = store.parentElement;
  actions.className = '';
  store.textContent = android ? 'Google Play’den indir' : 'App Store’dan indir';
  const open = document.createElement('a');
  open.href = android
    ? `intent://${path}#Intent;scheme=aktuelmarket;package=com.aktuelmarket.indirimbul;S.browser_fallback_url=${encodeURIComponent(store.href)};end`
    : `aktuelmarket://${path}`;
  const bio = path === 'download';
  open.textContent = bio ? 'Zaten yüklü mü? Uygulamayı aç' : 'Uygulamada aç';
  const [primary, secondary] = bio ? [store, open] : [open, store];
  secondary.className = 'secondary';
  actions.replaceChildren(primary, secondary);
  open.onclick = () => { document.querySelector('[role=status]').hidden = false; };

  // During the pilot installed versions don't yet claim this host. Keep app opening accessible.
  const embedded = /instagram|fban|fbav|fb_iab|messenger|tiktok|bytedance|musical_ly|twitter|linkedin|snapchat|pinterest|\bwv\b|bot|preview|crawler/i.test(ua);
  if (bio && !embedded && /Safari\/|Firefox\//i.test(ua) && !document.hidden) {
    const timer = setTimeout(() => { if (!document.hidden) location.replace(store.href); }, 350);
    const cancel = () => clearTimeout(timer);
    document.addEventListener('visibilitychange', cancel, { once: true });
    window.addEventListener('pagehide', cancel, { once: true });
    window.addEventListener('click', cancel, { capture: true, once: true });
  }
}
