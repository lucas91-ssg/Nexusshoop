/* nx-polish.js v3 — sobre el código REAL de index.html (nav sin id, vars :root, nx-uxfix fixFloats) */
(function(){
"use strict";
if(window.__nxPolish)return;window.__nxPolish=true;
var CATS=["All","Fashion","Electronics","Home & Kitchen","Beauty","Grocery","Other"];
var nxCat="All";
var css=document.createElement("style");css.textContent=
/* ===== tema coherente vía variables reales + overrides puntuales ===== */
":root{--bg:#070b14;--bg2:#0b1220;--sf:#0e1a2c;--sf2:#101c30;--ln:rgba(94,234,212,.16);--ln2:rgba(94,234,212,.28);--ink:#e6f1ff;--ink2:#c3d0e0;--mut:#9fb3c8;--fnt:#7d8fa3;--grn:#00e5a0;--grn2:#22d3ee;--grn3:#22d3ee;--mint:#0e2a26;--wa:#1d6b45;--gold:#f5b83d;--goldbg:rgba(245,184,61,.15);--red:#ff6b5e;--redbg:rgba(255,107,94,.15);--sh:0 12px 40px rgba(0,0,0,.45)}"+
"body{background-image:radial-gradient(1100px 480px at 85% -10%,rgba(124,92,255,.14),transparent 60%),radial-gradient(900px 420px at -10% 110%,rgba(34,211,238,.10),transparent 60%),linear-gradient(rgba(148,163,184,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.05) 1px,transparent 1px)!important;background-size:auto,auto,44px 44px,44px 44px!important;padding-bottom:calc(74px + env(safe-area-inset-bottom))!important}"+
"header{background:rgba(7,11,20,.92)!important;border-bottom:1px solid rgba(34,211,238,.16)!important;flex-wrap:nowrap!important}"+
".logo{color:#e6f1ff!important}.logo b{color:#00e5a0!important}"+
"nav{position:fixed!important;bottom:0!important;top:auto!important;left:0!important;right:0!important;background:rgba(7,11,20,.95)!important;border-top:1px solid rgba(34,211,238,.16)!important;backdrop-filter:blur(14px);z-index:60!important}"+
"nav button{color:#9fb3c8!important}nav button.on{color:#00e5a0!important;background:rgba(0,229,160,.14)!important}"+
".btn{background:linear-gradient(135deg,#00e5a0,#22d3ee)!important;color:#041018!important}"+
".btn.grn{background:linear-gradient(135deg,#00e5a0,#22d3ee)!important;color:#041018!important}"+
".btn.gh{background:transparent!important;border:1.5px solid rgba(0,229,160,.55)!important;color:#00e5a0!important}"+
".btn.wa{background:#1d6b45!important;color:#fff!important}"+
".btn.red{background:#ff6b5e!important;color:#240000!important}.btn.gold{background:#f5b83d!important;color:#241a00!important}"+
".off{color:#241a00!important}.ht{background:rgba(14,26,44,.9)!important;color:#9fb3c8!important}.ht.on{color:#ff6b5e!important}"+
"#raahFab{background:linear-gradient(135deg,#00e5a0,#22d3ee)!important;color:#041018!important;bottom:calc(126px + env(safe-area-inset-bottom))!important;inset-inline-end:12px!important}"+
"#raah .hd{color:#041018!important}#raah .m.u{color:#041018!important}#raah{bottom:calc(186px + env(safe-area-inset-bottom))!important}"+
"#nxWaFloat{left:auto!important;inset-inline-end:12px!important;bottom:calc(66px + env(safe-area-inset-bottom))!important;z-index:65!important}"+
"#nxInstallPill{bottom:calc(66px + env(safe-area-inset-bottom))!important}"+
".chk{color:#041018!important}"+
"#nxGate h1 b{background:none!important;-webkit-background-clip:border-box!important;background-clip:border-box!important;color:#1d5c3f!important}"+
"#nxBurger{display:flex;flex-direction:column;justify-content:center;gap:4px;width:38px;height:38px;flex:0 0 38px;border-radius:12px;background:var(--sf);border:1px solid var(--ln);cursor:pointer;padding:0 9px}"+
"#nxBurger span{display:block;height:2px;border-radius:2px;background:linear-gradient(90deg,#00e5a0,#22d3ee)}"+
"#nxDrawer{position:fixed;top:0;bottom:0;left:0;width:min(300px,84vw);z-index:130;background:rgba(7,11,20,.97);backdrop-filter:blur(18px);border-right:1px solid rgba(34,211,238,.2);padding:14px;overflow-y:auto;transform:translateX(-102%);transition:transform .28s cubic-bezier(.2,.9,.25,1)}"+
"#nxDrawer.on{transform:none}"+
"#nxDrawer .dh{display:flex;justify-content:space-between;align-items:center;color:#e6f1ff;font-weight:800;margin:2px 4px 12px}"+
"#nxDrawer .dh button{width:32px;height:32px;border-radius:10px;background:var(--sf);border:1px solid var(--ln);color:#e6f1ff;cursor:pointer}"+
"#nxDrawer .icb{display:flex;width:100%;justify-content:flex-start;gap:10px;margin-bottom:8px;padding:12px;border-radius:12px}"+
"#nxScrim{position:fixed;inset:0;z-index:129;background:rgba(3,6,12,.55);opacity:0;pointer-events:none;transition:opacity .25s}"+
"#nxScrim.on{opacity:1;pointer-events:auto}"+
"#nxFooter{margin-bottom:calc(84px + env(safe-area-inset-bottom))!important}"+
"#nxCatBar{position:sticky;z-index:54;display:flex;gap:8px;overflow-x:auto;padding:8px 12px;background:rgba(7,11,20,.9);backdrop-filter:blur(10px);border-bottom:1px solid var(--ln);scrollbar-width:none}"+
"#nxCatBar::-webkit-scrollbar{display:none}"+
".nxCat{flex:none;border:1px solid var(--ln);background:var(--sf);border-radius:999px;padding:7px 14px;font-size:12px;font-weight:700;color:var(--ink2);cursor:pointer}"+
".nxCat.on{background:linear-gradient(135deg,#00e5a0,#22d3ee);color:#041018;border-color:transparent}"+
"#nxFooter .fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:18px}"+
"#nxFooter h4{font-size:12px;letter-spacing:.6px;text-transform:uppercase;color:#9fd0b6;margin-bottom:8px}"+
"#nxFooter a,#nxFooter button{display:block;background:none;border:none;color:#e8f0ea;font-size:12.5px;text-decoration:none;padding:3px 0;cursor:pointer;text-align:start}"+
"#nxFooter .brand{font-family:Georgia,serif;font-size:20px;font-weight:800;margin-bottom:4px}"+
"#nxFooter .tag{font-size:12px;color:#bcd9c8;margin-bottom:14px}"+
"#nxFooter .base{margin-top:18px;padding-top:12px;border-top:1px solid rgba(255,255,255,.18);font-size:11px;color:#a9cbb8;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}"+
"#nxFooter .vals{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 16px}"+
"#nxFooter .vals span{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:4px 10px;font-size:10.5px;font-weight:700}"+
".pr{font-size:15px!important;font-weight:800!important}.old{font-size:12px!important}.st,.badge{font-size:10.5px!important}";
document.head.appendChild(css);
function T0(m){if(window.toast)toast(m);else alert(m);}
function appUrl(){return location.href.split("#")[0];}
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function low(el){return ((el&&el.textContent)||"").trim().toLowerCase();}
/* ---- export my data (original) ---- */
function doExport(){try{var data={exportedAt:new Date().toISOString(),app:"NexusShop",market:S.market,lang:S.lang,profile:S.profile||null,orders:S.orders||[],saved:S.saved||[],haggles:S.haggles||{},haggleSaved:S.haggleSaved||0,consent:!!(S.privacy&&S.privacy.consent),privateMode:!!(S.privacy&&S.privacy.private)};var blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});var url=URL.createObjectURL(blob);var a=document.createElement("a");a.href=url;a.download="nexusshop-my-data.json";document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(url);},4000);T0("✓ Data exported");}catch(err){T0("Export failed: "+err.message);}}
function bindExport(){qa("button,.btn,[role=button]").forEach(function(b){if(/export my data/i.test(b.textContent||"")&&!b.dataset.nxExp){b.dataset.nxExp="1";b.addEventListener("click",function(e){e.stopPropagation();e.preventDefault();doExport();},true);}});}
/* ---- footer (original) ---- */
function buildFooter(){if(document.getElementById("nxFooter"))return;var f=document.createElement("footer");f.id="nxFooter";
 f.innerHTML='<div class="brand">NexusShop 🛍</div><div class="tag">Your COD bazaar, in your language, on every screen.</div><div class="vals"><span>💵 0% commission</span><span>💬 Direct WhatsApp checkout</span><span>📦 Pay on delivery</span><span>🤝 Haggle with AI</span></div><div class="fg"><div><h4>Contact</h4><a href="https://wa.me/542257550650" target="_blank" rel="noopener">💬 WhatsApp support</a><a href="mailto:neuralfocusai@gmail.com">✉️ neuralfocusai@gmail.com</a><button data-nxf="settings">⚙️ Settings & Support</button></div><div><h4>Legal</h4><button data-nxf="privacy">📜 Privacy policy</button><button data-nxf="terms">📄 Terms & legal</button><button data-nxf="about">ℹ️ About us</button></div><div><h4>Share</h4><a href="https://wa.me/?text='+encodeURIComponent("NexusShop — trusted shops, pay on delivery: "+appUrl())+'" target="_blank" rel="noopener">📤 WhatsApp</a><a href="https://www.linkedin.com/in/lucas-guzm%C3%A1n1208" target="_blank" rel="noopener">💼 LinkedIn</a><a href="https://github.com/lucas91-ssg" target="_blank" rel="noopener">🐙 GitHub</a></div></div><div class="base"><span>© 2026 NexusShop. All rights reserved.</span><span>CTO & Founder: Lucas Leandro Guzmán 🇦🇷</span><span>Made for Pakistan 🇵 & the world 🌍</span></div>';
 document.body.appendChild(f);
 f.addEventListener("click",function(e){var b=e.target.closest("[data-nxf]");if(!b)return;S.view="settings";if(window.render)render();setTimeout(function(){qa("details,summary").forEach(function(d){var tx=(d.textContent||"").toLowerCase();if(b.dataset.nxf==="privacy"&&/privacy/.test(tx))d.open=true;if(b.dataset.nxf==="terms"&&/terms/.test(tx))d.open=true;if(b.dataset.nxf==="about"&&/about/.test(tx))d.open=true;});},200);});}
