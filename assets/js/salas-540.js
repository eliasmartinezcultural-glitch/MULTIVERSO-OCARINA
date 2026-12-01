(()=>{"use strict";
const projects=Array.isArray(window.OCARINA_PROJECTS)?window.OCARINA_PROJECTS:[];
const order=projects.map(item=>item.name);
const normUrl=value=>{try{const url=new URL(value,location.href);return url.origin+url.pathname.replace(/\/+$/,"/");}catch{return "";}};
const currentName=()=>document.querySelector("#worldDialog .room-content #roomTitle")?.textContent.trim()||"";
const create=(tag,className,textValue)=>{const node=document.createElement(tag);if(className)node.className=className;if(textValue!==undefined)node.textContent=textValue;return node;};
function open(name){if(name&&typeof window.OCARINA_OPEN_ROOM==="function")window.OCARINA_OPEN_ROOM(name);}
function addJourney(content,name){
 const index=order.indexOf(name);if(index<0)return;
 content.querySelector(".room-journey-bar")?.remove();
 const nav=create("nav","room-journey-bar");nav.setAttribute("aria-label","Recorrido por los nueve mundos");
 const identity=create("div","room-journey-identity");
 identity.append(create("span","room-journey-kicker","RECORRIDO OCARINA"));
 identity.append(create("strong","room-journey-current",name));
 const progress=create("div","room-journey-progress");
 progress.setAttribute("role","progressbar");progress.setAttribute("aria-label","Posición en el recorrido de nueve mundos");progress.setAttribute("aria-valuemin","1");progress.setAttribute("aria-valuemax",String(order.length));progress.setAttribute("aria-valuenow",String(index+1));
 const track=create("span","room-journey-track");const fill=create("i","room-journey-fill");fill.style.width=((index+1)/order.length*100)+"%";track.append(fill);progress.append(track,create("small","room-journey-count",String(index+1).padStart(2,"0")+" / "+String(order.length).padStart(2,"0")));
 const actions=create("div","room-journey-actions");
 const prev=create("button","room-journey-step","← Anterior");prev.type="button";prev.disabled=index===0;prev.setAttribute("aria-label",index?"Ir a "+order[index-1]:"No hay un mundo anterior");prev.addEventListener("click",()=>open(order[index-1]));
 const next=create("button","room-journey-step room-journey-next","Siguiente →");next.type="button";next.disabled=index===order.length-1;next.setAttribute("aria-label",index<order.length-1?"Ir a "+order[index+1]:"No hay un mundo siguiente");next.addEventListener("click",()=>open(order[index+1]));
 const all=create("button","room-journey-all","× Volver al Multiverso");all.type="button";all.addEventListener("click",()=>content.closest("dialog")?.querySelector(".room-close")?.click());
 actions.append(prev,next,all);nav.append(identity,progress,actions);
 content.querySelector(".room-hero")?.after(nav);
}
function addEmbedFallbacks(content,project){
 const selectors=["#libritoFrame","#wildAtlasFrame","#sabiasGameFrame","#hubFrame","#zeroFrame","#ocarinaVideoFrame","#channelVideoFrame"];
 selectors.forEach(selector=>{
  const frame=content.querySelector(selector);if(!frame||frame.dataset.fallbackReady)return;
  frame.dataset.fallbackReady="true";
  if(!frame.title)frame.title=project.name+" · contenido integrado";
  const wrap=frame.closest(".experience-frame,.quiz-inline-frame,.hub-inline-frame,.zero-inline-frame,.video-screen")||frame.parentElement;
  if(!wrap)return;
  let target=project.url;let label="Abrir el proyecto original";
  try{const src=new URL(frame.src);const video=src.pathname.match(/\/embed\/([\w-]{11})/);if(video){target="https://www.youtube.com/watch?v="+video[1];label="Ver este video en YouTube";}else if(selector==="#libritoFrame"){target=src.href;label="Abrir esta sección de LIBRITO";}}catch{}
  const note=create("div","room-embed-help");
  const copy=create("span","room-embed-help-copy","Si el contenido no aparece aquí, podés abrirlo directamente sin perder esta sala.");
  const link=create("a","room-embed-help-link",label+" ↗");link.href=target;link.target="_blank";link.rel="noopener noreferrer";
  note.append(copy,link);wrap.insertAdjacentElement("afterend",note);
  frame.addEventListener("error",()=>{note.classList.add("has-frame-error");copy.textContent="No se pudo cargar este contenido dentro del Multiverso. Usá el acceso alternativo.";},{once:true});
 });
}
function enhance(){
 const dialog=document.getElementById("worldDialog");if(!dialog?.open)return;
 const content=dialog.querySelector(".room-content");const title=content?.querySelector("#roomTitle");if(!content||!title)return;
 const name=title.textContent.trim();if(content.dataset.room540===name)return;
 content.dataset.room540=name;dialog.dataset.roomTheme=name.toLowerCase().replace(/[^a-z0-9]+/g,"-");
 addJourney(content,name);
 const project=projects.find(item=>item.name===name);if(project)addEmbedFallbacks(content,project);
 content.querySelector(".room-world-image")?.setAttribute("decoding","async");
 content.querySelectorAll("a[target='_blank']").forEach(link=>{const rel=new Set((link.rel||"").split(/\s+/));rel.add("noopener");rel.add("noreferrer");link.rel=[...rel].join(" ");});
}
const observer=new MutationObserver(enhance);observer.observe(document.documentElement,{subtree:true,childList:true});
document.addEventListener("click",event=>{
 const section=event.target.closest?.("[data-librito-path]");
 const video=event.target.closest?.("[data-video-id],[data-channel-video]");
 if(!section&&!video)return;
 requestAnimationFrame(()=>{
  const dialog=document.getElementById("worldDialog");
  if(section){const frame=dialog?.querySelector("#libritoFrame");const link=frame?.closest(".experience-frame")?.nextElementSibling?.querySelector(".room-embed-help-link");if(frame&&link){link.href=frame.src;link.textContent="Abrir esta sección de LIBRITO ↗";}}
  if(video){const frame=dialog?.querySelector("#ocarinaVideoFrame,#channelVideoFrame");const link=frame?.closest(".video-screen")?.nextElementSibling?.querySelector(".room-embed-help-link");if(frame&&link){const match=frame.src.match(/\/embed\/([\w-]{11})/);if(match){link.href="https://www.youtube.com/watch?v="+match[1];link.textContent="Ver este video en YouTube ↗";}}}
 });
},true);
document.addEventListener("click",event=>{
 const link=event.target.closest?.("a[href]");if(!link||link.hasAttribute("data-room-open"))return;
 let url;try{url=new URL(link.href,location.href);}catch{return;}
 const active=currentName();
 const exact=projects.find(item=>normUrl(item.url)===normUrl(url.href));
 if(exact&&exact.name!==active){event.preventDefault();event.stopImmediatePropagation();open(exact.name);return;}
 const library=projects.find(item=>item.name==="LIBRITO");
 if(library&&url.origin===new URL(library.url).origin&&url.pathname.startsWith(new URL(library.url).pathname)){
  const section=url.pathname.match(/\/(obras|hemeroteca|recursos)\.html$/i);
  if(section&&active!=="LIBRITO"){event.preventDefault();event.stopImmediatePropagation();open("LIBRITO");requestAnimationFrame(()=>document.querySelector("#worldDialog [data-librito-path='"+section[1].toLowerCase()+".html']")?.click());}
  else if(section&&active==="LIBRITO"){event.preventDefault();event.stopImmediatePropagation();document.querySelector("#worldDialog [data-librito-path='"+section[1].toLowerCase()+".html']")?.click();}
 }
},true);
window.OCARINA_ROOM_LAYER="5.40";
})();