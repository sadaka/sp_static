async function loadCatalog(){const r=await fetch('products.json');return (await r.json()).products}
function escapeHTML(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function productCard(p){return `<article class="card"><a class="card-image" href="${p.page||p.slug+'.html'}"><img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy"></a><div class="card-body"><span class="pill">${escapeHTML(p.category)}</span><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.short)}</p><a class="text-link" href="${p.page||p.slug+'.html'}">Discover this product <span>→</span></a></div></article>`}
function galleryItem(p,item){return `<a class="gallery-tile" href="${p.page||p.slug+'.html'}" aria-label="Explore ${escapeHTML(p.name)}"><img src="${item[0]}" alt="${escapeHTML(item[1])}" loading="lazy"><span>${escapeHTML(item[1])}</span></a>`}
function productSlider(p){
 const host=document.querySelector('.product-hero-image'); if(!host)return;
 const images=(p.gallery||[]).slice();
 const hero=p.slug==='copper-bottle'?'assets/bottle-hero.png':'assets/incense-hero.png';
 if(!images.some(x=>x[0]===hero)) images.unshift([hero,p.name]);
 if(!images.length)return;
 host.classList.add('product-slider');
 host.innerHTML=`<div class="slider-stage"><button class="slider-image-open" type="button" aria-label="Zoom product image"><img class="slider-main-image" src="${images[0][0]}" alt="${escapeHTML(images[0][1])}"><span class="zoom-hint" aria-hidden="true">⌕ <span>Click to zoom</span></span></button><button class="slider-arrow slider-prev" type="button" aria-label="Previous image">‹</button><button class="slider-arrow slider-next" type="button" aria-label="Next image">›</button><span class="slider-count">1 / ${images.length}</span></div><div class="slider-caption">${escapeHTML(images[0][1])}</div><div class="slider-thumbs" role="group" aria-label="Choose product image">${images.map((im,i)=>`<button type="button" class="slider-thumb ${i===0?'is-active':''}" data-slide="${i}" aria-label="Show image ${i+1}"><img src="${im[0]}" alt=""></button>`).join('')}</div><div class="image-lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Zoomed product image"><button class="lightbox-close" type="button" aria-label="Close zoom">×</button><button class="lightbox-arrow lightbox-prev" type="button" aria-label="Previous image">‹</button><figure><img class="lightbox-image" src="${images[0][0]}" alt="${escapeHTML(images[0][1])}"><figcaption class="lightbox-caption">${escapeHTML(images[0][1])}</figcaption></figure><button class="lightbox-arrow lightbox-next" type="button" aria-label="Next image">›</button><span class="lightbox-count">1 / ${images.length}</span></div>`;
 let current=0;
 const lightbox=host.querySelector('.image-lightbox');
 const show=(n)=>{current=(n+images.length)%images.length;const img=host.querySelector('.slider-main-image');img.src=images[current][0];img.alt=images[current][1];host.querySelector('.slider-caption').textContent=images[current][1];host.querySelector('.slider-count').textContent=`${current+1} / ${images.length}`;host.querySelectorAll('.slider-thumb').forEach((b,i)=>b.classList.toggle('is-active',i===current));host.querySelector('.lightbox-image').src=images[current][0];host.querySelector('.lightbox-image').alt=images[current][1];host.querySelector('.lightbox-caption').textContent=images[current][1];host.querySelector('.lightbox-count').textContent=`${current+1} / ${images.length}`};
 const openZoom=()=>{show(current);lightbox.classList.add('is-open');lightbox.setAttribute('aria-hidden','false');document.body.classList.add('zoom-open');host.querySelector('.lightbox-close').focus()};
 const closeZoom=()=>{lightbox.classList.remove('is-open');lightbox.setAttribute('aria-hidden','true');document.body.classList.remove('zoom-open');host.querySelector('.slider-image-open').focus()};
 host.querySelector('.slider-prev').addEventListener('click',()=>show(current-1));
 host.querySelector('.slider-next').addEventListener('click',()=>show(current+1));
 host.querySelector('.slider-image-open').addEventListener('click',openZoom);
 host.querySelectorAll('.slider-thumb').forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.slide))));
 host.querySelector('.lightbox-close').addEventListener('click',closeZoom);
 host.querySelector('.lightbox-prev').addEventListener('click',()=>show(current-1));
 host.querySelector('.lightbox-next').addEventListener('click',()=>show(current+1));
 lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeZoom()});
 document.addEventListener('keydown',e=>{if(!lightbox.classList.contains('is-open'))return;if(e.key==='Escape')closeZoom();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
}

document.addEventListener('DOMContentLoaded',async()=>{
 const modal=document.getElementById('formModal');
 function closeForm(){if(!modal)return;modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open')}
 document.addEventListener('click',e=>{if(e.target.closest('[data-open-form]')){modal?.classList.add('is-open');modal?.setAttribute('aria-hidden','false');document.body.classList.add('modal-open')}if(e.target.closest('[data-close-form]'))closeForm()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeForm()});
 const toggle=document.getElementById('menuToggle');if(toggle)toggle.addEventListener('click',()=>document.querySelector('.nav')?.classList.toggle('nav-open'));
 try{
  const products=await loadCatalog();
  const quicklinks=document.getElementById('productQuicklinks');
  if(quicklinks){const currentPage=location.pathname.split('/').pop();quicklinks.innerHTML=products.map(p=>{const page=p.page||p.slug+'.html';return `<a href="${page}"${page===currentPage?' aria-current="page"':''}>${escapeHTML(p.name)}</a>`}).join('')}
  const grid=document.getElementById('productGrid');if(grid)grid.innerHTML=products.map(productCard).join('');
  const track=document.getElementById('galleryTrack');
  if(track){const tiles=products.flatMap(p=>(p.gallery||[]).map(img=>galleryItem(p,img)));track.innerHTML=tiles.concat(tiles).join('')}
  const page=location.pathname.split('/').pop();
  const product=products.find(p=>(p.page||p.slug+'.html')===page);
  if(product)productSlider(product);
 }catch(e){console.error('Unable to load SpiritualPetal catalogue',e)}
});
