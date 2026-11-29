(()=>{"use strict";
const destinations={
 library:{name:"LIBRITO",url:"https://eliasmartinezcultural-glitch.github.io/LIBRITO/"},
 cinema:{name:"OCARINA TV",url:"https://eliasmartinezcultural-glitch.github.io/OCARINA-TV/"},
 wild:{name:"OCARINA WILD",url:"https://eliasmartinezcultural-glitch.github.io/OCARINA-WILD/"},
 curiosity:{name:"¿SABÍAS QUE?",url:"https://eliasmartinezcultural-glitch.github.io/SABIAS-QUE/"},
 hub:{name:"CHAÑAR HUB",url:"https://eliasmartinezcultural-glitch.github.io/chanar-hub/"},
 safety:{name:"CÓDIGO CERO",url:"https://eliasmartinezcultural-glitch.github.io/C-DIGO-CERO/"},
 channel:{name:"YOUTUBE",url:"https://www.youtube.com/@EliasM-creator"},
 radio:{name:"RADIO ONLINE",url:"https://stream.zeno.fm/amfjjcz4tlgtv"},
 social:{name:"OCARINA SOCIAL",url:"https://www.instagram.com/ocarina_producciones.spch/"}
};
const buttons=[...document.querySelectorAll("[data-planet]")];
const hint=document.getElementById("planetariumHint");
buttons.forEach(button=>button.addEventListener("click",()=>{
 const world=destinations[button.dataset.planet];
 if(!world){if(hint)hint.textContent="Este planeta todavía no tiene un destino asignado.";return;}
 buttons.forEach(item=>{
  const active=item===button;
  item.classList.toggle("is-selected",active);
  item.setAttribute("aria-pressed",String(active));
 });
 if(hint)hint.textContent="Destino seleccionado: "+world.name+". Abriendo su mundo…";
 window.location.assign(world.url);
}));
})();