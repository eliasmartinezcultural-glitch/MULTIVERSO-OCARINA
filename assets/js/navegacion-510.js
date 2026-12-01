(()=>{"use strict";
const labels={astronaut:"Exploración cósmica",adventurer:"Aventura y descubrimiento",librarian:"Lectura y memoria"};
const reduced=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function announce(message){const live=document.getElementById("experienceLiveRegion");if(live)live.textContent=message;}
function installReturn(panel){
 if(panel.querySelector(".universal-return"))return;
 const mode=panel.dataset.modePanel;
 const head=panel.querySelector(".mode-panel-head");
 const oldButton=head?.querySelector("[data-mode-back]");
 if(!head||!oldButton)return;
 const nav=document.createElement("nav");
 nav.className="universal-return";
 nav.setAttribute("aria-label","Navegación principal de esta experiencia");
 const identity=document.createElement("span");
 identity.className="universal-return-identity";
 identity.innerHTML='<span class="universal-return-mark" aria-hidden="true">✦</span><span><small>ESTÁS EN</small><strong>'+labels[mode]+'</strong></span>';
 oldButton.classList.add("universal-return-button");
 oldButton.textContent="← Volver";
 oldButton.setAttribute("aria-label","Volver al selector y cerrar esta experiencia");
 oldButton.setAttribute("title","Volver al selector · Escape");
 oldButton.setAttribute("aria-keyshortcuts","Escape");
 nav.append(identity,oldButton);
 panel.insertBefore(nav,head);
}
function preservePortal(){
 document.querySelectorAll(".mode-panel a[href]").forEach(link=>{
  const href=link.getAttribute("href")||"";
  if(/^https?:\/\//i.test(href)&&!link.hasAttribute("target")){
   link.target="_blank";
   link.rel="noopener noreferrer";
   const label=link.getAttribute("aria-label")||link.textContent.trim();
   if(label&&!link.hasAttribute("aria-label"))link.setAttribute("aria-label",label+" (se abre en una pestaña nueva)");
   link.title="Se abre en una pestaña nueva; el Multiverso queda abierto";
  }
 });
}
function closeBriefing(){
 const briefing=document.getElementById("missionBriefing");
 if(!briefing||briefing.hidden)return false;
 briefing.hidden=true;
 document.querySelectorAll("[data-planet]").forEach(button=>{
  button.classList.remove("is-selected");button.setAttribute("aria-pressed","false");
 });
 const hint=document.getElementById("planetariumHint");
 if(hint)hint.textContent="Seleccioná un planeta para iniciar tu viaje.";
 const launch=document.getElementById("launchDestination");
 if(launch)launch.disabled=true;
 const first=document.querySelector("[data-planet]");
 first?.focus({preventScroll:true});
 announce("Destino cerrado. Podés elegir otro planeta.");
 return true;
}
function installBriefingClose(){
 const briefing=document.getElementById("missionBriefing");
 if(!briefing||briefing.querySelector("[data-close-destination]"))return;
 const close=document.createElement("button");
 close.type="button";close.className="briefing-close";close.dataset.closeDestination="";
 close.textContent="×";close.setAttribute("aria-label","Cerrar destino seleccionado");
 close.title="Cerrar destino";
 close.addEventListener("click",closeBriefing);
 briefing.append(close);
}
let restoringHistory=false;
function init(){
 document.querySelectorAll("[data-mode-panel]").forEach(installReturn);
 preservePortal();installBriefingClose();
 document.querySelectorAll("[data-mode-choice]").forEach(button=>button.addEventListener("click",()=>{
  const mode=button.dataset.modeChoice;
  if(restoringHistory){restoringHistory=false;return;}
  try{history.pushState({ocarinaMode:mode},"","#experiencia-"+mode);}catch{}
 },{capture:true}));
 window.addEventListener("popstate",()=>{
  const mode=history.state?.ocarinaMode;
  if(mode){restoringHistory=true;document.querySelector('[data-mode-choice="'+mode+'"]')?.click();return;}
  const active=document.querySelector(".mode-panel:not([hidden])");
  if(active)active.querySelector("[data-mode-back]")?.click();
 });
 document.addEventListener("click",event=>{
  const selectorLink=event.target.closest?.('a[href="#modo-selector"]:not([data-room-open])');
  const activePanel=document.querySelector(".mode-panel:not([hidden])");
  if(selectorLink&&activePanel){event.preventDefault();activePanel.querySelector("[data-mode-back]")?.click();return;}
  const back=event.target.closest?.("[data-mode-back]");
  if(back&&history.state?.ocarinaMode){event.preventDefault();event.stopImmediatePropagation();history.back();}
 },true);
 document.addEventListener("keydown",event=>{
  if(event.key!=="Escape"||event.defaultPrevented)return;
  if(closeBriefing()){event.preventDefault();event.stopImmediatePropagation();return;}
  const active=document.querySelector(".mode-panel:not([hidden])");
  if(active&&history.state?.ocarinaMode){event.preventDefault();event.stopImmediatePropagation();history.back();}
 },true);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();