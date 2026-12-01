(()=>{"use strict";
const worlds=[...document.querySelectorAll(".planetarium [data-planet]")];
const hint=document.getElementById("planetariumHint");
function select(link){
 worlds.forEach(item=>{
  const active=item===link;
  item.classList.toggle("is-selected",active);
  if(active)item.setAttribute("aria-current","true");
  else item.removeAttribute("aria-current");
 });
 if(hint){
  const label=link.querySelector(".planet-label")?.textContent?.replace(/^\d+\s*[·.]\s*/,"").trim()||"Destino";
  hint.textContent=label+" seleccionado. Se está abriendo en otra pestaña; el Multiverso queda disponible acá.";
 }
}
worlds.forEach(link=>{
 link.setAttribute("aria-label",(link.getAttribute("aria-label")||"Abrir destino")+" · Se abre en otra pestaña");
 link.setAttribute("target","_blank");
 link.setAttribute("rel","noopener noreferrer");
 link.addEventListener("click",()=>select(link));
});
if(hint&&!worlds.length)hint.textContent="El mapa está disponible en las puertas generales de esta experiencia.";
})();