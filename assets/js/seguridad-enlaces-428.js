/* MULTIVERSO OCARINA · 4.28 · CUIDADO DE ENLACES PÚBLICOS
   No realiza solicitudes automáticas a terceros. Valida destinos antes de usarlos. */
(()=>{"use strict";
const PROJECT_HOSTS=["eliasmartinezcultural-glitch.github.io","youtube.com","www.youtube.com","zeno.fm","www.zeno.fm","instagram.com","www.instagram.com","facebook.com","www.facebook.com"];
const hostAllowed=(host,list)=>list.some(domain=>host===domain||host.endsWith("."+domain));
const parseHttps=(value,list)=>{
 try{const url=new URL(String(value),location.href);if(url.protocol!=="https:"||!hostAllowed(url.hostname.toLowerCase(),list))return null;return url;}catch(error){return null;}
};
const isProjectUrl=value=>Boolean(parseHttps(value,PROJECT_HOSTS));
const isExternalUrl=value=>{
 try{const url=new URL(String(value),location.href);return url.protocol==="https:"&&Boolean(url.hostname)&&!url.username&&!url.password;}catch(error){return false;}
};
const secureAnchor=anchor=>{
 if(!(anchor instanceof HTMLAnchorElement))return;
 const raw=anchor.getAttribute("href")||"";
 if(!raw||raw.startsWith("#")||/^(mailto:|tel:)/i.test(raw))return;
 let url;try{url=new URL(raw,location.href);}catch(error){anchor.removeAttribute("href");anchor.setAttribute("aria-disabled","true");return;}
 if(url.origin!==location.origin&&url.protocol!=="https:"){
  anchor.removeAttribute("href");anchor.setAttribute("aria-disabled","true");anchor.dataset.linkGuard="blocked";return;
 }
 if(anchor.target==="_blank"){
  const rel=new Set((anchor.getAttribute("rel")||"").split(/\s+/).filter(Boolean));
  rel.add("noopener");rel.add("noreferrer");anchor.setAttribute("rel",[...rel].join(" "));
  anchor.referrerPolicy="no-referrer";
 }
};
const secureTree=root=>{
 if(root instanceof HTMLAnchorElement)secureAnchor(root);
 root.querySelectorAll?.("a[href]").forEach(secureAnchor);
};
const projects=Array.isArray(window.OCARINA_PROJECTS)?window.OCARINA_PROJECTS:[];
const safeProjects=projects.filter(project=>project&&isProjectUrl(project.url));
window.OCARINA_PROJECTS=Object.freeze(safeProjects.map(project=>Object.freeze({...project})));
window.OCARINA_LINK_GUARD=Object.freeze({
 isProjectUrl,isExternalUrl,
 safeProjectUrl:value=>isProjectUrl(value)?new URL(value,location.href).href:null,
 safeExternalUrl:value=>isExternalUrl(value)?new URL(value,location.href).href:null,
 projectCount:window.OCARINA_PROJECTS.length
});
secureTree(document);
document.addEventListener("click",event=>{
 const anchor=event.target.closest?.("a[href]");
 if(!anchor)return;
 secureAnchor(anchor);
 if(anchor.dataset.linkGuard==="blocked"){event.preventDefault();event.stopImmediatePropagation();}
},true);
if("MutationObserver"in window){
 const observer=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{
  if(node.nodeType===Node.ELEMENT_NODE)secureTree(node);
 })));
 observer.observe(document.documentElement,{childList:true,subtree:true});
}
window.addEventListener("pageshow",()=>secureTree(document));
})();
window.OCARINA_RUNTIME?.registerFeature("link-security");
