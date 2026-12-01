/* nx-mkt2.js v1 — marketing avanzado: pack de bienvenida, streak diario, share-to-unlock,
   notificaciones locales de flash sale, WhatsApp flotante, recently-viewed, SEO dinámico por vista. */
(function(){
"use strict";
if(window.__nxMkt2)return;window.__nxMkt2=true;
function ls(k,v){if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}
/* 1) Pack de bienvenida (estilo Temu, una sola vez por dispositivo) */
function bundle(){if(ls("nx_bundleSeen"))return;ls("nx_bundleSeen","1");
 var m=document.createElement("div");m.id="nxBundle";m.style.cssText="position:fixed;inset:0;background:rgba(15,28,22,.7);backdrop-filter:blur(6px);z-index:130;display:flex;align-items:center;justify-content:center;padding:16px";
 m.innerHTML='<div style="background:var(--card,#fff);border-radius:22px;padding:22px;max-width:400px;width:100%;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.4)"><h2 style="font-family:Georgia,serif;font-size:22px">🎁 Welcome gift pack</h2><p style="font-size:12px;color:var(--mut,#6b6355);margin:6px 0 12px">3 coupons for your first order — claim them all now</p>'+
 ['🎟 10% off first order','🚚 Free delivery','💰 Rs 200 credit'].map(function(x){return '<div style="border:1.5px dashed var(--gold,#8a6d1f);border-radius:12px;padding:10px;margin:6px 0;font-weight:700;font-size:13px;background:var(--bg2,#efe8d9)">'+x+'</div>';}).join("")+
 '<button id="nxBundleClaim" style="width:100%;background:var(--grn,#1d5c3f);color:#fff;border:none;border-radius:12px;padding:12px;font-weight:800;font-size:14px;cursor:pointer;margin-top:8px">Claim all 3</button><button id="nxBundleNo" style="width:100%;background:none;border:none;color:var(--mut);font-size:12px;margin-top:8px;cursor:pointer">No thanks</button></div>';
 document.body.appendChild(m);
 m.querySelector("#nxBundleClaim").onclick=function(){S.coupon={code:"WELCOME10",pct:10,until:Date.now()+72*3600*1000};if(window.save)save();if(window.toast)toast("🎁 WELCOME10 active");m.remove();};
 m.querySelector("#nxBundleNo").onclick=function(){m.remove();};}
setTimeout(bundle,12000);
/* 2) Racha diaria: volver cada día sube tu descuento */
function streak(){var today=new Date().toDateString();var last=ls("nx_streakDay");var n=parseInt(ls("nx_streakN")||"0",10);
 if(last!==today){n=(last===new Date(Date.now()-86400000).toDateString())?n+1:1;ls("nx_streakDay",today);ls("nx_streakN",""+n);}
 if(n>=3&&!S.coupon){var pct=Math.min(3+n,12);S.coupon={code:"STREAK"+n,pct:pct,until:Date.now()+24*3600*1000};if(window.save)save();if(window.toast)toast("🔥 "+n+"-day streak → "+pct+"% off");}}
setTimeout(streak,4000);
/* 3) Share-to-unlock: compartir desbloquea +5% */
function shareUnlock(){if(S.view!=="cart")return;var v=document.querySelector("main .view")||document.querySelector("main");if(!v||v.querySelector("[data-nxshare]"))return;
 var b=document.createElement("button");b.className="btn gh";b.setAttribute("data-nxshare","1");b.style.margin="8px 0";b.innerHTML="📤 Share & unlock +5%";
 b.onclick=function(){var link=location.href.split("#")[0];var text="Shop on NexusShop — cash on delivery, 0% commission: "+link;
  function unlock(){S.coupon={code:"SHARE5",pct:5,until:Date.now()+24*3600*1000};if(window.save)save();if(window.toast)toast("📤 +5% unlocked: SHARE5");b.disabled=true;b.innerHTML="✓ Unlocked";}
  if(navigator.share){navigator.share({title:"NexusShop",text:text,url:link}).then(unlock).catch(function(){});}else{try{navigator.clipboard.writeText(text);}catch(e){}unlock();}};
 var card=v.querySelector(".card");if(card)card.appendChild(b);else v.appendChild(b);}
/* 4) Notificaciones locales de flash sale (sin servidor, con permiso) */
function notifyPerm(){if(!("Notification" in window))return;if(Notification.permission==="default")setTimeout(function(){try{Notification.requestPermission();}catch(e){}},30000);}
function flashNotify(){if(!("Notification" in window)||Notification.permission!=="granted")return;
 if(ls("nx_flashNotified")===new Date().toDateString())return;ls("nx_flashNotified",new Date().toDateString());
 try{new Notification("⚡ NexusShop Flash Sale",{body:"Ends at midnight — free shipping over threshold. Claim your coupon now.",tag:"nx-flash"});}catch(e){}}
setTimeout(notifyPerm,45000);setInterval(function(){if(new Date().getHours()>=18)flashNotify();},60000);
/* 5) WhatsApp flotante con mensaje pre-cargado */
function waFloat(){if(document.getElementById("nxWaFloat"))return;
 var b=document.createElement("button");b.id="nxWaFloat";b.textContent="💬";b.title="WhatsApp";
 b.style.cssText="position:fixed;left:14px;bottom:calc(96px + env(safe-area-inset-bottom));z-index:70;width:52px;height:52px;border-radius:50%;background:#25D366;color:#fff;border:none;font-size:24px;box-shadow:0 8px 22px rgba(37,211,102,.45);cursor:pointer";
 b.onclick=function(){window.open("https://wa.me/542257550650?text="+encodeURIComponent("Hi! I'm interested in NexusShop — cash on delivery marketplace."));};
 document.body.appendChild(b);}
/* 6) Recently viewed rail en home */
function trackView(){if(S.view==="detail"&&S.pid&&window.prod){var list=JSON.parse(ls("nx_rv")||"[]");list=[S.pid].concat(list.filter(function(x){return x!==S.pid;})).slice(0,6);ls("nx_rv",JSON.stringify(list));}}
function rvRail(){if(S.view!=="home")return;var v=document.querySelector("main .view")||document.querySelector("main");if(!v||v.querySelector("[data-nxrv]"))return;
 var list=JSON.parse(ls("nx_rv")||"[]");if(!list.length||!window.prod)return;
 var wrap=document.createElement("div");wrap.className="card";wrap.setAttribute("data-nxrv","1");
 wrap.innerHTML='<b>🕘 Recently viewed</b><div style="display:flex;gap:8px;overflow-x:auto;margin-top:8px;scrollbar-width:none">'+list.map(function(id){var p=prod(id);if(!p)return "";
  return '<button data-nxrvgo="'+id+'" style="flex:none;width:110px;border:1px solid var(--ln,#d9d0bb);border-radius:12px;background:var(--card,#fff);padding:6px;cursor:pointer"><img src="'+(p.img||"")+'" style="width:100%;height:70px;object-fit:cover;border-radius:8px" onerror="this.style.visibility=\'hidden\'"><div style="font-size:10px;font-weight:700;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+pn(p)+"</div></button>";}).join("")+"</div>";
 v.insertBefore(wrap,v.firstChild);
 wrap.addEventListener("click",function(e){var b=e.target.closest("[data-nxrvgo]");if(!b)return;S.pid=b.dataset.nxrvgo;S.view="detail";if(window.render)render();});}
/* 7) SEO dinámico: title + description + JSON-LD por producto */
function seo(){var t="NexusShop — Cash on Delivery Marketplace | Pakistan";var d="Buy from trusted local shops with cash on delivery, parcel inspection and WhatsApp checkout. 0% commission for sellers.";
 if(S.view==="detail"&&S.pid&&window.prod){var p=prod(S.pid);if(p){t=pn(p)+" — NexusShop";d="Buy "+pn(p)+" with cash on delivery. "+(p.seller||"")+" · "+(p.city||"")+". Open and inspect the parcel before you pay.";
  var jl=document.getElementById("nxJL");if(!jl){jl=document.createElement("script");jl.type="application/ld+json";jl.id="nxJL";document.head.appendChild(jl);}
  jl.textContent=JSON.stringify({"@context":"https://schema.org","@type":"Product",name:pn(p),image:p.img,offers:{"@type":"Offer",price:p.price,priceCurrency:(S.market==="PK"?"PKR":S.market==="IN"?"INR":S.market==="NG"?"NGN":"EUR"),availability:"https://schema.org/InStock"}});}}
 document.title=t;var m=document.querySelector('meta[name="description"]');if(m)m.setAttribute("content",d);}
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(function(){shareUnlock();rvRail();trackView();seo();waFloat();},170);return o;};}
setTimeout(function(){waFloat();seo();},900);
})();
