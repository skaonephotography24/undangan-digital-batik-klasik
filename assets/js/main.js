(() => {
  const $ = (id) => document.getElementById(id);
  const q = (s, el=document) => el.querySelector(s);
  const qa = (s, el=document) => Array.from(el.querySelectorAll(s));

  const state = { opened:false, galleryIndex:0, countdownTimer:null, musicReady:false };

  document.addEventListener('DOMContentLoaded', init);

  function init(){
    setGuestFromQuery();
    applyConfig();
    bindCover();
    bindMenu();
    bindScrollTop();
    bindShare();
    bindSaveDate();
    bindMusic();
    bindMapTabs();
    bindLightbox();
    renderStory();
    renderGallery();
    renderGift();
    initReveal();
    startCountdown();
    setFooterYear();
  }

  function setGuestFromQuery(){
    const params = new URLSearchParams(window.location.search);
    const to = (params.get('to') || '').trim();
    if(to){
      $('guestName').textContent = to;
      const input = $('guestNameInput');
      if(input && !input.value) input.value = to;
    }
  }

  function applyConfig(){
    const c = window.CONFIG || {};
    const couple = c.couple || {};
    const groom = couple.groom || {};
    const bride = couple.bride || {};
    const greeting = c.greeting || {};

    // names
    setText('coverCouple', couple.short || 'Dimas & Sekar');
    setText('heroCouple', couple.short || 'Dimas & Sekar');
    setText('closingCouple', couple.short || 'Dimas & Sekar');
    setText('footerBrand', couple.short || 'Dimas & Sekar');
    setText('topbarBrand', (couple.short || 'Dimas & Sekar').split('&').map(s=>s.trim()[0]).join(' & '));

    // cover/hero
    setText('coverOpening', greeting.opening || 'Sugeng Rawuh');
    setText('heroOpening', greeting.opening || 'Sugeng Rawuh');
    setText('coverSubtitle', greeting.subtitle || 'Undangan Pernikahan');
    setText('coverTheme', greeting.themeLabel || 'Tema Batik Klasik');
    setText('heroTheme', greeting.themeLabel || 'Tema Batik Klasik');
    setText('guestLabel', greeting.invitationTo || 'Kepada Yth. Bapak/Ibu/Saudara/i');
    setText('coverDate', c.dateLabel || '');
    setText('heroDate', c.dateLabel || '');
    setText('coverJavaneseDate', c.javaneseDateLabel || '');
    setText('heroJavaneseDate', c.javaneseDateLabel || '');
    setText('heroDateShort', c.dateLabelShort || c.dateLabel || '');
    setText('heroIntro', greeting.intro || '');

    // images
    setImg('heroImage', c.heroImage);
    setImg('groomPhoto', groom.photo);
    setImg('bridePhoto', bride.photo);

    // couple
    setText('groomName', groom.fullName || groom.name || '');
    setText('groomParents', groom.parents || '');
    setText('brideName', bride.fullName || bride.name || '');
    setText('brideParents', bride.parents || '');
    setHref('groomSocial', groom.instagram);
    setHref('brideSocial', bride.instagram);
    setText('coupleIntro', greeting.intro || '');

    // quote
    if(c.quote){
      setText('quoteText', '"' + (c.quote.text || '') + '"');
      setText('quoteSource', c.quote.source ? '(' + c.quote.source + ')' : '');
    }

    // events
    const ev = c.events || {};
    fillEvent('akad', ev.akad);
    fillEvent('resepsi', ev.resepsi);
    fillEvent('unduh', ev.unduhMantu);

    // closing
    const cl = c.closing || {};
    setText('closingText', cl.text || '');
    setText('closingSignature', cl.signature || 'Kami yang berbahagia,');
    setText('closingFamily', cl.family || 'Keluarga Besar Kedua Mempelai');
  }

  function fillEvent(key, data){
    const card = $('event-' + key);
    if(!data){ if(card) card.style.display='none'; return; }
    if(data.enabled === false){ if(card) card.style.display='none'; return; }
    if(card) card.style.display='';
    setText(key+'Day', data.day || '');
    setText(key+'Date', data.date || '');
    setText(key+'Time', data.time || '');
    setText(key+'Venue', data.venue || '');
    setText(key+'Address', data.address || '');
    const link = $(key+'Maps');
    if(link){ link.href = data.mapsUrl || '#'; link.style.display = data.mapsUrl ? '' : 'none'; }
  }

  function bindCover(){
    const btn = $('openInvitationBtn');
    const cover = $('cover');
    if(!btn || !cover) return;
    btn.addEventListener('click', () => {
      if(state.opened) return;
      state.opened = true;
      cover.classList.add('is-hidden');
      document.body.classList.remove('is-locked');
      // trigger hero animations
      revealHero();
      // try play music
      tryPlayMusic();
      window.scrollTo({top:0, behavior:'instant'});
    });
  }

  function revealHero(){
    qa('.hero .reveal').forEach((el, i) => {
      el.classList.remove('is-visible');
      el.style.setProperty('--d', (0.1 + i * 0.12) + 's');
      // force reflow then show
      void el.offsetWidth;
      requestAnimationFrame(() => el.classList.add('is-visible'));
    });
  }

  function bindMenu(){
    const toggle = $('menuToggle');
    const menu = $('navMenu');
    if(!toggle || !menu) return;
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    qa('.nav-link', menu).forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded','false');
    }));
  }

  function bindScrollTop(){
    const btn = $('toTopBtn');
    if(btn) btn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  }

  function bindShare(){
    const btn = $('shareBtn');
    if(!btn) return;
    btn.addEventListener('click', async () => {
      const url = window.location.href;
      const title = (window.CONFIG?.couple?.short ? 'Undangan Pernikahan ' + window.CONFIG.couple.short : 'Undangan Pernikahan');
      const text = title + ' — ' + url;
      if(navigator.share){
        try { await navigator.share({title, text, url}); } catch(e) {}
      } else {
        const wa = 'https://wa.me/?text=' + encodeURIComponent(text);
        window.open(wa, '_blank', 'noopener');
      }
    });
  }

  function bindSaveDate(){
    const btn = $('saveDateBtn');
    if(!btn) return;
    btn.addEventListener('click', () => {
      const c = window.CONFIG || {};
      const start = c.eventDateISO ? new Date(c.eventDateISO) : null;
      if(!start || isNaN(start)) { alert('Tanggal acara belum valid.'); return; }
      const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
      const fmt = (d) => d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
      const title = 'Pernikahan ' + (c.couple?.short || '');
      const loc = (c.events?.resepsi?.venue || '') + (c.events?.resepsi?.address ? ', ' + c.events.resepsi.address : '');
      const details = 'Undangan pernikahan ' + (c.couple?.short || '');
      const ics = [
        'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Undangan Batik Klasik//ID','BEGIN:VEVENT',
        'DTSTART:' + fmt(start),
        'DTEND:' + fmt(end),
        'SUMMARY:' + escIcs(title),
        'DESCRIPTION:' + escIcs(details),
        'LOCATION:' + escIcs(loc),
        'END:VEVENT','END:VCALENDAR'
      ].join('\r\n');
      const blob = new Blob([ics], {type:'text/calendar;charset=utf-8'});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'undangan-pernikahan.ics';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
    });
  }
  function escIcs(s){ return String(s||'').replace(/([,;\\])/g,'\\$1').replace(/\n/g,'\\n'); }

  function bindMusic(){
    const btn = $('musicToggle');
    const audio = $('bgMusic');
    const src = window.CONFIG?.music?.src;
    if(!btn || !audio) return;
    if(!src){ btn.style.display='none'; return; }
    audio.src = src;
    state.musicReady = true;
    btn.addEventListener('click', async () => {
      if(audio.paused){ try { await audio.play(); btn.classList.add('is-playing'); btn.setAttribute('aria-pressed','true'); } catch(e){} }
      else { audio.pause(); btn.classList.remove('is-playing'); btn.setAttribute('aria-pressed','false'); }
    });
  }
  function tryPlayMusic(){
    const audio = $('bgMusic');
    const btn = $('musicToggle');
    const c = window.CONFIG || {};
    if(!c.music?.autoplayOnOpen || !c.music?.src || !audio) return;
    audio.play().then(()=>{
      if(btn){ btn.classList.add('is-playing'); btn.setAttribute('aria-pressed','true'); }
    }).catch(()=>{ /* autoplay blocked; user can tap */ });
  }
  function startCountdown(){
    const c = window.CONFIG || {};
    const target = c.eventDateISO ? new Date(c.eventDateISO) : null;
    const note = $('countdownNote');
    if(!target || isNaN(target)){ if(note) note.textContent = 'Tanggal acara belum diatur.'; return; }
    const tick = () => {
      const now = new Date();
      let diff = target - now;
      if(diff <= 0){
        setText('countDays','00'); setText('countHours','00'); setText('countMinutes','00'); setText('countSeconds','00');
        if(note) note.textContent = 'Alhamdulillah, acara telah berlangsung.';
        clearInterval(state.countdownTimer);
        return;
      }
      const d = Math.floor(diff / 86400000); diff %= 86400000;
      const h = Math.floor(diff / 3600000); diff %= 3600000;
      const m = Math.floor(diff / 60000); diff %= 60000;
      const s = Math.floor(diff / 1000);
      setText('countDays', pad(d)); setText('countHours', pad(h)); setText('countMinutes', pad(m)); setText('countSeconds', pad(s));
      if(note) note.textContent = '';
    };
    tick();
    state.countdownTimer = setInterval(tick, 1000);
  }
  function pad(n){ return String(n).padStart(2,'0'); }

  function bindMapTabs(){
    const tabs = qa('.map-tab');
    if(!tabs.length) return;
    const frame = $('mapFrame');
    const c = window.CONFIG || {};
    const ev = c.events || {};
    const getEmbed = (key) => {
      if(key==='akad') return ev.akad?.mapsEmbed || '';
      if(key==='resepsi') return ev.resepsi?.mapsEmbed || '';
      return '';
    };
    const setMap = (key) => {
      tabs.forEach(t => t.classList.toggle('is-active', t.dataset.map===key));
      const src = getEmbed(key);
      if(frame){ frame.src = src || 'about:blank'; }
    };
    tabs.forEach(t => t.addEventListener('click', () => setMap(t.dataset.map)));
    // init default: akad if enabled else resepsi
    const def = (ev.akad?.enabled !== false && ev.akad?.mapsEmbed) ? 'akad' : 'resepsi';
    setMap(def);
  }

  function renderStory(){
    const wrap = $('storyList');
    const items = window.CONFIG?.story || [];
    if(!wrap) return;
    wrap.innerHTML = '';
    items.forEach(it => {
      const el = document.createElement('div');
      el.className = 'story-item reveal';
      el.innerHTML = `
        <span class="story-dot" aria-hidden="true"></span>
        <p class="story-year">${esc(it.year||'')}</p>
        <h3 class="story-title">${esc(it.title||'')}</h3>
        <p class="story-text">${esc(it.text||'')}</p>
      `;
      wrap.appendChild(el);
    });
  }

  function renderGallery(){
    const grid = $('galleryGrid');
    const items = window.CONFIG?.gallery || [];
    if(!grid) return;
    grid.innerHTML = '';
    items.forEach((it, i) => {
      const btn = document.createElement('button');
      btn.className = 'gallery-item reveal';
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Buka foto ' + (i+1));
      btn.innerHTML = `<img src="${escAttr(it.src||'')}" alt="${escAttr(it.caption||'Foto galeri')}" loading="lazy"><span class="gallery-cap">${esc(it.caption||'')}</span>`;
      btn.addEventListener('click', () => openLightbox(i));
      grid.appendChild(btn);
    });
  }

  function openLightbox(index){
    const items = window.CONFIG?.gallery || [];
    if(!items.length) return;
    state.galleryIndex = (index + items.length) % items.length;
    updateLightbox();
    $('lightbox').classList.add('is-open');
    $('lightbox').setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    const lb = $('lightbox');
    if(!lb) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden','true');
    if(!document.body.classList.contains('is-locked')) document.body.style.overflow = '';
  }
  function updateLightbox(){
    const items = window.CONFIG?.gallery || [];
    const it = items[state.galleryIndex];
    if(!it) return;
    const img = $('lightboxImage');
    img.src = it.src || '';
    img.alt = it.caption || 'Foto galeri';
    $('lightboxCaption').textContent = it.caption || '';
  }
  function bindLightbox(){
    $('lightboxClose')?.addEventListener('click', closeLightbox);
    $('lightboxPrev')?.addEventListener('click', () => { state.galleryIndex--; updateLightbox(); });
    $('lightboxNext')?.addEventListener('click', () => { state.galleryIndex++; updateLightbox(); });
    $('lightbox')?.addEventListener('click', (e) => { if(e.target.id === 'lightbox') closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      const open = $('lightbox')?.classList.contains('is-open');
      if(!open) return;
      if(e.key === 'Escape') closeLightbox();
      if(e.key === 'ArrowLeft'){ state.galleryIndex--; updateLightbox(); }
      if(e.key === 'ArrowRight'){ state.galleryIndex++; updateLightbox(); }
    });
  }

  function renderGift(){
    const g = window.CONFIG?.gift || {};
    const grid = $('giftGrid');
    if(!grid) return;
    if(g.enabled === false){ grid.closest('#hadiah').style.display='none'; return; }
    setText('giftNote', g.note || '');
    grid.innerHTML = '';
    (g.banks || []).forEach((b, idx) => {
      const card = document.createElement('div');
      card.className = 'gift-card';
      card.innerHTML = `
        <p class="gift-bank">${esc(b.bank||'')}</p>
        <p class="gift-number" id="rek-${idx}">${esc(b.number||'')}</p>
        <p class="gift-name">${esc(b.name||'')}</p>
        <button class="btn-outline btn-sm copy-btn" type="button" data-copy="${escAttr(b.number||'')}">Salin Nomor</button>
      `;
      grid.appendChild(card);
    });
    grid.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-copy]');
      if(!btn) return;
      const text = btn.getAttribute('data-copy') || '';
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Tersalin';
        btn.classList.add('copied');
        setTimeout(()=>{ btn.textContent='Salin Nomor'; btn.classList.remove('copied'); }, 1600);
      } catch(err){
        alert('Gagal menyalin. Nomor: ' + text);
      }
    });
    if(g.qris?.enabled && g.qris.image){
      const wrap = $('qrisWrap');
      const img = $('qrisImage');
      if(wrap && img){ img.src = g.qris.image; wrap.style.display='block'; }
    }
  }

  function initReveal(){
    const items = qa('.reveal');
    applyStagger();
    if(!('IntersectionObserver' in window)){ items.forEach(i=>i.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, {threshold: 0.12, rootMargin: '0px 0px -40px 0px'});
    const coverLocked = document.body.classList.contains('is-locked');
    items.forEach(i=>{
      if(coverLocked && i.closest('.hero')) return; // will be revealed on open
      io.observe(i);
    });
  }

  function applyStagger(){
    // stagger children inside common containers
    const groups = [
      '.couple-grid > .reveal',
      '.event-grid > .reveal',
      '.gallery-grid > .reveal',
      '.story-list > .reveal',
      '.gift-grid > .reveal',
      '.wishes-list > .reveal',
      '.countdown > .countdown-box'
    ];
    groups.forEach(sel => {
      qa(sel).forEach((el, i) => {
        if(!el.style.getPropertyValue('--d')) el.style.setProperty('--d', (i * 0.12) + 's');
      });
    });
  }

  function setFooterYear(){ setText('footerYear', String(new Date().getFullYear())); }

  // helpers
  function setText(id, val){ const el=$(id); if(el && val !== undefined && val !== null) el.textContent = val; }
  function setImg(id, src){ const el=$(id); if(el && src) el.src = src; }
  function setHref(id, href){ const el=$(id); if(!el) return; if(href){ el.href = href; el.style.display=''; } else { el.style.display='none'; } }
  function esc(s){ return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
  function escAttr(s){ return esc(s).replace(/"/g,'&quot;'); }

})();
