/* Conseils aux visiteurs, avec filtres */
(function () {
  var D = [['L', 'Visitez le logement avant de verser le moindre franc.'],
    ['L', 'Faites écrire le loyer, la caution, les avances et la durée.'],
    ['L', 'Testez l’eau, l’électricité, les portes et regardez les traces d’humidité.'],
    ['A', 'Demandez le document de propriété et faites-le vérifier par un notaire avant de payer.'],
    ['A', 'Vérifiez les limites du terrain sur place, avec un géomètre.'],
    ['A', 'Refusez de payer sous pression ou « pour réserver » sans reçu.'],
    ['P', 'Publiez des photos récentes et le vrai prix.'],
    ['P', 'Signalez dès que le bien est loué ou vendu.'],
    ['P', 'Ne communiquez jamais votre mot de passe ni votre code de secours.']];
  var F = [['', 'Tous'], ['L', 'Location'], ['A', 'Achat'], ['P', 'Propriétaire']], box;
  function el(t, x, c) { var n = document.createElement(t); n.textContent = x || ''; n.style.cssText = c || ''; return n; }
  function build() {
    var s = el('section', '', 'max-width:760px;margin:24px auto;padding:20px 16px;box-sizing:border-box;width:calc(100% - 24px);border:1px solid #cbd5e1;border-radius:16px;background:#fff;color:#0f172a');
    var bar = el('div', '', 'display:flex;flex-wrap:wrap;gap:8px;margin:12px 0'), ul = el('ul', '', 'margin:0;padding-left:20px;list-style:disc;line-height:1.6');
    function show(k) {
      ul.replaceChildren.apply(ul, D.filter(function (d) { return !k || d[0] === k; }).map(function (d) { return el('li', d[1]); }));
      [].forEach.call(bar.children, function (b) { var on = b.dataset.k === k; b.style.background = on ? '#0B3B70' : '#e2e8f0'; b.style.color = on ? '#fff' : '#0f172a'; b.setAttribute('aria-pressed', on); });
    }
    F.forEach(function (f) { var b = el('button', f[1], 'border:0;border-radius:99px;padding:10px 14px;font-weight:700;cursor:pointer'); b.type = 'button'; b.dataset.k = f[0]; b.onclick = function () { show(f[0]); }; bar.append(b); });
    s.append(el('h2', 'Conseils aux visiteurs', 'font-size:20px;font-weight:800;margin:0'), bar, ul); show(''); return s;
  }
  function place() {
    var f = document.querySelector('#root footer');
    if (f && !(box && box.isConnected)) { box = box || build(); f.parentNode.insertBefore(box, f); }
  }
  new MutationObserver(place).observe(document.documentElement, { childList: true, subtree: true });
})();
