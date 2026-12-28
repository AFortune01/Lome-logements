(function(){var U="https://script.google.com/macros/s/AKfycbwchJVAB5a1Qm7-Oq6IKfH0uNezoRXCa_KYncTu-J7DO_9ErZrh5by4diClI2C_Bcz5/exec",K="lome_maj_ok";
function check(){fetch(U+"?action=public&t="+Date.now()).then(function(r){return r.json()}).then(function(r){
var id=r&&r.siteSettings&&r.siteSettings.updateBannerId,el=document.getElementById("majbar");
if(!id||localStorage.getItem(K)===id){if(el)el.remove();return}if(el)return;
el=document.createElement("button");el.id="majbar";el.style.cssText="position:fixed;top:env(safe-area-inset-top,0);left:0;right:0;z-index:2147483646;background:#f7cf5a;color:#08182e;border:0;padding:12px;font-weight:700;overflow:hidden;white-space:nowrap";
el.innerHTML="<span style='display:inline-block'>🔄 Nouvelle mise à jour disponible : touchez ici pour actualiser</span>";
el.onclick=function(){localStorage.setItem(K,id);var s=window.caches?caches.keys().then(function(k){return Promise.all(k.filter(function(c){return!/^lome-/.test(c)}).map(function(c){return caches.delete(c)}))}):Promise.resolve();s=s.then(function(){return navigator.serviceWorker?navigator.serviceWorker.getRegistrations().then(function(l){return Promise.all(l.map(function(x){return x.unregister()}))}):null});s.finally(function(){location.reload()})};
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
(function(){var SEL='.sheet,.modal,#sheet>*,.fixed.inset-0',n=0,skip=false;
function open_(){return [].filter.call(document.querySelectorAll(SEL),function(x){var r=x.getBoundingClientRect();return r.width>innerWidth*.6&&r.height>innerHeight*.3&&getComputedStyle(x).visibility!=="hidden"})}
new MutationObserver(function(){var c=open_().length;if(c>n)history.pushState({ov:1},"");n=c}).observe(document.documentElement,{childList:true,subtree:true});
function close_(m){if(m.classList.contains("sheet")){m.remove();return true}var l=m.querySelectorAll("button");for(var i=0;i<l.length;i++){var b=l[i],t=(b.textContent+" "+(b.getAttribute("aria-label")||"")).trim();if(/^(×|✖)|fermer|annuler|close/i.test(t)||(!t&&b.querySelector("svg[class*='x']"))){b.click();return true}}return false}
document.addEventListener("click",function(e){if(skip)return;var t=e.target.closest&&e.target.closest(".tabs button,#tabs button");if(!t)return;var l=[].slice.call(t.parentNode.children),a=l.findIndex(function(x){return /\b(on|active)\b/.test(x.className)});if(a>-1&&l[a]!==t)history.pushState({i:l[a].textContent},"")},true);
var cur=null;addEventListener("popstate",function(e){var m=open_();if(m.length){close_(m[m.length-1]);return}var s=e.state;
if(s&&s.tab&&window.lomeTab)window.lomeTab(s.tab);else if(window.lomeTab&&window.lomeHome)window.lomeHome();
var b=[].filter.call(document.querySelectorAll(".tabs button,#tabs button"),function(x){return s&&s.i?x.textContent===s.i:false})[0];
if(!s){var f=document.querySelector(".tabs button,#tabs button");if(f&&!/\b(on|active)\b/.test(f.className))b=f}if(b){skip=true;b.click();skip=false}})})();
(function(){var k=0;function send(t){if(k++>2||!t||/Script error|ResizeObserver/.test(t))return;fetch("https://script.google.com/macros/s/AKfycbwchJVAB5a1Qm7-Oq6IKfH0uNezoRXCa_KYncTu-J7DO_9ErZrh5by4diClI2C_Bcz5/exec",{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"client_error",page:location.pathname,text:String(t).slice(0,200)})}).catch(function(){})}
addEventListener("error",function(e){send(e.message)});addEventListener("unhandledrejection",function(e){send(e.reason&&e.reason.message)})})();
(function(){if(location.pathname.indexOf("espace-pro")>-1)return;var U='https://script.google.com/macros/s/AKfycbwchJVAB5a1Qm7-Oq6IKfH0uNezoRXCa_KYncTu-J7DO_9ErZrh5by4diClI2C_Bcz5/exec',K="lome_alert_seen",last="";
function read(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function show(t){var d=document.createElement("button");d.type="button";d.textContent="🔔 "+t+" (toucher pour voir)";d.style.cssText="position:fixed;left:12px;right:12px;bottom:80px;z-index:2147483645;background:#0b3b70;color:#fff;border:0;border-radius:14px;padding:14px;font-weight:700";document.body.appendChild(d);return d}
function check(){var al=read("lome_logements_price_alerts",[]);if(!al.length)return;var sig=JSON.stringify(al);
if(sig!==last&&window.Notification&&Notification.permission==="default")Notification.requestPermission();last=sig;
fetch(U+"?action=public&t="+Date.now()).then(function(r){return r.json()}).then(function(r){var seen=read(K,{});
var hit=(r.listings||[]).filter(function(l){return!l.rented&&al.some(function(a){var k=l.id+"|"+a.neighborhood+"|"+a.category+"|"+a.maxPrice;if(seen[k])return false;
var ok=(a.neighborhood==="all"||a.neighborhood===l.neighborhood)&&(a.category==="all"||a.category===l.category)&&Number(l.price)<=Number(a.maxPrice);if(ok)seen[k]=1;return ok})});
if(!hit.length)return;localStorage.setItem(K,JSON.stringify(seen));var t=hit.length===1?"Bien disponible : "+hit[0].title:hit.length+" biens correspondent à votre alerte";
var url="/?logement="+encodeURIComponent(hit[0].id);show(t).onclick=function(){location.href=url};
if(window.Notification&&Notification.permission==="granted"&&navigator.serviceWorker)navigator.serviceWorker.ready.then(function(s){s.showNotification("LOMÉ-LOGEMENTS",{body:t,tag:"alerte-lome"})})}).catch(function(){})}
document.addEventListener("submit",function(){setTimeout(check,800)},true);setTimeout(check,3000);setInterval(check,60000)})();
(function(){function st(){var b=document.getElementById("horsligne");if(navigator.onLine){if(b)b.remove();return}if(b||!document.body)return;b=document.createElement("div");b.id="horsligne";b.textContent="📴 Vous êtes hors ligne : annonces déjà consultées. Contact et publication nécessitent internet.";b.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:2147483646;background:#7c2d12;color:#fff;padding:10px;text-align:center;font-weight:700;font-size:13px";document.body.appendChild(b)}
addEventListener("online",st);addEventListener("offline",st);st()})();
