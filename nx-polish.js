/* nx-polish.js v4 — tema claro estilo Mercado Libre + UX honesta + drawer con etiquetas */
(function(){
"use strict";
if(window.__nxPolish)return;window.__nxPolish=true;
var CATS=["All","Fashion","Electronics","Home & Kitchen","Beauty","Grocery","Other"];
var nxCat="All";
var css=document.createElement("style");css.textContent=
":root{--bg:#f2f3f5;--bg2:#e8e9eb;--sf:#ffffff;--sf2:#ffffff;--ln:#e3e5e8;--ln2:#c9ccd1;--ink:#1f2328;--ink2:#3a3f45;--mut:#6b7280;--fnt:#9aa0a6;--grn:#00a650;--grn2:#00a650;--grn3:#00a650;--mint:#e6f7ee;--wa:#00a650;--gold:#b7791f;--goldbg:#fff6e0;--red:#e02020;--redbg:#fdecec;--sh:0 1px 3px rgba(0,0,0,.08)}"+
"body{background:var(--bg)!important;background-image:none!important;color:var(--ink)!important;padding-bottom:calc(74px + env(safe-area-inset-bottom))!important}"+
"header{background:#fff!important;border-bottom:1px solid var(--ln)!important;flex-wrap:nowrap!important;backdrop-filter:none!important}"+
".logo{color:#1f2328!important}.logo b{color:#3483fa!important}"+
".sw input{padding-inline-start:34px!important}"+
"nav{position:fixed!important;bottom:0!important;top:auto!important;left:0!important;right:0!important;background:#fff!important;border-top:1px solid var(--ln)!important;backdrop-filter:none!important;box-shadow:0 -1px 0 rgba(0,0,0,.04)!important;z-index:60!important}"+
"nav button{color:#6b7280!important}nav button.on{color:#3483fa!important;background:#e8f0fe!important}"+
".btn{background:#3483fa!important;color:#fff!important;box-shadow:none!important;border-radius:8px!important}"+
".btn.grn{background:#00a650!important;color:#fff!important}"+
".btn.gh{background:#fff!important;border:1px solid #3483fa!important;color:#3483fa!important}"+
".btn.wa{background:#00a650!important;color:#fff!important}"+
".btn.red{background:#e02020!important;color:#fff!important}.btn.gold{background:#b7791f!important;color:#fff!important}"+
".pr{color:#00a650!important;font-size:15px!important;font-weight:800!important}.old{display:none!important}.off{display:none!important}"+
".card,.pc{background:#fff!important;border:1px solid var(--ln)!important;box-shadow:0 1px 2px rgba(0,0,0,.06)!important}"+
".hero{background:#fff!important;border:1px solid var(--ln)!important;box-shadow:none!important}"+
".live{background:#fff!important;animation:none!important;border:1px solid var(--ln)!important}"+
".banner{background:#fff6e0!important;color:#b7791f!important;border-bottom:1px solid #f0e2c0!important}"+
".chip,.nxCat{background:#fff!important;border:1px solid var(--ln)!important;color:#3a3f45!important}"+
".chip.on,.nxCat.on{background:#3483fa!important;color:#fff!important;border-color:#3483fa!important}"+
"input,select,textarea{background:#fff!important;border:1px solid var(--ln)!important;color:var(--ink)!important}"+
".ht{background:#fff!important;border:1px solid var(--ln)!important;color:#6b7280!important}.ht.on{color:#e02020!important}"+
"#toast{background:#1f2328!important;color:#fff!important;top:calc(64px + env(safe-area-inset-top))!important;bottom:auto!important;left:50%!important;transform:translateX(-50%)!important;border-radius:8px!important}"+
"#raahFab{background:#fff!important;border:1px solid var(--ln)!important;box-shadow:0 4px 14px rgba(0,0,0,.14)!important;bottom:calc(76px + env(safe-area-inset-bottom))!important;inset-inline-end:12px!important;width:56px!important;height:56px!important}"+
"#raah .hd{background:#3483fa!important;color:#fff!important}#raah .m.u{background:#3483fa!important;color:#fff!important}"+
"#raah{bottom:calc(140px + env(safe-area-inset-bottom))!important}"+
"#nxInstallPill{background:#3483fa!important;bottom:calc(140px + env(safe-area-inset-bottom))!important}"+
"#nxGate h1 b{background:none!important;-webkit-background-clip:border-box!important;background-clip:border-box!important;color:#3483fa!important}"+
"#nxBurger,#nxBack{display:flex;align-items:center;justify-content:center;width:38px;height:38px;flex:0 0 38px;border-radius:10px;background:#fff;border:1px solid var(--ln);cursor:pointer;color:#1f2328;font-size:16px}"+
"#nxBurger{flex-direction:column;gap:4px;padding:0 9px}#nxBurger span{display:block;height:2px;width:100%;border-radius:2px;background:#3483fa}"+
"#nxDrawer{position:fixed;top:0;bottom:0;left:0;width:min(300px,84vw);z-index:130;background:#fff;border-right:1px solid var(--ln);padding:14px;overflow-y:auto;transform:translateX(-102%);transition:transform .28s cubic-bezier(.2,.9,.25,1)}"+
"#nxDrawer.on{transform:none}"+
"#nxDrawer .dh{display:flex;justify-content:space-between;align-items:center;color:#1f2328;font-weight:800;margin:2px 4px 12px}"+
"#nxDrawer .dh button{width:32px;height:32px;border-radius:10px;background:#f2f3f5;border:1px solid var(--ln);color:#1f2328;cursor:pointer}"+
".nx-drow{display:flex;align-items:center;gap:10px;padding:10px 12px;margin-bottom:8px;border:1px solid var(--ln);border-radius:12px;background:#fff}"+
".nx-dlab{flex:1;color:#1f2328;font-size:13px;font-weight:600}"+
".nx-drow .icb{flex:0 0 auto;width:auto;min-width:44px;margin:0}"+
"#nxScrim{position:fixed;inset:0;z-index:129;background:rgba(31,35,40,.4);opacity:0;pointer-events:none;transition:opacity .25s}"+
"#nxScrim.on{opacity:1;pointer-events:auto}"+
"#nxFooter{background:#fff!important;border-top:1px solid var(--ln)!important;color:#3a3f45!important;margin:26px 0 calc(84px + env(safe-area-inset-bottom))!important;padding:26px 18px;border-radius:0!important}"+
"#nxFooter .brand{color:#1f2328!important}#nxFooter .tag{color:#6b7280!important}"+
"#nxFooter h4{color:#3483fa!important}#nxFooter a,#nxFooter button{color:#3a3f45!important}"+
"#nxFooter .base{color:#9aa0a6!important;border-top:1px solid var(--ln)!important}"+
"#nxFooter .vals span{background:#f2f3f5!important;border:1px solid var(--ln)!important;color:#3a3f45!important}"+
"#nxFooter .fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:18px}"+
"#nxCatBar{position:sticky;z-index:54;display:flex;gap:8px;overflow-x:auto;padding:8px 12px;background:#fff;border-bottom:1px solid var(--ln);scrollbar-width:none}"+
"#nxCatBar::-webkit-scrollbar{display:none}";
document.head.appendChild(css);
function T0(m){if(window.toast)toast(m);else alert(m);}
function appUrl(){return location.href.split("#")[0];}
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function low(el){return ((el&&el.textContent)||"").trim().toLowerCase();}
function hide(el){if(el)el.style.display="none";}
/* ---- cola de toasts (orden, sin solapes) ---- */
var _tq=[],_tBusy=false,_origToast=window.toast;
window.toast=function(m,u){_tq.push([m,u]);pump();};
function pump(){if(_tBusy||!_tq.length)return;_tBusy=true;var it=_tq.shift();if(_origToast)_origToast(it[0],it[1]);setTimeout(function(){_tBusy=false;pump();},3300);}
/* ---- boundary de errores con reintento ---- */
var _r0=window.render;
window.render=function(){try{return _r0.apply(this,arguments);}catch(err){var m=document.querySelector("main");if(m)m.innerHTML='<div class="card" style="border-color:#e02020"><b>⚠ '+((err&&err.message)||"Error")+'</b><p class="mut" style="margin:8px 0">Something broke on this screen. Your data is safe on this device.</p><button class="btn" onclick="location.reload()">Reload</button></div>';}};
/* ---- export (original) ---- */
function doExport(){try{var data={exportedAt:new Date().toISOString(),app:"NexusShop",market:S.market,lang:S.lang,profile:S.profile||null,orders:S.orders||[],saved:S.saved||[],haggles:S.haggles||{},haggleSaved:S.haggleSaved||0,consent:!!(S.privacy&&S.privacy.consent),privateMode:!!(S.privacy&&S.privacy.private)};var blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});var url=URL.createObjectURL(blob);var a=document.createElement("a");a.href=url;a.download="nexusshop-my-data.json";document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(url);},4000);T0("✓ Data exported");}catch(err){T0("Export failed: "+err.message);}}
function bindExport(){qa("button,.btn,[role=button]").forEach(function(b){if(/export my data/i.test(b.textContent||"")&&!b.dataset.nxExp){b.dataset.nxExp="1";b.addEventListener("click",function(e){e.stopPropagation();e.preventDefault();doExport();},true);}});}
/* ---- footer claro ---- */
function buildFooter(){if(document.getElementById("nxFooter"))return;var f=document.createElement("footer");f.id="nxFooter";
 f.innerHTML='<div class="brand">NexusShop 🛍</div><div class="tag">Your COD bazaar, in your language, on every screen.</div><div class="vals"><span>💵 0% commission</span><span>💬 Direct WhatsApp checkout</span><span>📦 Pay on delivery</span><span>🤝 Haggle with AI</span></div><div class="fg"><div><h4>Contact</h4><a href="https://wa.me/542257550650" target="_blank" rel="noopener">💬 WhatsApp support</a><a href="mailto:neuralfocusai@gmail.com">✉️ neuralfocusai@gmail.com</a><button data-nxf="settings">⚙️ Settings & Support</button></div><div><h4>Legal</h4><button data-nxf="privacy">📜 Privacy policy</button><button data-nxf="terms">📄 Terms & legal</button><button data-nxf="about">ℹ️ About us</button></div><div><h4>Share</h4><a href="https://wa.me/?text='+encodeURIComponent("NexusShop — trusted shops, pay on delivery: "+appUrl())+'" target="_blank" rel="noopener">📤 WhatsApp</a><a href="https://www.linkedin.com/in/lucas-guzm%C3%A1n1208" target="_blank" rel="noopener">💼 LinkedIn</a><a href="https://github.com/lucas91-ssg" target="_blank" rel="noopener">🐙 GitHub</a></div></div><div class="base"><span>© 2026 NexusShop. All rights reserved.</span><span>CTO & Founder: Lucas Leandro Guzmán 🇦🇷</span><span>Made for Pakistan 🇵 & the world 🌍</span></div>';
 document.body.appendChild(f);
 f.addEventListener("click",function(e){var b=e.target.closest("[data-nxf]");if(!b)return;S.view="settings";if(window.render)render();setTimeout(function(){qa("details,summary").forEach(function(d){var tx=(d.textContent||"").toLowerCase();if(b.dataset.nxf==="privacy"&&/privacy/.test(tx))d.open=true;if(b.dataset.nxf==="terms"&&/terms/.test(tx))d.open=true;if(b.dataset.nxf==="about"&&/about/.test(tx))d.open=true;});},200);});}
