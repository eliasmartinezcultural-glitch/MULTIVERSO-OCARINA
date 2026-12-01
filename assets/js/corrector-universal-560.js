(()=>{"use strict";
const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
const live=()=>$("#experienceLiveRegion");
function announce(message){const node=live();if(node)node.textContent=message;}
function repairGiftSections(){
 const panels=$$("[data-mode-panel]");
 const template=$("[data-gift-section]");
 if(!template)return;
 panels.forEach(panel=>{
  let sections=$$("[data-gift-section]",panel);
  if(!sections.length){const copy=template.cloneNode(true);panel.append(copy);sections=[copy];}
  sections.slice(1).forEach(node=>node.remove());
  const section=sections[0];
  section.setAttribute("aria-label","Regalitos gratuitos");
  section.removeAttribute("aria-labelledby");
  const heading=$("h2",section);if(heading)heading.removeAttribute("id");
  $$("[data-gift-download]",section).forEach(button=>{
   button.type="button";
   if(!button.getAttribute("aria-label"))button.setAttribute("aria-label",button.textContent.trim());
  });
 });
}
function repairDoorFallbacks(){
 const projects=Array.isArray(window.OCARINA_PROJECTS)?window.OCARINA_PROJECTS:[];
 $("a[data-room-open]").forEach(link=>{
  const project=projects.find(item=>item.name===link.dataset.roomOpen);
  if(!project||!project.url)return;
  if(!link.getAttribute("href")||link.getAttribute("href")==="#modo-selector")link.setAttribute("href",project.url);
  link.setAttribute("target","_blank");
  link.setAttribute("rel","noopener noreferrer");
  if(!link.title)link.title="Se abre el proyecto original si la sala integrada no está disponible";
 });
}
function repairImages(){
 $$("img").forEach(img=>{
  if(img.dataset.correctorBound)return;
  img.dataset.correctorBound="true";
  img.addEventListener("error",()=>{
   img.dataset.assetFailed="true";
   if(!img.getAttribute("alt"))img.setAttribute("alt","Imagen no disponible");
   const fallback=img.closest(".mode-art,.dedication-portrait,.hero-landscape");
   if(fallback)fallback.classList.add("asset-fallback");
   announce("Una imagen no pudo cargarse. El resto de la experiencia sigue disponible.");
  },{once:true});
 });
}
function audit(){
 const panels=$$("[data-mode-panel]");
 const choices=$$("[data-mode-choice]");
 const gifts=panels.map(panel=>$$("[data-gift-section]",panel).length);
 const giftButtons=panels.map(panel=>$$("[data-gift-download]",panel).length);
 const duplicateIds=new Set();
 const seen=new Set();
 $$("[id]").forEach(node=>{if(seen.has(node.id))duplicateIds.add(node.id);seen.add(node.id);});
 const brokenAnchors=[];
 $$('a[href^="#"]').forEach(link=>{
  const raw=link.getAttribute("href").slice(1);
  if(!raw)return;
  let id=raw;try{id=decodeURIComponent(raw);}catch(error){}
  if(!document.getElementById(id))brokenAnchors.push(id);
 });
 const report={
  modeChoices:choices.length,modePanels:panels.length,
  giftSections:gifts,giftButtons,
  duplicateIds:[...duplicateIds],brokenAnchors,
  giftEngineReady:window.OCARINA_GIFTS_READY===true,
  roomEngineReady:typeof window.OCARINA_OPEN_ROOM==="function"
 };
 window.OCARINA_HEALTH=report;
 if(choices.length!==3||panels.length!==3||gifts.some(n=>n!==1)||giftButtons.some(n=>n!==3)){
  const missing=gifts.some(n=>n!==1)||giftButtons.some(n=>n!==3);
  if(missing)announce("Estamos reparando una parte de los regalitos. Recargá la página si no aparecen.");
 }
 if(!report.giftEngineReady)$$("[data-gift-download]").forEach(button=>{button.disabled=true;});
 if(duplicateIds.size)console.warn("[Ocarina 5.60] IDs duplicados:",[...duplicateIds]);
 if(brokenAnchors.length)console.warn("[Ocarina 5.60] Enlaces internos sin destino:",brokenAnchors);
 return report;
}
function init(){
 repairGiftSections();
 repairDoorFallbacks();
 repairImages();
 audit();
 document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")audit();});
 window.addEventListener("pageshow",()=>{repairGiftSections();repairDoorFallbacks();audit();});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();