/* ---- catbar (original) ---- */
function buildCatBar(){if(document.getElementById("nxCatBar"))return;var bar=document.createElement("div");bar.id="nxCatBar";bar.innerHTML=CATS.map(function(c){return '<button class="nxCat'+(c===nxCat?" on":"")+'" data-nxc="'+c+'">'+c+"</button>";}).join("");var h=document.querySelector("header");if(h&&h.parentNode)h.parentNode.insertBefore(bar,h.nextSibling);
 bar.addEventListener("click",function(e){var b=e.target.closest("[data-nxc]");if(!b)return;nxCat=b.dataset.nxc;bar.querySelectorAll(".nxCat").forEach(function(x){x.classList.toggle("on",x===b);});var orig=qa("main button,main .chip,main [data-cat]").find(function(x){return (x.textContent||"").trim()===nxCat;});if(orig)orig.click();else T0(nxCat);});}
function placeCatBar(){var bar=document.getElementById("nxCatBar");if(!bar)return;var h=document.querySelector("header");bar.style.top=h?h.offsetHeight+"px":"0px";bar.style.display=(S.view==="home")?"flex":"none";}
function compactSearch(){var inp=document.querySelector("header input");if(!inp||inp.dataset.nxCmp)return;inp.dataset.nxCmp="1";var pill=inp.closest("div,form,label")||inp.parentElement;if(pill){pill.style.padding="4px 10px";pill.style.minHeight="38px";}inp.style.fontSize="13px";inp.style.padding="4px 6px";}
function unifyDashes(){var root=document.querySelector("main");if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);var n;while(n=w.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf(" - ")>=0)n.nodeValue=n.nodeValue.split(" - ").join(" — ");}}
/* ---- hamburguesa: mueve los .icb del header a un drawer (header queda 1 fila) ---- */
function burger(){var h=document.querySelector("header");if(!h)return;
 if(!document.getElementById("nxBurger")){var b=document.createElement("button");b.id="nxBurger";b.setAttribute("aria-label","Menu");b.innerHTML="<span></span><span></span><span></span>";h.insertBefore(b,h.firstChild);
  var dr=document.createElement("div");dr.id="nxDrawer";dr.innerHTML='<div class="dh"><span>☰ Menu</span><button id="nxDrawerX">✕</button></div>';document.body.appendChild(dr);
  var sc=document.createElement("div");sc.id="nxScrim";document.body.appendChild(sc);
  var open=function(on){dr.classList.toggle("on",on);sc.classList.toggle("on",on);};
  b.onclick=function(){open(!dr.classList.contains("on"));};sc.onclick=function(){open(false);};dr.querySelector("#nxDrawerX").onclick=function(){open(false);};}
 var dr=document.getElementById("nxDrawer");if(!dr)return;
 qa("header .icb").forEach(function(el){dr.appendChild(el);});}