/* ---- catbar ---- */
function buildCatBar(){if(document.getElementById("nxCatBar"))return;var bar=document.createElement("div");bar.id="nxCatBar";bar.innerHTML=CATS.map(function(c){return '<button class="nxCat'+(c===nxCat?" on":"")+'" data-nxc="'+c+'">'+c+"</button>";}).join("");var h=document.querySelector("header");if(h&&h.parentNode)h.parentNode.insertBefore(bar,h.nextSibling);
 bar.addEventListener("click",function(e){var b=e.target.closest("[data-nxc]");if(!b)return;nxCat=b.dataset.nxc;bar.querySelectorAll(".nxCat").forEach(function(x){x.classList.toggle("on",x===b);});var orig=qa("main button,main .chip,main [data-cat]").find(function(x){return (x.textContent||"").trim()===nxCat;});if(orig)orig.click();else T0(nxCat);});}
function placeCatBar(){var bar=document.getElementById("nxCatBar");if(!bar)return;var h=document.querySelector("header");bar.style.top=h?h.offsetHeight+"px":"0px";bar.style.display=(S.view==="home")?"flex":"none";}
function compactSearch(){var inp=document.querySelector("header input");if(!inp)return;inp.style.fontSize="13px";inp.style.padding="4px 6px";inp.style.paddingInlineStart="34px";}
function unifyDashes(){var root=document.querySelector("main");if(!root)return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);var n;while(n=w.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf(" - ")>=0)n.nodeValue=n.nodeValue.split(" - ").join(" — ");}}
/* ---- drawer con etiquetas + sin duplicados + todo el header adentro ---- */
function lab(el){var a=el.dataset.a,v=el.dataset.v;
 if(a==="menu")return t("market");if(a==="lang")return t("lang");
 if(a==="nav"&&v)return t(v==="cart"?"navCart":v==="settings"?"settings":v==="account"?"navAccount":v);
 return (el.getAttribute("title")||el.textContent||"Menu").trim().slice(0,24);}
