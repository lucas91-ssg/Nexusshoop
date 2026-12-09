/* nx-polish.js v1.1 — capa aditiva de NexusShop (no modifica nada existente)
   1) Fix "Export my data"  2) Footer con CTO/contacto/redes/copyright (SIN Twitter)
   3) Barra de categorías sticky arriba  4) Search más compacta
   5) Tipografía uniforme  6) Guiones unificados (—)                      */
(function(){
"use strict";
if(window.__nxPolish)return;window.__nxPolish=true;
var CATS=["All","Fashion","Electronics","Home & Kitchen","Beauty","Grocery","Other"];
var nxCat="All";

/* ---------- CSS aditivo ---------- */
var css=document.createElement("style");css.textContent=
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
".st,.badge{font-size:10.5px!important}";
document.head.appendChild(css);

/* ---------- helpers ---------- */
function T0(m){if(window.toast)toast(m);else alert(m);}
function appUrl(){return location.href.split("#")[0];}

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
  '<div class="base"><span>© 2026 NexusShop. All rights reserved.</span><span>CTO & Founder: Lucas Leandro Guzmán 🇦🇷</span><span>Made for Pakistan 🇵 & the world 🌍</span></div>';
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

/* ---------- 6) GUIONES UNIFICADOS ---------- */
function unifyDashes(){
 var root=document.querySelector("main");if(!root)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
 var n;while((n=w.nextNode())){
  if(n.nodeValue&&n.nodeValue.indexOf(" - ")>=0)n.nodeValue=n.nodeValue.split(" - ").join(" — ");
 }
}

/* ---------- 7) SAFETY PATCH v2.1 — solo layout, sin tema, sin backdrop-filter nuevo ---------- */
var safe=document.createElement("style");safe.textContent=
"#axNav.axnav{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;z-index:80!important}"+
"#axNav.axnav button small{color:#4a4438!important}"+
"#nxWaFloat{left:auto!important;right:12px!important;bottom:76px!important;z-index:75!important}"+
"#nxInstallPill{bottom:150px!important}"+
"body{padding-bottom:96px!important}"+
"#nxFooter{margin-bottom:110px!important}"+
"h1,h2,.brand{white-space:normal!important;overflow:visible!important;text-overflow:clip!important}";
document.head.appendChild(safe);
function killSproof(){
 var all=document.querySelectorAll("body *");
 for(var i=0;i<all.length;i++){var el=all[i];
  if(getComputedStyle(el).position==="fixed"&&/just bought|just now/i.test((el.textContent||"").toLowerCase()))el.remove();}
}
function fixUndefined(){
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);var n;
 while(n=w.nextNode()){if(n.nodeValue&&n.nodeValue.indexOf("undefined")>=0)n.nodeValue=n.nodeValue.replace(/over\s+undefined\s*/,"over $").replace(/undefined\s*/g,"");}
}
function demoX(){
 var els=document.querySelectorAll("div,p");var bar=null;
 for(var i=0;i<els.length;i++){var t=(els[i].textContent||"");
  if(/demo mode/i.test(t.toLowerCase())&&t.length<170&&els[i].children.length<=4){bar=els[i];break;}}
 if(!bar||bar.dataset.nxX)return;bar.dataset.nxX="1";
 var x=document.createElement("button");x.textContent="✕";
 x.style.cssText="float:right;border:0;background:none;font-size:14px;cursor:pointer;color:inherit";
 x.onclick=function(){bar.style.display="none";};bar.appendChild(x);
}
function safety(){killSproof();fixUndefined();demoX();}

/* ---------- orquestador post-render ---------- */
function polish(){
 buildFooter();buildCatBar();placeCatBar();compactSearch();bindExport();unifyDashes();safety();
}
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(polish,120);return o;};}
setTimeout(polish,600);
setTimeout(safety,1500);
setInterval(safety,4000);
window.addEventListener("resize",placeCatBar);
})();
