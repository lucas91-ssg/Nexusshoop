/* nx-reserve.js v1 — reserva de stock con expiración + anti-spam de checkout + confirmación de cobro
   Aditivo: no modifica index.html ni otros módulos. Si molesta, se desconecta borrando su <script>. */
(function(){
"use strict";
if(window.__nxReserve)return;window.__nxReserve=true;
var HOLD_MIN=30, MAX_PER_MIN=3, COOLDOWN_SELLER=20000, MIN_HUMAN_MS=2500, QTY_CAP=99;

function now(){return Date.now();}
function st(){S.spam=S.spam||{hits:[],lastAdd:0,lastBySeller:{}};S.reserves=S.reserves||[];return S.spam;}
function cartItems(){return (S.cart||[]).map(function(it){var p=prod(it.id);return p?{id:p.id,q:it.q||1,seller:p.seller,stock:p}:null;}).filter(Boolean);}
function toast2(m){if(window.toast)toast(m);}

/* ---------- expiración de reservas ---------- */
setInterval(function(){
 var ch=false;
 (S.reserves||[]).forEach(function(r){
  if(r.status==="hold"&&now()>r.exp){
   r.status="expired";
   r.items.forEach(function(it){var p=prod(it.id);if(p)p.stock=(p.stock||0)+it.q;});
   ch=true;
  }
 });
 if(ch){save();if(window.render&&S.view==="seller")render();}
},15000);

/* ---------- anti-spam gate ---------- */
function gate(){
 var sp=st();
 if(!S.user&&!sessionStorage.getItem("nx_in")){toast2("Log in to checkout");return false;}
 sp.hits=sp.hits.filter(function(t){return now()-t<60000;});
 if(sp.hits.length>=MAX_PER_MIN){toast2("⏳ Too many checkouts. Wait a minute.");return false;}
 if(sp.lastAdd&&now()-sp.lastAdd<MIN_HUMAN_MS){toast2("🤖 Too fast for a human.");return false;}
 var sellers={};cartItems().forEach(function(it){sellers[it.seller]=(sellers[it.seller]||0)+1;});
 for(var s in sellers){if(sp.lastBySeller[s]&&now()-sp.lastBySeller[s]<COOLDOWN_SELLER){toast2("⏳ One order at a time per seller.");return false;}}
 var over=cartItems().filter(function(it){return it.q>QTY_CAP;});
 if(over.length){over.forEach(function(it){it.q=QTY_CAP;});save();toast2("Quantity capped at "+QTY_CAP);return false;}
 return true;
}
function reserve(){
 var sp=st();var items=cartItems();if(!items.length)return;
 items.forEach(function(it){var p=it.stock;if(p)p.stock=Math.max(0,(p.stock||0)-it.q);});
 Object.keys(items.reduce(function(a,it){a[it.seller]=1;return a;},{})).forEach(function(s){sp.lastBySeller[s]=now();});
 sp.hits.push(now());
 S.reserves.push({id:"RS-"+Math.random().toString(36).slice(2,7).toUpperCase(),items:items.map(function(it){return {id:it.id,q:it.q,seller:it.seller};}),created:now(),exp:now()+HOLD_MIN*60000,status:"hold"});
 save();
}

/* ---------- intercepto el checkout en capture (no rompe el flujo original) ---------- */
document.addEventListener("click",function(e){
 var b=e.target.closest('[data-a="checkout"],button,.btn');if(!b)return;
 var txt=(b.textContent||"");
 if(!/checkout|order from/i.test(txt))return;
 if(!gate()){e.stopPropagation();e.preventDefault();return;}
 reserve();
},true);
/* marco el momento del último add-to-cart (para el test anti-bot) */
document.addEventListener("click",function(e){
 var b=e.target.closest('[data-a="add"],[data-a="addq"],[data-a="buy"]');
 if(b)st().lastAdd=now();
},true);

/* ---------- panel de reservas + botón 💰 Cobrado en Seller Center ---------- */
function inject(){
 if(S.view!=="seller")return;
 var v=document.querySelector("main .view");if(!v||v.querySelector("[data-nxres]"))return;
 var mine=(S.reserves||[]).filter(function(r){return r.status==="hold"&&r.items.some(function(it){return it.seller===(shop&&shop.name);})||r.status==="hold";});
 var card=document.createElement("div");card.className="card";card.setAttribute("data-nxres","1");card.style.borderColor="var(--gold,#8a6d1f)";
 card.innerHTML='<b>📦 Stock reserves</b><div class="mut" style="font-size:12px;margin:4px 0 8px">Holds expire in '+HOLD_MIN+' min if not confirmed.</div>'+
  (mine.length?mine.map(function(r){var mins=Math.max(0,Math.ceil((r.exp-now())/60000));
   return '<div class="sl" style="padding:8px 0;border-bottom:1px solid var(--ln)"><span><b>'+r.id+'</b> · '+r.items.map(function(it){return it.q+"×";}).join("")+' '+mins+'m left</span><span class="row"><button class="btn grn sm" data-nxconf="'+r.id+'">💰 Paid</button><button class="btn gh sm" data-nxrel="'+r.id+'">↩ Release</button></span></div>';}).join(""):'<div class="empty">No active holds</div>');
 v.appendChild(card);
}
document.addEventListener("click",function(e){
 var c=e.target.closest("[data-nxconf]");if(c){var r=(S.reserves||[]).find(function(x){return x.id===c.dataset.nxconf;});
  if(r){r.status="confirmed";save();toast2("💰 Paid — stock deducted");render();}return;}
 var rl=e.target.closest("[data-nxrel]");if(rl){var r2=(S.reserves||[]).find(function(x){return x.id===rl.dataset.nxrel;});
  if(r2){r2.status="released";r2.items.forEach(function(it){var p=prod(it.id);if(p)p.stock=(p.stock||0)+it.q;});save();toast2("↩ Released");render();}return;}
},true);
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(inject,150);return o;};}
setTimeout(inject,700);
})();
