// ============ SHARED CONTENT DATA ============
// Central place to edit site content without touching page markup.

const COVER_SVG = {
  star:`<rect width="300" height="380" fill="#22314A"/><circle cx="150" cy="140" r="60" fill="none" stroke="#F5B942" stroke-width="2" opacity="0.4"/><path d="M150 95l14 30 33 4-24 22 6 33-29-16-29 16 6-33-24-22 33-4z" fill="#F5B942"/><circle cx="70" cy="70" r="3" fill="#fff" opacity="0.7"/><circle cx="230" cy="90" r="2" fill="#fff" opacity="0.6"/><circle cx="250" cy="230" r="2.5" fill="#fff" opacity="0.6"/><circle cx="60" cy="260" r="2" fill="#fff" opacity="0.5"/>`,
  forest:`<rect width="300" height="380" fill="#EAF4E7"/><path d="M60 300 L110 190 L160 300Z" fill="#7FAD79"/><path d="M120 300 L175 160 L230 300Z" fill="#5C8B57"/><path d="M180 300 L225 210 L270 300Z" fill="#8BB57F"/><rect x="140" y="300" width="10" height="30" fill="#8C5A3C"/>`,
  compass:`<rect width="300" height="380" fill="#F3906B"/><circle cx="150" cy="180" r="70" fill="#FBF4E7"/><circle cx="150" cy="180" r="55" fill="none" stroke="#D5603A" stroke-width="2"/><path d="M150 135 L165 180 L150 225 L135 180Z" fill="#D5603A"/><path d="M105 180 L150 165 L195 180 L150 195Z" fill="#22314A" opacity="0.15"/>`,
  butterflies:`<rect width="300" height="380" fill="#CBE7F1"/><g transform="translate(110,150)"><ellipse cx="-14" rx="20" ry="13" fill="#F3906B" transform="rotate(-15)"/><ellipse cx="14" rx="20" ry="13" fill="#F5B942" transform="rotate(15)"/><line x1="0" y1="-5" x2="0" y2="14" stroke="#22314A" stroke-width="2"/></g><g transform="translate(190,230) scale(0.7)"><ellipse cx="-14" rx="20" ry="13" fill="#4E9DBF" transform="rotate(-15)"/><ellipse cx="14" rx="20" ry="13" fill="#8BB57F" transform="rotate(15)"/><line x1="0" y1="-5" x2="0" y2="14" stroke="#22314A" stroke-width="2"/></g>`,
  tent:`<rect width="300" height="380" fill="#FBF4E7"/><path d="M150 140 L220 300 L80 300Z" fill="#F3906B"/><path d="M150 140 L150 300" stroke="#D5603A" stroke-width="2"/><path d="M110 300 L150 220 L190 300Z" fill="#22314A" opacity="0.12"/><circle cx="150" cy="90" r="18" fill="#F5B942"/>`,
  garden:`<rect width="300" height="380" fill="#EAF4E7"/><g fill="#F3906B"><circle cx="90" cy="220" r="16"/><circle cx="70" cy="235" r="16"/><circle cx="110" cy="235" r="16"/></g><g fill="#F5B942"><circle cx="210" cy="180" r="14"/><circle cx="192" cy="193" r="14"/><circle cx="228" cy="193" r="14"/></g><rect x="86" y="230" width="8" height="60" fill="#5C8B57"/><rect x="206" y="190" width="8" height="90" fill="#5C8B57"/>`,
  rainbow:`<rect width="300" height="380" fill="#FBF4E7"/><path d="M40 260 A110 110 0 01260 260" fill="none" stroke="#F3906B" stroke-width="14"/><path d="M60 260 A90 90 0 01240 260" fill="none" stroke="#F5B942" stroke-width="14"/><path d="M80 260 A70 70 0 01220 260" fill="none" stroke="#8BB57F" stroke-width="14"/><path d="M100 260 A50 50 0 01200 260" fill="none" stroke="#4E9DBF" stroke-width="14"/>`,
  moon:`<rect width="300" height="380" fill="#1A2438"/><circle cx="190" cy="120" r="46" fill="#F5EAD6"/><circle cx="205" cy="105" r="46" fill="#1A2438"/><circle cx="70" cy="90" r="2" fill="#fff" opacity="0.6"/><circle cx="100" cy="160" r="2" fill="#fff" opacity="0.5"/><circle cx="60" cy="220" r="2.5" fill="#fff" opacity="0.6"/><circle cx="240" cy="230" r="2" fill="#fff" opacity="0.5"/>`,
  boat:`<rect width="300" height="380" fill="#F5B942"/><path d="M90 240 L210 240 L190 270 L110 270Z" fill="#FBF4E7"/><path d="M150 240 L150 160 L200 200Z" fill="#4E9DBF" opacity="0.85"/><path d="M40 270 Q150 285 260 270" stroke="#D99A24" stroke-width="4" fill="none"/>`
};

