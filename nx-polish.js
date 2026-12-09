/* nx-polish.js v2.0 — capa aditiva de NexusShop + Future UI theme + layout fixes */
(function(){
"use strict";
if(window.__nxPolish)return;window.__nxPolish=true;
var CATS=["All","Fashion","Electronics","Home & Kitchen","Beauty","Grocery","Other"];
var nxCat="All";

/* ---------- CSS aditivo + FUTURISTIC THEME ---------- */
var css=document.createElement("style");css.textContent=
/* Tus estilos originales */
"#nxCatBar{position:sticky;z-index:54;display:flex;gap:8px;overflow-x:auto;padding:8px 12px;background:color-mix(in srgb,var(--bg,#efe8d9) 92%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--ln,#d9d0bb);scrollbar-width:none}"+
"#nxCatBar::-webkit-scrollbar{display:none}"+
".nxCat{flex:none;border:1px solid var(--ln,#d9d0bb);background:var(--sf,#f6f1e4);border-radius:999px;padding:7px 14px;font-size:12px;font-weight:700;color:var(--ink2,#4a4438);cursor:pointer}"+
".nxCat.on{background:var(--grn,#1d5c3f);color:#fff;border-color:var(--grn,#1d5c3f)}"+
"#nxFooter{margin:26px 0 calc(86px + env(safe-area-inset-bottom));padding:26px 18px;background:linear-gradient(160deg,#12352a,#1d5c3f);color:#e8f0ea;border-radius:22px 22px 0 0}"+
"#nxFooter .fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:18px}"+
"#nxFooter h4{font-size:12px;letter-spacing:.6px;text-transform:uppercase;color:#9fd0b6;margin-bottom:8px}"+
"#nxFooter a,#nxFooter button{display:block;background:none;border:none;color:#e8f0ea;font-size:12.5px;text-decoration:none;padding:3px 0;cursor:pointer;text-align:start}"+
"#nxFooter a:hover,#nxFooter button:hover{color:#fff;text-decoration:underline}"+
"#nxFooter .brand{font-family:Georgia,serif;font-size:20px;font-weight:800;margin-bottom:4px}"+
"#nxFooter .tag{font-size:12px;color:#bcd9c8;margin-bottom:14px}"+
"#nxFooter .base{margin-top:18px;padding-top:12px;border-top:1px solid rgba(255,255,255,.18);font-size:11px;color:#a9cbb8;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}"+
"#nxFooter .vals{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 16px}"+
"#nxFooter .vals span{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:4px 10px;font-size:10.5px;font-weight:700}"+
".pr{font-size:15px!important;font-weight:800!important}.old{font-size:12px!important}"+
".st,.badge{font-size:10.5px!important}"+

/* ===== FUTURISTIC THEME (dark/neón) ===== */
":root{--nx-nav-h:62px;--nx-head-h:54px;--nx-safe:env(safe-area-inset-bottom);--bg:#070b14;--bg2:#0b1220;--card:rgba(15,23,40,.78);--sf:#0e1a2c;--ln:rgba(94,234,212,.16);--ink:#e6f1ff;--ink2:#c3d0e0;--muted:#8fa3b8;--grn:#00e5a0;--gold:#7c5cff;--teal:#22d3ee;color-scheme:dark}"+
"body{background:#070b14!important;background-image:radial-gradient(1200px 500px at 80% -10%,rgba(124,92,255,.16),transparent 60%),radial-gradient(900px 420px at -10% 30%,rgba(34,211,238,.12),transparent 60%),linear-gradient(rgba(148,163,184,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.05) 1px,transparent 1px)!important;background-size:auto,auto,44px 44px,44px 44px!important;color:var(--ink)!important;padding-bottom:calc(var(--nx-nav-h) + 18px + var(--nx-safe))!important}"+
".card,main .card{background:var(--card)!important;border:1px solid var(--ln)!important;border-radius:18px!important;backdrop-filter:blur(14px);box-shadow:0 12px 40px rgba(0,0,0,.45),0 0 0 1px rgba(0,229,160,.05)!important;color:var(--ink)!important}"+
".btn{background:linear-gradient(135deg,#00e5a0,#22d3ee)!important;color:#041018!important;border:0!important;font-weight:800!important;box-shadow:0 0 18px rgba(0,229,160,.30)!important}"+
".btn.gh,.btn.wa,.btn.ghost{background:transparent!important;border:1.5px solid rgba(0,229,160,.55)!important;color:#00e5a0!important;box-shadow:none!important}"+
"header{position:sticky!important;top:0!important;z-index:60!important;background:rgba(7,11,20,.86)!important;backdrop-filter:blur(16px);border-bottom:1px solid rgba(34,211,238,.14)!important}"+
"header input,header .icb,header #nxGear,header #langB,header button{background:var(--sf)!important;border:1px solid var(--ln)!important;color:var(--ink)!important}"+
"#axNav.axnav,#nav{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;height:calc(58px + var(--nx-safe))!important;padding:4px 6px calc(4px + var(--nx-safe))!important;background:rgba(7,11,20,.92)!important;backdrop-filter:blur(16px);border-top:1px solid rgba(34,211,238,.16)!important;z-index:70!important;box-shadow:0 -8px 26px rgba(0,0,0,.5)!important}"+
"#axNav.axnav button.on,#axNav.axnav button[class*=\"on\"]{background:rgba(0,229,160,.14);color:#00e5a0!important;box-shadow:inset 0 0 0 1px rgba(0,229,160,.35)}"+

/* ===== LAYOUT FIXES (FABs, toasts, spacing) ===== */
"#nxWaFloat{left:auto!important;right:12px!important;bottom:calc(var(--nx-nav-h) + 14px + var(--nx-safe))!important;z-index:65!important}"+
".nx-fab2{left:auto!important;right:12px!important;bottom:calc(var(--nx-nav-h) + 72px + var(--nx-safe))!important;z-index:65!important}"+
"#nxToast,.nx-toast{position:fixed!important;top:calc(var(--nx-head-h) + 10px)!important;bottom:auto!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;z-index:97!important;background:rgba(10,16,28,.92)!important;border:1px solid rgba(34,211,238,.35)!important;color:#e6f1ff!important;border-radius:999px!important;backdrop-filter:blur(10px)}"+
".nx-demobar{display:flex!important;align-items:center;gap:8px;font-size:11px!important;padding:5px 12px!important;background:rgba(120,84,0,.25)!important;color:#ffd479!important;border-bottom:1px solid rgba(255,212,121,.25)!important}"+
".nx-checkoutbar{position:sticky!important;bottom:calc(var(--nx-nav-h) + 10px + var(--nx-safe))!important;background:linear-gradient(135deg,#00e5a0,#22d3ee)!important;color:#041018!important;border-radius:14px!important;padding:10px 14px!important;display:flex!important;align-items:center;gap:10px;box-shadow:0 10px 30px rgba(0,229,160,.35)}"+
".pr{color:#22d3ee!important;text-shadow:0 0 12px rgba(34,211,238,.45)}"+
"input,select,textarea{background:var(--sf)!important;border:1px solid var(--ln)!important;color:var(--ink)!important}"+
"::-webkit-scrollbar{width:8px;height:8px}::-webkit-scrollbar-thumb{background:linear-gradient(#00e5a0,#22d3ee);border-radius:8px}::-webkit-scrollbar-track{background:#0b1220}";
document.head.appendChild(css);

/* ---------- helpers ---------- */
function T0(m){if(window.toast)toast(m);else alert(m);}
function appUrl(){return location.href.split("#")[0];}
function q(s,r){return (r||document).querySelector(s);}
function qa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function low(el){return ((el&&el.textContent)||"").trim().toLowerCase();}

/* ---------- 1) FIX EXPORT MY DATA ---------- */
function doExport(){
 try{
  var data={exportedAt:new Date().toISOString(),app:"NexusShop",market:S.market,lang:S.lang,
   profile:S.profile||null,orders:S.orders||[],saved:S.saved||[],haggles:S.haggles||{},
   haggleSaved:S.haggleSaved||0,consent:!!(S.privacy&&S.privacy.consent),privateMode:!!(S.privacy&&S.privacy.private)};
  var json=JSON.stringify(data,null,2);
  var blob=new Blob([json],{type:"application/json"});
  var url=URL.createObjectURL(blob);
  var a=document.createElement("a");a.href=url;a.download="nexusshop-my-data.json";
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(url);},4000);
  T0("✓ Data exported");
 }catch(err){
  try{navigator.clipboard.writeText(JSON.stringify(S,null,2)).then(function(){T0("✓ Copied to clipboard");});}
  catch(e2){T0("Export failed: "+err.message);}
 }
}
function bindExport(){
 var btns=Array.prototype.slice.call(document.querySelectorAll("button,.btn,[role=button]"));
 btns.forEach(function(b){
  if(/export my data/i.test(b.textContent||"")&&!b.dataset.nxExp){
   b.dataset.nxExp="1";
   b.addEventListener("click",function(e){e.stopPropagation();e.preventDefault();doExport();},true);
  }
 });
}

