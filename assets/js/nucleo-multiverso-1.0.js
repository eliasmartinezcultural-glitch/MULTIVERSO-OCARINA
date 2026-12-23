/* MULTIVERSO OCARINA · NÚCLEO 1.0
   Servicios comunes, estado local y diagnóstico privado. Sin analítica ni llamadas externas. */
(()=>{"use strict";
const VERSION="1.0.0";
const EXPECTED_FEATURES=["catalog","link-security","rooms","universal-experience","explorer"];
const features=new Map();
const listeners=new Map();
let runtimeErrors=0;
let failedResources=0;
const storage={
 get(key,fallback=null){try{const raw=window.localStorage.getItem(String(key));return raw===null?fallback:JSON.parse(raw);}catch(error){return fallback;}},
 set(key,value){try{window.localStorage.setItem(String(key),JSON.stringify(value));return true;}catch(error){return false;}},
 remove(key){try{window.localStorage.removeItem(String(key));return true;}catch(error){return false;}},
 available(){const key="ocarina:runtime:storage-check";try{window.localStorage.setItem(key,"1");window.localStorage.removeItem(key);return true;}catch(error){return false;}}
};
const events={
 on(name,callback){if(typeof callback!=="function")return ()=>{};if(!listeners.has(name))listeners.set(name,new Set());listeners.get(name).add(callback);return ()=>events.off(name,callback);},
 off(name,callback){listeners.get(name)?.delete(callback);},
 emit(name,detail){listeners.get(name)?.forEach(callback=>{try{callback(detail);}catch(error){runtimeErrors++;}});window.dispatchEvent(new CustomEvent("ocarina:"+name,{detail}));}
};
function registerFeature(name,details={}){features.set(String(name),{status:"ready",...details});events.emit("runtime:feature",{name:String(name),status:"ready"});}
function announce(message){const region=document.getElementById("experienceLiveRegion");if(region)region.textContent=String(message);}
function capabilities(){
 const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection||null;
 return {online:navigator.onLine!==false,saveData:Boolean(connection?.saveData),connectionType:connection?.effectiveType||"unknown",reducedMotion:Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches),storage:storage.available()};
}
function health(){
 const projects=Array.isArray(window.OCARINA_PROJECTS)?window.OCARINA_PROJECTS:[];
 const cards=[...document.querySelectorAll("[data-room-open]")];
 const missing=EXPECTED_FEATURES.filter(name=>!features.has(name));
 const catalogOk=projects.length===9&&cards.length===9&&new Set(projects.map(item=>item.name)).size===9;
 return {status:catalogOk&&missing.length===0&&runtimeErrors===0?"ok":"warning",version:VERSION,catalogue:{projects:projects.length,doors:cards.length,valid:catalogOk},features:[...features.keys()],missingFeatures:missing,runtimeErrors,failedResources,capabilities:capabilities()};
}
function prepareMedia(){
 document.querySelectorAll("img.initiative-image").forEach(image=>{image.loading="lazy";image.decoding="async";image.fetchPriority="low";});
 document.querySelectorAll("img[loading='lazy']").forEach(image=>{if(!image.decoding)image.decoding="async";});
}
window.addEventListener("error",event=>{if(event.target&&event.target!==window)failedResources++;else runtimeErrors++;},true);
window.addEventListener("unhandledrejection",()=>{runtimeErrors++;});
window.addEventListener("offline",()=>{events.emit("network:change",capabilities());announce("Estás sin conexión. Los proyectos externos pueden no estar disponibles hasta recuperar internet.");});
window.addEventListener("online",()=>{events.emit("network:change",capabilities());announce("Conexión recuperada.");});
const connection=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
connection?.addEventListener?.("change",()=>events.emit("network:change",capabilities()));
document.addEventListener("DOMContentLoaded",()=>{prepareMedia();events.emit("runtime:ready",health());});
window.OCARINA_RUNTIME=Object.freeze({version:VERSION,storage,events,registerFeature,health,capabilities,announce});
})();