const PORTFOLIO = [
  {slug:"the-secret-of-the-old-oak-tree", t:"The Secret of the Old Oak Tree", cat:"storybooks", style:"render-3d", label:"Storybook", img:"images/web/oak/thumb-01.jpg", alt:"Cover of The Secret of the Old Oak Tree — Tom and Lily stand before a huge oak carved with glowing runes, village cottages and green hills behind them.", d:"Two friends, a tree full of secrets, and the discovery that the treasure was never the point.", year:"2026", tools:"3D character render"},
  {slug:"kofi-the-young-hunter", t:"Kofi the Young Hunter", cat:"picture-books", style:"painterly", label:"Picture book", img:"images/web/kofi/thumb-01.jpg", alt:"Kofi walks a farm path at sunset with his mother and father, a bow and quiver slung across his back, cassava and maize rows on either side.", d:"A brave boy finds a trapped deer and learns that a true hunter protects. Full twelve-page book.", year:"2026", tools:"3D digital painting"},
  {slug:"the-night-of-the-paper-stars", t:"The Night of the Paper Stars", cat:"storybooks", style:"render-3d", label:"Storybook", img:"images/web/stars/thumb-04.jpg", alt:"A family sits together in a bedroom lit by strings of glowing paper stars and lanterns, Mum cradling the sleeping newborn in an armchair.", d:"A new baby, a blackout, and two big siblings who light up the room with paper stars.", year:"2026", tools:"3D character render"},
  {slug:"bear-and-the-glowing-flower", t:"The Bear and the Glowing Flower", cat:"storybooks", style:"painterly", label:"Storybook", img:"images/web/bear-and-the-glowing-flower.jpg", alt:"A young bear cub with a red satchel reaches toward a glowing yellow flower on a mossy forest path, surrounded by mushrooms, wildflowers and shafts of light.", d:"A bear cub follows one glowing bloom deeper into the woods.", year:"2026", tools:"Digital painting"},
  {slug:"rabbit-and-the-broken-bridge", t:"The Rabbit and the Broken Bridge", cat:"picture-books", style:"painterly", label:"Picture book", img:"images/web/rabbit-and-the-broken-bridge.jpg", alt:"A white rabbit sits thinking on a half-broken wooden bridge in the rain while a squirrel, hedgehog and two bluebirds wait on a log across the stream.", d:"Rain, a washed-out crossing, and friends waiting on the far bank.", year:"2026", tools:"Digital painting"},
  {slug:"rescue-in-rough-water", t:"Rescue in Rough Water", cat:"storybooks", style:"render-3d", label:"Storybook", img:"images/web/rescue-in-rough-water.jpg", alt:"A girl in swimming goggles carries a younger boy in an orange life ring through choppy grey-blue sea under a storm sky.", d:"A big sister, a life ring, and a storm that will not wait.", year:"2026", tools:"3D character render"},
  {slug:"future-career-day", t:"Future Career Day", cat:"characters", style:"render-3d", label:"Character design", img:"images/web/future-career-day.jpg", alt:"Children in costume at a school Future Career Day — a boy in a suit with a briefcase centre stage, flanked by a young doctor and an astronaut, with classmates applauding under balloons.", d:"A full classroom cast, each child designed to stay recognisable page after page.", year:"2026", tools:"3D character render"},
  {slug:"a-bandage-for-my-sister", t:"A Bandage for My Sister", cat:"picture-books", style:"render-3d", label:"Picture book", img:"images/web/a-bandage-for-my-sister.jpg", alt:"A boy kneels on a living-room rug placing a plaster on his younger sister's grazed knee, with teddy bears and toy blocks around them.", d:"A quiet moment of everyday kindness, lit by an afternoon window.", year:"2026", tools:"3D character render"},
  {slug:"the-human-heart", t:"The Human Heart", cat:"educational", style:"render-3d", label:"Educational illustration", img:"images/web/the-human-heart.jpg", alt:"A wide-eyed boy at a desk grins as he reads an open science book titled The Human Heart, with a globe, lamp and science kits behind him.", d:"Making a science page look like the best thing a child read all week.", year:"2026", tools:"3D character render"}
];