/* ---------- 2) FOOTER (SIN Twitter, CON LinkedIn y GitHub) ---------- */
function buildFooter(){
 if(document.getElementById("nxFooter"))return;
 var f=document.createElement("footer");f.id="nxFooter";
 f.innerHTML=
  '<div class="brand">NexusShop 🛍</div>'+
  '<div class="tag">Your COD bazaar, in your language, on every screen.</div>'+
  '<div class="vals"><span>💵 0% commission</span><span>💬 Direct WhatsApp checkout</span><span>📦 Pay on delivery</span><span>🤝 Haggle with AI</span></div>'+
  '<div class="fg">'+
   '<div><h4>Contact</h4><a href="https://wa.me/542257550650" target="_blank" rel="noopener">💬 WhatsApp support</a><a href="mailto:neuralfocusai@gmail.com">✉️ neuralfocusai@gmail.com</a><button data-nxf="settings">⚙️ Settings & Support</button></div>'+
   '<div><h4>Legal</h4><button data-nxf="privacy">📜 Privacy policy</button><button data-nxf="terms">📄 Terms & legal</button><button data-nxf="about">ℹ️ About us</button></div>'+
   '<div><h4>Share</h4><a href="https://wa.me/?text='+encodeURIComponent("NexusShop — trusted shops, pay on delivery: "+appUrl())+'" target="_blank" rel="noopener">📤 WhatsApp</a><a href="https://www.linkedin.com/in/lucas-guzm%C3%A1n1208" target="_blank" rel="noopener">💼 LinkedIn</a><a href="https://github.com/lucas91-ssg" target="_blank" rel="noopener">🐙 GitHub</a></div>'+
  '</div>'+
  '<div class="base"><span>© 2026 NexusShop. All rights reserved.</span><span>CTO & Founder: Lucas Leandro Guzmán 🇦🇷</span><span>Made for Pakistan 🇵🇰 & the world 🌍</span></div>';
 document.body.appendChild(f);
 f.addEventListener("click",function(e){
  var b=e.target.closest("[data-nxf]");if(!b)return;
  var k=b.dataset.nxf;
  S.view="settings";if(window.render)render();
  setTimeout(function(){
   var ds=Array.prototype.slice.call(document.querySelectorAll("details,summary"));
   ds.forEach(function(d){var txt=(d.textContent||"").toLowerCase();
    if(k==="privacy"&&/privacy/.test(txt))d.open=true;
    if(k==="terms"&&/terms/.test(txt))d.open=true;
    if(k==="about"&&/about/.test(txt))d.open=true;});
  },200);
 });
}

