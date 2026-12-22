(()=>{"use strict";
const grid=document.querySelector(".initiative-grid");
const finder=document.querySelector(".world-finder");
if(!grid||!finder)return;
const cards=[...grid.querySelectorAll(".initiative-card[data-room-open]")];
const key="multiverso-ocarina:favorites:v1";
let favorites=new Set();
try{const saved=JSON.parse(localStorage.getItem(key)||"[]");if(Array.isArray(saved))favorites=new Set(saved.filter(value=>typeof value==="string"));}catch(error){}
let favoritesOnly=false;
const save=()=>{try{localStorage.setItem(key,JSON.stringify([...favorites]));}catch(error){announce("No se pudieron guardar los favoritos en este navegador.");}};
const announce=text=>{const status=finder.querySelector(".world-results");if(status)status.textContent=text;};
const toolbar=document.createElement("div");
toolbar.className="mo-favorites-toolbar";
const toggle=document.createElement("button");
toggle.type="button";toggle.className="mo-favorites-filter";toggle.setAttribute("aria-pressed","false");
const count=document.createElement("span");count.className="mo-favorites-count";
const help=document.createElement("span");help.className="mo-favorites-help";help.textContent="Guardá tus puertas preferidas en este dispositivo.";
toggle.append("☆ Mis favoritos ",count);toolbar.append(toggle,help);
const filters=finder.querySelector(".world-filters");
if(filters)filters.append(toolbar);
const shells=new Map();
const refresh=()=>{
 cards.forEach(card=>{
  const name=card.dataset.roomOpen;
  const selected=favorites.has(name);
  const shell=shells.get(card);
  if(shell){shell.classList.toggle("is-favorite",selected);shell.classList.toggle("mo-not-favorite",favoritesOnly&&!selected);}
  const button=shell?.querySelector(".mo-favorite-button");
  if(button){button.textContent=selected?"★":"☆";button.setAttribute("aria-pressed",String(selected));button.setAttribute("aria-label",(selected?"Quitar ":"Guardar ")+name+(selected?" de favoritos":" en favoritos"));button.title=selected?"Quitar de favoritos":"Guardar en favoritos";}
 });
 count.textContent="("+favorites.size+")";
 toggle.setAttribute("aria-pressed",String(favoritesOnly));
 toggle.classList.toggle("is-active",favoritesOnly);
 grid.classList.toggle("mo-favorites-only",favoritesOnly);
};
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
toggle.addEventListener("click",()=>{
 favoritesOnly=!favoritesOnly;refresh();
 announce(favoritesOnly?(favorites.size+" iniciativas guardadas. Mostrando favoritos."): "Mostrando todas las iniciativas.");
});
if(favoritesOnly)refresh();else refresh();
window.addEventListener("storage",event=>{if(event.key===key){try{favorites=new Set(JSON.parse(event.newValue||"[]"));}catch(error){favorites=new Set();}refresh();}});
window.OCARINA_FAVORITES={get:()=>[...favorites],clear:()=>{favorites.clear();save();refresh();},version:1};
})();