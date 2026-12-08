/* NexusShop Future UI v3 — layout fix + hamburger + futuristic theme + honesty pass */
(function(){
"use strict";
try{if("Notification" in window&&Notification.requestPermission){var orig=Notification.requestPermission.bind(Notification);Notification.requestPermission=function(){return window.__nxAllowNotif?orig():Promise.resolve(Notification.permission||"default");};}}catch(e){}
var CSS=`
:root{--nx-nav-h:62px;--nx-head-h:54px;--nx-safe:env(safe-area-inset-bottom);
--bg:#070b14;--bg2:#0b1220;--card:rgba(15,23,40,.78);--sf:#0e1a2c;--ln:rgba(94,234,212,.16);--border:rgba(94,234,212,.16);
--ink:#e6f1ff;--ink2:#c3d0e0;--muted:#8fa3b8;--mut:#8fa3b8;--grn:#00e5a0;--gold:#7c5cff;--teal:#22d3ee;--grn2:#22d3ee;
color-scheme:dark}
html{scroll-behavior:smooth}
body{background:#070b14!important;background-image:radial-gradient(1200px 500px at 80% -10%,rgba(124,92,255,.16),transparent 60%),radial-gradient(900px 420px at -10% 30%,rgba(34,211,238,.12),transparent 60%),linear-gradient(rgba(148,163,184,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.05) 1px,transparent 1px)!important;background-size:auto,auto,44px 44px,44px 44px!important;color:var(--ink)!important;padding-bottom:calc(var(--nx-nav-h) + 18px + var(--nx-safe))!important}
.card,main .card{background:var(--card)!important;border:1px solid var(--ln)!important;border-radius:18px!important;backdrop-filter:blur(14px);box-shadow:0 12px 40px rgba(0,0,0,.45),0 0 0 1px rgba(0,229,160,.05)!important;color:var(--ink)!important}
.card h2,.card h2.t,.card b{color:var(--ink)!important}
.card p,.card span,.card small,.card div{color:inherit}
.btn{background:linear-gradient(135deg,#00e5a0,#22d3ee)!important;color:#041018!important;border:0!important;font-weight:800!important;border-radius:14px!important;box-shadow:0 0 18px rgba(0,229,160,.30)!important}
.btn.gh,.btn.wa,.btn.ghost{background:transparent!important;border:1.5px solid rgba(0,229,160,.55)!important;color:#00e5a0!important;box-shadow:none!important}
.btn.wa:hover{background:rgba(0,229,160,.10)!important}
header{position:sticky!important;top:0!important;z-index:60!important;display:flex!important;flex-wrap:nowrap;align-items:center;gap:8px;padding:8px 12px!important;background:rgba(7,11,20,.86)!important;backdrop-filter:blur(16px);border-bottom:1px solid rgba(34,211,238,.14)!important}
header .nx-logo,header [class*="logo"]{font-family:Georgia,serif;font-weight:800;letter-spacing:.4px;background:linear-gradient(90deg,#e6f1ff 40%,#22d3ee 60%,#7c5cff);-webkit-background-clip:text;background-clip:text;color:transparent!important}
header input{background:var(--sf)!important;border:1px solid var(--ln)!important;color:var(--ink)!important;border-radius:999px!important;font-size:13px!important;min-width:90px;flex:1 1 120px}
header .icb,header #nxGear,header #langB,header button{background:var(--sf)!important;border:1px solid var(--ln)!important;color:var(--ink)!important;height:34px;min-width:34px;border-radius:999px}
#nxBurger{order:-1;display:flex;flex-direction:column;justify-content:center;gap:4px;width:38px;height:38px;flex:0 0 38px;border-radius:12px!important;background:var(--sf)!important;border:1px solid var(--ln)!important;cursor:pointer;padding:0 9px}
#nxBurger span{display:block;height:2px;border-radius:2px;background:linear-gradient(90deg,#00e5a0,#22d3ee)}
#nxDrawer{position:fixed;inset:0 auto 0 0;width:min(320px,86vw);z-index:96;background:rgba(7,11,20,.94);backdrop-filter:blur(18px);border-right:1px solid rgba(34,211,238,.18);padding:14px;overflow-y:auto;transform:translateX(-102%);transition:transform .28s cubic-bezier(.2,.9,.25,1)}
#nxDrawer.on{transform:none}
#nxDrawer .nx-dhead{display:flex;align-items:center;justify-content:space-between;font-weight:800;color:var(--ink);margin:2px 4px 10px}
#nxDrawer .nx-dhead button{width:32px;height:32px;border-radius:10px;background:var(--sf);border:1px solid var(--ln);color:var(--ink);cursor:pointer}
.nx-drow{display:flex;align-items:center;gap:10px;padding:8px;margin:8px 0;border:1px solid var(--ln);border-radius:14px;background:var(--sf)}
.nx-drow > *{flex:1;height:40px;border-radius:12px!important}
#nxScrim{position:fixed;inset:0;z-index:95;background:rgba(3,6,12,.55);backdrop-filter:blur(2px);opacity:0;pointer-events:none;transition:opacity .25s}
#nxScrim.on{opacity:1;pointer-events:auto}
#axNav.axnav{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;display:grid!important;grid-auto-flow:column;grid-auto-columns:1fr;align-items:stretch;height:calc(58px + var(--nx-safe))!important;padding:4px 6px calc(4px + var(--nx-safe))!important;background:rgba(7,11,20,.92)!important;backdrop-filter:blur(16px);border-top:1px solid rgba(34,211,238,.16)!important;z-index:70!important;box-shadow:0 -8px 26px rgba(0,0,0,.5)!important;border-radius:0!important}
#axNav.axnav button{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;background:transparent;color:var(--muted)!important;font-size:10px;font-weight:700;border-radius:12px;margin:2px;cursor:pointer}
#axNav.axnav button span{font-size:19px;line-height:1}
#axNav.axnav button.on,#axNav.axnav button[class*="on"]{background:rgba(0,229,160,.14);color:#00e5a0!important;box-shadow:inset 0 0 0 1px rgba(0,229,160,.35)}
#nxWaFloat{left:auto!important;right:12px!important;bottom:calc(var(--nx-nav-h) + 14px + var(--nx-safe))!important;z-index:65!important;box-shadow:0 0 0 2px rgba(37,211,102,.35),0 10px 26px rgba(0,0,0,.5)!important}
.nx-fab2{left:auto!important;right:12px!important;bottom:calc(var(--nx-nav-h) + 72px + var(--nx-safe))!important;z-index:65!important;overflow:visible!important;box-shadow:0 0 0 2px rgba(124,92,255,.4),0 10px 26px rgba(0,0,0,.5)!important}
.nx-fab2 [class*="badge"],.nx-fab2 .dot{position:absolute;top:-4px;right:-4px;z-index:2}
#nxToast,.nx-toast{position:fixed!important;top:calc(var(--nx-head-h) + 10px)!important;bottom:auto!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;z-index:97!important;max-width:min(92vw,420px)!important;pointer-events:none;background:rgba(10,16,28,.92)!important;border:1px solid rgba(34,211,238,.35)!important;color:#e6f1ff!important;border-radius:999px!important;backdrop-filter:blur(10px)}
.nx-demobar{display:flex!important;align-items:center;gap:8px;font-size:11px!important;padding:5px 12px!important;margin:0!important;background:rgba(120,84,0,.25)!important;color:#ffd479!important;border-bottom:1px solid rgba(255,212,121,.25)!important}
.nx-demobar .nx-x{margin-inline-start:auto;border:0;background:transparent;font-size:15px;line-height:1;cursor:pointer;padding:2px 6px;color:inherit}
#nxCatBar{top:var(--nx-head-h)!important;background:rgba(7,11,20,.86)!important;border-bottom:1px solid rgba(34,211,238,.14)!important;backdrop-filter:blur(12px)}
.nxCat{background:var(--sf)!important;border:1px solid var(--ln)!important;color:var(--ink2)!important}
.nxCat.on{background:linear-gradient(135deg,#00e5a0,#22d3ee)!important;color:#041018!important;border-color:transparent!important}
#nxFlash,[id*="flash"]{background:linear-gradient(90deg,#7c5cff,#22d3ee)!important;color:#041018!important}
#nxFooter{background:linear-gradient(160deg,#0b1220,#12203a)!important;border-top:1px solid rgba(34,211,238,.16);margin-bottom:calc(var(--nx-nav-h) + 26px + var(--nx-safe))!important;color:#c3d0e0!important}
.nx-checkoutbar{position:sticky!important;bottom:calc(var(--nx-nav-h) + 10px + var(--nx-safe))!important;z-index:45!important;background:linear-gradient(135deg,#00e5a0,#22d3ee)!important;color:#041018!important;border-radius:14px!important;padding:10px 14px!important;display:flex!important;align-items:center;gap:10px;box-shadow:0 10px 30px rgba(0,229,160,.35);margin:10px 0!important;border:0!important}
.nx-checkoutbar .tot,.nx-checkoutbar .tot span,.nx-checkoutbar .tot b{color:#041018!important}
.nx-checkoutbar .btn{flex:1;background:#041018!important;color:#00e5a0!important;box-shadow:none!important}
.empty{padding:22px 14px!important;text-align:center!important;min-height:0!important;color:var(--muted)!important}
.axov{background:rgba(3,6,12,.66)!important;backdrop-filter:blur(6px)}
.axovcard{background:rgba(12,19,33,.96)!important;border:1px solid rgba(34,211,238,.22)!important;color:var(--ink)!important;border-radius:22px!important}
.axovcard .nx-grad{display:none!important}
.nx-noblur{filter:none!important;-webkit-filter:none!important}
.pr{color:#22d3ee!important;text-shadow:0 0 12px rgba(34,211,238,.45)}
.badge,.st{background:rgba(124,92,255,.18)!important;color:#c9baff!important}
input,select,textarea{background:var(--sf)!important;border:1px solid var(--ln)!important;color:var(--ink)!important}
::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-thumb{background:linear-gradient(#00e5a0,#22d3ee);border-radius:8px}::-webkit-scrollbar-track{background:#0b1220}
.nx-alertrow{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid var(--ln);border-radius:12px;margin-top:8px;background:var(--sf);font-size:13px;cursor:pointer;color:var(--ink)}
@media (max-width:420px){header{gap:6px;padding:6px 8px!important}}
`;
function q(s,r){return (r||document).querySelector(s);}
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function txt(el){return ((el&&el.textContent)||"").trim();}
function low(el){return txt(el).toLowerCase();}
function fixed(el){return getComputedStyle(el).position==="fixed";}
function inject(){var s=document.createElement("style");s.id="nx-ux-style3";s.textContent=CSS;(document.head||document.documentElement).appendChild(s);}
function beacon(){if(sessionStorage.getItem("nx_ux_b3"))return;sessionStorage.setItem("nx_ux_b3","1");setTimeout(function(){if(window.toast)toast("🚀 Future UI v3 active");},900);}
function dedupHeaders(){var hs=qa("header");for(var i=1;i<hs.length;i++)hs[i].style.display="none";}
function fixNav(){var n=q("#axNav");if(n)document.documentElement.style.setProperty("--nx-nav-h",n.offsetHeight+"px");
 var h=qa("header").filter(function(x){return x.style.display!=="none";})[0];if(h)document.documentElement.style.setProperty("--nx-head-h",Math.min(h.offsetHeight,96)+"px");}
function burger(){var h=qa("header").filter(function(x){return x.style.display!=="none";})[0];if(!h||q("#nxBurger"))return;
 var b=document.createElement("button");b.id="nxBurger";b.setAttribute("aria-label","Menu");b.innerHTML="<span></span><span></span><span></span>";
 h.insertBefore(b,h.firstChild);
 var dr=document.createElement("div");dr.id="nxDrawer";var sc=document.createElement("div");sc.id="nxScrim";
 dr.innerHTML='<div class="nx-dhead"><span>☰ Menu</span><button id="nxDrawerX" aria-label="Close">✕</button></div>';
 document.body.appendChild(dr);document.body.appendChild(sc);
 var wrap=function(node,label){var row=document.createElement("div");row.className="nx-drow";row.appendChild(node);dr.appendChild(row);};
 var moved=0;
 var gear=q("#nxGear");if(gear){wrap(gear);moved++;}
 var cart=qa("header button,header a,header div").filter(function(el){return el.querySelector&&el.querySelector("[class*='badge'],.dot,sup")&&/🛍|🛒|cart/i.test(el.textContent+ (el.title||""))|| (el.querySelector&&el.querySelector("[class*='badge']")&&el.closest("header")&&!el.contains(b));})[0];
 if(!cart)cart=qa("header button,header a").filter(function(el){return el.querySelector&&el.querySelector("[class*='badge'],.dot,sup");})[0];
 if(cart&&!cart.contains(b)){wrap(cart);moved++;}
 var av=qa("header button,header div,header a").filter(function(el){var t=txt(el);return t.length===1&&/^[A-Z]$/.test(t)&&el.getBoundingClientRect().width<60;})[0];
 if(av){wrap(av);moved++;}
 var pill=qa("header button,header div,header span").filter(function(el){return /global|nigeria|pakistan|négeria|globálne|वैश्विक|india|slovensko/i.test(low(el))&&txt(el).length<24&&el.children.length<=3;})[0];
 if(pill){wrap(pill);moved++;}
 var open=function(on){dr.classList.toggle("on",on);sc.classList.toggle("on",on);};
 b.onclick=function(){open(!dr.classList.contains("on"));};
 sc.onclick=function(){open(false);};
 var x=q("#nxDrawerX");if(x)x.onclick=function(){open(false);};
 window.__nxDrawerOpen=open;}
function fixFabs(){qa("button,a,div").forEach(function(el){if(el.id==="nxWaFloat"||el.classList.contains("nx-fab2"))return;var cs=getComputedStyle(el);var r=el.getBoundingClientRect();
 if(cs.position==="fixed"&&r.width>=44&&r.width<=84&&Math.abs(r.width-r.height)<14&&parseFloat(cs.borderRadius)>=r.width/2-8&&r.top>window.innerHeight*0.45&&el.id!=="axNav"&&!el.closest("#nxDrawer")){el.classList.add("nx-fab2");}});}
function fixFlash(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);var n;var sym=(window.S&&({PK:"Rs ",IN:"₹",NG:"₦",DE:"€ ",SK:"€ "}[S.market]))||"$";
 while(n=w.nextNode()){var t=n.nodeValue;if(!t||t.indexOf("undefined")<0)continue;var nt=t.replace(/over\s+undefined\s*/,"over "+sym).replace(/undefined\s*/g,"");if(nt!==t)n.nodeValue=nt;}}
function killSproof(){qa("body *").forEach(function(el){if(!fixed(el))return;var r=el.getBoundingClientRect();if(r.height>150||r.height<28)return;
 if(/just bought|práve kúpil|just now|koupil/i.test(low(el))){el.remove();}});}
function fixToasts(){qa("body *").forEach(function(el){if(el.id==="nxToast"||el.classList.contains("nx-toast")||!fixed(el))return;var cs=getComputedStyle(el);if(parseInt(cs.zIndex||"0",10)<40)return;var r=el.getBoundingClientRect();if(r.width<40||r.height<16||r.height>150)return;
 if(/just bought|práve kúpil/i.test(low(el)))return;el.classList.add("nx-toast");setTimeout(function(){if(el.parentNode)el.remove();},3500);});}
function fixDemoBar(){var bar=qa("div,p,section").filter(function(el){return /demo mode|demo režim|demo rezim|डेमो मोड|mode: every product/i.test(low(el))&&txt(el).length<170&&el.children.length<=4&&!el.closest(".axov")&&!el.closest("#nxDrawer");})[0];
 if(!bar||bar.classList.contains("nx-demobar"))return;bar.classList.add("nx-demobar");
 if(localStorage.getItem("nx_demo_hide")==="1"){bar.style.display="none";return;}
 var x=document.createElement("button");x.className="nx-x";x.setAttribute("aria-label","Dismiss");x.textContent="✕";
 x.onclick=function(ev){ev.stopPropagation();bar.style.display="none";localStorage.setItem("nx_demo_hide","1");};bar.appendChild(x);}
function fixCheckout(){var btn=qa("button,a").filter(function(b){return /^(→\s*)?(checkout|pokladňa|pokladna|चेकआउट)$/i.test(txt(b))&&b.offsetParent&&!b.closest(".nx-checkoutbar");})[0];
 if(!btn)return;var card=btn.closest(".card")||btn.parentElement;if(!card||card.classList.contains("nx-checkoutbar"))return;
 card.classList.add("nx-checkoutbar");
 var share=card.querySelector("[data-nxshare]");if(share&&card.parentNode)card.parentNode.insertBefore(share,card);
 var groups=qa("main div[style*='border']").filter(function(g){return /order from|objednať od|से ऑर्डर/i.test(low(g));});
 if(groups.length===1){var tot=groups[0].querySelector(".tot");if(tot)tot.style.display="none";}}
function fixBlur(){qa("main b,main strong,main span,main div,main h1,main h2,main h3,main h4").forEach(function(el){if(txt(el).length>1&&/blur/i.test(getComputedStyle(el).filter||""))el.classList.add("nx-noblur");});}
function fixSheets(){qa(".axovcard").forEach(function(c){qa(":scope > *",c).forEach(function(ch){if(ch.offsetHeight<=14&&/gradient/.test(getComputedStyle(ch).backgroundImage))ch.classList.add("nx-grad");});});}
function fixNotifRow(){if(!("Notification" in window)||Notification.permission!=="default")return;var set=q("#nxSetOv")||qa("div,section").filter(function(el){return /admin mode/i.test(low(el))&&/install app/i.test(low(el))&&txt(el).length<600;})[0];
 if(!set||q(".nx-alertrow"))return;var row=document.createElement("button");row.className="nx-alertrow";row.textContent="🔔 Enable order alerts (notifications)";
 row.onclick=function(){window.__nxAllowNotif=true;Notification.requestPermission().then(function(p){row.textContent="🔔 Alerts: "+p;});};set.appendChild(row);}
function scan(){try{dedupHeaders();fixNav();burger();fixFabs();fixFlash();killSproof();fixToasts();fixDemoBar();fixCheckout();fixBlur();fixSheets();fixNotifRow();}catch(e){}}
var t=null;function deb(){clearTimeout(t);t=setTimeout(scan,200);}
inject();beacon();
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",scan);else scan();
window.addEventListener("load",scan);window.addEventListener("resize",deb);
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(scan,150);return o;};}
try{new MutationObserver(function(ms){ms.forEach(function(m){Array.prototype.forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&fixed(n)&&/just bought|práve kúpil/i.test(low(n)))n.remove();});});deb();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","style","lang"]});}catch(e){}
var n=0;var iv=setInterval(function(){scan();if(++n>8)clearInterval(iv);},1100);
})();
