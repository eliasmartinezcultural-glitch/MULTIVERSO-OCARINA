(()=>{"use strict";
const links=[...document.querySelectorAll('.main-nav a[href^="#"]')];
const sections=links.map(link=>({link,section:document.getElementById(decodeURIComponent(link.getAttribute('href').slice(1)))})).filter(item=>item.section);
if(!sections.length)return;
const setCurrent=id=>sections.forEach(({link,section})=>{
 if(section.id===id)link.setAttribute('aria-current','location');
 else link.removeAttribute('aria-current');
});
const update=()=>{
 const marker=Math.max(18,Math.min(window.innerHeight*.34,220));
 const passed=sections.filter(({section})=>section.getBoundingClientRect().top<=marker);
 const current=passed.length?passed[passed.length-1]:sections[0];
 setCurrent(current.section.id);
};
let scheduled=false;
const requestUpdate=()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;update();});};
window.addEventListener('scroll',requestUpdate,{passive:true});
window.addEventListener('resize',requestUpdate,{passive:true});
window.addEventListener('hashchange',requestUpdate);
sections.forEach(({link,section})=>link.addEventListener('click',()=>setCurrent(section.id)));
update();
})();
