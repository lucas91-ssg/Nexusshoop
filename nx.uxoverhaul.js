/* NexusShop UX/UI Overhaul v2 — selectores reales (#axNav, #nxToast, #nxWaFloat, #nxFooter, .axovcard, .btn.wa) */
(function(){
"use strict";
try{if("Notification" in window&&Notification.requestPermission){var orig=Notification.requestPermission.bind(Notification);Notification.requestPermission=function(){return window.__nxAllowNotif?orig():Promise.resolve(Notification.permission||"default");};}}catch(e){}
var CSS=`
:root{--nx-nav-h:64px;--nx-head-h:56px;--nx-safe:env(safe-area-inset-bottom)}
body{padding-bottom:calc(var(--nx-nav-h) + 18px + var(--nx-safe))!important}
#axNav.axnav{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;display:grid!important;grid-auto-flow:column;grid-auto-columns:1fr;align-items:stretch;height:calc(58px + var(--nx-safe))!important;padding:4px 6px calc(4px + var(--nx-safe))!important;background:rgba(255,253,247,.97)!important;backdrop-filter:blur(12px);border-top:1px solid var(--ln,#d9d0bb)!important;z-index:70!important;box-shadow:0 -6px 18px rgba(28,43,36,.10)!important;border-radius:0!important}
#axNav.axnav button{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;background:transparent;color:var(--muted,#6b6355);font-size:10px;font-weight:700;border-radius:12px;margin:2px;cursor:pointer}
#axNav.axnav button span{font-size:19px;line-height:1}
#axNav.axnav button.on,#axNav.axnav button[class*="on"]{background:#e5f3ea;color:var(--grn,#1d5c3f)}
#nxWaFloat{left:auto!important;inset-inline-end:12px!important;bottom:calc(var(--nx-nav-h) + 14px + var(--nx-safe))!important;z-index:65!important}
.nx-fab2{inset-inline-end:12px!important;left:auto!important;bottom:calc(var(--nx-nav-h) + 72px + var(--nx-safe))!important;z-index:65!important;overflow:visible!important}
.nx-fab2 [class*="badge"],.nx-fab2 .dot{position:absolute;top:-3px;inset-inline-end:-3px;z-index:2}
#nxToast,.nx-toast{position:fixed!important;top:calc(var(--nx-head-h) + 10px)!important;bottom:auto!important;left:50%!right:auto!important;transform:translateX(-50%)!important;z-index:95!important;max-width:min(92vw,420px)!important;pointer-events:none}
.nx-sproof{position:fixed!important;left:10px!important;right:10px!important;top:auto!important;bottom:calc(var(--nx-nav-h) + 12px + var(--nx-safe))!important;z-index:66!important;max-width:420px!important;margin:0 auto!important;animation:nx-in .25s ease-out}
@keyframes nx-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.nx-demobar{display:flex!important;align-items:center;gap:8px;font-size:11px!important;padding:5px 12px!important;margin:0!important;border-bottom:1px solid #eadfb8!important}
.nx-demobar .nx-x{margin-inline-start:auto;border:0;background:transparent;font-size:15px;line-height:1;cursor:pointer;padding:2px 6px;color:inherit}
header{position:sticky!important;top:0!important;z-index:60!important;display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:8px 12px!important;background:var(--card,#fffdf7)!important;border-bottom:1px solid var(--ln,#d9d0bb)!important}
header input{min-width:110px;flex:1 1 130px;font-size:13px!important}
header .icb,header #nxGear,header #langB,header button{height:34px;min-width:34px;border-radius:999px}
#nxInstallBtn{display:none!important}
#nxCatBar{top:var(--nx-head-h)!important}
#nxFooter{margin-bottom:calc(var(--nx-nav-h) + 26px + var(--nx-safe))!important}
.nx-checkoutbar{position:sticky!important;bottom:calc(var(--nx-nav-h) + 10px + var(--nx-safe))!important;z-index:45!important;background:var(--grn,#1d5c3f)!important;color:#fff!important;border-radius:14px!important;padding:10px 14px!important;display:flex!important;align-items:center;gap:10px;box-shadow:0 10px 24px rgba(13,106,62,.28);margin:10px 0!important;border:0!important}
.nx-checkoutbar .tot,.nx-checkoutbar .tot span,.nx-checkoutbar .tot b{color:#fff!important}
.nx-checkoutbar .btn{flex:1;background:#fff!important;color:var(--grn,#1d5c3f)!important;border:0!important;margin:0!important}
.btn.wa{background:transparent!important;border:1.6px solid var(--grn,#1d5c3f)!important;color:var(--grn,#1d5c3f)!important}
.empty{padding:22px 14px!important;text-align:center!important;min-height:0!important}
.axovcard .nx-grad{display:none!important}
.nx-noblur{filter:none!important;-webkit-filter:none!important}
.nx-alertrow{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid var(--ln,#d9d0bb);border-radius:12px;margin-top:8px;background:var(--card,#fff);font-size:13px;cursor:pointer}
@media (max-width:420px){header{padding:6px 8px!important;gap:4px 6px}}
`;
function q(s,r){return (r||document).querySelector(s);}
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function txt(el){return ((el&&el.textContent)||"").trim();}
function low(el){return txt(el).toLowerCase();}
function fixed(el){return getComputedStyle(el).position==="fixed";}
function inject(){var s=document.createElement("style");s.id="nx-ux-style2";s.textContent=CSS;(document.head||document.documentElement).appendChild(s);}
function beacon(){if(sessionStorage.getItem("nx_ux_beacon"))return;sessionStorage.setItem("nx_ux_beacon","1");setTimeout(function(){if(window.toast)toast("✨ UX overhaul v2 activo");},900);}
function fixNav(){var n=q("#axNav");if(n){document.documentElement.style.setProperty("--nx-nav-h",n.offsetHeight+"px");}
 var h=q("header");if(h)document.documentElement.style.setProperty("--nx-head-h",Math.min(h.offsetHeight,96)+"px");}
function fixFabs(){qa("button,a,div").forEach(function(el){if(el.id==="nxWaFloat"||el.classList.contains("nx-fab2"))return;var cs=getComputedStyle(el);var r=el.getBoundingClientRect();
 if(cs.position==="fixed"&&r.width>=44&&r.width<=84&&Math.abs(r.width-r.height)<14&&parseFloat(cs.borderRadius)>=r.width/2-8&&r.top>window.innerHeight*0.45&&el.id!=="axNav"){el.classList.add("nx-fab2");}});}
function fixDemoBar(){var bar=qa("div,p,section").filter(function(el){return /demo mode|demo režim|demo rezim|डेमो मोड|mode: every product/i.test(low(el))&&txt(el).length<170&&el.children.length<=4&&!el.closest(".axov");})[0];
 if(!bar||bar.classList.contains("nx-demobar"))return;bar.classList.add("nx-demobar");
 if(localStorage.getItem("nx_demo_hide")==="1"){bar.style.display="none";return;}
 var x=document.createElement("button");x.className="nx-x";x.setAttribute("aria-label","Dismiss");x.textContent="✕";
 x.onclick=function(ev){ev.stopPropagation();bar.style.display="none";localStorage.setItem("nx_demo_hide","1");};bar.appendChild(x);}
function fixSproof(){qa("body *").forEach(function(el){if(el.classList.contains("nx-sproof")||!fixed(el))return;var r=el.getBoundingClientRect();if(r.height>140||r.height<28)return;
 if(/just bought|práve kúpil|just now|koupil/i.test(low(el))||el.querySelector("img")){qa(".nx-sproof").forEach(function(o){if(o!==el)o.remove();});el.classList.add("nx-sproof");
  setTimeout(function(){if(el.parentNode)el.remove();},4500);var x=el.querySelector("button");if(x)x.onclick=function(){el.remove();};}});}
function fixToasts(){qa("body *").forEach(function(el){if(el.id==="nxToast")return;if(el.classList.contains("nx-toast")||!fixed(el))return;var cs=getComputedStyle(el);if(parseInt(cs.zIndex||"0",10)<40)return;var r=el.getBoundingClientRect();if(r.width<40||r.height<16||r.height>140)return;
 if(/just bought|práve kúpil/i.test(low(el)))return;el.classList.add("nx-toast");setTimeout(function(){if(el.parentNode)el.remove();},3500);});}
function fixCheckout(){var btn=qa("button,a").filter(function(b){return /^(→\s*)?(checkout|pokladňa|pokladna|चेकआउट)$/i.test(txt(b))&&b.offsetParent&&!b.closest(".nx-checkoutbar");})[0];
 if(!btn)return;var card=btn.closest(".card")||btn.parentElement;if(!card||card.classList.contains("nx-checkoutbar"))return;
 card.classList.add("nx-checkoutbar");
 var share=card.querySelector("[data-nxshare]");if(share&&card.parentNode)card.parentNode.insertBefore(share,card);
 var groups=qa("main div[style*='border:1px solid']").filter(function(g){return /order from|objednať od|से ऑर्डर/i.test(low(g));});
 if(groups.length===1){var tot=groups[0].querySelector(".tot");if(tot)tot.style.display="none";}}
function fixBlur(){qa("main b,main strong,main span,main div,main h1,main h2,main h3,main h4").forEach(function(el){if(txt(el).length>1&&/blur/i.test(getComputedStyle(el).filter||""))el.classList.add("nx-noblur");});}
function fixSheets(){qa(".axovcard").forEach(function(c){qa(":scope > *",c).forEach(function(ch){if(ch.offsetHeight<=14&&/gradient/.test(getComputedStyle(ch).backgroundImage))ch.classList.add("nx-grad");});});}
function fixNotifRow(){if(!("Notification" in window)||Notification.permission!=="default")return;var set=q("#nxSetOv")||qa("div,section").filter(function(el){return /admin mode/i.test(low(el))&&/install app/i.test(low(el))&&txt(el).length<600;})[0];
 if(!set||q(".nx-alertrow"))return;var row=document.createElement("button");row.className="nx-alertrow";row.textContent="🔔 Enable order alerts (notifications)";
 row.onclick=function(){window.__nxAllowNotif=true;Notification.requestPermission().then(function(p){row.textContent="🔔 Alerts: "+p;});};set.appendChild(row);}
function scan(){try{fixNav();fixFabs();fixDemoBar();fixSproof();fixToasts();fixCheckout();fixBlur();fixSheets();fixNotifRow();}catch(e){}}
var t=null;function deb(){clearTimeout(t);t=setTimeout(scan,220);}
inject();beacon();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",scan);else scan();
window.addEventListener("load",scan);window.addEventListener("resize",deb);
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(scan,150);return o;};}
try{new MutationObserver(deb).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","style","lang"]});}catch(e){}
var n=0;var iv=setInterval(function(){scan();if(++n>6)clearInterval(iv);},1200);
})();
