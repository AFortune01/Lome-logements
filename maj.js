(function(){var U="https://script.google.com/macros/s/AKfycbwchJVAB5a1Qm7-Oq6IKfH0uNezoRXCa_KYncTu-J7DO_9ErZrh5by4diClI2C_Bcz5/exec",K="lome_maj_ok";
function check(){fetch(U+"?action=public&t="+Date.now()).then(function(r){return r.json()}).then(function(r){
var id=r&&r.siteSettings&&r.siteSettings.updateBannerId,el=document.getElementById("majbar");
if(!id||localStorage.getItem(K)===id){if(el)el.remove();return}if(el)return;
el=document.createElement("button");el.id="majbar";el.style.cssText="position:fixed;top:env(safe-area-inset-top,0);left:0;right:0;z-index:2147483646;background:#f7cf5a;color:#08182e;border:0;padding:12px;font-weight:700;overflow:hidden;white-space:nowrap";
el.innerHTML="<span style='display:inline-block'>🔄 Nouvelle mise à jour disponible : touchez ici pour actualiser</span>";
el.onclick=function(){localStorage.setItem(K,id);var s=window.caches?caches.keys().then(function(k){return Promise.all(k.map(function(c){return caches.delete(c)}))}):Promise.resolve();s=s.then(function(){return navigator.serviceWorker?navigator.serviceWorker.getRegistrations().then(function(l){return Promise.all(l.map(function(x){return x.unregister()}))}):null});s.finally(function(){location.reload()})};
document.body.appendChild(el);el.firstChild.animate([{transform:"translateX(100%)"},{transform:"translateX(-100%)"}],{duration:11000,iterations:Infinity})}).catch(function(){})}
check();setInterval(check,60000)})();
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button");
if(!b||!(b.type==="submit"||/suivant|continuer|publier|valider|envoyer|inscri|paiement/i.test(b.textContent)))return;
setTimeout(function(){var l=document.querySelectorAll('input[class*="border-rose"],select[class*="border-rose"],textarea[class*="border-rose"],input[class*="border-red"],select:invalid,input:invalid,p[class*="text-rose"],p[class*="text-red"],div[class*="bg-rose-50"]');
for(var i=0;i<l.length;i++){var x=l[i];if(x.offsetParent){x.scrollIntoView({behavior:"smooth",block:"center"});if(x.focus)x.focus({preventScroll:true});break}}},200)},false);
(function(){var f=document.querySelector("footer");function add(){f=document.querySelector("footer");if(!f)return setTimeout(add,1000);if(document.getElementById("sig"))return;
var b=document.createElement("button");b.id="sig";b.type="button";b.textContent="⚠️ Signaler une annonce";b.style.cssText="display:block;margin:12px auto;padding:10px 16px;border-radius:12px;border:1px solid #ef4444;color:#ef4444;background:transparent;font-weight:700";
b.onclick=function(){var r=prompt("Référence ou titre de l'annonce :");if(!r)return;var w=prompt("Quel est le problème ?");if(!w)return;
fetch("https://script.google.com/macros/s/AKfycbwchJVAB5a1Qm7-Oq6IKfH0uNezoRXCa_KYncTu-J7DO_9ErZrh5by4diClI2C_Bcz5/exec",{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"report",ref:r,reason:w})}).then(function(x){return x.json()}).then(function(x){alert(x.ok?"Merci, signalement envoyé.":"Envoi impossible. Décrivez le problème (5 caractères minimum).")}).catch(function(){alert("Pas de connexion.")})};f.appendChild(b)}add()})();
