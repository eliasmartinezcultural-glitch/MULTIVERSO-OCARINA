(()=>{"use strict";
const selector=document.getElementById("modo-selector");
document.documentElement.dataset.ocarinaExperienceSystem="4.00";
const choices=[...document.querySelectorAll("[data-mode-choice]")];
const panels=[...document.querySelectorAll("[data-mode-panel]")];
if(!selector||!choices.length||!panels.length)return;
const panelFor=mode=>panels.find(panel=>panel.dataset.modePanel===mode);
function showMode(mode){
 const target=panelFor(mode);
 if(!target)return;
 selector.hidden=true;
 panels.forEach(panel=>{panel.hidden=panel!==target;});
 document.body.dataset.experience=mode;
 target.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
 const heading=target.querySelector("h2");
 if(heading){heading.setAttribute("tabindex","-1");heading.focus({preventScroll:true});}
}
function chooseAgain(){
 panels.forEach(panel=>panel.hidden=true);
 selector.hidden=false;
 delete document.body.dataset.experience;
 selector.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
 const first=choices[0];if(first)first.focus({preventScroll:true});
}
choices.forEach(button=>button.addEventListener("click",()=>showMode(button.dataset.modeChoice)));
document.querySelectorAll("[data-mode-back]").forEach(button=>button.addEventListener("click",chooseAgain));
})();