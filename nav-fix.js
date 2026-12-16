/* Lomé-Logements : arriver en haut d'une page, et retrouver sa place au retour */
(function () {
  var html = document.documentElement;
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  function key() { return 'lome_scroll_v1:' + location.pathname + location.search; }
  function jump(y) {
    var prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
    html.style.scrollBehavior = prev;
  }
  function save() { try { sessionStorage.setItem(key(), String(Math.round(window.scrollY || 0))); } catch (e) {} }
  var timer;
  window.addEventListener('scroll', function () { clearTimeout(timer); timer = setTimeout(save, 120); }, { passive: true });
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') save(); });

  var nav = {};
  try { nav = (performance.getEntriesByType('navigation') || [])[0] || {}; } catch (e) {}
  var restore = nav.type === 'back_forward' || nav.type === 'reload';
  var target = 0;
  if (restore) { try { target = parseInt(sessionStorage.getItem(key()) || '0', 10) || 0; } catch (e) {} }

  var cancelled = false;
  ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(function (ev) {
    window.addEventListener(ev, function () { cancelled = true; }, { passive: true, once: true });
  });

  if (target > 0) {
    var tries = 0;
    (function step() {
      if (cancelled) return;
      var max = Math.max(0, html.scrollHeight - window.innerHeight);
      if (target <= max + 2 || tries >= 80) { jump(Math.min(target, max)); return; }
      tries++;
      setTimeout(step, 100);
    })();
  } else if (!restore && !location.hash) {
    jump(0);
    document.addEventListener('DOMContentLoaded', function () { if (!cancelled) jump(0); });
    window.addEventListener('load', function () { if (!cancelled) jump(0); });
  }
})();

// Sauvegarder la position juste avant d'ouvrir un lien du site (À propos, Confidentialité...)
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
  if (!a) return;
  try { sessionStorage.setItem(key(), String(Math.round(window.scrollY || 0))); } catch (x) {}
  // Bouton « ← Site » des pages d'information : revenir réellement en arrière (même endroit)
  if (a.classList.contains('back') && document.referrer && document.referrer.indexOf(location.origin) === 0 && history.length > 1) {
    e.preventDefault();
    history.back();
  }
}, true);


/* Espace privé : « Espace Pro » ouvre directement l'espace quand on est connecté ; ?publier=1 ouvre le formulaire « Publier » */
(function () {
  function txt(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
  function owner() { try { var o = JSON.parse(localStorage.getItem('lome_current_owner_session_v2') || 'null'); return o && (o.verificationStatus === 'numero_confirme' || o.verificationStatus === 'verifie') && localStorage.getItem('lome_owner_token_v1') ? o : null; } catch (e) { return null; } }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('button,a') : null;
    if (b && txt(b) === 'Espace Pro' && owner()) { e.preventDefault(); e.stopPropagation(); location.href = '/espace-pro.html'; }
  }, true);
  if (/[?&]publier=1/.test(location.search)) {
    var n = 0, timer = setInterval(function () {
      n++;
      var bs = document.querySelectorAll('button'), hit = null;
      for (var i = 0; i < bs.length; i++) { if (txt(bs[i]) === 'Publier') { hit = bs[i]; break; } }
      if (hit) { clearInterval(timer); try { history.replaceState(null, '', location.pathname); } catch (e) {} hit.click(); }
      else if (n > 60) clearInterval(timer);
    }, 120);
  }
})();


/* V38 : on efface UNE FOIS les anciennes listes de comptes gardées dans ce téléphone (elles faisaient réapparaître d'anciens comptes) */
(function () {
  try {
    if (localStorage.getItem('lome_clean_v38')) return;
    localStorage.removeItem('lome_registered_owners_v2');
    localStorage.removeItem('lome_registered_owners_v1');
    if (!localStorage.getItem('lome_owner_token_v1')) { localStorage.removeItem('lome_current_owner_session_v2'); localStorage.removeItem('lome_current_owner_session_v1'); }
    localStorage.setItem('lome_clean_v38', '1');
  } catch (e) {}
})();
