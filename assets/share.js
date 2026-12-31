/* Kanz — share row (WhatsApp + copy link).
 * Puts itself inside the page layout: after the lesson CTA on a lesson page,
 * at the end of <main> on the home page. Nothing floats over the install bar. */
(function () {
  if (window.__kanzShare) return;
  window.__kanzShare = 1;

  /* Share target: on the hash app (#/l/<id>, #/g/<grade>[/<subject>]) share the
   * static page for that lesson/grade - it has its own og: tags, and the app's
   * canonical is the home page, so sharing location.href would send the home
   * page to whoever receives the link. */
  var SITE = 'https://abdelrahmanelshaby28-jpg.github.io/kanz/';
  function staticForHash(h) {
    var m = /^#\/l\/([^\/?#]+)/.exec(h || '');
    if (m) return SITE + 'l/' + m[1] + '/';
    m = /^#\/g\/([^\/?#]+)\/([^\/?#]+)/.exec(h || '');
    if (m) return SITE + 'g/' + m[1] + '/' + m[2] + '/';
    m = /^#\/g\/([^\/?#]+)/.exec(h || '');
    if (m) return SITE + 'g/' + m[1] + '/';
    return '';
  }
  function canonical() {
    var c = document.querySelector('link[rel="canonical"]');
    return (c && c.href) || location.href.split('#')[0];
  }
  function currentLink() { return staticForHash(location.hash) || canonical(); }
  function currentTitle() {
    var h1 = document.querySelector('h1');
    var t = (h1 && h1.textContent.trim()) || (document.querySelector('meta[property="og:title"]') || {}).content || document.title;
    return t.replace(/\s*\|\s*Kanz\s*$/, '').replace(/\s*—\s*كنز\s*$/, '');
  }
  function currentText() {
    var t = currentTitle();
    return (/كنز/.test(t) ? t : t + ' — كنز') + '\n' + currentLink();
  }

  var css = document.createElement('style');
  css.textContent = [
    '.share-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;',
    'margin:18px auto 6px;max-width:560px;padding:0 12px;font-family:"Cairo","Baloo Bhaijaan 2",sans-serif}',
    '.share-row a,.share-row button{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;',
    'padding:10px 18px;font:inherit;font-size:15px;font-weight:700;line-height:1.4;cursor:pointer;text-decoration:none}',
    '.share-wa{background:#25d366;color:#fff}',
    '.share-wa:active{background:#1eb455}',
    '.share-copy{background:#fff;color:#2b2140;border:2px solid #efe6d6}',
    '.share-copy[data-done="1"]{background:#efe6d6}',
    '.share-row svg{width:18px;height:18px;flex:0 0 auto}'
  ].join('');
  document.head.appendChild(css);

  var row = document.createElement('div');
  row.className = 'share-row';
  row.setAttribute('dir', 'rtl');
  row.innerHTML =
    '<a class="share-wa" target="_blank" rel="noopener" data-goatcounter-click="share-whatsapp" href="https://wa.me/?text=' + encodeURIComponent(currentText()) + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.15c-1.53 0-3.03-.41-4.34-1.19l-.31-.18-3.22.84.86-3.14-.2-.32a8.19 8.19 0 0 1-1.26-4.35c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.02 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.96-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.43 1.03 2.6.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29z"/></svg>' +
      'شارك على واتساب</a>' +
    '<button class="share-copy" type="button" data-goatcounter-click="copy-link">انسخ اللينك</button>';

  var host = document.querySelector('.cta-wrap');
  var main = document.querySelector('main');
  if (host && host.parentNode) host.parentNode.insertBefore(row, host.nextSibling);
  else {
    /* home page: last thing before the footer, under the whole grade list */
    var foot = document.querySelector('footer');
    if (foot && foot.parentNode) foot.parentNode.insertBefore(row, foot);
    else if (main) main.appendChild(row);
  }

  /* In-app navigation changes the hash without reloading, so the row built above
     would keep the link of the page it was created on. Recompute it on every route
     change, and again right before the share actually happens: the app renders the
     new view asynchronously, so a hashchange-time refresh can still read the
     previous lesson's <h1> (and a cold deep link has no <h1> at all yet). */
  function refresh() {
    var wa = row.querySelector('.share-wa');
    if (wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent(currentText());
  }
  window.addEventListener('hashchange', refresh);
  ['pointerdown', 'touchstart', 'focus', 'keydown'].forEach(function (ev) {
    row.querySelector('.share-wa').addEventListener(ev, refresh, { passive: true });
  });

  /* goatcounter binds once at load, and count.js is async: the row is built after that,
     so bind it now if count.js is ready, otherwise wait for it (bounded). */
  (function bindGoat(tries) {
    if (window.goatcounter && window.goatcounter.bind_events) { window.goatcounter.bind_events(); return; }
    if (tries > 0) setTimeout(function () { bindGoat(tries - 1); }, 150);
  })(40);

  var btn = row.querySelector('.share-copy');
  btn.addEventListener('click', function () {
    var done = function () { btn.textContent = 'تم النسخ ✓'; btn.setAttribute('data-done', '1');
      setTimeout(function () { btn.textContent = 'انسخ اللينك'; btn.removeAttribute('data-done'); }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentLink()).then(done, fallback);
    } else fallback();
    function fallback() {
      var t = document.createElement('textarea');
      t.value = currentLink(); t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (e) { btn.textContent = 'انسخ اللينك من العنوان'; }
      document.body.removeChild(t);
    }
  });
})();
