/* V58 : accueil allégé, textes plus gros, cartes centrées, menu vers les pages */
(function () {
  var css = 'html{font-size:112.5%}@media(min-width:640px) and (max-width:1023px){html{font-size:100%}}[class*="text-[9px]"],[class*="text-[10px]"],[class*="text-[11px]"]{font-size:13px!important}'
    + '.ll-off{display:none!important}.ll-cartes{display:flex!important;flex-wrap:wrap;justify-content:center}.ll-cartes>*{flex:1 1 300px;max-width:440px}'
    + '#ll-menu{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-top:24px}'
    + '#ll-menu a{background:#0B3B70;color:#fff;border-radius:16px;padding:20px 12px;text-align:center;font-weight:800;font-size:1.05rem}#ll-menu b{display:block;font-size:2rem}';
  css += '#root .fixed.inset-0.z-50{background:#f6f8fb!important;backdrop-filter:none!important;padding:0!important;align-items:stretch!important}'
    + 'html.dark #root .fixed.inset-0.z-50{background:#020617!important}'
    + '#root .fixed.inset-0.z-50>div{max-width:900px!important;width:100%!important;max-height:100%!important;height:100%!important;margin:0 auto!important;border-radius:0!important;overflow-y:auto!important}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  var pages = [['🔑', 'Je cherche un logement', '/guide-locataire.html'], ['🏠', 'Publier mon bien', '/espace-pro.html'],
    ['🤝', 'Guide agent', '/guide-agent.html'], ['❓', 'Questions fréquentes', '/faq.html'], ['ℹ️', 'Qui sommes-nous', '/a-propos.html'], ['📞', 'Nous contacter', '/contact.html']];
  function bloc(main, mot) {
    return [].find.call(main.children, function (c) { return c.textContent.toLowerCase().indexOf(mot) >= 0 && c.id !== 'll-menu'; });
  }
  function ranger() {
    var main = document.querySelector('#root main'); if (!main) return;
    [].forEach.call(document.querySelectorAll('.ll-off'), function (e) { e.classList.remove('ll-off'); });   // React réutilise les blocs : on repart de zéro
    var faq = document.getElementById('faq-section'); if (faq) faq.classList.add('ll-off');
    [].forEach.call(main.querySelectorAll('h2,h3'), function (h) {
      if (!/conseils pour louer|sélection premium/i.test(h.textContent)) return;
      var b = h.closest('section'); if (b && b !== main && !/toutes les annonces/i.test(b.textContent)) b.classList.add('ll-off');
    });
    [].forEach.call(document.querySelectorAll('#root button'), function (x) {   // « Tout » sélectionné : était blanc sur blanc
      if (/(Tout|Villas|Appartements|Studios|Chambres|Maisons|Terrains|Bureaux)/.test(x.textContent) && x.textContent.length < 30) { if (/text-white/.test(x.className)) x.style.setProperty('background', '#0B3B70', 'important'); else x.style.removeProperty('background'); }
    });
    [].forEach.call(main.querySelectorAll('button'), function (x) {
      if (/^(Publier une annonce \(|Alerte Prix$|Partager le site)/i.test(x.textContent.trim())) x.classList.add('ll-off');
    });
    videos();
    var liste = bloc(main, 'toutes les annonces'), g = liste && liste.querySelector('.grid');
    if (g) g.classList.add('ll-cartes');
    var prix = [].find.call(document.querySelectorAll('#root span, #root div'), function (e) { return !e.children.length && /budget loyer/i.test(e.textContent); });
    if (prix && prix.parentElement.parentElement) prix.parentElement.parentElement.classList.add('ll-off');
    if (false) {
      var n = document.createElement('nav'); n.id = 'll-menu';
      n.innerHTML = pages.map(function (p) { return '<a href="' + p[2] + '"><b>' + p[0] + '</b>' + p[1] + '</a>'; }).join('');
      main.appendChild(n);
    }
  }
  var VIDEOS = [];
  function videos() {
    [].forEach.call(document.querySelectorAll('#root h3'), function (h) {
      var v = VIDEOS.filter(function (x) { return x.title === h.textContent.trim(); })[0];
      if (!v || h.parentElement.querySelector('.ll-video')) return;
      var a = document.createElement('a'); a.className = 'll-video'; a.href = v.videoUrl; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = '🎬 Voir la vidéo'; a.style.cssText = 'display:block;font-weight:800;padding:8px 0';
      h.parentElement.appendChild(a);
    });
  }
  fetch((window.LOME_API || 'https://script.google.com/macros/s/AKfycbwchJVAB5a1Qm7-Oq6IKfH0uNezoRXCa_KYncTu-J7DO_9ErZrh5by4diClI2C_Bcz5/exec') + '?action=public')
    .then(function (r) { return r.json(); }).then(function (r) { VIDEOS = (r.listings || []).filter(function (x) { return /^https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/preview$/.test(x.videoUrl || ''); }); ranger(); }).catch(function () {});
  document.addEventListener('click', function () { setTimeout(ranger, 60); }, true);
  new MutationObserver(ranger).observe(document.getElementById('root') || document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-ll'] });
  ranger();
})();
