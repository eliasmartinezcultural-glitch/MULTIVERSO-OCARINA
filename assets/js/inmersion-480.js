(()=>{"use strict";
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
const normalize=value=>String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es").trim();
function enhanceWayfinder(nav){
 if(nav.dataset.immersionReady==="true")return;
 nav.dataset.immersionReady="true";
 const map=nav.parentElement.querySelector(".all-worlds");
 const grid=map?.querySelector(".world-door-grid");
 if(!grid)return;
 const action=nav.querySelector(".wayfinder-map");
 const wrapper=document.createElement("div");
 wrapper.className="wayfinder-actions";
 const form=document.createElement("div");
 form.className="wayfinder-search-wrap";
 form.setAttribute("role","search");
 const label=document.createElement("label");
 label.className="wayfinder-search-label";
 const labelText=document.createElement("span");labelText.className="sr-only";labelText.textContent="Buscar entre los nueve mundos";
 const input=document.createElement("input");
 input.type="search";input.className="wayfinder-search";input.placeholder="Buscar un mundo…";
 input.autocomplete="off";input.setAttribute("aria-label","Buscar entre los nueve mundos");
 const status=document.createElement("span");
 status.className="wayfinder-search-status";status.setAttribute("role","status");status.setAttribute("aria-live","polite");
 label.append(labelText,input);form.append(label,status);
 if(action){action.parentNode.insertBefore(wrapper,action);wrapper.append(form,action);}
 else nav.append(form);
 const doors=[...grid.querySelectorAll(".world-door")];
 function filter(){
  const term=normalize(input.value);let count=0;
  doors.forEach(door=>{
   const match=!term||normalize(door.textContent).includes(term);
   door.hidden=!match;if(match)count++;
  });
  status.textContent=term?(count+" de 9 mundos"):"Los 9 mundos están disponibles";
  input.setAttribute("aria-label",term?count+" mundos encontrados. Buscar entre los nueve mundos":"Buscar entre los nueve mundos");
  const librarySearch=nav.closest('[data-mode-panel="librarian"]')?.querySelector("#librarySearch");
  if(librarySearch&&librarySearch.value!==input.value){
   librarySearch.value=input.value;
   librarySearch.dispatchEvent(new Event("input",{bubbles:true}));
  }
 }
 input.addEventListener("input",filter);
 input.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&input.value){event.stopPropagation();input.value="";filter();input.blur();}
 });
}
function watch(){
 document.querySelectorAll(".mode-wayfinder").forEach(enhanceWayfinder);
 const observer=new MutationObserver(records=>{
  for(const record of records)for(const node of record.addedNodes){
   if(node.nodeType!==1)continue;
   if(node.matches?.(".mode-wayfinder"))enhanceWayfinder(node);
   node.querySelectorAll?.(".mode-wayfinder").forEach(enhanceWayfinder);
  }
 });
 observer.observe(document.body,{childList:true,subtree:true});
}
function improveKeyboard(){
 const cards=[...document.querySelectorAll("[data-mode-choice]")];
 cards.forEach((card,index)=>card.addEventListener("keydown",event=>{
  if(!["ArrowRight","ArrowLeft","ArrowDown","ArrowUp"].includes(event.key))return;
  event.preventDefault();
  const next=(index+(event.key==="ArrowRight"||event.key==="ArrowDown"?1:cards.length-1))%cards.length;
  cards[next].focus();
 }));
}
function markMode(panel){
 const mode=panel.dataset.modePanel;
 panel.dataset.immersionActive="true";
 panel.querySelectorAll(".world-door").forEach((door,index)=>{
  door.style.setProperty("--door-index",index);
 });
}
function init(){
 watch();improveKeyboard();
 document.querySelectorAll("[data-mode-choice]").forEach(button=>{
  button.addEventListener("click",()=>{
   const panel=document.querySelector('[data-mode-panel="'+button.dataset.modeChoice+'"]');
   if(panel)markMode(panel);
  });
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();