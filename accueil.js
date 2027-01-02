/* V58 : accueil allégé, textes plus gros, cartes centrées, menu vers les pages */
(function () {
  var css = 'html{font-size:112.5%}@media(min-width:640px) and (max-width:1023px){html{font-size:100%}}[class*="text-[9px]"],[class*="text-[10px]"],[class*="text-[11px]"]{font-size:13px!important}'
    + '.ll-off{display:none!important}.ll-cartes{display:flex!important;flex-wrap:wrap;justify-content:center}.ll-cartes>*{flex:1 1 300px;max-width:440px}'
    + '#ll-menu{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-top:24px}'
    + '#ll-menu a{background:#0B3B70;color:#fff;border-radius:16px;padding:20px 12px;text-align:center;font-weight:800;font-size:1.05rem}#ll-menu b{display:block;font-size:2rem}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
  var pages = [['🔑', 'Je cherche un logement', '/guide-locataire.html'], ['🏠', 'Publier mon bien', '/espace-pro.html'],
    ['🤝', 'Guide agent', '/guide-agent.html'], ['❓', 'Questions fréquentes', '/faq.html'], ['ℹ️', 'Qui sommes-nous', '/a-propos.html'], ['📞', 'Nous contacter', '/contact.html']];
  function bloc(main, mot) {
    return [].find.call(main.children, function (c) { return c.textContent.toLowerCase().indexOf(mot) >= 0 && c.id !== 'll-menu'; });
  }
  function ranger() {
    var main = document.querySelector('#root main'); if (!main) return;
    ['faq-section'].forEach(function (id) { var e = document.getElementById(id); if (e) e.classList.add('ll-off'); });
    ['conseils pour louer', 'sélection premium'].forEach(function (m) { var e = bloc(main, m); if (e && e.textContent.toLowerCase().indexOf('toutes les annonces') < 0) e.classList.add('ll-off'); });
    var liste = bloc(main, 'toutes les annonces'), g = liste && liste.querySelector('.grid');
    if (g) g.classList.add('ll-cartes');
    var prix = [].find.call(document.querySelectorAll('#root span, #root div'), function (e) { return !e.children.length && /budget loyer/i.test(e.textContent); });
    if (prix && prix.parentElement.parentElement) prix.parentElement.parentElement.classList.add('ll-off');
    if (liste && !document.getElementById('ll-menu')) {
      var n = document.createElement('nav'); n.id = 'll-menu';
      n.innerHTML = pages.map(function (p) { return '<a href="' + p[2] + '"><b>' + p[0] + '</b>' + p[1] + '</a>'; }).join('');
      main.appendChild(n);
    }
  }
  new MutationObserver(ranger).observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
  ranger();
})();
