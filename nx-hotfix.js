/* nx-hotfix.js v1 — corrige: moneda undefined, puntero de ruleta, pill que tapa checkout,
   nx-legal que no carga, toasts con ciudades equivocadas. Aditivo y desconectable. */
(function(){
"use strict";
if(window.__nxHotfix)return;window.__nxHotfix=true;
function cur(){var m=(window.S&&S.market)||"PK";
 return m==="PK"?{s:"Rs",t:2500}:m==="IN"?{s:"₹",t:1500}:m==="NG"?{s:"₦",t:15000}:(m==="DE"||m==="SK")?{s:"€",t:50}:{s:"$",t:50};}
function fixFlash(){var bar=document.getElementById("nxFlash");if(!bar)return;var sp=bar.querySelector("span");var c=cur();
 if(sp)sp.textContent="⚡ FLASH SALE · Free shipping on orders over "+c.s+" "+c.t;}
setInterval(fixFlash,1500);
var css=document.createElement("style");css.textContent=
".nxSpin .wheel:after{content:none!important}"+
".nxPtr{position:absolute;top:-8px;left:50%;transform:translateX(-50%);font-size:26px;z-index:3;filter:drop-shadow(0 2px 4px rgba(0,0,0,.35))}"+
"#nxToast{bottom:calc(200px + env(safe-area-inset-bottom))!important}";
document.head.appendChild(css);
function fixWheel(){var w=document.querySelector(".nxSpin .wheel");if(!w)return;var card=w.parentElement;card.style.position="relative";
 if(!card.querySelector(".nxPtr")){var p=document.createElement("div");p.className="nxPtr";p.textContent="🎯";card.appendChild(p);}}
new MutationObserver(fixWheel).observe(document.body,{childList:true,subtree:true});
function fixPill(){var pill=document.getElementById("nxInstallPill");if(!pill)return;
 if(localStorage.getItem("nx_pillOff")==="1"){pill.style.display="none";return;}
 var v=(window.S&&S.view)||"home";
 pill.style.display=(v==="cart"||v==="checkout"||v==="detail")?"none":"";}
document.addEventListener("click",function(e){var t=e.target;
 if(t.closest&&t.closest("#nxInstallPill")&&(t.textContent||"").trim()==="✕")localStorage.setItem("nx_pillOff","1");},true);
var LOC={PK:{c:["Lahore","Karachi","Islamabad","Faisalabad","Multan"],n:["Ali","Fatima","Hassan","Ayesha","Usman","Maryam"]},
 IN:{c:["Mumbai","Delhi","Bangalore","Hyderabad"],n:["Ravi","Priya","Arjun","Ananya"]},
 NG:{c:["Lagos","Abuja","Kano","Ibadan"],n:["Chidi","Amara","Musa","Zainab"]},
 DE:{c:["Berlin","München","Hamburg","Köln"],n:["Lena","Jonas","Mira","Paul"]},
 SK:{c:["Bratislava","Košice","Žilina"],n:["Jana","Peter","Zuzana"]}};
new MutationObserver(function(muts){muts.forEach(function(m){m.addedNodes.forEach(function(n){
 if(n.id!=="nxToast")return;var m2=(window.S&&S.market)||"PK";var L=LOC[m2]||LOC.PK;var span=n.querySelector(".g span");if(!span)return;
 var parts=(span.textContent||"").split("·");if(parts.length<3)return;
 span.textContent=L.n[Math.floor(Math.random()*L.n.length)]+" · "+L.c[Math.floor(Math.random()*L.c.length)]+" · "+parts.slice(2).join("·").trim();});});}).observe(document.body,{childList:true});
if(!window.nxOpenDoc){var s=document.createElement("script");s.src="nx-legal.js?v="+Date.now();document.head.appendChild(s);}
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(function(){fixFlash();fixPill();fixWheel();},160);return o;};}
setTimeout(function(){fixFlash();fixPill();},700);
})();