const ICON = {
  brush:`<path d="M4 20c0-4 2-7 6-7 3 0 4 2 4 4 0 3-2 5-5 5-2 0-4-1-5-2z"/><path d="M9 13c3-6 7-9 11-9-1 4-3 8-8 11"/>`,
  pen:`<path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>`,
  face:`<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>`,
  book:`<path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z"/>`,
  cover:`<path d="M12 20l9-16H3l9 16z"/>`,
  upload:`<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 20h16"/>`,
  palette:`<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.3" fill="currentColor"/><circle cx="12" cy="8" r="1.3" fill="currentColor"/><circle cx="16" cy="10" r="1.3" fill="currentColor"/><path d="M12 21a2 2 0 01-2-2c0-1 1-1.5 1-2.5s-1-1-2-1a5 5 0 010-10"/>`,
  layout:`<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>`
};

const SERVICES = [
  {n:"01", i:ICON.brush, t:"Children's book illustration", d:"Beautiful, expressive artwork designed around your story, characters, and target age group."},
  {n:"02", i:ICON.pen, t:"Children's book writing", d:"Engaging stories, memorable characters, playful dialogue, and age-appropriate storytelling."},
  {n:"03", i:ICON.face, t:"Character design", d:"Distinctive characters with consistent appearances and personalities across every page."},
  {n:"04", i:ICON.book, t:"Storybook illustration", d:"Full-page and spread illustrations designed to support the emotional rhythm of your story."},
  {n:"05", i:ICON.cover, t:"Book cover design", d:"Eye-catching covers designed to attract young readers and communicate the heart of your story."},
  {n:"06", i:ICON.upload, t:"KDP book preparation", d:"Professionally prepared interior layouts and print-ready files for platforms like Amazon KDP."},
  {n:"07", i:ICON.palette, t:"Coloring book illustration", d:"Fun, clean, and engaging illustrations suitable for children's coloring books."},
  {n:"08", i:ICON.layout, t:"Book layout & formatting", d:"Clean page layouts, typography, image placement, and publishing-ready formatting."}
];

const STYLES = [
  {key:"painterly", t:"Painterly storybook", n:"3 projects",
   img:"images/web/bear-and-the-glowing-flower.jpg",
   alt:"A bear cub reaching toward a glowing flower on a mossy forest path — soft, textured, hand-painted.",
   d:"Soft, textured, hand-painted worlds with warm light and plenty of detail to get lost in. Best for gentle, atmospheric stories set somewhere a little magical."},
  {key:"render-3d", t:"3D character render", n:"6 projects",
   img:"images/web/future-career-day.jpg",
   alt:"Children in costume at a school career day — glossy, dimensional 3D character art with cinematic lighting.",
   d:"Dimensional, expressive characters with cinematic lighting and big readable faces. Best for contemporary stories set in the real world, and for casts that need to stay consistent page after page."}
];

