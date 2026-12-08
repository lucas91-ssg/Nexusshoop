/* NexusShop UX/UI Overhaul Layer — fixes layout systemics across all languages/markets.
   Load FIRST (before other nx-*.js) so the notification guard is active. */
(function(){
"use strict";
/* 1) Guard: no notification prompt on load; only on explicit user gesture. */
try{if("Notification" in window&&Notification.requestPermission){
 var orig=Notification.requestPermission.bind(Notification);
 Notification.requestPermission=function(){return window.__nxAllowNotif?orig():Promise.resolve(Notification.permission||"default");};
}}catch(e){}

var CSS=`
:root{--nx-bg:#f4f1e8;--nx-card:#fffdf7;--nx-ink:#1c2b24;--nx-mut:#6b7a72;--nx-line:#e3ddcf;--nx-green:#0d6a3e;--nx-teal:#0e7490;--nx-nav-h:64px;--nx-head-h:56px;--nx-r:16px}
html{scroll-behavior:smooth}
body{padding-bottom:calc(var(--nx-nav-h) + 16px)!important;background:var(--nx-bg)!important;color:var(--nx-ink)!important}
.nx-nav{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;display:grid!important;grid-auto-flow:column;grid-auto-columns:1fr;align-items:stretch;height:calc(56px + env(safe-area-inset-bottom))!important;padding:4px 6px calc(4px + env(safe-area-inset-bottom))!important;background:rgba(255,253,247,.97)!important;backdrop-filter:blur(12px);border-top:1px solid var(--nx-line)!important;z-index:70!important;box-shadow:0 -6px 18px rgba(28,43,36,.08)!important}
.nx-nav a,.nx-nav button{display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;background:transparent;color:var(--nx-mut);font-size:10px;font-weight:600;border-radius:12px;margin:2px;cursor:pointer}
.nx-nav a[class*="on"],.nx-nav button[class*="on"],.nx-nav a[aria-current]{background:#e5f3ea;color:var(--nx-green)}
.nx-fab{position:fixed!important;right:12px!important;left:auto!important;top:auto!important;bottom:calc(var(--nx-nav-h) + 14px + (var(--nx-fab-i,0) * 58px))!important;width:52px!important;height:52px!important;border-radius:50%!important;box-shadow:0 8px 20px rgba(28,43,36,.22)!important;z-index:65!important;display:flex;align-items:center;justify-content:center}
.nx-fab [class*="badge"],.nx-fab .dot{position:absolute;top:-3px;right:-3px;z-index:2}
.nx-toast{position:fixed!important;top:calc(var(--nx-head-h) + 10px)!important;bottom:auto!important;left:50%!important;transform:translateX(-50%)!important;right:auto!important;z-index:90!important;max-width:min(92vw,420px)!important;pointer-events:none}
.nx-sproof{position:fixed!important;left:10px!important;right:10px!important;top:auto!important;bottom:calc(var(--nx-nav-h) + 12px)!important;z-index:66!important;max-width:420px!important;margin:0 auto;animation:nx-in .25s ease-out}
@keyframes nx-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.nx-demobar{display:flex!important;align-items:center;gap:8px;font-size:11px!important;padding:5px 12px!important;background:#fdf3d7!important;color:#8a5a00!important;border-bottom:1px solid #eadfb8!important;margin:0!important}
.nx-demobar .nx-x{margin-left:auto;border:0;background:transparent;font-size:15px;line-height:1;cursor:pointer;color:#8a5a00;padding:2px 6px}
.nx-header{position:sticky!important;top:0!important;z-index:60!important;display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:8px 12px!important;background:var(--nx-card)!important;border-bottom:1px solid var(--nx-line)!important}
.nx-header input,.nx-header [class*="search"]{min-width:120px;flex:1 1 130px}
.nx-header button,.nx-header .nx-pill{height:34px;min-width:34px;border-radius:999px}
.nx-checkoutbar{position:sticky;bottom:calc(var(--nx-nav-h) + 10px);z-index:45;display:flex;align-items:center;gap:10px;background:var(--nx-green);color:#fff;border-radius:14px;padding:10px 14px;margin:10px 0;box-shadow:0 10px 24px rgba(13,106,62,.28)}
.nx-checkoutbar .nx-sum{font-weight:700;font-size:14px;margin:0;color:#fff}
.nx-checkoutbar button{flex:1;background:#fff!important;color:var(--nx-green)!important;border:0!important;border-radius:10px!important;height:40px;font-weight:700;cursor:pointer}
.nx-btn-outline{background:transparent!important;border:1.6px solid var(--nx-green)!important;color:var(--nx-green)!important}
.nx-empty{padding:26px 16px!important;text-align:center!important;min-height:0!important}
.nx-footer{padding-bottom:calc(var(--nx-nav-h) + 110px)!important}
.nx-sheet .nx-grad{display:none!important}
.nx-noblur{filter:none!important;-webkit-filter:none!important}
.nx-alertrow{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid var(--nx-line);border-radius:12px;margin-top:8px;background:var(--nx-card);font-size:13px;cursor:pointer}
@media (max-width:420px){.nx-header{gap:4px 6px;padding:6px 8px!important}.nx-fab{width:48px;height:48px;right:10px}}
`;
function inject(){var s=document.createElement("style");s.id="nx-ux-style";s.textContent=CSS;(document.head||document.documentElement).appendChild(s);}
var q=function(s,r){return (r||document).querySelector(s);};
var qa=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
var txt=function(el){return ((el&&el.textContent)||"").trim();};
var low=function(el){return txt(el).toLowerCase();};
function fixed(el){var cs=getComputedStyle(el);return cs.position==="fixed";}

function fixNav(){
 var cands=qa("nav,div").filter(function(el){
  if(el.classList.contains("nx-nav"))return true;
  var cs=getComputedStyle(el);var r=el.getBoundingClientRect();
  return (cs.position==="fixed"||cs.position==="sticky")&&Math.abs(r.bottom-window.innerHeight)<6&&el.querySelectorAll("a,button").length>=4&&/home|saved|cart|orders|account|होम|सहेजे|कार्ट|ऑर्डर|खाता|domov|uložené|košík|objednávky|účet/i.test(low(el));
 });
 var nav=cands.sort(function(a,b){return b.querySelectorAll("a,button").length-a.querySelectorAll("a,button").length;})[0];
 if(nav){nav.classList.add("nx-nav");document.documentElement.style.setProperty("--nx-nav-h",nav.offsetHeight+"px");}
 return nav;
}
function fixFabs(nav){
 var i=0;
 qa("button,a,div").forEach(function(el){
  if(el.classList.contains("nx-fab"))return;
  var cs=getComputedStyle(el);var r=el.getBoundingClientRect();
  if(cs.position==="fixed"&&r.width>=44&&r.width<=84&&Math.abs(r.width-r.height)<14&&parseFloat(cs.borderRadius)>=r.width/2-8&&r.top>window.innerHeight*0.45&&!el.contains(nav)){
   el.classList.add("nx-fab");el.style.setProperty("--nx-fab-i",i++);
  }
 });
}
function fixHeader(){
 var h=qa("header,div").filter(function(el){return /nexusshop/i.test(low(el))&&el.querySelectorAll("input,button").length>=3&&(getComputedStyle(el).position==="sticky"||getComputedStyle(el).position==="relative"||getComputedStyle(el).position==="static")&&el.getBoundingClientRect().top<120;})[0];
 if(h&&!h.classList.contains("nx-header")){h.classList.add("nx-header");}
 if(h)document.documentElement.style.setProperty("--nx-head-h",Math.min(h.offsetHeight,96)+"px");
}
function fixDemoBar(){
 var bar=qa("div,p,section").filter(function(el){return /demo mode|demo režim|demo rezim|डेमो मोड/i.test(low(el))&&txt(el).length<160&&el.children.length<=4;})[0];
 if(!bar||bar.classList.contains("nx-demobar"))return;
 bar.classList.add("nx-demobar");
 if(localStorage.getItem("nx_demobar")==="1"){bar.style.display="none";return;}
 var x=document.createElement("button");x.className="nx-x";x.setAttribute("aria-label","Dismiss");x.textContent="✕";
 x.addEventListener("click",function(ev){ev.stopPropagation();bar.style.display="none";localStorage.setItem("nx_demobar","1");});
 bar.appendChild(x);
}
function classifyFloat(el){
 if(el.classList.contains("nx-toast")||el.classList.contains("nx-sproof"))return;
 if(!fixed(el))return;
 var cs=getComputedStyle(el);if(parseInt(cs.zIndex||"0",10)<30)return;
 if(el.classList.contains("nx-nav")||el.classList.contains("nx-fab")||el.classList.contains("nx-sheet"))return;
 var r=el.getBoundingClientRect();if(r.width<40||r.height<16)return;
 if(/just bought|práve kúpil|abhi kharida|just now|koupil/i.test(low(el))||el.querySelector("img")){
  qa(".nx-sproof").forEach(function(o){if(o!==el)o.remove();});
  el.classList.add("nx-sproof");
  setTimeout(function(){if(el.parentNode)el.remove();},4500);
  var x=el.querySelector("button");if(x)x.addEventListener("click",function(){el.remove();});
 }else{
  el.classList.add("nx-toast");
  setTimeout(function(){if(el.parentNode)el.remove();},3500);
 }
}
function fixToasts(){qa("body *").forEach(function(el){if(fixed(el)&&!el.classList.contains("nx-nav")&&!el.classList.contains("nx-fab")&&!el.classList.contains("nx-sheet")&&!el.classList.contains("nx-checkoutbar"))classifyFloat(el);});}
function fixCheckout(){
 var btn=qa("button,a").filter(function(b){return /checkout|pokladňa|pokladna|चेकआउट/i.test(low(b))&&b.offsetParent&&!b.closest(".nx-checkoutbar");})[0];
 if(btn){
  var card=btn.closest("section,article,div[class*='card'],div");
  if(card){
   var sum=qa("*",card).filter(function(el){return /subtotal|medzisúčet|medzisucet|उप-योग/i.test(low(el))&&txt(el).length<40&&el.children.length<=3;})[0];
   var bar=document.createElement("div");bar.className="nx-checkoutbar";
   if(sum){var s2=document.createElement("span");s2.className="nx-sum";s2.textContent=txt(sum);bar.appendChild(s2);sum.style.display="none";}
   bar.appendChild(btn);
   card.appendChild(bar);
  }
 }
 qa("button,a").forEach(function(b){if(/order from|objednať od|से ऑर्डर|\(cod\)|\(dobierka\)/i.test(low(b))&&!b.closest(".nx-checkoutbar"))b.classList.add("nx-btn-outline");});
}
function fixEmpty(){qa("div,section,p").forEach(function(el){if(el.children.length<=3&&/nothing saved|no orders|अभी कुछ|कोई ऑर्डर|nič nie je|prázdne/i.test(low(el))&&txt(el).length<90)el.classList.add("nx-empty");});}
function fixFooter(){var f=qa("footer,div,section").filter(function(el){return /whatsapp support/i.test(low(el))&&/legal/i.test(low(el));})[0];if(f)f.classList.add("nx-footer");}
function fixSheets(){qa("div").forEach(function(el){var cs=getComputedStyle(el);if(cs.position==="fixed"&&parseFloat(cs.borderTopLeftRadius)>=14&&el.offsetHeight>window.innerHeight*0.3){el.classList.add("nx-sheet");qa(":scope > *",el).forEach(function(c){if(c.offsetHeight<=12&&/gradient/.test(getComputedStyle(c).backgroundImage))c.classList.add("nx-grad");});}});}
function fixBlur(){qa("b,strong,h1,h2,h3,h4,span,div").forEach(function(el){if(txt(el).length>2&&/blur/i.test(getComputedStyle(el).filter||""))el.classList.add("nx-noblur");});}
function fixNotifRow(){
 if(!("Notification" in window)||Notification.permission!=="default")return;
 var set=qa("div,section").filter(function(el){return /admin mode/i.test(low(el))&&/install app/i.test(low(el))&&txt(el).length<500;})[0];
 if(!set||q(".nx-alertrow"))return;
 var row=document.createElement("button");row.className="nx-alertrow";row.textContent="🔔 Enable order alerts (notifications)";
 row.addEventListener("click",function(){window.__nxAllowNotif=true;Notification.requestPermission().then(function(p){row.textContent="🔔 Alerts: "+p;});});
 set.appendChild(row);
}
function scan(){
 try{
  var nav=fixNav();fixFabs(nav);fixHeader();fixDemoBar();fixToasts();fixCheckout();fixEmpty();fixFooter();fixSheets();fixBlur();fixNotifRow();
 }catch(e){}
}
var t=null;
function deb(){clearTimeout(t);t=setTimeout(scan,220);}
function boot(){
 inject();
 if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",scan);}else{scan();}
 window.addEventListener("load",scan);
 window.addEventListener("resize",deb);
 try{
  new MutationObserver(function(muts){
   muts.forEach(function(m){Array.prototype.forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&fixed(n))classifyFloat(n);});});
   deb();
  }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","style","lang"]});
 }catch(e){}
 var n=0;var iv=setInterval(function(){scan();if(++n>5)clearInterval(iv);},1200);
}
boot();
})();
