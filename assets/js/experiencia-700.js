(()=>{"use strict";
const nav=[...document.querySelectorAll('.main-nav a[href^="#"]')];
if(!nav.length)return;
const targets=nav.map(a=>({link:a,target:document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)))})).filter(x=>x.target);
function setCurrent(id){for(const item of targets){if(item.target.id===id)item.link.setAttribute('aria-current','location');else item.link.removeAttribute('aria-current');}}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
  if(visible[0])setCurrent(visible[0].target.id);
 },{rootMargin:'-22% 0px -62% 0px',threshold:[0,.15,.35,.6]});
 targets.forEach(x=>observer.observe(x.target));
}else if(targets.length){setCurrent(targets[0].target.id);}
for(const item of targets){item.link.addEventListener('click',()=>setCurrent(item.target.id));}
document.documentElement.classList.add('ocarina-experience-ready');
})();
