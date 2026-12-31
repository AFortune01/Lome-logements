/* Mode Test A/B et signalement relié au serveur */
(function () {
  var cfg = {}, open0 = window.open.bind(window);
  if (window.LOME_API) fetch(window.LOME_API + '?action=public').then(function (r) { return r.json(); })
    .then(function (r) { cfg = (r && r.siteSettings) || {}; }).catch(function () {});

  function central() { return String(cfg.officialWhatsApp || '+228 93 36 03 08').replace(/\D/g, ''); }
  function el(tag, text, css) { var n = document.createElement(tag); n.textContent = text || ''; n.style.cssText = css || ''; return n; }
  function box(title, info, label, run, withText) {
    var bg = el('div', '', 'position:fixed;inset:0;z-index:99999;background:#0009;display:flex;align-items:center;justify-content:center;padding:16px');
    var c = el('div', '', 'background:#fff;color:#0f172a;border-radius:16px;padding:20px;width:100%;max-width:380px;font:15px system-ui');
    var t = el('textarea', '', 'width:100%;box-sizing:border-box;height:90px;margin:10px 0;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font:inherit');
    var msg = el('p', info, 'margin:8px 0');
    var css = 'width:100%;padding:12px;border:0;border-radius:10px;margin-top:8px;font-weight:700;cursor:pointer;';
    var ok = el('button', label, css + 'background:#0B3B70;color:#fff'), no = el('button', 'Fermer', css + 'background:#e2e8f0');
    c.append(el('strong', title), msg); if (withText) { t.placeholder = 'Expliquez le problème'; c.append(t); }
    c.append(ok, no); bg.append(c); document.body.append(bg);
    no.onclick = function () { bg.remove(); };
    ok.onclick = function () { run(t.value.trim(), msg, ok, bg); };
  }
  function relation(ref) {
    box('Mise en relation', 'Notre équipe vous met en contact avec l’annonceur.', 'Envoyer ma demande sur WhatsApp', function (x, m, b, bg) {
      open0('https://wa.me/' + central() + '?text=' + encodeURIComponent('Demande de mise en relation' + (ref ? ' – Réf : ' + ref : '')), '_blank', 'noopener');
      bg.remove();
    });
  }
  function report(ref) {
    box('Signaler l’annonce ' + ref, 'Arnaque, bien déjà loué, faux prix, fausses photos…', 'Envoyer le signalement', function (why, msg, ok) {
      if (why.length < 5) { msg.textContent = 'Écrivez au moins 5 caractères.'; return; }
      ok.disabled = true; msg.textContent = 'Envoi…';
      fetch(window.LOME_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'report', ref: ref, reason: why }) })
        .then(function (r) { return r.json(); }).then(function (r) {
          if (!r.ok) throw 0; msg.textContent = 'Signalement reçu. Merci.'; ok.remove();
        }).catch(function () { ok.disabled = false; msg.textContent = 'Échec de l’envoi. Réessayez.'; });
    }, true);
  }
  window.open = function (url) {
    var u = String(url), text = '';
    if (u.indexOf('https://wa.me/') === 0) {
      try { text = decodeURIComponent((u.split('text=')[1] || '').split('&')[0]); } catch (e) {}
      var m = text.match(/Réf\s*:\s*([\w-]+)/i), ref = m ? m[1] : '';
      if (text.indexOf('🚩 Signalement') === 0 && window.LOME_API) { report(ref); return null; }
      if (cfg.modeTest && cfg.modeTestOption === 'B' && /disponible|visite/i.test(text)) { relation(ref); return null; }
    }
    return open0.apply(null, arguments);
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"],a[href*="wa.me/"]');
    if (!a || !cfg.modeTest || cfg.modeTestOption !== 'B' || a.getAttribute('href').indexOf('*') >= 0) return;
    e.preventDefault(); e.stopPropagation(); relation('');
  }, true);
})();
