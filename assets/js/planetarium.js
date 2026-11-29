(()=>{"use strict";
const buttons=[...document.querySelectorAll("[data-planet]")];
const hint=document.getElementById("planetariumHint");
if(!buttons.length)return;
buttons.forEach(button=>button.addEventListener("click",()=>{
 const id=button.dataset.planet;
 const card=document.querySelector('#projectGrid .project-card[data-world="'+id+'"]');
 if(!card){if(hint)hint.textContent="Este mundo todavía no está disponible en el catálogo.";return;}
 buttons.forEach(item=>{const active=item===button;item.classList.toggle("is-selected",active);item.setAttribute("aria-pressed",String(active));});
 const name=card.querySelector(".project-content b")?.textContent?.trim()||"el mundo seleccionado";
 if(hint)hint.textContent="Planeta localizado: "+name+". Su puerta está señalada en el catálogo.";
 card.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});
 card.classList.add("planet-target");
 window.setTimeout(()=>card.classList.remove("planet-target"),1800);
}));
})();