/* ---- honestidad + bugs de texto ---- */
function killSproof(){qa("body *").forEach(function(el){if(getComputedStyle(el).position==="fixed"&&/just bought|just now/i.test(low(el)))el.remove();});}
function fixUndefined(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);var n;while(n=w.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf("undefined")>=0)n.nodeValue=n.nodeValue.replace(/over\s+undefined\s*/,"over "+(MK[S.market]?MK[S.market].sym:"$")).replace(/undefined\s*/g,"");}}
function demoX(){var bar=qa("div.banner,div,p").filter(function(el){return /demo mode|demo režim/i.test(low(el))&&(el.textContent||"").length<170&&el.children.length<=4;})[0];if(!bar||bar.dataset.nxX)return;bar.dataset.nxX="1";var x=document.createElement("button");x.textContent="✕";x.style.cssText="float:right;border:0;background:none;font-size:14px;cursor:pointer;color:inherit";x.onclick=function(){bar.style.display="none";};bar.appendChild(x);}
function polish(){buildFooter();buildCatBar();placeCatBar();compactSearch();bindExport();unifyDashes();burger();killSproof();fixUndefined();demoX();}
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(polish,120);return o;};}
setTimeout(polish,600);setTimeout(polish,1500);
window.addEventListener("resize",placeCatBar);
setTimeout(function(){T0("✓ UI v3 active");},1200);
})();