function burger(){var h=document.querySelector("header");if(!h)return;
 if(!document.getElementById("nxBurger")){var b=document.createElement("button");b.id="nxBurger";b.setAttribute("aria-label","Menu");b.innerHTML="<span></span><span></span><span></span>";h.insertBefore(b,h.firstChild);
  var dr=document.createElement("div");dr.id="nxDrawer";dr.innerHTML='<div class="dh"><span>☰ Menu</span><button id="nxDrawerX">✕</button></div>';document.body.appendChild(dr);
  var sc=document.createElement("div");sc.id="nxScrim";document.body.appendChild(sc);
  var open=function(on){dr.classList.toggle("on",on);sc.classList.toggle("on",on);};
  b.onclick=function(){open(!dr.classList.contains("on"));};sc.onclick=function(){open(false);};dr.querySelector("#nxDrawerX").onclick=function(){open(false);};}
 var dr=document.getElementById("nxDrawer");if(!dr)return;
 qa(".nx-drow",dr).forEach(function(r){r.remove();});
 qa("header > button, header > .icb").forEach(function(el){if(el.id==="nxBurger"||el.id==="nxBack")return;
  var row=document.createElement("div");row.className="nx-drow";var lb=document.createElement("span");lb.className="nx-dlab";lb.textContent=lab(el);row.appendChild(lb);row.appendChild(el);dr.appendChild(row);});
 var bk=document.getElementById("nxBack");
 if(S.view!=="home"){if(!bk){bk=document.createElement("button");bk.id="nxBack";bk.textContent="←";bk.setAttribute("aria-label",t("back"));bk.setAttribute("data-a","nav");bk.setAttribute("data-v","home");h.insertBefore(bk,h.children[1]||null);}}
 else if(bk)bk.remove();}
