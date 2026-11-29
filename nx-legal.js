/* nx-legal.js v1 — documentos legales extensos premium + redes sociales dinámicas (sin Twitter)
   Aditivo: intercepta los accordions existentes y los convierte en pantallas completas. */
(function(){
"use strict";
if(window.__nxLegal)return;window.__nxLegal=true;
var SOCIAL={github:"https://github.com/lucas91-ssg",linkedin:"https://www.linkedin.com/in/lucas-guzm%C3%A1n1208",whatsapp:"https://wa.me/542257550650",email:"neuralfocusai@gmail.com"};
function soc(){var s=S.social||{};return {github:s.github||SOCIAL.github,linkedin:s.linkedin||SOCIAL.linkedin,whatsapp:s.whatsapp||SOCIAL.whatsapp,email:s.email||SOCIAL.email};}
var UPD="29 November 2026";

var css=document.createElement("style");css.textContent=
"#nxDoc{position:fixed;inset:0;z-index:200;background:var(--bg,#efe8d9);overflow-y:auto;display:none}"+
"#nxDoc.on{display:block}"+
"#nxDoc .dh{position:sticky;top:0;z-index:5;display:flex;gap:8px;align-items:center;padding:12px 14px;background:linear-gradient(120deg,#12352a,#1d5c3f);color:#fff;box-shadow:0 6px 20px rgba(18,53,40,.35)}"+
"#nxDoc .dh b{font-family:Georgia,serif;font-size:17px;flex:1}"+
"#nxDoc .dh button{background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:999px;padding:7px 13px;font-size:12px;font-weight:700;cursor:pointer}"+
"#nxDoc .wrap{max-width:760px;margin:0 auto;padding:22px 16px 90px}"+
"#nxDoc .lede{font-size:14px;color:var(--ink2,#4a4438);background:var(--sf,#f6f1e4);border:1px solid var(--ln,#d9d0bb);border-left:4px solid var(--grn,#1d5c3f);border-radius:14px;padding:14px 16px;margin-bottom:18px;line-height:1.6}"+
"#nxDoc .toc{background:var(--sf,#f6f1e4);border:1px solid var(--ln,#d9d0bb);border-radius:16px;padding:14px 16px;margin-bottom:22px}"+
"#nxDoc .toc h4{font-size:11px;letter-spacing:.8px;text-transform:uppercase;color:var(--mut,#6b6355);margin-bottom:8px}"+
"#nxDoc .toc a{display:block;font-size:12.5px;color:var(--grn,#1d5c3f);text-decoration:none;padding:3px 0;font-weight:600}"+
"#nxDoc .toc a:hover{text-decoration:underline}"+
"#nxDoc section{background:var(--sf,#f6f1e4);border:1px solid var(--ln,#d9d0bb);border-radius:18px;padding:18px;margin-bottom:14px;box-shadow:0 2px 10px rgba(38,34,27,.05)}"+
"#nxDoc section h3{font-family:Georgia,serif;font-size:16px;color:var(--ink,#26221b);margin-bottom:8px;display:flex;gap:8px}"+
"#nxDoc section h3 i{font-style:normal;color:var(--grn,#1d5c3f);font-weight:800}"+
"#nxDoc p{font-size:13px;color:var(--ink2,#4a4438);line-height:1.7;margin-bottom:8px}"+
"#nxDoc ul{margin:6px 0 8px 18px}#nxDoc li{font-size:12.5px;color:var(--ink2,#4a4438);line-height:1.65;margin-bottom:5px}"+
"#nxDoc .note{font-size:11.5px;color:var(--mut,#6b6355);border-top:1px dashed var(--ln,#d9d0bb);padding-top:10px;margin-top:10px}"+
"#nxDoc .stamp{font-size:11px;color:var(--mut,#6b6355);text-align:center;margin-top:16px}"+
"@media print{body>*:not(#nxDoc){display:none!important}#nxDoc{position:static;overflow:visible}#nxDoc .dh{display:none}}";
document.head.appendChild(css);

function sec(i,h,ps,uls,note){return '<section id="nxS'+i+'"><h3><i>'+i+'.</i>'+h+"</h3>"+(ps||[]).map(function(p){return "<p>"+p+"</p>";}).join("")+(uls?'<ul>'+uls.map(function(u){return "<li>"+u+"</li>";}).join("")+"</ul>":"")+(note?'<div class="note">'+note+"</div>":"")+"</section>";}
function doc(title,lede,secs){var toc='<div class="toc"><h4>Contents</h4>'+secs.map(function(s){return '<a href="#nxS'+s[0]+'">'+s[0]+". "+s[1]+"</a>";}).join("")+"</div>";
 return '<div class="dh"><button data-nxdclose>← Back</button><b>'+title+'</b><button data-nxdprint>🖨 Print / PDF</button></div><div class="wrap"><div class="lede">'+lede+'</div>'+toc+secs.map(function(s){return sec(s[0],s[1],s[2],s[3],s[4]);}).join("")+'<div class="stamp">Last updated: '+UPD+' · NexusShop Legal & Trust</div></div>';}

var DOCS={
privacy:function(){return doc("Privacy Policy","This policy explains, in plain and complete language, what NexusShop collects, why, how it is protected, and the rights you hold over it. NexusShop is a cash-on-delivery showcase marketplace: we never take payment and we never sell data.",[
[1,"Introduction & scope",["NexusShop (“we”, “us”) operates a progressive web application that connects buyers with independent sellers across six markets. This policy covers the web app, its installable PWA, and every screen inside it.",["Applies to all visitors, buyers, sellers and brand partners.","Does not apply to conversations that happen on WhatsApp after checkout — those are governed by WhatsApp's own terms."]],
[2,"Who is responsible (data controller)",["The controller of personal data processed by NexusShop is Lucas Leandro Guzmán, Buenos Aires, Argentina, operating as NexusShop (CTO & Founder).",["Contact: neuralfocusai@gmail.com · WhatsApp +54 225 755 0650.","For Türkiye: we align with KVKK; for the EU/EEA and Slovakia/Germany: with GDPR."]],
[3,"Information we collect",["We collect the minimum data needed to operate a marketplace that never touches money:",["Account: display name, email from Google sign-in (if you log in), chosen language and market.","Orders: items, quantities, totals, order code, chosen courier, delivery city — stored to coordinate the order.","Seller data: shop name, city, WhatsApp number, product listings you publish.","Device & usage: language, market, anonymous interaction events used for aggregate reports."]],
[4,"Information we do NOT collect",["This is as important as what we collect:",["No card numbers, bank accounts or payment credentials — payments happen in cash between you and the seller.","No precise geolocation, no contacts list, no photos beyond product images you upload.","No sale, rental or trade of personal data to advertisers, ever."]],
[5,"Legal bases (GDPR art. 6 / KVKK art. 5)",["Consent: privacy-vault consent, reviews, marketing contact.","Contract: processing needed to coordinate your order with the seller.","Legitimate interest: security, fraud and spam prevention, aggregate analytics."],null,"You may withdraw consent at any time from Settings → Privacy Vault without affecting prior lawful processing."],
[6,"How we use information",["To display products and sellers in your language and currency; to coordinate cash-on-delivery orders; to verify reviews after confirmed delivery; to power explainable AI suggestions that use only anonymised numeric indicators; to protect sellers from spam and buyers from unsafe links."],
[7,"Local storage, cookies & the PWA",["NexusShop stores your session, cart, preferences and (optionally) an encrypted vault on your own device using localStorage and IndexedDB-style storage. The service worker caches the app shell so it works offline.",["No third-party advertising cookies.","No cross-site tracking pixels.","Clearing site data or using “Delete all my data” removes everything local."]],
[8,"WhatsApp hand-off & third parties",["When you confirm an order, we open WhatsApp with a pre-written message addressed to the seller. The message content is generated on your device; we do not read, store or transmit WhatsApp conversations.",["Processors: GitHub Pages (hosting), Google Fonts (fonts), Supabase (optional sync of listings/orders when enabled).","Each processor is bound by its own privacy terms."]],
[9,"International transfers",["Data you keep locally never leaves your device. Optional synced records are stored in Supabase regions under standard contractual safeguards. Transfers outside Türkiye/EU rely on adequacy decisions or SCCs where applicable."],
[10,"Retention & deletion",["Local data: until you delete it (Settings → Privacy Vault → Delete all my data) or clear site data.","Synced orders/listings: retained while the shop or order relationship exists, then anonymised in aggregate reports.","Audit logs: capped and rotated automatically."],null,"Export produces a full JSON copy of your data (right to portability)."],
[11,"Security measures",["HTTPS enforced on the public site; safe-link guard validating every outbound destination; role-based access for seller tools; spam and rate limits on checkout; encrypted optional vault; no payment data exists to be breached."],
[12,"Children",["NexusShop is not directed to children under 16. We do not knowingly collect their data; if you believe a child has provided data, contact us and we will erase it."],
[13,"Your rights & how to exercise them",["Access, rectification, erasure, portability, restriction, objection, and withdrawal of consent.",["In-app: Settings → Privacy Vault (export / delete / private mode).","By email or WhatsApp: we respond within 30 days (GDPR) / the KVKK statutory period.","Complaints: to your local supervisory authority (e.g., KVKK Kurumu, or an EU DPA)."]],
[14,"Changes to this policy",["Material changes are announced in-app and the “Last updated” stamp changes. Continued use after publication constitutes acceptance."],
[15,"Contact",["neuralfocusai@gmail.com · WhatsApp +54 225 755 0650 · GitHub github.com/lucas91-ssg. Data-protection queries are answered by the controller directly."]]);},
terms:function(){return doc("Terms & Legal","These terms govern your use of NexusShop. They define what we are (a showcase and coordination layer), what we are not (a seller, a bank, a payment processor), and the rules for buyers, sellers and brands.",[
[1,"Acceptance",["By accessing or using NexusShop you accept these terms in full. If you do not accept them, do not use the platform."],
[2,"What NexusShop is — and is not",["NexusShop is a technology platform that lists products from independent sellers and coordinates cash-on-delivery orders via WhatsApp.",["We are NOT a party to any sale: the contract is between buyer and seller.","We do NOT hold, move or process money at any point.","We do NOT guarantee seller performance beyond the transparency tools we provide (verified reviews, trust signals, order codes)."]],
[3,"Accounts & eligibility",["You must be 16+ and capable of contracting. Seller accounts require a reachable WhatsApp number and truthful shop information. One account per person; admin roles are granted by the operator."],
[4,"For buyers: orders, COD & inspection",["An order is a coordination request, not a payment.",["You pay the seller in cash only upon delivery.","You have the right to open and inspect the parcel before paying; if it does not match the listing you may refuse it at no cost.","Order codes and tracking states are provided for transparency and support."]],
[5,"For sellers: listings & obligations",["Listings must be lawful, truthful, in stock, and priced in the market's currency. Sellers honour the cash-on-delivery flow, respond promptly on WhatsApp, and fulfil the inspected-parcel right.",["Prohibited: counterfeit goods, regulated medicines, weapons, adult content, misleading claims.","The operator may delist or suspend without prior notice where safety or law requires."]],
[6,"Fees & commissions",["During the founding period NexusShop charges 0% commission on sales. Paid plans and advertising slots, where offered, are priced transparently in-app and invoiced separately."],
[7,"Prohibited conduct",["No spam orders, no bots, no scraping, no impersonation, no circumvention of the safe-link guard, no attempt to move transactions off-platform to evade review integrity."],
[8,"Intellectual property",["The NexusShop name, logo, interface, code and AI prompts are owned by the operator. Sellers keep ownership of their product images and texts, granting us a licence to display them. AI drafts generated for clinicians/sellers are licensed to you for business use."],
[9,"AI features (Mol-Bhav AI) disclaimer",["Mol-Bhav AI suggests haggling ranges and drafts messages using only listing metadata and anonymised numeric signals. Suggestions are non-binding estimates; final prices are agreed between humans. AI never sets, charges or guarantees a price."],
[10,"Disclaimers",["The platform is provided “as is” and “as available”. We do not warrant uninterrupted service, seller solvency, or that listings are error-free. Demo mode is clearly labelled and uses synthetic data."],
[11,"Limitation of liability",["To the maximum extent permitted by law, NexusShop is not liable for indirect losses, nor for disputes arising from the buyer–seller contract, nor for WhatsApp availability. Our aggregate liability, where mandatory law imposes any, is limited to fees actually paid to us in the preceding 3 months."],
[12,"Indemnification",["You indemnify NexusShop against claims arising from your listings, your conduct, or your breach of these terms."],
[13,"Suspension & termination",["We may suspend accounts that breach terms, abuse the platform, or pose safety risks. You may stop using NexusShop at any time and delete your local data."],
[14,"Governing law & disputes",["These terms are governed by the laws of the operator's domicile, without prejudice to mandatory consumer protections of your country. Disputes first go to good-faith negotiation, then to the competent courts or, where agreed, online arbitration in English."],
[15,"Changes",["We may update these terms; the stamp below shows the current version. Material changes are announced in-app."],
[16,"Contact",["neuralfocusai@gmail.com · WhatsApp +54 225 755 0650."]]);},
about:function(){return doc("About NexusShop","The story, principles and technology behind the COD bazaar that speaks your language.",[
[1,"Our story",["NexusShop was designed and built entirely from a single smartphone in Buenos Aires, Argentina, for the markets where cash-on-delivery is not a legacy feature but the foundation of trust: Pakistan, India, Nigeria and beyond.",["Born from a simple observation: millions of shoppers trust a person on WhatsApp more than a card form.","Built to give that human trust structure, safety and scale."]],
[2,"What we build",["A showcase marketplace where every order has a number, a seller you can call, and cash on delivery with parcel inspection.",["0% commission during the founding period.","Direct WhatsApp checkout — no payment gateway between people.","Verified reviews that only confirmed deliveries can write.","Explainable AI that assists, never decides."]],
[3,"Principles",["Trust first: inspection rights, trust seals, safe-link guard.","Language first: five languages, six markets, local couriers and currencies.","Money stays human: we never hold funds.","Honesty: demo mode is labelled; synthetic data is never presented as real."]],
[4,"Technology",["Installable PWA that works offline and on weak networks; on-device storage; optional encrypted sync; role-based seller tools; aggregate, anonymised reporting; Mol-Bhav AI haggling assistant."],
[5,"Markets & languages",["Pakistan (Rs), India (₹), Nigeria (₦), Slovakia (€), Germany (€), Global ($) — with English, Urdu, Slovak, German and Hindi interfaces, and local courier sets per market."],
[6,"Beta status & roadmap",["NexusShop is in open beta with synthetic catalogue data. Roadmap: real seller onboarding in Lahore, brand advertising slots, service marketplace, and regional logistics integrations — each released only after safety and privacy review."],
[7,"Team & leadership",["CTO & Founder: Lucas Leandro Guzmán (Argentina). Regional partners and advisors join per market as the beta expands."],
[8,"Partners & press",["Brands, media and institutions: request the media kit from the Owner Command Center, or write to neuralfocusai@gmail.com."]]);},
support:function(){return doc("Support Centre","Everything you need to use NexusShop with confidence — orders, payments, delivery, returns, AI, installation and privacy.",[
[1,"How to reach us",["WhatsApp support: +54 225 755 0650 (fastest).","Email: neuralfocusai@gmail.com.","In-app: Settings → Support, or the Raahnuma assistant button on every screen."],null,"Typical first response: under 24 hours, seven days a week."],
[2,"Order lifecycle, step by step",["1. You add items and open Checkout.","2. NexusShop records the order with a unique code and state “placed”.","3. WhatsApp opens with a pre-written message to the seller.","4. The seller confirms, packs and ships with your chosen courier.","5. You track states in Orders; you inspect the parcel and pay cash on delivery.","6. Only after confirmed delivery can you leave a verified review."],
[3,"Payments & COD explained",["NexusShop never charges you. Payment is cash (or your local agreed method) directly to the seller at your door, after inspection. Delivery fees shown at checkout are the courier's, paid on delivery where applicable."],
[4,"Delivery & tracking",["Choose your courier per order (TCS, Leopards, M&P, PostEx, Trax in Pakistan; local sets elsewhere). The chosen courier travels inside the order message so the seller books exactly what you picked."],
[5,"Returns, refunds & cancellations",["Refuse at the door if the parcel doesn't match — no cost, no explanation needed.","Cancel before shipment from Orders or by WhatsApp to the seller.","Post-delivery issues: contact support with your order code; we mediate with the seller and adjust trust signals where warranted."],
[6,"Haggling with Mol-Bhav AI",["Open a product → “Haggle with AI”. The assistant shows your haggling power, drafts a respectful offer in the seller's language, and locks an agreed price for 24 h once accepted. You can always ignore it and buy at list price."],
[7,"Installing the app & offline use",["Menu → Install app (or browser “Add to home screen”). Once installed, NexusShop opens full-screen and keeps working offline for browsing; orders need connectivity to reach WhatsApp."],
[8,"Languages & markets",["Switch language with the EN/UR/… button and market with the flag pill. Prices, couriers and campaigns adapt instantly; your cart and orders are preserved."],
[9,"Privacy & your data, quick actions",["Export my data: Settings → Privacy Vault.","Delete everything: same screen, “Delete all my data”.","Private mode masks personal fields on screen.","Consent can be withdrawn at any time."],
[10,"For sellers: onboarding & tools",["Start selling free with up to 5 products; the 6th activates the Premium plan. Seller Center gives you listings, an orders inbox with one-tap states, bulk quotes, photo/video upload and your own trust seal progress."],
[11,"For brands: advertising",["Three premium placements (two home banners, one featured product) plus Raahnuma mentions. Request the media kit from the Owner Command Center or by WhatsApp."],
[12,"Troubleshooting",["Blank screen after update: hard-refresh (Ctrl+Shift+R) or clear site data.","Install prompt missing: use Chrome/Edge and ensure HTTPS.","WhatsApp not opening: allow pop-ups or copy the order code and message the seller manually."],
[13,"Safety & reporting",["Use “Report” on any listing or the safe-link guard warning. Crisis or illegal content is prioritised and actioned immediately."]]);},
settings:function(){return doc("Settings Guide","A complete explanation of every control in NexusShop Settings, so you always know what each switch does and why it exists.",[
[1,"Language",["Switches the entire interface between English, Urdu, Slovak, German and Hindi. Your choice is stored on-device and applied to campaigns, search suggestions and AI messages."],
[2,"Market & currency",["Sets country, currency symbol, courier list and city sets for campaigns. Changing market never deletes your cart or orders; prices re-render in the new currency."],
[3,"Admin mode",["Unlocks operator tools: ads administration, moderation queue, health check, production mode and the Owner Command Center. Intended only for the platform operator."],
[4,"Install app",["Triggers the PWA installation prompt. Installed, NexusShop runs full-screen, offline-capable, with its own icon and splash — no app store required."],
[5,"Production mode",["Hides demo badges and example-catalogue notices once real sellers are onboarded. Keep it OFF while testing so every visitor sees the honest demo disclaimer."],
[6,"Ads admin",["Edit the JSON array of active brand campaigns (name, slogan, image, WhatsApp, markets). Changes apply instantly to the home carousel and are billed per the media kit."],
[7,"Health check",["Runs a live diagnostic: HTTPS, service worker, manifest icons, Supabase connectivity and table presence. Green means the deployment is sound; any red item includes a one-tap report to the operator's WhatsApp."],
[8,"Privacy Vault",["Consent: records your permission to process order data (KVKK/GDPR).","Private mode: blurs personal fields on screen against shoulder-surfing.","Export my data: downloads a complete JSON copy.","Delete all my data: erases the local vault and session permanently."]],
[9,"Reset demo data",["Restores the synthetic catalogue, orders and reviews to factory state. Useful for demos and training; it never touches real synced records."],
[10,"Social profiles (operator)",["Defines the public LinkedIn, GitHub, WhatsApp and email shown in the footer. Empty fields are hidden automatically — no dead links ever appear."]]);}};

function openDoc(k){if(!DOCS[k])return;var old=document.getElementById("nxDoc");if(old)old.remove();
 var d=document.createElement("div");d.id="nxDoc";d.className="on";d.innerHTML=DOCS[k]();document.body.appendChild(d);d.scrollTop=0;
 d.addEventListener("click",function(e){
  if(e.target.closest("[data-nxdclose]")){d.remove();return;}
  if(e.target.closest("[data-nxdprint]")){window.print();return;}
  var a=e.target.closest('a[href^="#nxS"]');if(a){e.preventDefault();var t=d.querySelector(a.getAttribute("href"));if(t)t.scrollIntoView({behavior:"smooth",block:"start"});}});}
window.nxOpenDoc=openDoc;

/* intercepto accordions existentes + footer */
var MAP=[[/privacy policy/i,"privacy"],[/terms (&|and) legal/i,"terms"],[/about us/i,"about"],[/^support$/i,"support"]];
document.addEventListener("click",function(e){
 var f=e.target.closest("[data-nxf]");
 if(f){e.preventDefault();e.stopPropagation();var k=f.dataset.nxf;openDoc(k==="settings"?"support":k);return;}
 var sum=e.target.closest("summary");
 if(sum){var txt=(sum.textContent||"").trim();for(var i=0;i<MAP.length;i++){if(MAP[i][0].test(txt)){e.preventDefault();e.stopPropagation();openDoc(MAP[i][1]);return;}}}
},true);

/* footer: quita Twitter/X, aplica redes reales, oculta LinkedIn vacío */
function fixFooter(){var f=document.getElementById("nxFooter");if(!f)return;var s=soc();
 f.querySelectorAll("a").forEach(function(a){var h=a.getAttribute("href")||"",tx=(a.textContent||"").trim();
  if(/twitter\.com|x\.com\/intent/i.test(h)||/^🐦\s*X$/i.test(tx)||tx==="X"){a.remove();return;}
  if(/linkedin/i.test(tx)){if(s.linkedin){a.href=s.linkedin;a.style.display="";a.target="_blank";a.rel="noopener";}else{a.style.display="none";}}
  if(/github/i.test(tx)){a.href=s.github;a.target="_blank";a.rel="noopener";}
  if(/whatsapp support/i.test(tx))a.href=s.whatsapp;
  if(/@gmail\.com|mailto:/i.test(tx)||/✉️/.test(tx))a.href="mailto:"+s.email;});}
/* Settings: guía + perfiles sociales (admin) */
function injectSettings(){if(S.view!=="settings")return;var v=document.querySelector("main .view");if(!v)return;
 if(!v.querySelector("[data-nxsetguide]")){var c=document.createElement("div");c.className="card";c.setAttribute("data-nxsetguide","1");
  c.innerHTML='<b>📖 Settings guide</b><p class="mut" style="font-size:12px;margin:4px 0 10px">What every switch does, explained in full.</p><button class="btn grn" data-nxguide>Open the guide</button>';
  v.appendChild(c);c.querySelector("[data-nxguide]").onclick=function(){openDoc("settings");};}
 if(S.admin&&!v.querySelector("[data-nxsocial]")){var s=soc();var d=document.createElement("div");d.className="card";d.setAttribute("data-nxsocial","1");d.style.borderColor="var(--grn3)";
  d.innerHTML='<b>🔗 Social profiles (footer)</b><label class="fnt">LinkedIn URL</label><input id="nxLi" value="'+(s.linkedin||"")+'" placeholder="https://linkedin.com/in/…"><label class="fnt">GitHub URL</label><input id="nxGh" value="'+s.github+'"><label class="fnt">WhatsApp URL</label><input id="nxWa" value="'+s.whatsapp+'"><label class="fnt">Email</label><input id="nxEm" value="'+s.email+'"><button class="btn grn sm" style="margin-top:10px" id="nxSocSave">Save social</button>';
  v.appendChild(d);d.querySelector("#nxSocSave").onclick=function(){S.social={linkedin:d.querySelector("#nxLi").value.trim(),github:d.querySelector("#nxGh").value.trim(),whatsapp:d.querySelector("#nxWa").value.trim(),email:d.querySelector("#nxEm").value.trim()};save();fixFooter();if(window.toast)toast("✓ Social saved");};}}
if(window.render){var _r=window.render;window.render=function(){var o=_r.apply(this,arguments);setTimeout(function(){fixFooter();injectSettings();},260);return o;};}
setTimeout(function(){fixFooter();injectSettings();},900);
})();
