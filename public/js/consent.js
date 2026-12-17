/* Cookie consent for Google Analytics (Consent Mode v2).
 * The consent defaults are set inline in each page's <head>, before gtag('config'):
 * analytics denied in the EEA, UK and Switzerland until the visitor accepts, granted elsewhere;
 * ad storage denied everywhere (the site shows no ads).
 * This file shows a small banner only to visitors whose browser time zone is in Europe
 * (no IP lookup), saves the choice in localStorage and reopens from the footer "Cookie settings" link.
 * Same setup as pingrab.click (components/ConsentBanner.tsx). */
(function () {
  var KEY = 'td-consent';

  function needsConsent() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return tz.indexOf('Europe/') === 0 || tz === 'Atlantic/Reykjavik' || tz === 'Atlantic/Canary' ||
        tz === 'Atlantic/Madeira' || tz === 'Atlantic/Azores';
    } catch (e) {
      return false;
    }
  }

  function update(granted) {
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', { analytics_storage: granted ? 'granted' : 'denied' });
    }
  }

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  var box = null;

  function close() {
    if (box) { box.remove(); box = null; }
  }

  function choose(granted) {
    try { localStorage.setItem(KEY, granted ? 'granted' : 'denied'); } catch (e) {}
    update(granted);
    close();
  }

  function open() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie consent');
    box.innerHTML =
      '<div class="consent-inner">' +
      '<p>We use Google Analytics cookies to count visits and see whether downloads work. No ads, no selling data. ' +
      '<a href="/privacy">Privacy policy</a></p>' +
      '<div class="consent-actions">' +
      '<button type="button" class="consent-btn" data-consent="no">Decline</button>' +
      '<button type="button" class="consent-btn consent-btn-primary" data-consent="yes">Accept</button>' +
      '</div></div>';
    box.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-consent');
      if (v) choose(v === 'yes');
    });
    document.body.appendChild(box);
  }

  function init() {
    var s = saved();
    if (s === 'granted' || s === 'denied') {
      update(s === 'granted');
    } else if (needsConsent()) {
      open();
    }
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest && e.target.closest('[data-cookie-settings]');
      if (t) { e.preventDefault(); open(); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
