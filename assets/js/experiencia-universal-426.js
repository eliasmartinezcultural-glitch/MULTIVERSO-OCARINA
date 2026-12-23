(()=>{"use strict";
const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
const normalize=value=>String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es");
const projects=Array.isArray(window.OCARINA_PROJECTS)?window.OCARINA_PROJECTS:[];
const grid=$(".initiative-grid");
const cards=grid?$$(".initiative-card",grid):[];
const section=grid?.closest(".initiatives-section");
const categoryNames={cultura:"Cultura",audiovisual:"Audiovisual",naturaleza:"Naturaleza",comunidad:"Comunidad",herramientas:"Herramientas",redes:"Redes"};
if(grid&&section&&!$(".world-finder",section)){
 const finder=document.createElement("div");
 finder.className="world-finder";
 const label=document.createElement("label");
 const labelText=document.createElement("span");
 labelText.textContent="ENCONTRÁ UNA INICIATIVA";
 const searchWrap=document.createElement("div");
 searchWrap.className="world-search-wrap";
 const input=document.createElement("input");
 input.type="search";input.id="worldSearch";input.placeholder="Ej.: leer, naturaleza, videos…";input.autocomplete="off";
 input.setAttribute("aria-label","Buscar entre las nueve iniciativas");
 input.setAttribute("aria-describedby","worldResults");
 const clear=document.createElement("button");
 clear.type="button";clear.className="world-clear";clear.textContent="×";clear.setAttribute("aria-label","Borrar búsqueda");clear.hidden=true;
 searchWrap.append(input,clear);label.append(labelText,searchWrap);
 const filters=document.createElement("div");filters.className="world-filters";filters.setAttribute("role","group");filters.setAttribute("aria-label","Filtrar iniciativas");
 const status=document.createElement("p");status.className="world-results";status.id="worldResults";status.setAttribute("role","status");status.setAttribute("aria-live","polite");
 const empty=document.createElement("p");empty.className="world-empty";empty.textContent="No encontramos una iniciativa con esas palabras. Probá otra búsqueda o elegí «Todos».";empty.hidden=true;
 const usedCategories=[...new Set(projects.map(project=>project.category).filter(Boolean))];
 const ordered=["cultura","audiovisual","naturaleza","comunidad","herramientas","redes"].filter(category=>usedCategories.includes(category));
 const options=[["todos","Todos"],...ordered.map(category=>[category,categoryNames[category]||category])];
 const buttons=options.map(([category,name],index)=>{
  const button=document.createElement("button");button.type="button";button.className="world-filter";button.dataset.category=category;button.textContent=name;button.setAttribute("aria-pressed",String(index===0));filters.append(button);return button;
 });
 finder.append(label,filters,status);grid.before(finder);grid.append(empty);
 const projectByName=new Map(projects.map(project=>[project.name,project]));
 cards.forEach(card=>{const project=projectByName.get(card.dataset.roomOpen);card.dataset.category=project?.category||"";card.dataset.search=normalize([project?.name,project?.kind,project?.category,project?.description,card.innerText].join(" "));});
 let activeCategory="todos";
 const update=()=>{
  const query=normalize(input.value.trim());let visible=0;
  cards.forEach(card=>{
   const categoryMatch=activeCategory==="todos"||card.dataset.category===activeCategory;
   const searchMatch=!query||card.dataset.search.includes(query);
   const show=categoryMatch&&searchMatch;card.hidden=!show;if(show)visible++;
  });
  empty.hidden=visible!==0;clear.hidden=!input.value;
  status.textContent=visible+" de "+cards.length+" iniciativas visibles"+(query?" para «"+input.value.trim()+"»":".");
 };
 buttons.forEach(button=>button.addEventListener("click",()=>{
  activeCategory=button.dataset.category;
  buttons.forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
  update();
 }));
 input.addEventListener("input",update);
 clear.addEventListener("click",()=>{input.value="";activeCategory="todos";buttons.forEach(item=>item.setAttribute("aria-pressed",String(item.dataset.category==="todos")));update();input.focus();});
 update();
 window.addEventListener("keydown",event=>{
  const target=event.target;const typing=target instanceof HTMLElement&&(target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
  if((event.key==="/"||((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"))&&!typing&&!event.altKey){event.preventDefault();input.focus();}
  if(event.key==="Escape"&&document.activeElement===input&&input.value){input.value="";update();}
 });
}
const globalSearch=$("#worldSearch");
if(globalSearch){
 window.addEventListener("keydown",event=>{
  const target=event.target;
  const typing=target instanceof HTMLElement&&(target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
  const shortcut=event.key==="/"||((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k");
  if(shortcut&&!typing&&!event.altKey){event.preventDefault();globalSearch.focus();globalSearch.select();}
  if(event.key==="Escape"&&document.activeElement===globalSearch&&globalSearch.value){
   globalSearch.value="";
   globalSearch.dispatchEvent(new Event("input",{bubbles:true}));
  }
 });
}
const progress=document.createElement("div");progress.className="mo-reading-progress";progress.setAttribute("role","progressbar");progress.setAttribute("aria-label","Progreso de lectura");progress.setAttribute("aria-valuemin","0");progress.setAttribute("aria-valuemax","100");progress.setAttribute("aria-valuenow","0");
const progressFill=document.createElement("span");progress.append(progressFill);document.body.prepend(progress);
const tools=document.createElement("aside");tools.className="mo-tools";tools.setAttribute("aria-label","Herramientas de lectura y accesibilidad");
const makeButton=(text,label,action)=>{const button=document.createElement("button");button.type="button";button.textContent=text;button.setAttribute("aria-label",label);button.title=label;button.addEventListener("click",action);tools.append(button);return button;};
let scale=1;
const savedScale=window.OCARINA_RUNTIME?.storage.get("mo-reading-scale",null);if([.9,1,1.1,1.2].includes(Number(savedScale)))scale=Number(savedScale);
const applyScale=()=>{document.documentElement.style.setProperty("--mo-reading-scale",String(scale));window.OCARINA_RUNTIME?.storage.set("mo-reading-scale",scale);};
applyScale();
const preferenceStatus=document.createElement("span");preferenceStatus.className="mo-tools-status";preferenceStatus.setAttribute("role","status");preferenceStatus.setAttribute("aria-live","polite");tools.append(preferenceStatus);
const announcePreference=message=>{preferenceStatus.textContent=message;};
makeButton("A−","Reducir el tamaño del texto",()=>{scale=Math.max(.9,Math.round((scale-.1)*10)/10);applyScale();announcePreference("Tamaño de texto: "+Math.round(scale*100)+" por ciento.");});
makeButton("A","Tamaño de texto normal",()=>{scale=1;applyScale();announcePreference("Tamaño de texto normal.");});
makeButton("A+","Aumentar el tamaño del texto",()=>{scale=Math.min(1.2,Math.round((scale+.1)*10)/10);applyScale();announcePreference("Tamaño de texto: "+Math.round(scale*100)+" por ciento.");});
let contrast=false;
contrast=window.OCARINA_RUNTIME?.storage.get("mo-high-contrast",false)===true;
const contrastButton=makeButton("◐","Activar o desactivar alto contraste",()=>{contrast=!contrast;applyContrast();announcePreference(contrast?"Alto contraste activado.":"Alto contraste desactivado.");});
function applyContrast(){document.body.classList.toggle("mo-high-contrast",contrast);contrastButton.setAttribute("aria-pressed",String(contrast));window.OCARINA_RUNTIME?.storage.set("mo-high-contrast",contrast);}
applyContrast();
makeButton("↺","Restablecer todas las preferencias de lectura y accesibilidad",()=>{scale=1;contrast=false;applyScale();applyContrast();announcePreference("Preferencias restablecidas: texto normal y contraste estándar.");});
const topButton=makeButton("↑","Volver al comienzo de la página",()=>window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));
topButton.classList.add("mo-top-button");topButton.hidden=true;
let scheduled=false;
const updateProgress=()=>{
 const root=document.documentElement;const max=root.scrollHeight-window.innerHeight;const ratio=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
 progressFill.style.transform="scaleX("+ratio+")";progress.setAttribute("aria-valuenow",String(Math.round(ratio*100)));topButton.hidden=window.scrollY<420;scheduled=false;
};
const requestProgress=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(updateProgress);}};
window.addEventListener("scroll",requestProgress,{passive:true});window.addEventListener("resize",requestProgress,{passive:true});updateProgress();
window.OCARINA_RUNTIME?.registerFeature("universal-experience");
})();