const WHY = [
  "Character consistency across every page",
  "Story-focused artwork, not just pretty pages",
  "Clear, professional communication",
  "Original creative direction for your book",
  "Age-appropriate visuals for your readers",
  "Publishing-ready file preparation",
  "Attention to detail, spread to spread",
  "A reliable, predictable project workflow"
];

const TESTIMONIALS = [
  {q:"Working together felt easy from the first call — the characters looked exactly like I'd imagined, only better.", n:"[Client Name]", p:"Picture book, self-published"},
  {q:"I had a manuscript and no idea what came next. Now I have a finished, KDP-ready book.", n:"[Client Name]", p:"Debut children's book"},
  {q:"The character sheets alone were worth it — every illustrator after could match them exactly.", n:"[Client Name]", p:"Character design project"},
  {q:"Deadlines were always clear and always met. I never once wondered where the project stood.", n:"[Client Name]", p:"Storybook illustration"},
  {q:"My daughter asks for her book by name now. That's the whole reason I started this.", n:"[Client Name]", p:"Picture book, gift edition"},
  {q:"The coloring book pages were clean, printable, and exactly the right difficulty for the age group.", n:"[Client Name]", p:"Coloring book"}
];

const FAQS = [
  ["Do you illustrate complete children's books?","Yes — from a single cover to a full 32-page picture book, interior spreads included."],
  ["Can you maintain character consistency across all pages?","Yes. Every project starts with character reference sheets so expressions, proportions, and colors stay consistent from page one to the last."],
  ["Do you also write children's stories?","Yes, I write as well as illustrate. If you have an idea but no manuscript yet, we can develop the story together."],
  ["What illustration styles do you offer?","A range, from soft watercolor to bold 2D cartoon to dimensional digital painting — see the Illustration Styles section for examples."],
  ["Can you create a book cover?","Yes, standalone covers are available, either alongside a full illustration project or on their own."],
  ["Can you prepare files for Amazon KDP?","Yes — interior layout, trim size, bleed, and cover template setup are all part of the KDP preparation service."],
  ["How does the revision process work?","You'll review work at each stage — character design, sketches, and final art — with rounds of feedback built into the timeline."],
  ["What do you need from me before starting?","A sense of your story and audience is enough to begin. A finished manuscript helps, but isn't required."],
  ["Can you work from an existing manuscript?","Yes, and I'm also happy to help shape a manuscript that isn't quite there yet."],
  ["How long does a children's book project take?","It depends on scope — a cover can take a couple of weeks, a full picture book several months. We'll set a timeline during the Discover step."]
];

// ============ RENDER HELPERS ============

