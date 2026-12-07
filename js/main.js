(() => {
  'use strict';
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const PEXELS='https://www.pexels.com/@himanshu-singh-148036179/';
  const items=[
    {label:'Events',title:'Moments before they disappear.',description:'Logon ki energy, roshni aur woh pal jo dobara bilkul waise nahi aate.',tags:['Energy','Crowds','Emotion','Live']},
    {label:'Street',title:'Kashi has no pause button.',description:'Gali, ghat, chehre aur roshni. Bas aankh taiyaar honi chahiye.',tags:['Kashi','Lanes','Light','Life']},
    {label:'Editorial',title:'Thoda style, poora frame.',description:'Fashion, concepts aur clean compositions jahan mood sabse pehle dikhe.',tags:['Fashion','Concept','Form','Light']},
    {label:'E-commerce Shoot',title:'Every product has a frame.',description:'Clean product photography, accurate details and considered compositions built for catalogues and online stores.',tags:['Product','Catalogue','Details','Brand']},
    {label:'Product Photography',title:'Products, framed with intention.',description:'Studio product images that bring out texture, details and the character of every product.',tags:['Product','Studio','Details','Lighting']},
    {label:'Modern Muse',title:'A mood, not just a pose.',description:'Contemporary portraits, expressive styling and fashion led frames that bring personality into focus.',tags:['Portraits','Fashion','Expression','Mood']}
  ];
  let work=0,closed=true,fast=false;
  const sections=()=>$$('[data-section]');

  function forceHome(){
    const track=$('#track');
    if(location.hash) history.replaceState(null,'',location.pathname+location.search);
    window.scrollTo(0,0);
    if(track) track.scrollTo({top:0,left:0,behavior:'auto'});
    sections()[0]?.scrollIntoView({behavior:'auto',block:'start'});
  }

  function dock(){
    const d=$('#dock');
    if(!d)return;
    d.innerHTML=['Home','About','Work','Pexels','Contact'].map((x,i)=>`<button class="dock-btn ${i===0?'active':''}" data-go="${i}">${x}</button>`).join('');
    $$('.dock-btn').forEach(b=>b.onclick=()=>go(+b.dataset.go));
  }
  function number(i=0){const n=$('#secNo');if(n)n.textContent=`${String(i+1).padStart(2,'0')} / ${String(sections().length).padStart(2,'0')}`;}
  function go(i){const list=sections();const target=list[Math.max(0,Math.min(list.length-1,i))];if(target)target.scrollIntoView({behavior:'smooth',block:'start'});}
  function frameMarkup(item,i){return `<article class="frame"><div class="frame-content"><span class="frame-code">${String(i+1).padStart(2,'0')} / ${item.label.toUpperCase()}</span><h4>${['Light finds its way.','Beech ke pal.','Kahani ek frame mein.','Feeling ko rehne do.'][i]}</h4><p>YOUR PHOTOGRAPH HERE</p></div></article>`}
  const eventImages=[{src:"/media/do1-img-20260131-wa0051-1.webp",width:2773,height:4160,alt:"BMIC 2025 stage and trophy under spotlights",layout:"event-photo--tall"},{src:"/media/do1-img-20260131-wa0055-1.webp",width:4160,height:2773,alt:"Wide view of the BMIC 2025 event venue",layout:"event-photo--landscape"},{src:"/media/do1-myimage-1755078929-02.webp",width:1080,height:1350,alt:"Event participants on stage",layout:"event-photo--portrait"},{src:"/media/do1-myimage-1755078929-07.webp",width:1080,height:1350,alt:"Backstage and stagecraft moments",layout:"event-photo--portrait"}];
  const streetImages=[{src:"/media/do2-pexels-himanshu-singh-148036179-31126452.webp",alt:"Street photography — frame 1"},{src:"/media/do2-pexels-himanshu-singh-148036179-32662885.webp",alt:"Street photography — frame 2"},{src:"/media/do2-pexels-himanshu-singh-148036179-35490116.webp",alt:"Street photography — frame 3"},{src:"/media/do2-pexels-himanshu-singh-148036179-35506194.webp",alt:"Street photography — frame 4"}];
  const editorialImages=[{src:"/media/do3-1-2.webp",alt:"Editorial photography frame 1"},{src:"/media/do3-1-5.webp",alt:"Editorial photography frame 2"},{src:"/media/do3-1-6.webp",alt:"Editorial photography frame 3"},{src:"/media/do3-1-9.webp",alt:"Editorial photography frame 4"}];
  const ecommerceImages=[{src:"/media/do4-1.webp",alt:"E-commerce product photography frame 1"},{src:"/media/do4-820093567-17951885160268352-6864501461343803815-n.webp",alt:"E-commerce product photography frame 2"},{src:"/media/do4-845459082-17955321720268352-620893852220023123-n.webp",alt:"E-commerce product photography frame 3"},{src:"/media/do4-ecom.webp",alt:"E-commerce product photography frame 4"}];
  const productPhotographyImages=[{src:"/media/do5-1-1.webp",alt:"Product photography frame 1"},{src:"/media/do5-1-2-1.webp",alt:"Product photography frame 2"},{src:"/media/do5-25-1.webp",alt:"Product photography frame 3"},{src:"/media/do5-3-1.webp",alt:"Product photography frame 4"}];
  const modernMuseImages=[{src:"/media/do6-pexels-himanshu-singh-148036179-38104933.webp",alt:"Modern Muse portrait frame 1"},{src:"/media/do6-pexels-himanshu-singh-148036179-38104943.webp",alt:"Modern Muse portrait frame 2"},{src:"/media/do6-pexels-himanshu-singh-148036179-39142506.webp",alt:"Modern Muse portrait frame 3"},{src:"/media/do6-pexels-himanshu-singh-148036179-39142522.webp",alt:"Modern Muse portrait frame 4"}];
  function renderWork(){
    const gallery=$('#workGallery'); if(!gallery)return;
    gallery.innerHTML=items.map((item,i)=>{
      if(i===0){
        return `<article class="work-slide event-work-slide" data-work-slide="${i}"><div class="event-photo-grid">${eventImages.map(image=>`<figure class="event-photo ${image.layout}"><img src="${image.src}" alt="${image.alt}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async"></figure>`).join('')}</div></article>`;
      }
      if(i===1){return `<article class="work-slide street-work-slide" data-work-slide="${i}"><div class="street-photo-grid">${streetImages.map((image,n)=>`<figure class="street-photo street-photo--${n+1}"><img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async"></figure>`).join('')}</div></article>`;}
      if(i===2){return `<article class="work-slide editorial-work-slide" data-work-slide="${i}"><div class="editorial-photo-grid">${editorialImages.map((image,n)=>`<figure class="editorial-photo editorial-photo--${n+1}"><img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async"></figure>`).join("")}</div></article>`;}
      if(i===3){return `<article class="work-slide ecommerce-work-slide" data-work-slide="${i}"><div class="ecommerce-photo-grid">${ecommerceImages.map((image,n)=>`<figure class="ecommerce-photo ecommerce-photo--${n+1}"><img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async"></figure>`).join("")}</div></article>`;}
      if(i===4){return `<article class="work-slide product-photography-work-slide" data-work-slide="${i}"><div class="product-photography-photo-grid">${productPhotographyImages.map((image,n)=>`<figure class="product-photography-photo product-photography-photo--${n+1}"><img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async"></figure>`).join("")}</div></article>`;}
      if(i===5){return `<article class="work-slide modern-muse-work-slide" data-work-slide="${i}"><div class="modern-muse-photo-grid">${modernMuseImages.map((image,n)=>`<figure class="modern-muse-photo modern-muse-photo--${n+1}"><img src="${image.src}" alt="${image.alt}" loading="lazy" decoding="async"></figure>`).join("")}</div></article>`;}
      return `<article class="work-slide" data-work-slide="${i}"><div class="work-copy"><span class="kicker">${item.label.toUpperCase()}</span><h3>${item.title}</h3><p>${item.description}</p><div class="work-tags">${item.tags.map(t=>`<span>${t}</span>`).join('')}</div><small class="work-hint">SWIPE / SCROLL →</small></div><div class="slide-gallery">${[0,1,2,3].map(n=>frameMarkup(item,n)).join('')}</div></article>`;
    }).join('');
    gallery.scrollLeft=0;
    gallery.onscroll=()=>{const i=Math.round(gallery.scrollLeft/gallery.clientWidth);if(i!==work){work=i;syncTabs();}};
    syncTabs();
  }
  function renderTabs(){const t=$('#workTabs');if(!t)return;t.innerHTML=items.map((x,i)=>`<button class="work-tab ${i===work?'active':''}" data-work="${i}"><small>STN-${String(i+1).padStart(2,'0')}</small><strong>${x.label}</strong></button>`).join('');$$('.work-tab').forEach(b=>b.onclick=()=>scrollWork(+b.dataset.work));}
  function syncTabs(){renderTabs();const tabs=$$('.work-tab');if(tabs[work])tabs[work].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});}
  function scrollWork(i){work=Math.max(0,Math.min(items.length-1,i));const g=$('#workGallery');if(g)g.scrollTo({left:work*g.clientWidth,behavior:'smooth'});syncTabs();}
  function setDoors(isClosed){closed=isClosed;const d=$('#doors'),b=$('#doorBtn');if(d)d.classList.toggle('shut',isClosed);if(b)b.textContent=isClosed?'Open Doors ⇤':'Close Doors ⇥';if(isClosed){const g=$('#workGallery');if(g)g.scrollTo({left:0,behavior:'smooth'});work=0;syncTabs();}}
  function openDoors(){setDoors(false);setTimeout(()=>scrollWork(0),150)}
  function shutter(){fast=!fast;const v=fast?'1/500s':'1/15s';if($('#shutterTxt'))$('#shutterTxt').textContent=v;if($('#hudShutter'))$('#hudShutter').textContent=v;}
  function observe(){const io=new IntersectionObserver(es=>{const e=es.filter(x=>x.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(!e)return;const i=+e.target.dataset.section;number(i);$$('.dock-btn').forEach((b,n)=>b.classList.toggle('active',n===i));},{threshold:.55});sections().forEach(s=>io.observe(s));}
  function navScrollBehavior(){
    const nav=$('.site-nav'), header=$('.site-header.scroll-header');
    if(!nav)return;
    let lastY=window.scrollY||document.documentElement.scrollTop||0;
    let accumulated=0, ticking=false;
    const threshold=10, topReveal=70;
    const hideChrome=()=>{nav.classList.add('nav-hidden');header?.classList.add('chrome-hidden');};
    const showChrome=()=>{nav.classList.remove('nav-hidden');header?.classList.remove('chrome-hidden');};
    window.addEventListener('scroll',()=>{
      if(ticking)return;
      ticking=true;
      requestAnimationFrame(()=>{
        const y=window.scrollY||document.documentElement.scrollTop||0;
        const delta=y-lastY;
        if(y<=topReveal){showChrome();accumulated=0;}
        else if(Math.sign(delta)===Math.sign(accumulated)||accumulated===0){
          accumulated+=delta;
          if(accumulated>=threshold){hideChrome();accumulated=0;}
          else if(accumulated<=-threshold){showChrome();accumulated=0;}
        }else{
          accumulated=delta;
          if(accumulated<=-threshold)showChrome();
          else if(accumulated>=threshold)hideChrome();
          accumulated=0;
        }
        lastY=y;ticking=false;
      });
    },{passive:true});
  }
  function desktopWorkWheel(e){if(closed)return;const r=$('#workGallery')?.getBoundingClientRect();if(!r||e.clientY<r.top||e.clientY>r.bottom)return;const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(delta)<10)return;e.preventDefault();scrollWork(work+(delta>0?1:-1));}
  function init(){
    forceHome();
    dock();renderWork();navScrollBehavior();
    $('#pexelsLink')?.setAttribute('href',PEXELS);
    $('#doorBtn')?.addEventListener('click',()=>setDoors(!closed));
    $('#openDoorsInline')?.addEventListener('click',openDoors);
    $('#shutterBtn')?.addEventListener('click',shutter);
    $$('[data-go]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();go(+b.dataset.go)}));
    window.addEventListener('wheel',desktopWorkWheel,{passive:false});
    observe();
    window.addEventListener('pageshow',forceHome);
  }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init,{once:true}):init();
})();
