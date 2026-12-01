(()=>{"use strict";
const root=document.documentElement;
const live=()=>document.getElementById("experienceLiveRegion");
let notice=null,noticeTimer=0;
function ensureNotice(){
 if(notice&&notice.isConnected)return notice;
 notice=document.createElement("aside");notice.className="stability-notice";notice.hidden=true;notice.setAttribute("role","status");notice.setAttribute("aria-live","polite");
 notice.innerHTML='<span class="stability-mark" aria-hidden="true">i</span><span class="stability-copy"></span><button type="button" class="stability-dismiss" aria-label="Cerrar aviso">×</button>';
 notice.querySelector("button").addEventListener("click",()=>{notice.hidden=true;});
 document.body.append(notice);return notice;
}
function inform(message,action){
 const box=ensureNotice();box.querySelector(".stability-copy").textContent=message;
 let button=box.querySelector("[data-retry]");
 if(action){
  if(!button){button=document.createElement("button");button.type="button";button.dataset.retry="true";button.className="stability-retry";button.textContent="Reintentar";button.addEventListener("click",()=>window.location.reload());box.insertBefore(button,box.querySelector(".stability-dismiss"));}
  button.hidden=false;
 }else if(button)button.hidden=true;
 box.hidden=false;
}
function clearNotice(){if(notice)notice.hidden=true;}
function onConnection(){
 if(navigator.onLine){if(notice&&notice.dataset.kind==="offline")clearNotice();}
 else{const box=ensureNotice();box.dataset.kind="offline";inform("Parece que no hay conexión. Podés seguir recorriendo las partes que ya cargaron; algunos enlaces pueden tardar en abrir.");}
}
window.addEventListener("offline",onConnection);
window.addEventListener("online",()=>{if(notice&&notice.dataset.kind==="offline"){clearNotice();const region=live();if(region)region.textContent="La conexión volvió."; }});
window.addEventListener("error",event=>{
 const target=event.target;
 if(target&&target!==window&&(target.tagName==="SCRIPT"||target.tagName==="LINK")){
  const resource=target.getAttribute("src")||target.getAttribute("href")||"";
  if(/(estabilidad-460|version\.js)/.test(resource))return;
  const box=ensureNotice();box.dataset.kind="resource";
  inform("Una parte del diseño o de las funciones no terminó de cargar. Podés intentar recargar la experiencia.",true);
 }
},true);
window.addEventListener("unhandledrejection",event=>{
 const reason=event.reason;
 if(reason&&reason.name==="AbortError")return;
 const box=ensureNotice();box.dataset.kind="runtime";
 inform("Se produjo un inconveniente en una función. La página sigue disponible; si algo no responde, probá recargarla.",true);
});
function auditStructure(){
 const ids=new Set(),duplicates=new Set();
 document.querySelectorAll("[id]").forEach(el=>{if(ids.has(el.id))duplicates.add(el.id);ids.add(el.id);});
 document.querySelectorAll('a[href^="#"]').forEach(a=>{
  let id=a.getAttribute("href").slice(1);
  try{id=decodeURIComponent(id);}catch(error){console.warn("[Ocarina] Ancla con codificación inválida:",id);return;}
  if(id&&!document.getElementById(id))console.warn("[Ocarina] Ancla interna sin destino:",id);
 });
 if(duplicates.size)console.warn("[Ocarina] Identificadores duplicados:",[...duplicates]);
}
function checkCore(){
 const ready=root.dataset.ocarinaModesReady==="true";
 const selector=document.getElementById("modo-selector");
 const cards=document.querySelectorAll("[data-mode-choice]").length;
 const panels=document.querySelectorAll("[data-mode-panel]").length;
 if(!ready||!selector||!cards||!panels){
  const box=ensureNotice();box.dataset.kind="boot";
  inform("La selección de experiencias no terminó de iniciar. Recargá la página para volver a intentarlo.",true);
  return false;
 }
 return true;
}
function init(){
 auditStructure();
 if(!navigator.onLine)onConnection();
 window.setTimeout(checkCore,1200);
}
window.addEventListener("load",init,{once:true});
window.addEventListener("pageshow",event=>{
 if(event.persisted){clearNotice();window.setTimeout(checkCore,250);}
});
window.addEventListener("pagehide",()=>window.clearTimeout(noticeTimer),{once:true});
})();