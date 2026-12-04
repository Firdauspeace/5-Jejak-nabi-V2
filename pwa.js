/* Jejak Nabi 2: daftar service worker (main tanpa internet) + butang "Menu" di dalam game. */
(function () {
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      var done = function () { window.dispatchEvent(new Event('jn-offline-ready')); };
      if (reg.active && !reg.installing && !reg.waiting) done();
      reg.addEventListener('updatefound', function () {
        var w = reg.installing;
        if (w) w.addEventListener('statechange', function () { if (w.state === 'activated') done(); });
      });
    }).catch(function () {});
  }

  var p = location.pathname.split('/').pop();
  if (p && p !== 'index.html') {
    var s = document.createElement('style');
    s.textContent = '#jnMenu{position:fixed;left:calc(8px + env(safe-area-inset-left,0px));bottom:calc(8px + env(safe-area-inset-bottom,0px));' +
      'z-index:2147483001;display:inline-flex;align-items:center;gap:4px;min-height:34px;padding:0 12px 0 9px;border-radius:999px;' +
      'background:rgba(52,50,92,.85);color:#fff;font:700 13px/1 "Trebuchet MS",system-ui,sans-serif;text-decoration:none;' +
      'box-shadow:0 2px 8px rgba(0,0,0,.25);opacity:.9;transition:transform .25s,opacity .25s}#jnMenu:active{opacity:1}' +
      '#jnMenu.jn-hide{transform:translateY(calc(100% + 24px));opacity:0;pointer-events:none}';
    var a = document.createElement('a');
    a.id = 'jnMenu'; a.href = 'index.html'; a.setAttribute('aria-label', 'Kembali ke menu Jejak Nabi 2');
    a.textContent = '‹ Menu';
    var add = function () {
      document.head.appendChild(s); document.body.appendChild(a);
      // Sorok bila skrol ke bawah (supaya tak tutup butang jawapan), tunjuk semula bila skrol ke atas.
      var last = window.scrollY, tick = false;
      window.addEventListener('scroll', function () {
        if (tick) return; tick = true;
        requestAnimationFrame(function () {
          var y = window.scrollY;
          if (y < 80 || y < last - 4) a.classList.remove('jn-hide');
          else if (y > last + 4) a.classList.add('jn-hide');
          last = y; tick = false;
        });
      }, { passive: true });
    };
    if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
  }
})();