/* ---------- 3) BARRA CATEGORÍAS STICKY ---------- */
function buildCatBar(){
 if(document.getElementById("nxCatBar"))return;
 var bar=document.createElement("div");bar.id="nxCatBar";
 bar.innerHTML=CATS.map(function(c){return '<button class="nxCat'+(c===nxCat?" on":"")+'" data-nxc="'+c+'">'+c+"</button>";}).join("");
 var h=document.querySelector("header");
 if(h&&h.parentNode)h.parentNode.insertBefore(bar,h.nextSibling);
 bar.addEventListener("click",function(e){
  var b=e.target.closest("[data-nxc]");if(!b)return;
  nxCat=b.dataset.nxc;
  bar.querySelectorAll(".nxCat").forEach(function(x){x.classList.toggle("on",x===b);});
  var orig=Array.prototype.slice.call(document.querySelectorAll("main button,main .chip,main [data-cat]"))
   .find(function(x){return (x.textContent||"").trim()===nxCat;});
  if(orig)orig.click();else T0(nxCat);
 });
}
function placeCatBar(){
 var bar=document.getElementById("nxCatBar");if(!bar)return;
 var h=document.querySelector("header");
 var sticky=h&&getComputedStyle(h).position==="sticky";
 bar.style.top=sticky?h.offsetHeight+"px":"0px";
 bar.style.display=(S.view==="home")?"flex":"none";
}

