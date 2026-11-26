/* Festive UI: vanilla adaptations of Magic UI Marquee / Shimmer Button patterns
 * discovered through 21st.dev. See THIRD_PARTY_NOTICES.md for credits. */
export function mountHoliday(root) {
  const controller = new AbortController();
  const listen = (target, event, handler) => target?.addEventListener(event, handler, {signal:controller.signal});
  let observer;
  const $ = (s,r=root)=>r.querySelector(s);
  const $$ = (s,r=root)=>[...r.querySelectorAll(s)];
  const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const storage={get(key){try{return localStorage.getItem(key)}catch{return null}},set(key,v){try{localStorage.setItem(key,v)}catch{}}};
  const menu=$('.mobile-toggle'), mobileNav=$('#mobile-nav');
  listen(menu, 'click',()=>{const expanded=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!expanded));menu.setAttribute('aria-label',expanded?'Abrir menú':'Cerrar menú');mobileNav.hidden=expanded;});
  $$('#mobile-nav a').forEach(a=>listen(a, 'click',()=>{mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú');}));
  listen(document, 'keydown',e=>{if(e.key==='Escape'&&mobileNav&&!mobileNav.hidden){mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');menu.focus();}});

  // Clear the retired basket for visitors returning from the first edition.
  try { localStorage.removeItem('mixor-holiday-order'); } catch {}

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const film = $('.campaign-motion');
  const mobileArtwork = matchMedia('(max-width: 600px)');
  let heroVisible = false;
  let effectsActive = false;

  function syncFilm() {
    if (!film) return;
    const source = mobileArtwork.matches ? film.dataset.vertical : film.dataset.horizontal;
    if (!effectsActive || !heroVisible || document.hidden) {
      film.pause();
      if (!effectsActive || film.getAttribute('src') !== source) film.classList.remove('is-playing');
      return;
    }
    if (film.getAttribute('src') !== source) {
      film.classList.remove('is-playing');
      film.src = source;
    }
    film.muted = true;
    film.play().catch(() => {
      if (film.paused) film.classList.remove('is-playing');
    });
  }

  if (film) {
    listen(film, 'playing', () => {
      if (effectsActive && !film.paused) film.classList.add('is-playing');
    });
    listen(film, 'error', () => film.classList.remove('is-playing'));
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        heroVisible = entry.isIntersecting;
        syncFilm();
      });
      observer.observe(film.parentElement);
    } else {
      heroVisible = true;
    }
    listen(mobileArtwork, 'change', syncFilm);
    listen(document, 'visibilitychange', syncFilm);
  }
  let effectsPreference = storage.get('mixor-holiday-motion');
  const motionControls = $$('[data-effects-toggle]');
  function syncEffects() {
    const active = effectsPreference ? effectsPreference === 'active' : !reducedMotion.matches;
    effectsActive = active;
    syncFilm();
    root.classList.toggle('no-motion', !active);
    root.classList.toggle('effects-opt-in', effectsPreference === 'active');
    for (const control of motionControls) {
      control.setAttribute('aria-pressed', String(active));
      control.title = active ? 'Pausar los efectos de Navidad' : 'Activar los efectos de Navidad';
      if (control.classList.contains('motion-toggle')) {
        control.lastChild.textContent = active ? ' Pausar efectos' : ' Activar efectos';
      }
    }
  }
  for (const control of motionControls) {
    listen(control, 'click', () => {
      effectsPreference = control.getAttribute('aria-pressed') === 'true' ? 'paused' : 'active';
      storage.set('mixor-holiday-motion', effectsPreference);
      syncEffects();
    });
  }
  listen(reducedMotion, 'change', syncEffects);
  syncEffects();

  function tick(){if(!$('[data-time]'))return;const remaining=new Date('2026-12-25T00:00:00-03:00').getTime()-Date.now();if(remaining<=0){$('.countdown').innerHTML='<strong>¡Felices fiestas!</strong>';return;}const values={days:Math.floor(remaining/86400000),hours:Math.floor(remaining/3600000)%24,minutes:Math.floor(remaining/60000)%60};for(const [k,v]of Object.entries(values))$(`[data-time="${k}"]`).textContent=String(v).padStart(2,'0');}
  tick();
  const timer = $('[data-time]') ? setInterval(tick, 30000) : null;

  const search=$('#product-search'),grid=$('#catalog-grid');
  if(grid){
    const cards=$$('.product-card',grid),params=new URLSearchParams(location.search);
    const known=$$('[data-filter]').map(b=>b.dataset.filter);
    let category=known.includes(params.get('categoria'))?params.get('categoria'):'todos';
    search.value=params.get('q')||'';
    const sort=$('#product-sort'),onlyNew=$('#only-new');
    sort.value=['name','new'].includes(params.get('orden'))?params.get('orden'):'featured';onlyNew.checked=params.get('nuevos')==='1';
    function filter(updateUrl=true){
      const query=normalize(search.value);
      $$('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter===category);b.setAttribute('aria-pressed',String(b.dataset.filter===category));});
      const ordered=[...cards];if(sort.value==='name')ordered.sort((a,b)=>a.dataset.name.localeCompare(b.dataset.name,'es'));if(sort.value==='new')ordered.sort((a,b)=>(b.dataset.new==='true')-(a.dataset.new==='true'));
      let count=0;for(const card of ordered){const matches=(category==='todos'||card.dataset.category===category)&&(!onlyNew.checked||card.dataset.new==='true')&&normalize(card.dataset.name+' '+card.dataset.code+' '+card.dataset.category).includes(query);card.hidden=!matches;count+=Number(matches);grid.appendChild(card);}
      $('#result-count').textContent=`${count} ${count===1?'producto para descubrir':'productos para descubrir'}`;$('#no-results').hidden=count>0;
      if(updateUrl){const next=new URLSearchParams();if(category!=='todos')next.set('categoria',category);if(search.value.trim())next.set('q',search.value.trim());if(sort.value!=='featured')next.set('orden',sort.value);if(onlyNew.checked)next.set('nuevos','1');history.replaceState(null,'',location.pathname+(next.size?'?'+next:'')+location.hash);}
    }
    $$('[data-filter]').forEach(b=>listen(b, 'click',()=>{category=b.dataset.filter;filter();}));
    listen(search, 'input',()=>filter());listen(sort, 'change',()=>filter());listen(onlyNew, 'change',()=>filter());
    listen($('#reset-filters'), 'click',()=>{category='todos';search.value='';sort.value='featured';onlyNew.checked=false;filter();search.focus();});
    filter(false);if(location.hash==='#buscar')search.focus();
  }

  const zoom=$('.zoom-dialog'),mainImage=$('#main-product-image');
  $$('.thumb').forEach(b=>listen(b, 'click',()=>{mainImage.src=b.dataset.image;$$('.thumb').forEach(t=>{t.classList.toggle('selected',t===b);t.setAttribute('aria-pressed',String(t===b));});}));
  listen($('.detail-zoom'), 'click',()=>{const img=$('#zoom-image');img.src=mainImage.src;img.alt=mainImage.alt;zoom.showModal();});
  listen($('[data-close-zoom]'), 'click',()=>zoom.close());
  listen(zoom, 'click',e=>{if(e.target===zoom)zoom.close();});

  const form=$('#order-form');
  if(form){
    const model = new URLSearchParams(location.search).get('modelo')?.trim();
    if (model && model.length <= 100) {
      $('#order-note').value = 'Quisiera consultar por ' + model + '.';
    }
    const advisor=$('#order-advisor');advisor.selectedIndex=Math.floor(Math.random()*advisor.options.length);
    listen(form, 'submit',e=>{
      e.preventDefault();if(!form.reportValidity())return;
      const values=new FormData(form);const person=String(values.get('name')||'').trim();if(!person){$('#order-name').setCustomValidity('Ingresá tu nombre o el de tu negocio.');$('#order-name').reportValidity();return;}
      const lines=['¡Hola! Quiero consultar por un pedido mayorista Mixor para esta Navidad.',`Nombre / negocio: ${person}`,`Provincia: ${values.get('province')}`];
      const phone=String(values.get('phone')||'').trim();if(phone)lines.push(`Celular: ${phone}`);
      const note=String(values.get('note')||'').trim();if(note)lines.push('\nConsulta: '+note);lines.push('\nQuisiera conocer precios, disponibilidad y condiciones de envío.');
      const allowed=['5491137994825','5493518698065','5493518127368'];const recipient=String(values.get('advisor'));if(!allowed.includes(recipient))return;
      const url=`https://wa.me/${recipient}?text=${encodeURIComponent(lines.join('\n'))}`;
      const feedback=$('#whatsapp-feedback');feedback.replaceChildren();const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener';link.textContent='Si WhatsApp no se abrió, abrí tu consulta acá.';feedback.append(link);
      window.open(url,'_blank','noopener,noreferrer');
      const payload = {
        nombre: person,
        celular: phone,
        provincia: values.get('province'),
        asesor: advisor.selectedOptions[0].textContent.trim(),
        mensaje: note,
        formulario: 'Consulta mayorista de Navidad',
      };
      fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {});
    });
    listen($('#order-name'), 'input',e=>e.target.setCustomValidity(''));
  }
  return () => {
    controller.abort();
    observer?.disconnect();
    if (timer !== null) clearInterval(timer);
    film?.pause();
  };
}
