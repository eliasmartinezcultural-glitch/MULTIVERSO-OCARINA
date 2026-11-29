(()=>{"use strict";
const KEY="ocarina-journey-v1";
const cards=[...document.querySelectorAll("#projectGrid .project-card")];
const content=document.getElementById("journeyContent");
const count=document.getElementById("journeyCount");
const clear=document.getElementById("clearJourney");
if(!content||!count||!cards.length)return;
const read=()=>{try{const value=JSON.parse(localStorage.getItem(KEY)||"{}");return{visited:Array.isArray(value.visited)?value.visited.filter(id=>cards.some(card=>card.dataset.world===id)):[],recent:Array.isArray(value.recent)?value.recent.filter(id=>cards.some(card=>card.dataset.world===id)):[]};}catch{return{visited:[],recent:[]};}};
const save=value=>{try{localStorage.setItem(KEY,JSON.stringify(value));return true;}catch{return false;}};
const state=read();
const render=()=>{
 count.textContent=state.visited.length+"/"+cards.length;
 content.replaceChildren();
 if(!state.recent.length){const empty=document.createElement("p");empty.className="journey-empty";empty.textContent="Tu recorrido empieza cuando abrís una de las puertas. Los últimos mundos visitados aparecerán acá.";content.append(empty);clear.hidden=true;return;}
 const list=document.createElement("div");list.className="journey-recent-list";
 state.recent.slice(0,4).forEach((id,index)=>{const card=cards.find(item=>item.dataset.world===id);if(!card)return;const link=document.createElement("a");link.className="journey-recent-link";link.href=card.href;const number=document.createElement("span");number.className="journey-recent-number";number.textContent=String(index+1).padStart(2,"0");const copy=document.createElement("span");copy.className="journey-recent-copy";const name=document.createElement("strong");name.textContent=card.querySelector(".project-content b")?.textContent?.trim()||"Mundo Ocarina";const desc=document.createElement("small");desc.textContent=card.querySelector(".project-descriptor")?.textContent?.trim()||"Explorar mundo";copy.append(name,desc);const arrow=document.createElement("span");arrow.className="journey-recent-arrow";arrow.setAttribute("aria-hidden","true");arrow.textContent="↗";link.append(number,copy,arrow);list.append(link);});
 content.append(list);clear.hidden=false;
};
cards.forEach(card=>card.addEventListener("click",()=>{const id=card.dataset.world;if(!id)return;state.visited=[...new Set([...state.visited,id])];state.recent=[id,...state.recent.filter(item=>item!==id)].slice(0,4);save(state);render();}));
clear?.addEventListener("click",()=>{state.visited=[];state.recent=[];save(state);render();});
render();
})();