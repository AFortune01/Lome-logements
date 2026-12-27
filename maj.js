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
(function(){function fill(u,el){try{if(!/wa\.me|api\.whatsapp\.com/.test(u)||/[?&]text=[^&]/.test(u))return u;var box=el&&el.closest&&el.closest('.card,.sheet,[role=dialog],article'),h=box&&box.querySelector('h1,h2,h3,b'),t=h?h.textContent.trim().slice(0,80):"";
var msg=(window.LOME_WA||"Bonjour, je vous contacte depuis LOMÉ-LOGEMENTS")+(t?" au sujet de : "+t:"")+".";return u+(u.indexOf("?")<0?"?":"&")+"text="+encodeURIComponent(msg)}catch(e){return u}}
var last;document.addEventListener("click",function(e){last=e.target;var a=e.target.closest&&e.target.closest("a[href]");if(a)a.href=fill(a.href,a)},true);
var o=window.open;window.open=function(u,n,f){return o.call(window,typeof u==="string"?fill(u,last):u,n,f)}})();
