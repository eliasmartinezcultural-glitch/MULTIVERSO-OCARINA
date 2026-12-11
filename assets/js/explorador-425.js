(()=>{"use strict";
const grid=document.querySelector(".initiative-grid");
if(!grid)return;
const cards=[...grid.querySelectorAll(".initiative-card")];
const section=grid.closest(".initiatives-section");
if(!section||section.querySelector(".world-finder"))return;
const categories={
"LIBRITO":"cultura","OCARINA TV":"audiovisual","OCARINA WILD":"naturaleza",
"¿SABÍAS QUE?":"cultura","CHAÑAR HUB":"comunidad","CÓDIGO CERO":"herramientas",
"YOUTUBE":"audiovisual","RADIO ONLINE":"audiovisual","OCARINA SOCIAL":"redes"
};
const labels=[["todos","Todos"],["cultura","Cultura"],["audiovisual","Audiovisual"],["naturaleza","Naturaleza"],["comunidad","Comunidad"],["herramientas","Herramientas"],["redes","Redes"]];
const finder=document.createElement("div");finder.className="world-finder";
finder.innerHTML='<label><span>ENCONTRÁ UNA INICIATIVA</span><input type="search" id="worldSearch" placeholder="Ej.: leer, naturaleza, videos…" autocomplete="off" aria-label="Buscar entre las nueve iniciativas"></label><div class="world-filters" role="group" aria-label="Filtrar iniciativas">'+labels.map((x,i)=>'<button class="world-filter" type="button" data-category="'+x[0]+'" aria-pressed="'+(i===0)+'">'+x[1]+'</button>').join("")+'</div><p class="world-results" id="worldResults" role="status" aria-live="polite"></p>';
grid.before(finder);
const input=finder.querySelector("#worldSearch"),buttons=[...finder.querySelectorAll(".world-filter")],status=finder.querySelector("#worldResults");
const empty=document.createElement("p");empty.className="world-empty";empty.hidden=true;empty.textContent="No encontramos una iniciativa con esas palabras. Probá otra búsqueda.";
grid.append(empty);
let active="todos";
function normalize(value){return String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es");}
function update(){
 const query=normalize(input.value.trim());let visible=0;
 cards.forEach(card=>{
  const name=card.dataset.roomOpen||"",category=categories[name]||"";
  const matchesCategory=active==="todos"||active===category;
  const matchesQuery=!query||normalize(card.innerText).includes(query);
  const show=matchesCategory&&matchesQuery;card.hidden=!show;if(show)visible++;
 });
 empty.hidden=visible!==0;
 status.textContent=visible+" de "+cards.length+" iniciativas visibles.";
}
buttons.forEach(button=>button.addEventListener("click",()=>{
 active=button.dataset.category;
 buttons.forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
 update();
}));
input.addEventListener("input",update);
update();
})();