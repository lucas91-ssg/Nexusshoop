/* nx-uxfix.js v2 — cierra los 5 puntos de UX reportados (Sundas) + fix nav flotante:
   1) Imágenes faltantes → fallback de marca      2) Categorías duplicadas → una sola barra
   3) Flotantes que pisan contenido → offsets seguros (NAV excluido: es la barra inferior, no un FAB)
   4) Búsqueda/filtrado → sugerencias + did-you-mean
   5) Countdown inconsistente → un solo reloj para todos los timers                */
(function(){
"use strict";
if(window.__nxUxFix)return;window.__nxUxFix=true;

var css=document.createElement("style");css.textContent=
"main{padding-bottom:calc(120px + env(safe-area-inset-bottom))!important}"+
"#nxInstallPill{position:fixed!important;bottom:calc(190px + env(safe-area-inset-bottom))!important;top:auto!important;right:auto!important;z-index:70!important}"+
"#nxSugg{position:fixed;z-index:95;background:var(--sf,#fff);border:1px solid var(--ln,#d9d0bb);border-radius:14px;box-shadow:0 14px 34px rgba(0,0,0,.35);max-height:260px;overflow-y:auto;display:none;min-width:220px}"+
"#nxSugg.on{display:block}"+
"#nxSugg button{display:flex;gap:8px;align-items:center;width:100%;background:none;border:none;border-bottom:1px solid var(--ln,#d9d0bb);padding:9px 12px;font-size:12.5px;color:var(--ink,#26221b);cursor:pointer;text-align:start}"+
"#nxSugg button:last-child{border-bottom:none}"+
"#nxSugg button:hover{background:var(--bg2,#efe8d9)}"+
"#nxSugg .cnt{font-size:10px;color:var(--mut,#6b6355);padding:6px 12px;border-bottom:1px solid var(--ln,#d9d0bb);font-weight:700}"+
"#nxSugg .dym{font-size:10px;color:var(--gold,#8a6d1f);font-weight:700}"+
"img.nxFb{object-fit:contain;background:var(--bg2,#efe8d9)}";
document.head.appendChild(css);

/* ---------- 1) FALLBACK DE IMÁGENES ---------- */
function ph(label){var t=(label||"").slice(0,18).replace(/[&<>"]/g,"");
 var svg='<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="300" height="300" fill="#efe8d9"/><rect x="0" y="0" width="300" height="300" fill="none" stroke="#d9d0bb" stroke-width="4"/><text x="150" y="140" font-size="64" text-anchor="middle">🛍</text><text x="150" y="190" font-size="18" font-family="Georgia,serif" fill="#6b6355" text-anchor="middle">'+(t||"NexusShop")+'</text></svg>';
 return "data:image/svg+xml;utf8,"+encodeURIComponent(svg);}
document.addEventListener("error",function(e){var t=e.target;
 if(t&&t.tagName==="IMG"&&!t.dataset.nxFb){t.dataset.nxFb="1";t.classList.add("nxFb");t.src=ph(t.alt||"");}},true);
function scanImgs(){var imgs=document.querySelectorAll("main img");
 for(var i=0;i<imgs.length;i++){var im=imgs[i];var s=im.getAttribute("src")||"";
  if(!s||s==="undefined"||s==="null"||s.indexOf("undefined")>=0){im.dataset.nxFb="1";im.classList.add("nxFb");im.src=ph(im.alt||"");continue;}
  if(im.complete&&im.naturalWidth===0&&!im.dataset.nxFb){im.dataset.nxFb="1";im.classList.add("nxFb");im.src=ph(im.alt||"");}}}

/* ---------- 2) CATEGORÍAS: UNA SOLA BARRA ---------- */
function dedupCats(){var bar=document.getElementById("nxCatBar");
 var originals=document.querySelectorAll("main .chips, main [class*=chip]");
 var visible=bar&&getComputedStyle(bar).display!=="none";
 originals.forEach(function(c){
  var tx=c.textContent||"";
  if(/Fashion/i.test(tx)&&/Electronics/i.test(tx)){c.style.display=visible?"none":"";}});}

/* ---------- 3) FLOTANTES SIN PISAR CONTENIDO ---------- */
function fixFloats(){var all=document.querySelectorAll("body *");
 for(var i=0;i<all.length;i++){var el=all[i];var id=el.id||"";
  /* FIX v2: la barra inferior <nav> no tiene id en index.html; sin este skip
     el loop la trataba como FAB y la empujaba 96px hacia arriba (nav flotante). */
  if(el.tagName==="NAV")continue;
  if(id==="nav"||id==="nxToast"||id==="nxInstallPill"||id==="nxCatBar"||id==="nxFlash"||id==="nxSugg"||id==="nxDrawer"||id==="nxScrim"||id==="toast")continue;
  var cs=getComputedStyle(el);if(cs.position!=="fixed")continue;
  var r=el.getBoundingClientRect();if(r.height>200||r.height===0)continue;
  var b=parseFloat(cs.bottom);if(isNaN(b))continue;
  if(b<96&&b>=0){el.style.bottom="calc(96px + env(safe-area-inset-bottom))";}}}

/* ---------- 4) BÚSQUEDA ROBUSTA ---------- */
function norm(s){return (s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\s+/g," ").trim();}
var SYN={phone:["mobile","cellphone","celular"],mobile:["phone"],earbuds:["earphones","headphones","airpods"],headphones:["earbuds","earphones"],shoes:["sneakers","kickers"],sneakers:["shoes"],suit:["lawn","kurta"],lawn:["suit","kurta"],rice:["chawal"],watch:["ghadi","clock"],perfume:["attar","itr"],attar:["perfume"],kettle:["electric kettle"],speaker:["bluetooth speaker"]};
function matches(q){var nq=norm(q);if(!nq)return[];var ex=[nq];var keys=Object.keys(SYN);
 for(var k=0;k<keys.length;k++){if(nq.indexOf(k)>=0){SYN[k].forEach(function(s){ex.push(s);});}}
 var out=[];var ps=prods();
 for(var i=0;i<ps.length;i++){var p=ps[i];var np=norm(pn(p));var nc=norm(p.cat||"");var hit=false;
  for(var e=0;e<ex.length;e++){if(np.indexOf(ex[e])>=0||nc.indexOf(ex[e])>=0){hit=true;break;}}
  if(hit)out.push(p);if(out.length>=6)break;}
 return out;}
function lev(a,b){if(a===b)return 0;var m=a.length,n=b.length;if(!m)return n;if(!n)return m;
 var d=[];for(var i=0;i<=m;i++){d[i]=[i];for(var j=1;j<=n;j++)d[i][j]=0;}
 for(var j2=0;j2<=n;j2++)d[0][j2]=j2;
 for(var x=1;x<=m;x++)for(var y=1;y<=n;y++){d[x][y]=Math.min(d[x-1][y]+1,d[x][y-1]+1,d[x-1][y-1]+(a[x-1]===b[y-1]?0:1));}
 return d[m][n];}
function didYouMean(q){var nq=norm(q);if(nq.length<4)return[];var seen={};var out=[];var ps=prods();
 for(var i=0;i<ps.length&&out.length<3;i++){var words=norm(pn(ps[i])).split(" ");
  for(var w=0;w<words.length;w++){if(seen[words[w]])continue;
   if(lev(nq,words[w])<=2&&lev(nq,words[w])>0){seen[words[w]]=1;out.push(pn(ps[i]));break;}}}
 return out;}
var sugg=null;
function ensureSugg(){if(sugg)return sugg;sugg=document.createElement("div");sugg.id="nxSugg";document.body.appendChild(sugg);
 document.addEventListener("click",function(e){if(sugg&&!e.target.closest("#nxSugg")&&!e.target.closest("header input"))sugg.classList.remove("on");},true);
 document.addEventListener("keydown",function(e){if(e.key==="Escape")sugg.classList.remove("on");},true);
 return sugg;}
function showSugg(inp){var q=inp.value.trim();var box=ensureSugg();
 if(!q){box.classList.remove("on");return;}
 var ms=matches(q);var dym=ms.length?[]:didYouMean(q);
 var r=inp.getBoundingClientRect();
 box.style.left=Math.max(8,r.left)+"px";box.style.top=(r.bottom+6)+"px";box.style.width=Math.max(220,r.width)+"px";
 var html='<div class="cnt">'+ms.length+" match"+(ms.length===1?"":"es")+"</div>";
 ms.forEach(function(p){html+='<button data-nxsg="'+esc2(pn(p))+'">🔎 '+esc2(pn(p))+"</button>";});
 if(dym.length){html+='<div class="cnt dym">Did you mean:</div>';dym.forEach(function(t){html+='<button data-nxsg="'+esc2(t)+'">✨ '+esc2(t)+"</button>";});}
 box.innerHTML=html;box.classList.add("on");}
function esc2(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
document.addEventListener("input",function(e){var inp=e.target;if(inp&&inp.tagName==="INPUT"&&inp.closest("header"))showSugg(inp);},true);
document.addEventListener("click",function(e){var b=e.target.closest("[data-nxsg]");if(!b)return;
 var inp=document.querySelector("header input");if(inp){inp.value=b.dataset.nxsg;inp.dispatchEvent(new Event("input",{bubbles:true}));}
 ensureSugg().classList.remove("on");},true);

/* ---------- 5) UN SOLO RELOJ PARA TODOS LOS COUNTDOWNS ---------- */
var deadline=null,cdNodes=[];
function nextMidnight(){var d=new Date();d.setHours(24,0,0,0);return d.getTime();}
function fmtCd(ms){var s=Math.max(0,Math.floor(ms/1000));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;
 return (h<10?"0":"")+h+":"+(m<10?"0":"")+m+":"+(ss<10?"0":"")+ss;}
function collectCd(){cdNodes=[];var cand=document.querySelectorAll("main b,main span,main div,#nxFlash b,#nxFlash span");
 for(var i=0;i<cand.length;i++){var el=cand[i];if(el.children.length)continue;var tx=(el.textContent||"").trim();
  if(/^\d{1,2}:\d{2}:\d{2}$/.test(tx))cdNodes.push(el);}
 if(!deadline&&cdNodes.length){var p=cdNodes[0].textContent.trim().split(":");deadline=Date.now()+((+p[0])*3600+(+p[1])*60+(+p[2]))*1000;}
 if(!deadline)deadline=nextMidnight();}
setInterval(function(){if(!cdNodes.length)return;
 if(deadline===null||Date.now()>=deadline)deadline=nextMidnight();
 var str=fmtCd(deadline-Date.now());
 cdNodes=cdNodes.filter(function(n){return n.isConnected;});
 for(var i=0;i<cdNodes.length;i++){if(cdNodes[i].textContent.trim()!==str)cdNodes[i].textContent=str;}},250);

/* ---------- orquestador ---------- */
function fixAll(){scanImgs();dedupCats();fixFloats();collectCd();}
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(fixAll,140);return o;};}
setTimeout(fixAll,800);
window.addEventListener("resize",fixFloats);
})();