/* ---- robot sparkle estilo Gemini + fuera WhatsApp FAB ---- */
function robot(){var f=document.getElementById("raahFab");if(!f)return;
 if(!f.querySelector("svg"))f.innerHTML='<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><defs><linearGradient id="nxgem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4285f4"/><stop offset=".5" stop-color="#9b72cb"/><stop offset="1" stop-color="#d96570"/></linearGradient></defs><path fill="url(#nxgem)" d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0z"/></svg>';
 var w=document.getElementById("nxWaFloat");if(w)w.remove();}
/* ---- honestidad: fuera ofertas/contadores/scarcity falsos ---- */
function hideFake(){qa("#nxFlash").forEach(hide);
 qa("div,section,b,span,p").forEach(function(el){if(el.children.length>8)return;var tx=low(el);if(tx.length>220)return;
  if(/blessed friday|flash sale/i.test(tx))hide(el.closest(".card")||el);
  else if(/thousands of deals|bazaar live/i.test(tx))hide(el.closest(".live")||el);
  else if(/only \d+ left|people are viewing|people viewing/i.test(tx))hide(el.parentElement||el);
  else if(/^\d+ sold$/i.test(tx.trim()))hide(el.parentElement||el);});
 qa(".off,.old").forEach(hide);}
function killSproof(){qa("body *").forEach(function(el){if(getComputedStyle(el).position==="fixed"&&/just bought|just now/i.test(low(el)))el.remove();});}
function fixUndefined(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);var n;while(n=w.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf("undefined")>=0)n.nodeValue=n.nodeValue.replace(/over\s+undefined\s*/,"over "+(MK[S.market]?MK[S.market].sym:"$")).replace(/undefined\s*/g,"");}}
function demoX(){var bar=qa("div.banner,div,p").filter(function(el){return /demo mode|demo režim/i.test(low(el))&&(el.textContent||"").length<170&&el.children.length<=4;})[0];if(!bar||bar.dataset.nxX)return;bar.dataset.nxX="1";var x=document.createElement("button");x.textContent="✕";x.style.cssText="float:right;border:0;background:none;font-size:14px;cursor:pointer;color:inherit";x.onclick=function(){bar.style.display="none";};bar.appendChild(x);}
function polish(){buildFooter();buildCatBar();placeCatBar();compactSearch();bindExport();unifyDashes();burger();robot();hideFake();killSproof();fixUndefined();demoX();var tt=document.getElementById("toast");if(tt)tt.setAttribute("aria-live","polite");}
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(polish,120);return o;};}
setTimeout(polish,600);setTimeout(polish,1500);
try{new MutationObserver(function(ms){ms.forEach(function(m){Array.prototype.forEach.call(m.addedNodes,function(n){if(n.nodeType!==1)return;if(n.id==="nxWaFloat")n.remove();if(n.id==="raahFab")setTimeout(robot,0);});});}).observe(document.body,{childList:true,subtree:true});}catch(e){}
window.addEventListener("resize",placeCatBar);
setTimeout(function(){T0("✓ UI v4 active");},1200);
})();
