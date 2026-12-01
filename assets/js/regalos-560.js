(()=>{"use strict";
const palettes={
 astronaut:{bg:"#0d1e36",mid:"#1c4563",accent:"#7ee0e7",ink:"#f2fbff",soft:"#b9dbe7",name:"ORBITA"},
 adventurer:{bg:"#f6efcf",mid:"#d9e8b9",accent:"#6f985e",ink:"#34442f",soft:"#64745b",name:"AVENTURA"},
 librarian:{bg:"#f3e6c9",mid:"#ddc79e",accent:"#967347",ink:"#493a27",soft:"#78694f",name:"ARCHIVO"}
};
const gifts={
 postcard:{width:1200,height:800,file:"ocarina-postal-regalito.svg",title:"Historias, personas y territorio",subtitle:"Un pequeño lugar para descubrir, recordar y compartir.",type:"POSTAL"},
 wallpaper:{width:1080,height:1920,file:"ocarina-fondo-para-telefono.svg",title:"El mundo siempre guarda una historia",subtitle:"Mirá con curiosidad. Caminá con memoria.",type:"FONDO PARA TU TELÉFONO"},
 message:{width:1080,height:1080,file:"ocarina-tarjeta-para-compartir.svg",title:"La curiosidad también es una forma de viajar.",subtitle:"Compartí una pregunta, una historia o un recuerdo.",type:"UN MENSAJE PARA COMPARTIR"}
};
const xmlEscape=value=>String(value).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
function svgFor(type,p){
 const g=gifts[type];const w=g.width,h=g.height;const portrait=h>w;
 const cx=w/2,cy=portrait?h*.34:h*.39;
 const titleSize=portrait?58:62,subSize=portrait?31:29;
 const footerY=h-(portrait?190:105);
 const lines=type==="message"?["La curiosidad también es","una forma de viajar."]:type==="wallpaper"?["El mundo siempre guarda","una historia"]:["Historias, personas","y territorio."];
 const lineY=portrait?cy+250:cy+190;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="gift-title gift-description"><title id="gift-title">${xmlEscape(g.title)} · ${xmlEscape(p.name)}</title><desc id="gift-description">${xmlEscape(g.subtitle)}. Un regalo gratuito de Universo Ocarina, San Patricio del Chañar.</desc>
 <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.bg}"/><stop offset="1" stop-color="${p.mid}"/></linearGradient><linearGradient id="hill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${p.accent}"/><stop offset="1" stop-color="${p.mid}"/></linearGradient></defs>
 <rect width="100%" height="100%" fill="url(#bg)"/>
 <circle cx="${w*.82}" cy="${h*.16}" r="${Math.min(w,h)*.12}" fill="${p.accent}" opacity=".18"/>
 <circle cx="${w*.18}" cy="${h*.22}" r="${Math.min(w,h)*.07}" fill="${p.accent}" opacity=".12"/>
 <path d="M0 ${h*.69} Q${w*.22} ${h*.54} ${w*.42} ${h*.7} T${w} ${h*.62} V${h} H0Z" fill="${p.mid}" opacity=".8"/>
 <path d="M0 ${h*.79} Q${w*.28} ${h*.65} ${w*.52} ${h*.81} T${w} ${h*.72} V${h} H0Z" fill="url(#hill)" opacity=".65"/>
 <circle cx="${cx}" cy="${cy}" r="${Math.min(w,h)*.17}" fill="none" stroke="${p.accent}" stroke-width="3" opacity=".7"/>
 <circle cx="${cx}" cy="${cy}" r="${Math.min(w,h)*.135}" fill="none" stroke="${p.accent}" stroke-width="1.5" opacity=".45"/>
 <path d="M${cx-Math.min(w,h)*.12} ${cy} Q${cx} ${cy-Math.min(w,h)*.16} ${cx+Math.min(w,h)*.12} ${cy}" fill="none" stroke="${p.accent}" stroke-width="3" opacity=".8"/>
 <text x="${cx}" y="${cy+Math.min(w,h)*.04}" text-anchor="middle" fill="${p.ink}" font-family="Georgia,serif" font-size="${Math.min(w,h)*.055}" letter-spacing="7">OCARINA</text>
 <text x="${cx}" y="${lineY}" text-anchor="middle" fill="${p.ink}" font-family="Georgia,serif" font-size="${titleSize}" font-weight="bold">${lines[0]}</text>
 <text x="${cx}" y="${lineY+titleSize*1.2}" text-anchor="middle" fill="${p.ink}" font-family="Georgia,serif" font-size="${titleSize}" font-weight="bold">${lines[1]}</text>
 <text x="${cx}" y="${lineY+titleSize*2.3}" text-anchor="middle" fill="${p.soft}" font-family="Arial,sans-serif" font-size="${subSize}">${xmlEscape(g.subtitle)}</text>
 <path d="M${w*.25} ${footerY-35} H${w*.75}" stroke="${p.accent}" stroke-width="2" opacity=".65"/>
 <text x="${cx}" y="${footerY}" text-anchor="middle" fill="${p.ink}" font-family="Arial,sans-serif" font-size="21" letter-spacing="4">UNIVERSO OCARINA · SAN PATRICIO DEL CHAÑAR</text>
 <text x="${cx}" y="${footerY+38}" text-anchor="middle" fill="${p.soft}" font-family="Arial,sans-serif" font-size="17">Un regalito gratuito para vos</text>
 </svg>`;
}
function status(panel,message){const node=panel?.querySelector("[data-gift-status]");if(node)node.textContent=message;}
function ensureSections(){
 const panels=[...document.querySelectorAll("[data-mode-panel]")];
 const template=document.querySelector("[data-gift-section]");
 if(!template)return;
 panels.forEach(panel=>{
  const sections=[...panel.querySelectorAll("[data-gift-section]")];
  if(!sections.length){const clone=template.cloneNode(true);panel.append(clone);}
  else sections.slice(1).forEach(node=>node.remove());
  const section=panel.querySelector("[data-gift-section]");
  section.setAttribute("aria-label","Regalitos gratuitos");
  section.removeAttribute("aria-labelledby");
  section.querySelector("h2")?.removeAttribute("id");
 });
}
function download(type,button){
 const panel=button.closest("[data-mode-panel]");
 const gift=gifts[type],palette=palettes[panel?.dataset.modePanel]||palettes.adventurer;
 if(!gift){status(panel,"Este regalito no está disponible en este momento.");return;}
 const markup=svgFor(type,palette);
 const canBlob=typeof Blob==="function";
 const canObjectUrl=canBlob&&typeof URL!=="undefined"&&typeof URL.createObjectURL==="function";
 const url=canObjectUrl?URL.createObjectURL(new Blob([markup],{type:"image/svg+xml;charset=utf-8"})):"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(markup);
 const link=document.createElement("a");
 link.href=url;link.download=gift.file;link.rel="noopener";
 link.style.position="fixed";link.style.left="-9999px";
 document.body.append(link);
 try{link.click();}finally{link.remove();if(canObjectUrl)window.setTimeout(()=>URL.revokeObjectURL(url),30000);}
 status(panel,"Tu archivo está preparado. Revisá la carpeta Descargas; en algunos teléfonos quizá debas abrirlo y elegir Guardar o Compartir.");
 const live=document.getElementById("experienceLiveRegion");if(live)live.textContent="Se preparó el archivo "+gift.type+". Revisá tus descargas.";
}
ensureSections();
document.addEventListener("click",event=>{
 const button=event.target.closest?.("[data-gift-download]");
 if(!button)return;
 event.preventDefault();
 const type=button.dataset.giftDownload;
 button.disabled=true;button.setAttribute("aria-busy","true");
 try{download(type,button);}catch(error){
  const panel=button.closest("[data-mode-panel]");
  status(panel,"No se pudo iniciar la descarga. Probá nuevamente o revisá el espacio disponible en tu dispositivo.");
 }finally{window.setTimeout(()=>{button.disabled=false;button.removeAttribute("aria-busy");},700);}
});
window.OCARINA_GIFTS_READY=true;
})();