/* ---------- 4) SEARCH COMPACTA ---------- */
function compactSearch(){
 var inp=document.querySelector("header input");
 if(!inp||inp.dataset.nxCmp)return;inp.dataset.nxCmp="1";
 var pill=inp.closest("div,form,label")||inp.parentElement;
 if(pill){pill.style.padding="4px 10px";pill.style.minHeight="38px";}
 inp.style.fontSize="13px";inp.style.padding="4px 6px";
}

/* ---------- 5) GUIONES UNIFICADOS ---------- */
function unifyDashes(){
 var root=document.querySelector("main");if(!root)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
 var n;while((n=w.nextNode())){
  if(n.nodeValue&&n.nodeValue.indexOf(" - ")>=0)n.nodeValue=n.nodeValue.split(" - ").join(" — ");
 }
}

/* ---------- 6) LAYOUT FIXES (FABs, social-proof, demo bar) ---------- */
function fixFloats(){
 /* Stack FABs arriba del nav */
 var i=0;
 qa("button,a").forEach(function(el){
  if(el.id==="nxWaFloat"||el.classList.contains("nx-fab2"))return;
  var cs=getComputedStyle(el);var r=el.getBoundingClientRect();
  if(cs.position==="fixed"&&r.width>=44&&r.width<=84&&Math.abs(r.width-r.height)<14&&parseFloat(cs.borderRadius)>=r.width/2-8&&r.top>window.innerHeight*0.45){
   el.classList.add("nx-fab2");
  }
 });
}

function killSproof(){
 /* Remover "just bought" popups (dark pattern) */
 qa("body *").forEach(function(el){
  if(getComputedStyle(el).position!=="fixed")return;
  if(/just bought|práve kúpil|just now/i.test(low(el))){el.remove();}
 });
}

function fixDemoBar(){
 /* Demo banner con ✕ */
 var bar=qa("div,p,section").filter(function(el){
  return /demo mode|demo režim|demo rezim/i.test(low(el))&&el.textContent.length<170&&el.children.length<=4&&!el.closest("#nxDrawer");
 })[0];
 if(!bar||bar.classList.contains("nx-demobar"))return;
 bar.classList.add("nx-demobar");
 if(localStorage.getItem("nx_demo_hide")==="1"){bar.style.display="none";return;}
 var x=document.createElement("button");x.className="nx-x";x.setAttribute("aria-label","Dismiss");x.textContent="✕";
 x.onclick=function(ev){ev.stopPropagation();bar.style.display="none";localStorage.setItem("nx_demo_hide","1");};
 bar.appendChild(x);
}

function beacon(){
 setTimeout(function(){if(window.toast)toast("🚀 Future UI v2 active");},900);
}

/* ---------- orquestador post-render ---------- */
function polish(){
 buildFooter();buildCatBar();placeCatBar();compactSearch();bindExport();unifyDashes();
 fixFloats();killSproof();fixDemoBar();
}

/* Ejecución diferida: después de que todo esté listo */
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(polish,120);return o;};}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",beacon);}else{beacon();}
setTimeout(polish,600);
setTimeout(polish,1200); /* doble seguro */
window.addEventListener("resize",placeCatBar);
})();
