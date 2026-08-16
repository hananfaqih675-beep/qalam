(() => {
  const CONFIG = window.ARTPAN_CONFIG || {brand:{name:'قلم الفن',whatsapp:''},social:{}};
  const esc = (v='') => String(v).replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
  const waUrl = msg => `https://wa.me/${CONFIG.brand.whatsapp}?text=${encodeURIComponent(msg)}`;
  const FALLBACK_POSTS = [
    { slug:'كيف-تنظم-خطة-حفظ-القرآن', title:'كيف تنظم خطة حفظ القرآن بطريقة تساعدك على الاستمرار؟', category:'تنظيم الحفظ', date:'2026-08-16', readTime:'4 دقائق', cover:'images/products/prayer.png', excerpt:'الاستمرارية في الحفظ لا تعتمد على الحماس وحده؛ التنظيم البسيط يجعل المراجعة أوضح وأسهل للمتابعة.', author:'قلم الفن', content:[{type:'p',text:'قد تبدأ خطة حفظ القرآن بحماس كبير، ثم تصبح المتابعة أصعب مع انشغال الأيام. المشكلة غالبًا ليست في الرغبة، بل في غياب نظام واضح يمكن الرجوع إليه كل يوم.'},{type:'h2',text:'ابدأ بخطة يمكن الالتزام بها'},{type:'p',text:'بدل وضع أهداف كبيرة من البداية، حدّد مقدارًا واقعيًا للحفظ والمراجعة، ثم اجعل له وقتًا ثابتًا قدر الإمكان. الخطة الجيدة هي التي تستطيع الاستمرار عليها، لا التي تبدو مثالية على الورق.'},{type:'h2',text:'افصل بين الحفظ والمراجعة'},{type:'p',text:'وجود وقت واضح للمراجعة يساعد على تثبيت المحفوظ ويمنع تراكم الأجزاء القديمة. يمكنك تسجيل ما تم إنجازه يوميًا، ثم العودة إليه في نهاية الأسبوع لمعرفة ما يحتاج إلى مزيد من المراجعة.'},{type:'ul',items:['حدّد هدفًا أسبوعيًا واضحًا.','سجّل الحفظ الجديد بشكل مستقل عن المراجعة.','اترك مساحة للأيام التي يتغير فيها جدولك.','راجع الخطة كل أسبوع وعدّلها حسب قدرتك الفعلية.']},{type:'h2',text:'اجعل الأدوات تخدم العادة'},{type:'p',text:'دفتر متابعة أو فاصل يساعدك على معرفة موضعك يمكن أن يكون تفصيلًا صغيرًا، لكنه يجعل الخطة ملموسة أمامك. المهم أن تكون الأداة بسيطة وتساعدك على الاستمرار بدل أن تصبح مهمة إضافية.'},{type:'quote',text:'الهدف من التنظيم ليس أن تملأ جدولًا؛ بل أن تجعل الحفظ عادة يمكن الاستمرار عليها.'}] },
    { slug:'متى-يحتاج-مشروعك-هوية-بصرية', title:'متى يحتاج مشروعك إلى هوية بصرية متكاملة؟', category:'التصميم والهوية', date:'2026-08-16', readTime:'5 دقائق', cover:'images/products/cv-cover.png', excerpt:'الشعار وحده لا يصنع حضورًا بصريًا متكاملًا. تعرف على العلامات التي تدل أن مشروعك يحتاج نظامًا بصريًا أوضح.', author:'قلم الفن', content:[{type:'p',text:'قد يكون لديك شعار جميل، لكن عندما يظهر مشروعك في Instagram أو المطبوعات أو التغليف تبدو كل قطعة وكأنها من علامة مختلفة. هنا تظهر الحاجة إلى هوية بصرية متكاملة.'},{type:'h2',text:'الشعار جزء من الهوية وليس الهوية كلها'},{type:'p',text:'الهوية البصرية تشمل الطريقة التي تستخدم بها الألوان والخطوط والعناصر الرسومية والصور والتطبيقات المختلفة. وجود نظام واضح يجعل العلامة أكثر اتساقًا وأسهل في التعرّف عليها.'},{type:'h2',text:'ثلاث علامات تستحق الانتباه'},{type:'ul',items:['تستخدم ألوانًا وخطوطًا مختلفة في كل منشور.','يصعب على العميل معرفة أن المواد المختلفة تخص المشروع نفسه.','تحتاج كل مرة إلى إعادة التفكير في شكل المنشور أو التغليف من الصفر.']},{type:'h2',text:'ابدأ من الهدف'},{type:'p',text:'الهوية الجيدة لا تبدأ باختيار لون جميل فقط. تبدأ بفهم طبيعة المشروع والجمهور والانطباع المطلوب، ثم تحويل ذلك إلى نظام بصري يمكن استخدامه بثبات في نقاط التواصل المختلفة.'},{type:'quote',text:'الجمال مهم، لكن قيمة الهوية تظهر عندما تجعل العلامة أوضح وأسهل في التذكر والثقة.'}] },
    { slug:'كيف-نجعل-تعلم-الصلاة-أكثر-محبة', title:'كيف نجعل تعلّم الصلاة عادة محببة للأطفال؟', category:'التربية والعادات', date:'2026-08-16', readTime:'4 دقائق', cover:'images/products/graduation-white.png', excerpt:'بناء العادة عند الطفل يحتاج إلى تدرج ووضوح وتشجيع مستمر. إليك أفكارًا عملية يمكن تطبيقها في الروتين اليومي.', author:'قلم الفن', content:[{type:'p',text:'عندما نريد غرس عادة جديدة لدى الطفل، فإن تحويلها إلى تجربة واضحة ومشجعة يساعد أكثر من الاعتماد على التذكير المتكرر فقط. الصلاة مثال جميل على ذلك لأنها عادة تتكرر يوميًا ويمكن ربطها بروتين ثابت.'},{type:'h2',text:'اجعل المتابعة مرئية'},{type:'p',text:'وجود جدول بسيط يستطيع الطفل أن يراه ويضع علامة عليه يجعل التقدم ملموسًا. لا يحتاج الأمر إلى تعقيد؛ المهم أن يفهم الطفل ما المطلوب منه وأن يرى تقدمه.'},{type:'h2',text:'ركز على التشجيع'},{type:'p',text:'الهدف هو بناء علاقة إيجابية مع العادة. التشجيع على المحاولة والاستمرار يساعد الطفل على ربط الإنجاز بشعور جيد، بينما الضغط المستمر قد يجعل المهمة مرتبطة بالتوتر.'},{type:'ul',items:['ثبّت مكانًا واضحًا للأداة المستخدمة في المتابعة.','استخدم عبارات تشجيعية قصيرة ومحددة.','احتفل بالاستمرار، وليس بالكمال فقط.','اجعل المتابعة جزءًا من الروتين اليومي.']},{type:'quote',text:'الأداة الجيدة لا تقوم بالمهمة بدل الطفل؛ لكنها تجعل الخطوة التالية أوضح وأسهل.'}] }
  ];
  let posts = [];
  let category = 'الكل';
  let search = '';

  function setupCommon(){
    const btn=document.querySelector('#mobileMenuBtn'), links=document.querySelector('#navLinks');
    if(btn && links){
      const setOpen = isOpen => {
        links.classList.toggle('open', isOpen);
        btn.setAttribute('aria-expanded', String(isOpen));
      };
      btn.addEventListener('click', e => { e.stopPropagation(); setOpen(!links.classList.contains('open')); });
      document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
      document.addEventListener('click', event => {
        if (!event.target.closest('.mobile-menu-btn') && !event.target.closest('#navLinks')) setOpen(false);
      });
      window.addEventListener('resize', () => { if (window.innerWidth > 720) setOpen(false); });
    }
    document.querySelectorAll('[data-main-wa]').forEach(a=>{a.href=waUrl('مرحباً، أرغب في الاستفسار عن خدمات ومنتجات قلم الفن');a.target='_blank';a.rel='noopener noreferrer'});
    Object.entries(CONFIG.social||{}).forEach(([key,url])=>{document.querySelectorAll(`[data-social="${key}"]`).forEach(a=>a.href=url||'#')});
  }
  const categories=()=>['الكل',...new Set(posts.map(p=>p.category).filter(Boolean))];
  function renderCategories(){
    const root=document.querySelector('#blogCategories'); if(!root)return;
    root.innerHTML=categories().map(c=>`<button class="blog-filter ${c===category?'active':''}" data-category="${esc(c)}" type="button">${esc(c)}</button>`).join('');
    root.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;renderCategories();renderPosts()}));
  }
  function matches(p){
    const hay=`${p.title} ${p.excerpt} ${p.category}`.toLowerCase();
    return (category==='الكل'||p.category===category) && (!search||hay.includes(search.toLowerCase()));
  }
  function card(p,i){return `<article class="blog-card reveal visible" style="--delay:${Math.min(i,8)*40}ms"><a class="blog-card-cover" href="article.html?slug=${encodeURIComponent(p.slug)}"><img src="${esc(p.cover||'images/logo.png')}" alt="${esc(p.title)}" loading="lazy"><span class="blog-card-category">${esc(p.category)}</span></a><div class="blog-card-body"><div class="blog-meta"><span>${esc(formatDate(p.date))}</span><span>${esc(p.readTime||'')}</span></div><h2><a href="article.html?slug=${encodeURIComponent(p.slug)}">${esc(p.title)}</a></h2><p>${esc(p.excerpt||'')}</p><a class="text-link" href="article.html?slug=${encodeURIComponent(p.slug)}">اقرأ المقال <i class="fas fa-arrow-left"></i></a></div></article>`}
  function renderPosts(){
    const root=document.querySelector('#blogGrid'), empty=document.querySelector('#blogEmpty');
    const home=document.querySelector('#homeBlogGrid');
    const list=posts.filter(matches);
    if(root){root.innerHTML=list.map(card).join(''); if(empty)empty.hidden=list.length>0;}
    if(home){home.innerHTML=posts.slice(0,3).map(card).join('');}
  }
  function formatDate(v){if(!v)return '';const d=new Date(v+'T00:00:00');return new Intl.DateTimeFormat('ar',{year:'numeric',month:'long',day:'numeric'}).format(d)}
  async function loadRemoteBlogData(){
    try{
      const response = await fetch('blog.json',{cache:'no-store'});
      if(!response.ok) return null;
      const data = await response.json();
      return Array.isArray(data) ? data : (data.posts || []);
    }catch (error){
      return null;
    }
  }
  async function load(){
    setupCommon();
    posts = await loadRemoteBlogData() || FALLBACK_POSTS;
    renderCategories();renderPosts();
    const input=document.querySelector('#blogSearch');input?.addEventListener('input',e=>{search=e.target.value.trim();renderPosts()});
    const articleRoot=document.querySelector('#articleRoot');if(articleRoot)renderArticle(articleRoot);
  }
  function renderContent(blocks=[]){return blocks.map(b=>{if(b.type==='h2')return `<h2>${esc(b.text)}</h2>`;if(b.type==='h3')return `<h3>${esc(b.text)}</h3>`;if(b.type==='ul')return `<ul>${(b.items||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;if(b.type==='quote')return `<blockquote>${esc(b.text)}</blockquote>`;if(b.type==='image')return `<figure><img src="${esc(b.src)}" alt="${esc(b.alt||'')}" loading="lazy">${b.caption?`<figcaption>${esc(b.caption)}</figcaption>`:''}</figure>`;return `<p>${esc(b.text||'')}</p>`}).join('')}
  function setMeta(post){
    document.title=`${post.title} | قلم الفن`;
    const desc=document.querySelector('meta[name="description"]');if(desc)desc.content=post.excerpt||'';
    const ogt=document.querySelector('meta[property="og:title"]');if(ogt)ogt.content=post.title;
    const ogd=document.querySelector('meta[property="og:description"]');if(ogd)ogd.content=post.excerpt||'';
    const ogi=document.querySelector('meta[property="og:image"]');if(ogi)ogi.content=post.cover||'images/logo.png';
  }
  function renderArticle(root){
    const slug=new URLSearchParams(location.search).get('slug');
    if(!slug){root.innerHTML=`<section class="section"><div class="container article-not-found"><span class="section-kicker">المدونة <b>✦</b></span><h1>اختر مقالًا للقراءة</h1><p>تصفح المقالات المنشورة في مدونة قلم الفن.</p><a class="btn btn-primary" href="blog.html">الذهاب إلى المدونة</a></div></section>`;return;}
    const post=posts.find(p=>p.slug===slug);
    if(!post){root.innerHTML=`<section class="section"><div class="container article-not-found"><span class="section-kicker">المدونة <b>✦</b></span><h1>المقال غير موجود</h1><p>ربما تم تغيير الرابط أو حذف المقال.</p><a class="btn btn-primary" href="blog.html">العودة إلى المدونة</a></div></section>`;return}
    setMeta(post);
    root.innerHTML=`<article class="article"><div class="container article-container"><a class="back-to-blog" href="blog.html"><i class="fas fa-arrow-right"></i> العودة إلى المدونة</a><header class="article-header"><span class="section-kicker">${esc(post.category)} <b>✦</b></span><h1>${esc(post.title)}</h1><div class="article-meta"><span>${esc(formatDate(post.date))}</span><span>${esc(post.readTime||'')}</span><span>${esc(post.author||'قلم الفن')}</span></div></header><figure class="article-cover"><img src="${esc(post.cover||'images/logo.png')}" alt="${esc(post.title)}"></figure><div class="article-layout"><div class="article-content">${renderContent(post.content)}</div><aside class="article-aside"><div><span class="section-kicker">قلم الفن <b>✦</b></span><strong>نرافق فكرتك حتى ترى النور.</strong><p>اكتشف خدماتنا ومنتجاتنا أو تواصل معنا لمناقشة فكرتك.</p><a class="btn btn-primary" data-main-wa href="#">تواصل عبر واتساب</a></div></aside></div></div></article>`;
    root.querySelectorAll('[data-main-wa]').forEach(a=>{a.href=waUrl('مرحباً، قرأت مقالاً في مدونة قلم الفن وأرغب في الاستفسار عن خدماتكم');a.target='_blank';a.rel='noopener noreferrer'});
  }
  document.addEventListener('DOMContentLoaded',load);
})();
