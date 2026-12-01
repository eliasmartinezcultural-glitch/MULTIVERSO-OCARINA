(()=>{"use strict";
const worlds=[...document.querySelectorAll(".planetarium [data-planet]")];
const hint=document.getElementById("planetariumHint");
const names={library:"LIBRITO",cinema:"OCARINA TV",wild:"OCARINA WILD",curiosity:"¿SABÍAS QUE?",hub:"CHAÑAR HUB",safety:"CÓDIGO CERO",channel:"YOUTUBE",radio:"RADIO ONLINE",social:"OCARINA SOCIAL"};
worlds.forEach(link=>{
 const name=names[link.dataset.planet];
 if(name){link.dataset.roomOpen=name;link.setAttribute("href","#mundo="+encodeURIComponent(name));}
 link.removeAttribute("target");link.removeAttribute("rel");
 link.setAttribute("aria-label","Explorar "+(name||"este mundo")+" dentro de Multiverso Ocarina");
 link.setAttribute("title","Entrar a la sala · "+(name||"Explorar"));
 link.addEventListener("click",()=>{
  worlds.forEach(item=>{item.classList.toggle("is-selected",item===link);if(item===link)item.setAttribute("aria-current","true");else item.removeAttribute("aria-current");});
  if(hint)hint.textContent=(name||"Mundo")+" · Sala abierta dentro del Multiverso Ocarina.";
 });
});
})();