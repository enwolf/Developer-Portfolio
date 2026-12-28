
const dlg=document.querySelector('dialog'),mock=document.querySelector('#mock');
const projects={"nat": ["Natours", [["Homepage", "assets/image-07.webp"], ["About the tours", "assets/image-08.webp"], ["Features", "assets/image-09.webp"], ["Tour cards", "assets/image-10.webp"], ["Tour card on hover", "assets/image-11.webp"], ["Stories", "assets/image-12.webp"], ["Booking form", "assets/image-13.webp"], ["Footer", "assets/image-14.webp"]]], "phones": ["NASA Image of the Day", [["Menu", "assets/image-15.webp"], ["Navigation", "assets/image-16.webp"], ["Pick a date", "assets/image-17.webp"], ["Image details", "assets/image-18.webp"], ["Full image", "assets/image-19.webp"], ["Saved images", "assets/image-20.webp"], ["Saved image details", "assets/image-21.webp"], ["Delete confirmation", "assets/image-22.webp"]]], "meal": ["PerfectMeal", [["Homepage", "assets/image-29.webp", true], ["Weekly meal planner", "assets/image-30.webp"], ["Randomized plan", "assets/image-31.webp"], ["Registration", "assets/image-32.webp"], ["Navigation", "assets/image-23.svg"], ["Dynamic headings", "assets/image-24.svg"], ["Recipe selection", "assets/image-25.svg"]]], "recipe": ["Recipe Search \u00b7 Reconstructed from Android layouts", [["Welcome", "assets/image-26.webp"], ["Search and saved recipes", "assets/image-27.webp"], ["Search form", "assets/image-28.webp"]]]};
let pics;
let index=0;
function show(n){index=(n+pics.length)%pics.length;mock.src=pics[index][1];mock.alt=pics[index][0];dlg.classList.toggle('scroll',!!pics[index][2]);document.querySelector('.stage').scrollTop=0;document.querySelector('#count').textContent=(index+1)+' / '+pics.length+' · '+mock.alt}
document.querySelectorAll('[data-gallery]').forEach(b=>b.onclick=()=>{
 const id=b.dataset.gallery;
 pics=projects[id][1];
 document.querySelector('#galleryname').textContent=projects[id][0];
 dlg.classList.toggle('wide',id==='nat'||id==='meal');
 show(0);dlg.showModal()
});
let start,skipUntil=0;
document.querySelector('#shot').onclick=e=>{if(!e.detail||Date.now()>skipUntil)show(index+1)};
mock.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null;
mock.ontouchend=e=>{if(!start)return;let t=e.changedTouches[0],dx=t.clientX-start.clientX;if(Math.abs(dx)>Math.max(48,Math.abs(t.clientY-start.clientY))){skipUntil=Date.now()+450;show(index+(dx<0?1:-1))};start=null};
document.querySelector('#close').onclick=()=>dlg.close();
document.querySelector('#prev').onclick=()=>show(index-1);document.querySelector('#next').onclick=()=>show(index+1);
dlg.onkeydown=e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)};
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
document.querySelector('#copy').onclick=async function(){try{await navigator.clipboard.writeText('me@robinphillis.ca');this.textContent='Email copied'}catch{prompt('Copy this email address','me@robinphillis.ca')}};
const filters=document.querySelectorAll('.filters button');
filters.forEach(b=>b.onclick=()=>{
 filters.forEach(x=>x.setAttribute('aria-pressed',x===b));
 document.querySelectorAll('article').forEach(x=>x.hidden=b.value!=='all' && b.value!==x.dataset.kind)
});
