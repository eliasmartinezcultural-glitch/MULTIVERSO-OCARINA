(()=>{"use strict";
const destinations={
 library:{name:"LIBRITO",description:"Libros, archivos y memoria para recorrer con tiempo.",url:"https://eliasmartinezcultural-glitch.github.io/LIBRITO/"},
 cinema:{name:"OCARINA TV",description:"Historias, videos y recorridos audiovisuales.",url:"https://eliasmartinezcultural-glitch.github.io/OCARINA-TV/"},
 wild:{name:"OCARINA WILD",description:"Naturaleza, animales, plantas y territorio.",url:"https://eliasmartinezcultural-glitch.github.io/OCARINA-WILD/"},
 curiosity:{name:"¿SABÍAS QUE?",description:"Curiosidades, preguntas y nuevos descubrimientos.",url:"https://eliasmartinezcultural-glitch.github.io/SABIAS-QUE/"},
 hub:{name:"CHAÑAR HUB",description:"Comunidad, referencias y encuentros de San Patricio del Chañar.",url:"https://eliasmartinezcultural-glitch.github.io/chanar-hub/"},
 safety:{name:"CÓDIGO CERO",description:"Prevención, cuidado y seguridad.",url:"https://eliasmartinezcultural-glitch.github.io/C-DIGO-CERO/"},
 channel:{name:"YOUTUBE",description:"El canal audiovisual de Elías Martínez.",url:"https://www.youtube.com/@EliasM-creator"},
 radio:{name:"RADIO ONLINE",description:"Escuchá la transmisión en línea.",url:"https://stream.zeno.fm/amfjjcz4tlgtv"},
 social:{name:"OCARINA SOCIAL",description:"Novedades y comunidad de Ocarina Producciones.",url:"https://www.instagram.com/ocarina_producciones.spch/"}
};
const buttons=[...document.querySelectorAll("[data-planet]")];
const hint=document.getElementById("planetariumHint");
const briefing=document.getElementById("missionBriefing");
const title=document.getElementById("briefingTitle");
const description=document.getElementById("briefingDescription");
const launch=document.getElementById("launchDestination");
let selected=null;
function selectDestination(button){
 const world=destinations[button.dataset.planet];if(!world)return;
 selected=world;
 buttons.forEach(item=>{const active=item===button;item.classList.toggle("is-selected",active);item.setAttribute("aria-pressed",String(active));});
 if(hint)hint.textContent="Coordenadas fijadas. Revisá el registro del destino antes de iniciar el viaje.";
 if(title)title.textContent=world.name;
 if(description)description.textContent=world.description;
 if(briefing)briefing.hidden=false;
 if(launch){launch.disabled=false;launch.focus({preventScroll:true});}
}
buttons.forEach(button=>{button.setAttribute("aria-pressed","false");button.addEventListener("click",()=>selectDestination(button));});
if(launch)launch.addEventListener("click",()=>{if(selected){const internalDoor=[...document.querySelectorAll("[data-room-open]")].find(button=>button.dataset.roomOpen===selected.name);if(internalDoor){internalDoor.click();}else{window.open(selected.url,"_blank","noopener,noreferrer");}}});
})();