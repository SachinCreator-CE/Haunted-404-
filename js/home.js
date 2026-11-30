/* Demon Cup · the home page: shows your soul status, registers the offline service worker,
   and turns the address box into a way into the 404. */

try {
  if (localStorage.getItem('hkSoul') === '1') document.querySelector('.soul').hidden = false;
} catch (e) {}
/* the address bar: whatever you type goes after this site's name, and a page that isn't there opens the 404 */
(() => {
  const form = document.querySelector('.addr'),
    box = document.getElementById('fake');
  const web = /^https?:$/.test(location.protocol),
    base = web ? location.origin : 'https://haunted-404.vercel.app';
  if (web) form.querySelector('.host').textContent = location.host;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let q = box.value.trim().replace(/^[a-z][a-z0-9+.-]*:\/\//i, ''); // drop https:// and the like
    for (const h of [location.host, 'haunted-404.vercel.app'])
      if (h && q.toLowerCase().startsWith(h.toLowerCase())) {
        q = q.slice(h.length);
        break;
      }
    q = q.replace(/^\/+/, '') || box.placeholder;
    location.href =
      base +
      '/' +
      q
        .split('/')
        .map((s) => encodeURIComponent(s))
        .join('/');
  });
})();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost'))
  navigator.serviceWorker.register('/sw.js').catch(() => {});
