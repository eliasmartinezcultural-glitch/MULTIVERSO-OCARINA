(()=>{"use strict";
const grid=document.querySelector(".initiative-grid");
const finder=document.querySelector(".world-finder");
if(!grid||!finder)return;
const cards=[...grid.querySelectorAll(".initiative-card[data-room-open]")];
const search=finder.querySelector("#worldSearch");
const clear=finder.querySelector("#worldSearchClear");
const filters=[...finder.querySelectorAll("[data-world-filter]")];
const key="multiverso-ocarina:favorites:v1";
let favorites=new Set();
const saved=window.OCARINA_RUNTIME?.storage.get(key,[]);if(Array.isArray(saved))favorites=new Set(saved.filter(value=>typeof value==="string"&&cards.some(card=>card.dataset.roomOpen===value)));
let favoritesOnly=false;
let activeFilter="todos";
const status=finder.querySelector(".world-results");
const emptyState=finder.querySelector("#worldEmptyState");
const resetButton=finder.querySelector("#worldResetFilters");

const announce=message=>{if(status)status.textContent=message;};
const save=()=>{if(!window.OCARINA_RUNTIME?.storage.set(key,[...favorites]))announce("No se pudieron guardar los favoritos en este navegador.");window.OCARINA_RUNTIME?.events.emit("favorites:change",{items:[...favorites],count:favorites.size});};
const normalize=value=>String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const shells=new Map();
const toolbar=document.createElement("div");
toolbar.className="mo-favorites-toolbar";
const toggle=document.createElement("button");
toggle.type="button";toggle.className="mo-favorites-filter";toggle.setAttribute("aria-pressed","false");
const count=document.createElement("span");count.className="mo-favorites-count";
const help=document.createElement("span");help.className="mo-favorites-help";help.textContent="Guardá tus puertas preferidas en este dispositivo.";
toggle.append("☆ Mis favoritos ",count);toolbar.append(toggle,help);
const filterRow=finder.querySelector(".world-filters");
if(filterRow)filterRow.append(toolbar);
cards.forEach(card=>{
 const name=card.dataset.roomOpen;
 const shell=document.createElement("div");shell.className="initiative-card-shell";
 card.parentNode.insertBefore(shell,card);shell.append(card);shells.set(card,shell);
 const button=document.createElement("button");button.type="button";button.className="mo-favorite-button";
 button.addEventListener("click",event=>{
  event.preventDefault();event.stopPropagation();
  if(favorites.has(name))favorites.delete(name);else favorites.add(name);
  save();refresh();announce(favorites.has(name)?name+" guardado en favoritos.":name+" quitado de favoritos.");
 });
 shell.append(button);
});
function refresh(){
 let visible=0;
 cards.forEach(card=>{
  const name=card.dataset.roomOpen;
  const shell=shells.get(card);
  const category=normalize(card.dataset.category||"");
  const content=normalize(card.textContent+" "+name);
  const matchesText=!search||normalize(search.value)===""||content.includes(normalize(search.value));
  const matchesCategory=activeFilter==="todos"||category.includes(normalize(activeFilter));
  const matchesFavorite=!favoritesOnly||favorites.has(name);
  const show=matchesText&&matchesCategory&&matchesFavorite;
  if(shell)shell.hidden=!show;
  if(show)visible++;
  const selected=favorites.has(name);
  const button=shell?.querySelector(".mo-favorite-button");
  if(button){button.textContent=selected?"★":"☆";button.setAttribute("aria-pressed",String(selected));button.setAttribute("aria-label",(selected?"Quitar ":"Guardar ")+name+(selected?" de favoritos":" en favoritos"));button.title=selected?"Quitar de favoritos":"Guardar de favoritos";}
 });
 count.textContent="("+favorites.size+")";
 toggle.setAttribute("aria-pressed",String(favoritesOnly));
 toggle.classList.toggle("is-active",favoritesOnly);
 filters.forEach(button=>{
  const active=button.dataset.worldFilter===activeFilter;
  button.classList.toggle("is-active",active);
  button.setAttribute("aria-pressed",String(active));
 });
 if(clear)clear.hidden=!search||!search.value;
 if(emptyState)emptyState.hidden=visible!==0;
 if(status){
  const suffix=favoritesOnly?" · favoritos":activeFilter!=="todos"?" · "+activeFilter:"";
  status.textContent=visible+" de "+cards.length+" iniciativas"+suffix+".";
 }
}
if(search)search.addEventListener("input",refresh);
if(resetButton)resetButton.addEventListener("click",()=>{if(search)search.value="";activeFilter="todos";favoritesOnly=false;refresh();if(search)search.focus();});
if(clear)clear.addEventListener("click",()=>{search.value="";search.focus();refresh();});
filters.forEach(button=>button.addEventListener("click",()=>{activeFilter=button.dataset.worldFilter||"todos";refresh();}));
toggle.addEventListener("click",()=>{favoritesOnly=!favoritesOnly;refresh();announce(favoritesOnly?(favorites.size+" iniciativas guardadas. Mostrando favoritos."):"Mostrando todas las iniciativas.");});
window.addEventListener("storage",event=>{if(event.key===key){try{favorites=new Set(JSON.parse(event.newValue||"[]"));}catch(error){favorites=new Set();}refresh();}});
window.OCARINA_FAVORITES={get:()=>[...favorites],clear:()=>{favorites.clear();save();refresh();},version:1};
window.OCARINA_EXPLORER={search:value=>{if(search){search.value=String(value||"");refresh();}},filter:value=>{if(filters.some(button=>button.dataset.worldFilter===value)){activeFilter=value;refresh();}},reset:()=>{if(search)search.value="";activeFilter="todos";favoritesOnly=false;refresh();}};
refresh();
window.OCARINA_RUNTIME?.registerFeature("explorer");
})();