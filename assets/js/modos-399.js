(()=>{"use strict";
const selector=document.getElementById("modo-selector");
document.documentElement.dataset.ocarinaExperienceSystem="4.60";
const choices=[...document.querySelectorAll("[data-mode-choice]")];
const panels=[...document.querySelectorAll("[data-mode-panel]")];
if(!selector||!choices.length||!panels.length)return;
document.documentElement.dataset.ocarinaModesReady="true";
const panelFor=mode=>panels.find(panel=>panel.dataset.modePanel===mode);
let audioContext=null, soundNodes=[], soundTimer=null, activeSoundMode=null, lastChosenButton=null;
function stopAmbience(){
 if(soundTimer){clearInterval(soundTimer);soundTimer=null;}
 soundNodes.forEach(node=>{try{node.stop?.();}catch{} try{node.disconnect?.();}catch{}});
 soundNodes=[];
 if(audioContext){audioContext.close().catch(()=>{});audioContext=null;}
 activeSoundMode=null;
 document.querySelectorAll("[data-sound-toggle]").forEach(btn=>{btn.setAttribute("aria-pressed","false");btn.setAttribute("aria-label","Activar sonido ambiental opcional");btn.textContent="♫ Activar ambiente";});
}
function startAmbience(mode,button){
 const AudioCtx=window.AudioContext||window.webkitAudioContext;
 if(!AudioCtx){button.textContent="Audio no disponible";return;}
 stopAmbience();
 audioContext=new AudioCtx();
 const ctx=audioContext;
 const master=ctx.createGain();master.gain.value=0.035;master.connect(ctx.destination);soundNodes.push(master);
 const tones=mode==="astronaut"?[55,82.41,110]:mode==="adventurer"?[261.63,329.63,392]:[146.83,220,293.66];
 tones.forEach((freq,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=mode==="astronaut"?"sine":mode==="adventurer"?"triangle":"sine";osc.frequency.value=freq;gain.gain.value=mode==="adventurer"?0.12:0.08;osc.connect(gain);gain.connect(master);osc.start();soundNodes.push(osc,gain);});
 if(mode==="adventurer"){
  const chirp=()=>{if(!audioContext||audioContext!==ctx)return;const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine";osc.frequency.value=660+Math.random()*420;gain.gain.setValueAtTime(.0001,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.025,ctx.currentTime+.08);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.5);osc.connect(gain);gain.connect(master);osc.start();osc.stop(ctx.currentTime+.52);};
  soundTimer=setInterval(chirp,4200);
 }
 activeSoundMode=mode;button.setAttribute("aria-pressed","true");button.setAttribute("aria-label","Desactivar sonido ambiental");button.textContent="♫ Desactivar ambiente";
}
function installSoundControl(panel,mode){
 const head=panel.querySelector(".mode-panel-head");
 if(!head||head.querySelector("[data-sound-toggle]"))return;
 const button=document.createElement("button");button.type="button";button.className="mode-sound-toggle";button.dataset.soundToggle="";button.setAttribute("aria-pressed","false");button.textContent="♫ Activar ambiente";button.setAttribute("aria-label","Activar sonido ambiental opcional");
 button.addEventListener("click",()=>{if(activeSoundMode===mode){stopAmbience();return;}startAmbience(mode,button);});
 head.append(button);
}
function installWayfinder(panel,mode){
 if(panel.querySelector(".mode-wayfinder"))return;
 const names={astronaut:"Exploración cósmica",adventurer:"Aventura y descubrimiento",librarian:"Lectura y memoria"};
 const map=panel.querySelector(".all-worlds");
 if(!map)return;
 map.id=map.id||"world-map-"+mode;
 const nav=document.createElement("nav");
 nav.className="mode-wayfinder";
 nav.setAttribute("aria-label","Orientación de la experiencia");
 nav.innerHTML='<div class="wayfinder-identity"><span class="wayfinder-orbit" aria-hidden="true">✦</span><span class="wayfinder-copy"><small>ESTÁS EXPLORANDO</small><strong>'+names[mode]+'</strong><span>Nueve mundos conectados · un mismo universo</span></span></div><button class="wayfinder-map" type="button">Ver los nueve mundos ↓</button>';
 nav.querySelector("button").addEventListener("click",()=>{
  map.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
  const heading=map.querySelector("h3");
  if(heading){heading.setAttribute("tabindex","-1");heading.focus({preventScroll:true});}
 });
 const head=panel.querySelector(".mode-panel-head");
 if(head)head.insertAdjacentElement("afterend",nav);
}
function announce(message){const live=document.getElementById("experienceLiveRegion");if(live)live.textContent=message;}
async function shareExperience(mode){
 const names={general:"Multiverso Ocarina",astronaut:"Multiverso Ocarina · Exploración cósmica",adventurer:"Multiverso Ocarina · Aventura y descubrimiento",librarian:"Multiverso Ocarina · Lectura y memoria"};
 const payload={title:names[mode]||names.general,text:"Nueve mundos conectados. Una misma raíz, un horizonte sin límites.",url:window.location.href};
 try{
  if(navigator.share){await navigator.share(payload);announce("Gracias por compartir Multiverso Ocarina.");return;}
  if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(payload.url);announce("Enlace copiado. Ya podés compartirlo.");return;}
  announce("Copiá el enlace de la barra de direcciones para compartir esta experiencia.");
 }catch(error){if(error&&error.name==="AbortError")return;announce("No se pudo compartir automáticamente. Podés copiar el enlace desde la barra de direcciones.");}
}
function installShareControl(panel,mode){
 const head=panel.querySelector(".mode-panel-head");
 if(!head||head.querySelector("[data-share-mode]"))return;
 const button=document.createElement("button");button.type="button";button.className="universe-share panel-share";button.dataset.shareMode=mode;button.innerHTML='Compartir este recorrido <span aria-hidden="true">↗</span>';
 button.addEventListener("click",()=>shareExperience(mode));
 head.append(button);
}
document.querySelectorAll("[data-share-mode]").forEach(button=>button.addEventListener("click",()=>shareExperience(button.dataset.shareMode)));
function showMode(mode){
 const target=panelFor(mode);if(!target)return;
 stopAmbience();lastChosenButton=choices.find(button=>button.dataset.modeChoice===mode)||null;selector.hidden=true;
 panels.forEach(panel=>{panel.hidden=panel!==target;});
 document.body.dataset.experience=mode;installSoundControl(target,mode);installWayfinder(target,mode);installShareControl(target,mode);announce("Experiencia activa: "+({astronaut:"exploración cósmica",adventurer:"aventura y descubrimiento",librarian:"lectura y memoria"}[mode]||mode)+".");
 target.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
 const heading=target.querySelector("h2");if(heading){heading.setAttribute("tabindex","-1");heading.focus({preventScroll:true});}
}
function chooseAgain(){
 stopAmbience();panels.forEach(panel=>panel.hidden=true);selector.hidden=false;
 delete document.body.dataset.experience;announce("Volviste al selector. Elegí cualquiera de los tres caminos para recorrer los nueve mundos.");
 selector.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
 const restore=lastChosenButton||choices[0];if(restore)restore.focus({preventScroll:true});lastChosenButton=null;
}

/* Microactividad infantil: consignas abiertas, sin puntajes ni presión. */
const littleMissions=[
"Mirá a tu alrededor: ¿cuántos colores distintos podés encontrar?",
"Escuchá durante un ratito: ¿qué sonidos llegan hasta vos?",
"Elegí una nube, una planta o una piedra. ¿Qué nombre divertido le pondrías?",
"Compartí con alguien un recuerdo lindo de un lugar que conozcas.",
"Buscá una forma curiosa en las hojas, las ramas o las sombras.",
"Inventá una pregunta sobre algo que siempre te dio curiosidad."
];
let littleMissionIndex=0;
const littleMissionText=document.getElementById("littleMissionText");
const nextLittleMission=document.getElementById("nextLittleMission");
if(nextLittleMission&&littleMissionText)nextLittleMission.addEventListener("click",()=>{
 littleMissionIndex=(littleMissionIndex+1)%littleMissions.length;
 littleMissionText.textContent=littleMissions[littleMissionIndex];
});
/* Catálogo de biblioteca: filtra solo las nueve puertas existentes. */
const librarySearch=document.getElementById("librarySearch");
const clearLibrarySearch=document.getElementById("clearLibrarySearch");
const libraryDoors=[...document.querySelectorAll('[data-mode-panel="librarian"] .world-door[data-library-category]')];
const libraryFilters=[...document.querySelectorAll("[data-library-filter]")];
const libraryResults=document.getElementById("libraryResults");
let activeLibraryFilter="all";
function filterLibrary(){
 const normalize=value=>String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es");
 const term=normalize(librarySearch?.value||"").trim();
 let visible=0;
 libraryDoors.forEach(door=>{
  const haystack=normalize(door.textContent||"");
  const categoryMatch=activeLibraryFilter==="all"||door.dataset.libraryCategory===activeLibraryFilter;
  const textMatch=!term||haystack.includes(term);
  const show=categoryMatch&&textMatch;
  door.hidden=!show;if(show)visible++;
 });
 if(libraryResults)libraryResults.textContent=visible===1?"1 puerta encontrada.":visible+" puertas encontradas.";
}
librarySearch?.addEventListener("input",filterLibrary);
clearLibrarySearch?.addEventListener("click",()=>{if(librarySearch){librarySearch.value="";librarySearch.focus();}activeLibraryFilter="all";libraryFilters.forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.libraryFilter==="all")));filterLibrary();});
libraryFilters.forEach(button=>button.addEventListener("click",()=>{
 activeLibraryFilter=button.dataset.libraryFilter;
 libraryFilters.forEach(btn=>btn.setAttribute("aria-pressed",String(btn===button)));
 filterLibrary();
}));
filterLibrary();
choices.forEach(button=>button.addEventListener("click",()=>showMode(button.dataset.modeChoice)));
document.querySelectorAll("[data-mode-back]").forEach(button=>button.addEventListener("click",chooseAgain));
window.addEventListener("keydown",event=>{if(event.key!=="Escape"||event.defaultPrevented||document.querySelector("dialog[open]"))return;const target=event.target;if(target instanceof HTMLElement&&(target.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)))return;const activePanel=panels.find(panel=>!panel.hidden);if(activePanel){event.preventDefault();chooseAgain();}});
window.addEventListener("pagehide",stopAmbience,{once:true});
})();