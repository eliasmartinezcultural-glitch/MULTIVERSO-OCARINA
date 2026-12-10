(()=>{"use strict";
const VERSION="4.17";
document.documentElement.dataset.ocarinaVersion=VERSION;
const versionMeta=document.querySelector('meta[name="application-version"]');
if(versionMeta)versionMeta.content=VERSION;
document.querySelectorAll(".version-stamp").forEach(n=>n.textContent="VERSIÓN ACTUALIZADA · "+VERSION);
document.querySelectorAll(".footer-privacy").forEach(n=>{if(/versión actualizada/i.test(n.textContent))n.textContent="Versión actualizada · "+VERSION;});
const nav=document.querySelector(".main-nav");
if(nav){
 const seen=new Set();
 [...nav.querySelectorAll("a")].forEach(a=>{const href=a.getAttribute("href");if(seen.has(href))a.remove();else seen.add(href);});
}
document.querySelectorAll(".initiative-card").forEach((card,index)=>{
 const name=card.querySelector("strong")?.textContent?.trim();
 if(name)card.setAttribute("aria-label","Abrir "+name);
 if(!card.querySelector(".card-action"))return;
});
const share=document.querySelector('.footer-social a[href*="wa.me"]');
if(share)share.setAttribute("aria-label","Compartir Universo Ocarina por WhatsApp");
})();