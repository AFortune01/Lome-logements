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

// Accès direct et visible à l'espace personnel des agents/propriétaires.
(function(){function add(){if(document.getElementById("lome-agent-access"))return;var a=document.createElement("a");a.id="lome-agent-access";a.href="/espace-agent.html";a.textContent="Espace agent";a.setAttribute("aria-label","Ouvrir mon espace personnel agent");a.style.cssText="position:fixed;right:12px;top:12px;z-index:99999;background:#D4AF37;color:#071b36;padding:9px 13px;border-radius:22px;font:700 13px Arial;text-decoration:none;box-shadow:0 3px 12px #0003";document.body.appendChild(a)}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",add);else add();})();
