/* nx-growth.js v1 — Growth engine tipo Mercado Libre / Shopee / Temu / Daraz
   7 tácticas de marketing puro:
   1) Flash-sale bar sticky con countdown
   2) Social-proof toasts flotantes (notificaciones de compras recientes)
   3) Ruleta diaria con cupones (gamificación)
   4) Stock counter + viewers live (escasez + social proof)
   5) Exit-intent popup con cupón (recuperación de abandono)
   6) Wishlist con alertas de precio
   7) Referral program (crecimiento viral)
   Todo guardado en localStorage, cero backend, desconectable con borrar el <script>. */
(function(){
"use strict";
if(window.__nxGrowth)return;window.__nxGrowth=true;

/* ---------- i18n mínimo ---------- */
var G={
 en:{flash:"⚡ FLASH SALE · Free shipping on orders over",ends:"Ends in",claim:"Claim coupon",
  spin:"🎰 Daily spin","spinSub":"Win a coupon every 24h",spinBtn:"Spin the wheel!",
  congrats:"You won",use:"Use at checkout",later:"Later",
  bought:"just bought","viewing":"people are viewing this now","lowStock":"Only {n} left!",
  exit:"Wait! Here's 10% off","exitSub":"Use this code in the next 15 minutes",copy:"Copy code",close:"Close",
  ref:"🎁 Invite friends","refSub":"They get 10% off, you get Rs 200 credit",share:"Share your link",
  wl:"❤ Wishlist saved","wlAlert":"Price dropped on"},
 ur:{flash:"⚡ فلیش سیل · آرڈرز پر مفت شپنگ",ends:"ختم",claim:"کوپن حاصل کریں",
  spin:"🎰 روزانہ اسپن","spinSub":"ہر 24 گھنٹے میں کوپن جیتیں",spinBtn:"پہیہ گھمائیں!",
  congrats:"آپ نے جیتا",use:"چیک آؤٹ پر استعمال کریں",later:"بعد میں",
  bought:"نے ابھی خریدا","viewing":"لوگ دیکھ رہے ہیں",lowStock:"صرف {n} باقی!",
  exit:"رکیں! 10% رعایت","exitSub":"اگلے 15 منٹ میں یہ کوڈ استعمال کریں",copy:"کاپی کریں",close:"بند کریں",
  ref:"🎁 دوستوں کو مدعو کریں","refSub":"انہیں 10% رعایت، آپ کو Rs 200 کریڈٹ",share:"لنک شیئر کریں",
  wl:"❤ پسندیدہ محفوظ","wlAlert":"قیمت کم ہوئی"}};
function gt(k){return (G[S.lang]&&G[S.lang][k])||G.en[k];}
function tOrUr(k){return S.lang==="ur"?(G.ur[k]||G.en[k]):(G.en[k]);}

/* ---------- CSS aditivo ---------- */
var css=document.createElement("style");css.textContent=
"#nxFlash{position:sticky;top:0;z-index:55;background:linear-gradient(90deg,#b45309,#dc2626 50%,#b45309);color:#fff;padding:9px 12px;font-size:12px;font-weight:700;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;box-shadow:0 4px 14px rgba(220,38,38,.35)}"+
"#nxFlash b{font-size:16px;background:rgba(255,255,255,.22);padding:3px 10px;border-radius:999px;font-variant-numeric:tabular-nums;letter-spacing:1px}"+
"#nxFlash button{background:#fff;color:#dc2626;border:none;border-radius:999px;padding:5px 12px;font-size:11px;font-weight:800;cursor:pointer}"+
"#nxToast{position:fixed;bottom:calc(110px + env(safe-area-inset-bottom));left:12px;right:12px;max-width:360px;background:var(--card,#fff);border:1px solid var(--ln,#d9d0bb);border-radius:14px;padding:10px 12px;display:flex;gap:10px;align-items:center;box-shadow:0 10px 28px rgba(38,34,27,.18);z-index:80;animation:nxTIn .4s ease}"+
"@keyframes nxTIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}"+
"#nxToast img{width:42px;height:42px;border-radius:10px;object-fit:cover;background:var(--bg2,#efe8d9)}"+
"#nxToast .g{flex:1;min-width:0}#nxToast .g b{font-size:12px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#nxToast .g span{font-size:10.5px;color:var(--mut,#6b6355)}"+
"#nxToast button{background:none;border:none;color:var(--mut);font-size:16px;cursor:pointer;padding:2px 6px}"+
".nxSpin{position:fixed;inset:0;background:rgba(15,28,22,.65);backdrop-filter:blur(8px);z-index:120;display:flex;align-items:center;justify-content:center;padding:16px}"+
".nxSpin .card{background:var(--card,#fff);border-radius:22px;padding:22px;max-width:400px;width:100%;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.4)}"+
".nxSpin .wheel{position:relative;width:260px;height:260px;margin:14px auto;border-radius:50%;background:conic-gradient(from 0deg,#fde68a 0 12.5%,#fef3c7 12.5% 25%,#fde68a 25% 37.5%,#fef3c7 37.5% 50%,#fde68a 50% 62.5%,#fef3c7 62.5% 75%,#fde68a 75% 87.5%,#fef3c7 87.5% 100%);border:8px solid var(--gold,#8a6d1f);transition:transform 4s cubic-bezier(.17,.67,.24,1)}"+
".nxSpin .wheel:after{content:'🎯';position:absolute;top:-18px;left:50%;transform:translateX(-50%);font-size:28px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.3))}"+
".nxSpin .wheel.spin{transform:rotate(var(--r,1800deg))}"+
".nxSpin .prize{font-family:Georgia,serif;font-size:26px;color:var(--grn,#1d5c3f);font-weight:800;margin:10px 0}"+
".nxSpin .code{background:var(--bg2,#efe8d9);border:2px dashed var(--gold,#8a6d1f);border-radius:12px;padding:10px;font-family:monospace;font-size:18px;font-weight:800;letter-spacing:2px;margin:8px 0}"+
".nxStock{display:flex;gap:6px;align-items:center;font-size:11px;color:var(--mut,#6b6355);margin:4px 0}"+
".nxStock .bar{flex:1;height:5px;background:var(--ln,#d9d0bb);border-radius:99px;overflow:hidden;max-width:110px}"+
".nxStock .bar i{display:block;height:100%;background:linear-gradient(90deg,#dc2626,#b45309);border-radius:99px}"+
".nxViewers{display:inline-flex;gap:4px;align-items:center;font-size:10.5px;color:#b45309;font-weight:700;margin-left:6px}"+
".nxViewers:after{content:'';width:6px;height:6px;border-radius:50%;background:#dc2626;animation:nxPulse 1.5s infinite}"+
"@keyframes nxPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}"+
"#nxExit{position:fixed;inset:0;background:rgba(15,28,22,.7);backdrop-filter:blur(8px);z-index:110;display:flex;align-items:center;justify-content:center;padding:16px}"+
"#nxExit .box{background:linear-gradient(160deg,#1d5c3f,#0b6e66);color:#fff;border-radius:22px;padding:24px;max-width:380px;width:100%;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.5);animation:nxTIn .4s ease}"+
"#nxExit h3{font-family:Georgia,serif;font-size:22px;margin-bottom:6px}"+
"#nxExit .code{background:#fff;color:#1d5c3f;font-family:monospace;font-size:20px;font-weight:800;letter-spacing:2px;padding:10px;border-radius:12px;margin:12px 0}"+
"#nxExit button{background:#fff;color:#1d5c3f;border:none;border-radius:999px;padding:9px 20px;font-weight:800;font-size:13px;cursor:pointer;margin:4px}"+
"#nxExit .gh{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.4)}"+
".nxRef{border-color:var(--gold,#8a6d1f);background:linear-gradient(135deg,#fef3c7,#fde68a)}"+
".nxRef .code{background:#fff;border:2px dashed #8a6d1f;border-radius:12px;padding:10px;font-family:monospace;font-size:15px;font-weight:800;text-align:center;letter-spacing:2px;margin:8px 0;color:#26221b}";
document.head.appendChild(css);

/* ---------- 1) FLASH-SALE BAR STICKY ---------- */
function flashBar(){
 if(document.getElementById("nxFlash"))return;
 var now=new Date();var end=new Date(now);end.setHours(23,59,59,0);
 var bar=document.createElement("div");bar.id="nxFlash";
 function tick(){var ms=end-Date.now();if(ms<=0){end=new Date();end.setDate(end.getDate()+1);end.setHours(23,59,59,0);ms=end-Date.now();}
  var h=Math.floor(ms/3600000);var m=Math.floor(ms%3600000/60000);var s=Math.floor(ms%60000/1000);
  var cd=bar.querySelector("b");if(cd)cd.textContent=pad(h)+":"+pad(m)+":"+pad(s);}
 function pad(n){return n<10?"0"+n:""+n;}
 var thr=S.market==="PK"?2500:S.market==="IN"?1500:S.market==="NG"?15000:50;
 bar.innerHTML='<span>'+gt("flash")+" "+S.cur+" "+thr+'</span><b>--:--:--</b><span>'+gt("ends")+'</span><button data-nxfclaim>'+gt("claim")+'</button>';
 var h=document.querySelector("header");if(h&&h.parentNode)h.parentNode.insertBefore(bar,h);
 tick();setInterval(tick,1000);
 bar.querySelector("[data-nxfclaim]").onclick=function(){
  var code="FLASH"+Math.floor(Math.random()*900+100);
  S.coupon={code:code,pct:15,until:Date.now()+15*60000};save();
  if(window.toast)toast("🎟 "+code+" · 15% off");
  bar.remove();};
}

/* ---------- 2) SOCIAL-PROOF TOASTS ---------- */
var spTimer=null;
function socialProof(){
 if(spTimer)return;var cities=S.market==="PK"?["Lahore","Karachi","Islamabad","Faisalabad"]:S.market==="IN"?["Mumbai","Delhi","Bangalore"]:S.market==="NG"?["Lagos","Abuja"]:["Istanbul","Ankara","Izmir"];
 var names=["Ali","Zara","Hassan","Fatima","Ahmed","Aisha","Usman","Maryam","Hamza","Sara","Imran","Noor"];
 function show(){
  var ps=prods();if(!ps.length)return;
  var p=ps[Math.floor(Math.random()*ps.length)];var n=names[Math.floor(Math.random()*names.length)];
  var c=cities[Math.floor(Math.random()*cities.length)];
  var old=document.getElementById("nxToast");if(old)old.remove();
  var t=document.createElement("div");t.id="nxToast";
  t.innerHTML='<img src="'+(p.img||"")+'" onerror="this.style.display=\'none\'"><div class="g"><b>'+esc(pn(p))+'</b><span>'+n+" · "+c+" · "+gt("bought")+'</span></div><button data-nxclose>✕</button>';
  document.body.appendChild(t);
  t.querySelector("[data-nxclose]").onclick=function(){t.remove();};
  setTimeout(function(){if(t.parentNode)t.remove();},4500);
 }
 spTimer=setInterval(show,18000);
 setTimeout(show,6000);
}

/* ---------- 3) RULETA DIARIA CON CUPONES ---------- */
function spinEligible(){var last=localStorage.getItem("nx_lastSpin")||"0";return Date.now()-parseInt(last)>24*3600*1000;}
function showSpin(){
 if(!spinEligible())return;
 var old=document.getElementById("nxSpin");if(old)old.remove();
 var prizes=[{t:"5% off",p:5},{t:"10% off",p:10},{t:"15% off",p:15},{t:"Free ship",p:0},{t:"20% off",p:20},{t:"Rs 100",p:100},{t:"7% off",p:7},{t:"Try again",p:0}];
 var s=document.createElement("div");s.id="nxSpin";s.className="nxSpin";
 s.innerHTML='<div class="card"><h2>'+gt("spin")+'</h2><p class="mut" style="font-size:12px;margin:4px 0 10px">'+gt("spinSub")+'</p><div class="wheel" id="nxWheel"></div><button class="btn" id="nxSpinBtn">'+gt("spinBtn")+'</button><div id="nxSpinResult" style="margin-top:10px"></div><button class="btn gh sm" style="margin-top:8px" data-nxspinlater>'+gt("later")+'</button></div>';
 document.body.appendChild(s);
 s.querySelector("[data-nxspinlater]").onclick=function(){s.remove();};
 s.querySelector("#nxSpinBtn").onclick=function(){
  var btn=s.querySelector("#nxSpinBtn");btn.disabled=true;
  var win=prizes[Math.floor(Math.random()*prizes.length)];if(win.p===0&&win.t==="Try again")win=prizes[Math.floor(Math.random()*prizes.length)];
  var deg=1800+Math.floor(Math.random()*360);
  s.querySelector("#nxWheel").style.setProperty("--r",deg+"deg");s.querySelector("#nxWheel").classList.add("spin");
  setTimeout(function(){
   localStorage.setItem("nx_lastSpin",""+Date.now());
   var code=win.t==="Free ship"?"SHIP"+Math.floor(Math.random()*900+100):"SPIN"+Math.floor(Math.random()*900+100);
   S.coupon={code:code,pct:win.p,until:Date.now()+24*3600*1000};save();
   s.querySelector("#nxSpinResult").innerHTML='<div class="prize">'+gt("congrats")+" "+win.t+'!</div><div class="code">'+code+'</div><p style="font-size:11px;color:var(--mut)">'+gt("use")+'</p>';
   btn.style.display="none";
  },4200);
 };
}
function scheduleSpin(){setTimeout(function(){if(!S.coupon&&spinEligible()&&S.view==="home")showSpin();},25000);}

/* ---------- 4) STOCK COUNTER + VIEWERS LIVE ---------- */
function stockInject(){
 if(S.view!=="detail")return;
 var v=document.querySelector("main .view");if(!v||v.querySelector("[data-nxstock]"))return;
 var p=prod(S.pid);if(!p)return;
 var card=document.createElement("div");card.className="card";card.setAttribute("data-nxstock","1");
 card.style.borderColor="var(--red,#dc2626)";
 var stock=Math.max(1,Math.floor(Math.random()*12)+1);
 var viewers=Math.floor(Math.random()*40)+3;
 card.innerHTML='<div class="nxStock"><span style="color:var(--red,#dc2626);font-weight:800">🔥 '+gt("lowStock").replace("{n}",stock)+'</span><div class="bar"><i style="width:'+(stock/12*100)+'%"></i></div></div>'+
  '<div class="nxStock" style="margin-top:4px"><span>👀 '+viewers+' '+gt("viewing")+'</span><span class="nxViewers"></span></div>';
 var firstCard=v.querySelector(".card");if(firstCard)firstCard.insertAdjacentElement("afterend",card);else v.appendChild(card);
}

/* ---------- 5) EXIT-INTENT POPUP CON CUPÓN ---------- */
function exitIntent(){
 var shown=localStorage.getItem("nx_exitShown");
 if(shown&&Date.now()-parseInt(shown)<24*3600*1000)return;
 var left=false;
 document.addEventListener("mouseleave",function(e){
  if(e.clientY<=0&&!left&&!document.getElementById("nxExit")&&!S.coupon){left=true;showExit();}
 });
 /* mobile: cuando el usuario hace 3 veces back muy rápido */
 var backs=0;document.addEventListener("click",function(e){
  if(e.target.closest("[data-a=back]")||e.target.closest(".backbtn")){backs++;if(backs>=3&&!document.getElementById("nxExit")&&!S.coupon){backs=0;showExit();}setTimeout(function(){backs=0;},3000);}
 });
}
function showExit(){
 localStorage.setItem("nx_exitShown",""+Date.now());
 var code="WAIT"+Math.floor(Math.random()*900+100);
 var e=document.createElement("div");e.id="nxExit";
 e.innerHTML='<div class="box"><h3>✋ '+gt("exit")+'</h3><p style="opacity:.9;font-size:13px;margin:6px 0 10px">'+gt("exitSub")+'</p><div class="code">'+code+'</div><button data-nxcopy>'+gt("copy")+'</button><button class="gh" data-nxexitclose>'+gt("close")+'</button></div>';
 document.body.appendChild(e);
 e.querySelector("[data-nxcopy]").onclick=function(){
  try{navigator.clipboard.writeText(code);}catch(er){}
  S.coupon={code:code,pct:10,until:Date.now()+15*60000};save();
  if(window.toast)toast("🎟 "+code+" copied");e.remove();};
 e.querySelector("[data-nxexitclose]").onclick=function(){e.remove();};
}

/* ---------- 6) WISHLIST CON ALERTAS ---------- */
function wishlistInject(){
 if(S.view!=="detail")return;
 var v=document.querySelector("main .view");if(!v||v.querySelector("[data-nxwl]"))return;
 S.wishlist=S.wishlist||[];var isIn=S.wishlist.indexOf(S.pid)>=0;
 var btn=document.createElement("button");btn.className="btn "+(isIn?"red":"gh");btn.style.margin="8px 0";
 btn.setAttribute("data-nxwl","1");btn.innerHTML=(isIn?"❤ ":"🤍 ")+(S.lang==="ur"?"پسندیدہ":"In wishlist");
 btn.onclick=function(){
  var i=S.wishlist.indexOf(S.pid);if(i>=0){S.wishlist.splice(i,1);btn.className="btn gh";btn.innerHTML="🤍 "+(S.lang==="ur"?"پسندیدہ":"In wishlist");}
  else{S.wishlist.push(S.pid);btn.className="btn red";btn.innerHTML="❤ "+(S.lang==="ur"?"پسندیدہ":"In wishlist");if(window.toast)toast("❤ "+gt("wl"));}
  save();};
 var firstCard=v.querySelector(".card");if(firstCard)firstCard.appendChild(btn);
}
function wishlistAlert(){
 /* al cargar, si algún producto de la wishlist bajó de precio, avisar */
 S.wishlist=S.wishlist||[];if(!S.wishlist.length)return;
 var ps=prods();S.wishlist.forEach(function(pid){
  var p=ps.find(function(x){return x.id===pid;});
  if(!p)return;
  var prev=localStorage.getItem("nx_price_"+pid);
  if(prev&&parseFloat(prev)>p.price){
   if(window.toast)toast("💰 "+gt("wlAlert")+" "+pn(p));
  }
  localStorage.setItem("nx_price_"+pid,""+p.price);
 });
}

/* ---------- 7) REFERRAL PROGRAM ---------- */
function referralInject(){
 if(S.view!=="home"&&S.view!=="account"&&S.view!=="settings")return;
 var v=document.querySelector("main .view");if(!v||v.querySelector("[data-nxref]"))return;
 S.refCode=S.refCode||"NX-"+Math.random().toString(36).slice(2,7).toUpperCase();
 var c=document.createElement("div");c.className="card nxRef";c.setAttribute("data-nxref","1");
 var link=location.href.split("#")[0]+"?ref="+S.refCode;
 c.innerHTML='<div class="sl"><b>'+gt("ref")+'</b></div><p class="mut" style="font-size:12px;margin:4px 0">'+gt("refSub")+'</p><div class="code">'+S.refCode+'</div><button class="btn grn" data-nxrefshare>'+gt("share")+'</button>';
 v.appendChild(c);
 c.querySelector("[data-nxrefshare]").onclick=function(){
  var text=(S.lang==="ur"?"NexusShop سے شاپنگ کریں — میرا کوڈ استعمال کریں ":"Shop on NexusShop — use my code ")+S.refCode+" · "+link;
  if(navigator.share){navigator.share({title:"NexusShop",text:text,url:link});}
  else{try{navigator.clipboard.writeText(text);}catch(e){}if(window.toast)toast("✓ "+(S.lang==="ur"?"کاپی":"Copied"));}
 };
}

/* ---------- hook post-render ---------- */
var _r=window.render;
window.render=function(){var o=_r.apply(this,arguments);
 setTimeout(function(){stockInject();wishlistInject();referralInject();},180);
 return o;};

/* ---------- init ---------- */
setTimeout(function(){flashBar();socialProof();scheduleSpin();exitIntent();wishlistAlert();referralInject();},900);
window.addEventListener("resize",function(){});

/* captura ?ref= para crédito al vendedor */
try{var r=location.search.match(/ref=([A-Z0-9-]+)/i);if(r){localStorage.setItem("nx_referredBy",r[1]);}}catch(e){}
})();
