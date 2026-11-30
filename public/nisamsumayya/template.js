/* ============================================================
   Shared invitation-template engine
   Reads config from window.INVITE = { date, particles }
   ============================================================ */
(function () {
  const cfg = window.INVITE || {};

  /* ---------- Opening animation ---------- */
  function revealHero() { document.querySelectorAll('.hero .reveal').forEach((el) => el.classList.add('in')); }

  function buildOpener(o) {
    const wrap = document.createElement('div');
    wrap.className = 'opener';
    const mono = o.monogram || '';
    let stage = '';
    if (o.type === 'envelope') {
      stage = `<div class="env">
        <div class="env-body"><div class="env-letter"><span class="el-mono">${mono}</span></div></div>
        <div class="env-pocket"></div>
        <div class="env-flap"></div>
        <div class="env-seal">${o.seal || '✦'}</div>
      </div>`;
    } else if (o.type === 'box') {
      stage = `<div class="box">
        <div class="box-base"></div>
        <div class="box-content">${mono}</div>
        <div class="box-lid"></div>
      </div>`;
    } else if (o.type === 'doors') {
      wrap.classList.add('has-doors');
      stage = `<div class="doors"><div class="door l"><span class="door-ico">${o.seal || '❧'}</span></div><div class="door r"><span class="door-ico">${o.seal || '❧'}</span></div></div>`;
    } else if (o.type === 'curtain') {
      wrap.classList.add('has-doors');
      stage = `<div class="curtains"><div class="curtain-swag"></div><div class="curtain l"></div><div class="curtain r"></div></div>`;
    } else if (o.type === 'candle') {
      stage = `<div class="candle-glow"></div><div class="candle"><div class="candle-flame"></div><div class="candle-body"></div></div>`;
    } else if (o.type === 'bloom') {
      stage = `<div class="bloom">${bloomSVG(o.seal)}<span class="bloom-core">${mono}</span></div>`;
    }
    wrap.innerHTML = `<div class="opener-stage">
        ${o.type !== 'doors' && o.type !== 'bloom' && o.type !== 'curtain' ? `<p class="opener-mono">${mono}</p>` : ''}
        ${stage}
        <p class="opener-label">${o.label || "You're Invited"}</p>
        <p class="opener-hint">Tap to open</p>
      </div>`;
    document.body.appendChild(wrap);

    let done = false;
    function open() {
      if (done) return; done = true;
      wrap.classList.add('go');
      if (music && toggleMusicOn) toggleMusicOn();
      setTimeout(() => { wrap.classList.add('opened'); revealHero(); }, 1400);
      setTimeout(() => wrap.remove(), 2600);
    }
    wrap.addEventListener('click', open);
  }

  function bloomSVG(ico) {
    let petals = '';
    for (let i = 0; i < 12; i++) {
      petals += `<ellipse class="petal-g" cx="100" cy="55" rx="13" ry="34" fill="var(--c2)" opacity="0.85" transform="rotate(${i * 30} 100 100)"/>`;
    }
    return `<svg viewBox="0 0 200 200">
      <g class="ring-g">${petals}</g>
      <g class="petal-g">${[...Array(8)].map((_, i) => `<ellipse cx="100" cy="72" rx="9" ry="22" fill="var(--c3)" transform="rotate(${i * 45} 100 100)"/>`).join('')}</g>
      <circle cx="100" cy="100" r="20" fill="var(--c1)"/>
    </svg>`;
  }

  // music starter hook (set later)
  let toggleMusicOn = null;

  const oldLoader = document.getElementById('loader');
  function initOpener() {
    if (cfg.open) {
      if (oldLoader) oldLoader.remove();
      buildOpener(cfg.open);
    } else {
      setTimeout(() => { if (oldLoader) oldLoader.classList.add('hidden'); revealHero(); }, 1700);
    }
  }
  if (document.readyState === 'complete') initOpener();
  else window.addEventListener('load', initOpener);

  /* Scroll reveal */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  /* Countdown */
  const elD = document.getElementById('cd-days');
  if (elD && cfg.date) {
    const target = new Date(cfg.date).getTime();
    const elH = document.getElementById('cd-hours');
    const elM = document.getElementById('cd-mins');
    const elS = document.getElementById('cd-secs');
    const pad = (n) => String(n).padStart(2, '0');
    function tick() {
      let diff = Math.max(0, target - Date.now());
      const day = Math.floor(diff / 86400000); diff -= day * 86400000;
      const hr = Math.floor(diff / 3600000); diff -= hr * 3600000;
      const min = Math.floor(diff / 60000); diff -= min * 60000;
      const sec = Math.floor(diff / 1000);
      elD.textContent = pad(day); elH.textContent = pad(hr); elM.textContent = pad(min); elS.textContent = pad(sec);
    }
    tick(); setInterval(tick, 1000);
  }

  /* Music */
  const music = document.getElementById('bgMusic');
  const toggle = document.getElementById('musicToggle');
  if (music && toggle) {
    let playing = false;
    function setMusic(on) {
      playing = on;
      if (on) { music.volume = 0.45; music.play().catch(() => { playing = false; toggle.classList.add('paused'); }); toggle.classList.remove('paused'); }
      else { music.pause(); toggle.classList.add('paused'); }
    }
    toggle.addEventListener('click', () => setMusic(!playing));
    toggle.classList.add('paused');
    toggleMusicOn = () => { if (!playing) setMusic(true); };
    function firstInteract() { if (!playing) setMusic(true); window.removeEventListener('pointerdown', firstInteract); window.removeEventListener('keydown', firstInteract); }
    window.addEventListener('pointerdown', firstInteract);
    window.addEventListener('keydown', firstInteract);
  }

  /* Slideshow */
  (function () {
    const slidesEl = document.getElementById('slides');
    if (!slidesEl) return;
    const slides = slidesEl.children, total = slides.length;
    const dotsWrap = document.getElementById('slideDots');
    let idx = 0, timer;
    for (let i = 0; i < total; i++) {
      const d = document.createElement('button');
      d.setAttribute('aria-label', 'Photo ' + (i + 1));
      if (i === 0) d.classList.add('active');
      d.addEventListener('click', () => go(i, true));
      dotsWrap.appendChild(d);
    }
    const dots = dotsWrap.children;
    function go(n, manual) {
      idx = (n + total) % total;
      slidesEl.style.transform = `translateX(-${idx * 100}%)`;
      for (let i = 0; i < total; i++) dots[i].classList.toggle('active', i === idx);
      if (manual) restart();
    }
    const next = () => go(idx + 1), prev = () => go(idx - 1);
    function restart() { clearInterval(timer); timer = setInterval(next, 4500); }
    document.getElementById('slideNext').addEventListener('click', () => go(idx + 1, true));
    document.getElementById('slidePrev').addEventListener('click', () => go(idx - 1, true));
    let startX = null;
    slidesEl.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    slidesEl.addEventListener('touchend', (e) => { if (startX === null) return; const dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 40) (dx < 0 ? next : prev)(); startX = null; restart(); });
    restart();
  })();

  /* Particles */
  const layer = document.querySelector('.petals');
  if (layer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const p = cfg.particles || {};
    const palette = p.colors || ['#d24a73', '#1f8a9c', '#c9962f', '#2f9e7d', '#b4356b', '#f0cf86'];
    const grads = p.petalGrads || ['linear-gradient(135deg,#d24a73,#f0cf86)', 'linear-gradient(135deg,#1f8a9c,#7fd0d8)', 'linear-gradient(135deg,#c9962f,#f7e6b0)'];
    const stars = p.stars || ['✦', '✧', '✤', '✿'];
    const count = p.count || 28;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      const roll = Math.random();
      const color = palette[Math.floor(Math.random() * palette.length)];
      const size = 7 + Math.random() * 13;
      if (roll < 0.5) { el.className = 'petal p-petal'; el.style.width = size + 'px'; el.style.height = size + 'px'; el.style.background = grads[Math.floor(Math.random() * grads.length)]; }
      else if (roll < 0.8) { el.className = 'petal p-spark'; const s = 4 + Math.random() * 6; el.style.width = s + 'px'; el.style.height = s + 'px'; el.style.background = color; el.style.color = color; }
      else { el.className = 'petal p-star'; el.textContent = stars[Math.floor(Math.random() * stars.length)]; el.style.color = color; el.style.fontSize = (10 + Math.random() * 10) + 'px'; }
      el.style.left = Math.random() * 100 + 'vw';
      el.style.animationDuration = (8 + Math.random() * 11) + 's';
      el.style.animationDelay = (-Math.random() * 14) + 's';
      el.style.opacity = (0.35 + Math.random() * 0.45).toFixed(2);
      layer.appendChild(el);
    }
  }

  /* Hero parallax — desktop only, rAF-throttled so it does not fight scroll */
  const heroFrame = document.querySelector('.hero-frame');
  const canParallax = heroFrame
    && window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches;
  if (canParallax) {
    let px = 0, py = 0, ticking = false;
    window.addEventListener('pointermove', (e) => {
      px = (e.clientX / window.innerWidth - 0.5) * 8;
      py = (e.clientY / window.innerHeight - 0.5) * 8;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        heroFrame.style.transform = `translate3d(${px}px, ${py}px, 0)`;
        ticking = false;
      });
    }, { passive: true });
  }
})();
