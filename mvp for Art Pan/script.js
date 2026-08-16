(() => {
  const CONFIG = window.ARTPAN_CONFIG || {brand:{name:'قلم الفن',whatsapp:'967733463628'},social:{}};
  const WHATSAPP = CONFIG.brand.whatsapp;
  let products = [];
  let visibleLimit = 6;
  let currentFilter = 'all';
  let lightboxImages = [];
  let lightboxIndex = 0;

  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const esc = (v='') => String(v).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const imgPath = p => p || '';
  const waUrl = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

  function setupBrandLinks(){
    $$('[data-main-wa]').forEach(a => { a.href = waUrl('مرحباً، أرغب في الاستفسار عن خدمات ومنتجات قلم الفن'); a.target='_blank'; a.rel='noopener noreferrer'; });
    Object.entries(CONFIG.social || {}).forEach(([key,url]) => { const el = $(`[data-social="${key}"]`); if(el && url) el.href=url; });
    $$('[data-wa]').forEach(a => { a.href = waUrl(`مرحباً، أرغب في الاستفسار عن ${a.dataset.wa}`); a.target='_blank'; a.rel='noopener noreferrer'; });
    $$('[data-config-price]').forEach(el => { const key=el.dataset.configPrice; if(CONFIG.services?.[key]) el.textContent=CONFIG.services[key]; });
  }

  function setupNav(){
    const btn=$('#mobileMenuBtn'), links=$('#navLinks');
    if(!btn || !links) return;

    const setOpen = (isOpen) => {
      links.classList.toggle('open', isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
    };

    btn.addEventListener('click', e => {
      e.stopPropagation();
      setOpen(!links.classList.contains('open'));
    });

    $$('#navLinks a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('click', event => {
      if (!event.target.closest('.mobile-menu-btn') && !event.target.closest('#navLinks')) {
        setOpen(false);
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) setOpen(false);
    });
  }

  function setupReveal(){
    const els=$$('.reveal');
    if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('visible'));return;}
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08});
    els.forEach(e=>io.observe(e));
  }

  function getImages(p){return Array.isArray(p.images)?p.images.filter(Boolean):p.image?[p.image]:[]}

  function renderProductMini(){
    const root=$('#productMiniGrid'); if(!root)return;
    const list=products.filter(p=>p.available!==false).slice(0,4);
    root.innerHTML=list.map(p=>{const im=getImages(p)[0];return `<article class="product-mini"><img src="${esc(im)}" alt="${esc(p.title)}" loading="lazy"><div class="product-mini-body"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><span class="mini-price">${esc(p.price||'اطلب السعر')}</span></div></article>`}).join('');
  }

  function filtered(){return products.filter(p=>p.available!==false && (currentFilter==='all'||p.category===currentFilter));}

  function renderPortfolio(){
    const grid=$('#portfolioGrid'); if(!grid)return;
    const list=filtered();
    const shouldLimit=currentFilter==='all';
    const shown=shouldLimit?list.slice(0,visibleLimit):list;
    grid.innerHTML=shown.length?shown.map((p,i)=>card(p,i)).join(''):`<div class="portfolio-empty">لا توجد أعمال في هذا التصنيف حاليًا.</div>`;
    requestAnimationFrame(()=>{$$('.portfolio-item',grid).forEach((el,i)=>setTimeout(()=>el.classList.add('visible'),i*55))});
    const more=$('#showMoreBtn');
    if(more){more.style.display=shouldLimit && list.length>visibleLimit?'inline-flex':'none';}
    $$('.portfolio-cover',grid).forEach(btn=>btn.addEventListener('click',()=>openLightbox(products.find(p=>p.id===btn.dataset.id))));
  }

  function card(p){const imgs=getImages(p),cover=imgs[0];return `<article class="portfolio-item" data-category="${esc(p.category||'other')}"><button class="portfolio-cover" type="button" data-id="${esc(p.id)}" aria-label="عرض ${esc(p.title)}"><img src="${esc(cover)}" alt="${esc(p.title)}" loading="lazy">${imgs.length>1?`<span class="photo-count"><i class="fas fa-images"></i> ${imgs.length}</span>`:''}</button><div class="portfolio-body"><div class="portfolio-title"><h3>${esc(p.title)}</h3><span class="portfolio-category">${esc(p.categoryLabel||'عمل')}</span></div><p>${esc(p.description||'')}</p><div class="portfolio-bottom"><span class="portfolio-price">${esc(p.price||'اطلب السعر')}</span><button class="portfolio-action" type="button" data-id="${esc(p.id)}">عرض الصور <i class="fas fa-arrow-left"></i></button></div></div></article>`}

  function setupFilters(){
    $$('#portfolioFilters .filter-btn').forEach(btn=>btn.addEventListener('click',()=>{ $$('#portfolioFilters .filter-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');currentFilter=btn.dataset.filter;visibleLimit=6;renderPortfolio(); }));
    $('#showMoreBtn')?.addEventListener('click',()=>{visibleLimit=products.length;renderPortfolio();});
    $('#portfolioGrid')?.addEventListener('click',e=>{const btn=e.target.closest('.portfolio-action');if(btn){openLightbox(products.find(p=>p.id===btn.dataset.id));}});
  }

  async function loadPortfolio(){
    let data;
    try{
      const saved=localStorage.getItem('artpan_portfolio_override');
      if(saved)data=JSON.parse(saved);
    }catch(e){}
    if(!data){
      try{const r=await fetch('portfolio.json',{cache:'no-store'});if(r.ok)data=await r.json();}catch(e){}
    }
    if(!data){
      try{data=JSON.parse($('#embeddedPortfolio').textContent);}catch(e){data={products:[]}}
    }
    products=Array.isArray(data)?data:(data.products||[]);
    renderPortfolio();renderProductMini();
  }

  function openLightbox(product){
    if(!product)return;lightboxImages=getImages(product);lightboxIndex=0;
    const box=$('#productLightbox');box.classList.add('is-open');box.setAttribute('aria-hidden','false');document.body.classList.add('lightbox-open');
    box.dataset.title=product.title||'';renderLightbox();
  }
  function renderLightbox(){
    $('#lightboxImage').src=imgPath(lightboxImages[lightboxIndex]||'');$('#lightboxImage').alt=$('#productLightbox').dataset.title||'صورة العمل';$('#lightboxTitle').textContent=$('#productLightbox').dataset.title||'';$('#lightboxCounter').textContent=lightboxImages.length>1?`${lightboxIndex+1} / ${lightboxImages.length}`:'';
    $('#lightboxPrev').hidden=lightboxImages.length<2;$('#lightboxNext').hidden=lightboxImages.length<2;
    $('#lightboxThumbs').innerHTML=lightboxImages.map((src,i)=>`<button class="lightbox-thumb ${i===lightboxIndex?'active':''}" data-index="${i}" aria-label="الصورة ${i+1}"><img src="${esc(src)}" alt=""></button>`).join('');
  }
  function closeLightbox(){const box=$('#productLightbox');box.classList.remove('is-open');box.setAttribute('aria-hidden','true');document.body.classList.remove('lightbox-open')}
  function setupLightbox(){
    $$('#productLightbox [data-close]').forEach(e=>e.addEventListener('click',closeLightbox));
    $('#lightboxPrev')?.addEventListener('click',()=>{lightboxIndex=(lightboxIndex-1+lightboxImages.length)%lightboxImages.length;renderLightbox()});
    $('#lightboxNext')?.addEventListener('click',()=>{lightboxIndex=(lightboxIndex+1)%lightboxImages.length;renderLightbox()});
    $('#lightboxThumbs')?.addEventListener('click',e=>{const b=e.target.closest('[data-index]');if(b){lightboxIndex=Number(b.dataset.index);renderLightbox()}});
    document.addEventListener('keydown',e=>{if(!$('#productLightbox').classList.contains('is-open'))return;if(e.key==='Escape')closeLightbox();if(e.key==='ArrowRight'&&lightboxImages.length>1){lightboxIndex=(lightboxIndex-1+lightboxImages.length)%lightboxImages.length;renderLightbox()}if(e.key==='ArrowLeft'&&lightboxImages.length>1){lightboxIndex=(lightboxIndex+1)%lightboxImages.length;renderLightbox()}});
  }

  function injectEmbedded(){
    if($('#embeddedPortfolio'))return;
    const script=document.createElement('script');script.type='application/json';script.id='embeddedPortfolio';script.textContent='';document.body.appendChild(script);
  }
  document.addEventListener('DOMContentLoaded',()=>{setupBrandLinks();setupNav();setupFilters();setupLightbox();setupReveal();loadPortfolio();});
})();