function renderPortfolio(containerId, opts){
  opts = opts || {};
  const el = document.getElementById(containerId);
  if(!el) return;
  const items = opts.limit ? PORTFOLIO.slice(0, opts.limit) : PORTFOLIO;
  el.innerHTML = items.map(p=>`
    <a class="pf-card reveal" data-cat="${p.cat}" data-style="${p.style||''}" href="project-${p.slug}.html">
      <div class="pf-thumb">${p.img
          ? `<img src="${p.img}" alt="${p.alt||p.t}" loading="lazy" decoding="async">`
          : `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">${p.cover}</svg>`}
        <div class="pf-overlay"><span class="pf-view">View project
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span></div>
      </div>
      <div class="pf-body"><span class="pf-cat">${p.label}</span><h3>${p.t}</h3><p>${p.d}</p></div>
    </a>`).join('');
  observeReveal(el);

  const filterRow = document.getElementById('pfFilters');
  if(filterRow){
    filterRow.addEventListener('click', (e)=>{
      const btn = e.target.closest('.filter-btn');
      if(!btn) return;
      filterRow.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      let visible = 0;
      el.querySelectorAll('.pf-card').forEach(card=>{
        const show = f==='all' || card.dataset.cat===f || card.dataset.style===f;
        card.style.display = show ? '' : 'none';
        if(show) visible++;
      });
      const empty = document.getElementById('pfEmpty');
      if(empty) empty.style.display = visible===0 ? 'block' : 'none';
    });

    // deep link: portfolio.html#painterly (or ?filter=painterly)
    const wanted = new URLSearchParams(location.search).get('filter') || decodeURIComponent(location.hash.slice(1));
    if(wanted){
      const btn = filterRow.querySelector(`.filter-btn[data-filter="${CSS.escape(wanted)}"]`);
      if(btn) btn.click();
    }
  }
}

function renderServices(containerId, opts){
  opts = opts || {};
  const el = document.getElementById(containerId);
  if(!el) return;
  const light = opts.light ? ' light' : '';
  el.innerHTML = SERVICES.map(s=>`
    <div class="svc-card${light} reveal">
      <div class="svc-top"><div class="svc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s.i}</svg></div><span class="svc-num">${s.n}</span></div>
      <h3>${s.t}</h3><p>${s.d}</p>
      <a href="contact.html" class="svc-link">Explore service
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </a>
    </div>`).join('');
  observeReveal(el);
}

function renderStyles(containerId){
  const el = document.getElementById(containerId);
  if(!el) return;
  el.innerHTML = STYLES.map(s=>`
    <a class="style-card reveal" href="portfolio.html#${s.key}">
      <div class="style-thumb"><img src="${s.img}" alt="${s.alt}" loading="lazy" decoding="async"></div>
      <div class="style-body">
        <div class="style-head"><h4>${s.t}</h4><span class="style-count">${s.n}</span></div>
        <p>${s.d}</p>
        <span class="style-link">See this style
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </div>
    </a>`).join('');
  observeReveal(el);
}

function renderWhy(containerId){
  const el = document.getElementById(containerId);
  if(!el) return;
  el.innerHTML = WHY.map(w=>`
    <div class="why-item">
      <div class="why-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg></div>
      <p>${w}</p>
    </div>`).join('');
}

function renderTestimonials(containerId, opts){
  opts = opts || {};
  const el = document.getElementById(containerId);
  if(!el) return;
  const items = opts.limit ? TESTIMONIALS.slice(0, opts.limit) : TESTIMONIALS;
  el.innerHTML = items.map(t=>`
    <div class="tm-card reveal">
      <div class="stars">${'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6 6.6.9-4.8 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5-4.8-4.6 6.6-.9z"/></svg>'.repeat(5)}</div>
      <p class="quote">"${t.q}"</p>
      <div class="tm-who"><div class="tm-avatar">${t.n.replace(/[\[\]]/g,'').split(' ').map(x=>x[0]).join('')}</div><div><div class="name">${t.n}</div><div class="proj">${t.p}</div></div></div>
    </div>`).join('');
  observeReveal(el);
}

function renderFaq(containerId, opts){
  opts = opts || {};
  const el = document.getElementById(containerId);
  if(!el) return;
  const items = opts.limit ? FAQS.slice(0, opts.limit) : FAQS;
  el.innerHTML = items.map((f,i)=>`
    <div class="faq-item${i===0?' open':''}">
      <button class="faq-q"><span>${f[0]}</span><span class="plus"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span></button>
      <div class="faq-a"><div class="faq-a-inner">${f[1]}</div></div>
    </div>`).join('');
  el.addEventListener('click', (e)=>{
    const q = e.target.closest('.faq-q');
    if(!q) return;
    const item = q.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    el.querySelectorAll('.faq-item.open').forEach(x=>x.classList.remove('open'));
    if(!wasOpen) item.classList.add('open');
  });
}

// ============ REVEAL ON SCROLL ============
let _io;
function observeReveal(scope){
  if(!_io){
    _io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); _io.unobserve(e.target); } });
    }, {threshold:0.12});
  }
  const root = scope || document;
  root.querySelectorAll('.reveal').forEach(el=>{
    if(!el.classList.contains('in')) _io.observe(el);
  });
}

// ============ NAV / MOBILE MENU ============
function initNav(){
  const nav = document.getElementById('nav');
  if(nav){
    window.addEventListener('scroll', ()=>{ nav.classList.toggle('scrolled', window.scrollY > 30); });
  }
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  if(burger && mobileMenu){
    burger.addEventListener('click', ()=>mobileMenu.classList.toggle('open'));
    mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>mobileMenu.classList.remove('open')));
  }
}

// ============ CONTACT FORM ============
function initContactForm(){
  const form = document.getElementById('contactForm');
  if(!form) return;
  const success = document.getElementById('formSuccess');

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let valid = true;
    const required = form.querySelectorAll('[data-required]');
    required.forEach(field=>{
      const wrap = field.closest('.field');
      const isEmpty = !field.value || !field.value.trim();
      const isBadEmail = field.type === 'email' && field.value && !/^\S+@\S+\.\S+$/.test(field.value);
      if(isEmpty || isBadEmail){
        wrap.classList.add('error');
        valid = false;
      } else {
        wrap.classList.remove('error');
      }
    });
    if(!valid) return;
    // No backend is wired up in this static preview — this just confirms
    // the front-end validation and success state work as designed.
    if(success){
      success.classList.add('show');
      success.scrollIntoView({behavior:'smooth', block:'center'});
    }
    form.reset();
  });

  form.querySelectorAll('[data-required]').forEach(field=>{
    field.addEventListener('input', ()=>field.closest('.field').classList.remove('error'));
  });
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', ()=>{
  initNav();
  initContactForm();
  observeReveal();
});

/* ---- page gallery lightbox (project pages with a .page-grid) ---- */
function initPageGallery(){
  const items = Array.from(document.querySelectorAll('.page-grid .pg-item'));
  if(!items.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role','dialog');
  box.setAttribute('aria-modal','true');
  box.innerHTML = `
    <button class="lb-close" type="button" aria-label="Close">&times;</button>
    <button class="lb-nav lb-prev" type="button" aria-label="Previous page">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    <figure class="lb-figure"><img alt=""><figcaption class="lb-cap"></figcaption></figure>
    <button class="lb-nav lb-next" type="button" aria-label="Next page">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>
    </button>`;
  document.body.appendChild(box);

  const img = box.querySelector('img');
  const cap = box.querySelector('.lb-cap');
  let current = 0, lastFocus = null;

  function show(i){
    current = (i + items.length) % items.length;
    const btn = items[current];
    img.src = btn.dataset.full;
    img.alt = btn.querySelector('img').alt;
    const tag = (btn.querySelector('.pg-num')||{}).textContent || '';
    cap.textContent = btn.dataset.cap ? `${btn.dataset.cap} — ${current+1} of ${items.length}`
      : /^\d+$/.test(tag.trim())
      ? `Page ${current+1} of ${items.length}`
      : `${tag} — ${current+1} of ${items.length}`;
  }
  function open(i){
    lastFocus = document.activeElement;
    show(i);
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
    box.querySelector('.lb-close').focus();
  }
  function close(){
    box.classList.remove('open');
    document.body.style.overflow = '';
    img.removeAttribute('src');
    if(lastFocus) lastFocus.focus();
  }

  items.forEach((btn,i)=> btn.addEventListener('click', ()=>open(i)));
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', ()=>show(current-1));
  box.querySelector('.lb-next').addEventListener('click', ()=>show(current+1));
  box.addEventListener('click', e=>{ if(e.target===box || e.target.classList.contains('lb-figure')) close(); });
  document.addEventListener('keydown', e=>{
    if(!box.classList.contains('open')) return;
    if(e.key==='Escape') close();
    if(e.key==='ArrowLeft') show(current-1);
    if(e.key==='ArrowRight') show(current+1);
  });
}

if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded', initPageGallery);}else{initPageGallery();}
