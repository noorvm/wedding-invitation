/* ------------------------------------------------------------
   The entire runtime. No framework, no animation library.
   Everything else is CSS.

   `reduced` drops travel and continuous motion but keeps fades,
   hovers and the accordion — an OS-level "reduce animations"
   setting must not leave a dead page.
   ------------------------------------------------------------ */
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
root.classList.add('js');
if (reduced) root.classList.add('calm');

/* ---------- reveal on enter ---------- */
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  },
  { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
);
for (const el of document.querySelectorAll('[data-anim]')) {
  if (el.closest('[data-anim-now]')) continue; // hero plays on load, not on scroll
  io.observe(el);
}

/* Hero: play immediately, staggered by document order. */
requestAnimationFrame(() => {
  const now = document.querySelectorAll<HTMLElement>('[data-anim-now] [data-anim]');
  now.forEach((el, i) => setTimeout(() => el.classList.add('in'), reduced ? 0 : 90 * i));
});

/* ---------- counters ---------- */
for (const el of document.querySelectorAll<HTMLElement>('[data-count]')) {
  const end = Number(el.dataset.count);
  if (reduced) { el.textContent = String(end); continue; }
  const once = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return;
    once.disconnect();
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1400, 1);
      el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });
  once.observe(el);
}

/* ---------- nav ---------- */
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (nav && burger && menu) {
  let last = 0, ticking = false;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('solid', y > 40);
    nav.classList.toggle('gone', y > 480 && y > last && !root.classList.contains('menu-open'));
    last = y;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const close = () => {
    root.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
  };
  burger.addEventListener('click', () => {
    if (root.classList.contains('menu-open')) return close();
    root.classList.add('menu-open');
    burger.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setTimeout(close, 60)));
  matchMedia('(min-width: 900px)').addEventListener('change', (e) => e.matches && close());
  addEventListener('keydown', (e) => e.key === 'Escape' && close());
}

/* ---------- section marker in the side rail ---------- */
const rail = document.getElementById('rail');
if (rail) {
  const dots = [...rail.querySelectorAll<HTMLAnchorElement>('a')];
  const targets = dots.map((d) => document.querySelector<HTMLElement>(d.getAttribute('href')!)).filter(Boolean) as HTMLElement[];
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const i = targets.indexOf(e.target as HTMLElement);
      dots.forEach((d, j) => d.classList.toggle('on', j === i));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  targets.forEach((t) => spy.observe(t));
}

/* ---------- accordion: animate closing too ---------- */
for (const d of document.querySelectorAll<HTMLDetailsElement>('details[data-note]')) {
  const summary = d.querySelector('summary')!;
  summary.addEventListener('click', (e) => {
    if (!d.open || reduced) return;      // opening: CSS handles it
    e.preventDefault();                   // closing: hold `open` for the transition
    d.classList.add('closing');
    const done = () => { d.classList.remove('closing'); d.open = false; };
    d.addEventListener('transitionend', done, { once: true });
    setTimeout(done, 600);                // belt and braces
  });
  // one open at a time
  d.addEventListener('toggle', () => {
    if (!d.open) return;
    for (const o of document.querySelectorAll<HTMLDetailsElement>('details[data-note][open]')) {
      if (o !== d) o.open = false;
    }
  });
}


/* ---------- generic horizontal scroller: drag, wheel, arrows, keys ---------- */
function hscroll(rail: HTMLElement, prev?: HTMLElement | null, next?: HTMLElement | null, stepOf?: () => number, loop = false) {
  const step = stepOf ?? (() => rail.clientWidth * 0.8);

  const DRAG = 8;                               // px before a press is a drag, not a click
  let down = false, x0 = 0, l0 = 0, moved = 0;
  rail.addEventListener('pointerdown', (e) => {
    moved = 0;                                  // reset for touch too, or a stale drag blocks the next tap
    if (e.pointerType === 'touch') return;      // touch scrolls natively
    down = true; x0 = e.clientX; l0 = rail.scrollLeft;
  });
  rail.addEventListener('pointermove', (e) => {
    if (!down) return;
    const d = e.clientX - x0;
    moved = Math.max(moved, Math.abs(d));
    if (moved <= DRAG) return;
    /* Capture only once this is genuinely a drag. Capturing on pointerdown
       retargets the following click to the rail itself, so a card's link never
       sees it and tapping a design does nothing. */
    if (!rail.hasPointerCapture(e.pointerId)) {
      rail.setPointerCapture(e.pointerId);
      rail.classList.add('dragging');
    }
    rail.scrollLeft = l0 - d;
  });
  const up = (e: PointerEvent) => {
    down = false;
    rail.classList.remove('dragging');
    if (rail.hasPointerCapture(e.pointerId)) rail.releasePointerCapture(e.pointerId);
  };
  rail.addEventListener('pointerup', up);
  rail.addEventListener('pointercancel', up);
  rail.addEventListener('click', (e) => { if (moved > DRAG) { e.preventDefault(); moved = 0; } }, true);

  rail.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;   // sideways: the rail scrolls natively
    /* A rail that ends hands a vertical wheel back to the page once it reaches
       an edge. A looping one never reaches one, so taking the wheel at all
       would pin the page here for as long as the cursor is over the rail —
       scrolling down the home page simply stopped at the collection. */
    if (loop) return;
    const atStart = rail.scrollLeft <= 1;
    const atEnd = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 1;
    if ((e.deltaY < 0 && atStart) || (e.deltaY > 0 && atEnd)) return;
    e.preventDefault();
    rail.scrollLeft += e.deltaY;
  }, { passive: false });

  rail.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    rail.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * step() / 2, behavior: 'smooth' });
  });

  const edges = () => {
    if (loop) return;                       // a looping rail has no edges to reach
    if (prev) (prev as HTMLButtonElement).disabled = rail.scrollLeft <= 2;
    if (next) (next as HTMLButtonElement).disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2;
  };
  prev?.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
  next?.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
  rail.addEventListener('scroll', edges, { passive: true });
  addEventListener('resize', edges);
  edges();
  return edges;
}

/* ---------- the guestbook ---------- */
const gb = document.getElementById('gbRail');
if (gb) hscroll(gb, document.getElementById('gbPrev'), document.getElementById('gbNext'), () => gb.clientWidth * 0.85);

/* ---------- the card fan ---------- */
const railEl = document.getElementById('fanRail');
if (railEl) {
  const fan = document.querySelector<HTMLElement>('.fan')!;
  const original = [...railEl.querySelectorAll<HTMLElement>('.card')];

  /* Repeat the set until the rail is wide enough to wrap inside: the scroll
     position is kept one set in from either end, so stepping over that line
     jumps back by exactly one set — same cards under the cursor, no edge.
     Clones are duplicates of real content, so they stay out of the a11y tree
     and out of the tab order. */
  let setW = 0;
  let copies = 1;
  const setWidth = () => original.reduce((w, c) => w + c.offsetWidth, 0)
    + parseFloat(getComputedStyle(railEl).columnGap || '0') * original.length;
  setW = setWidth();
  copies = Math.max(3, Math.ceil(railEl.clientWidth / setW) + 3);
  for (let i = 1; i < copies; i++) {
    for (const c of original) {
      const clone = c.cloneNode(true) as HTMLElement;
      clone.setAttribute('aria-hidden', 'true');
      for (const a of clone.querySelectorAll('a')) a.tabIndex = -1;
      if (clone.tagName === 'A') clone.tabIndex = -1;
      railEl.append(clone);
    }
  }

  const cards = [...railEl.querySelectorAll<HTMLElement>('.card')];
  /* One card at a time below this, the whole fan above it. The two want
     different things from the rail, so most of what follows branches on it. */
  const oneCard = matchMedia('(max-width: 899px)');
  let angle = 20, depth = 170, lift = 34, raf = 0;

  const readArc = () => {
    const cs = getComputedStyle(fan);
    angle = parseFloat(cs.getPropertyValue('--arc-angle')) || angle;
    depth = parseFloat(cs.getPropertyValue('--arc-depth')) || depth;
    lift = parseFloat(cs.getPropertyValue('--arc-lift')) || lift;
  };

  /* Card centres in the rail's own coordinates. Reading them once per resize
     rather than per frame keeps shape() to two layout reads for the whole
     rail — measuring each card in the same loop that writes its transform
     forces a synchronous layout per card, which is what made the fan stutter
     while it scrolled. */
  let base: number[] = [];
  const placed = new Map<HTMLElement, number>();
  const measure = () => {
    base = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
    placed.clear();
  };
  measure();

  const shape = () => {
    raf = 0;
    /* No arc on a phone. Scroll snapping measures a card by its *transformed*
       border box, so an arc that is itself computed from scroll position moves
       the very snap points it is snapping to — the rail then lands ~150px off
       a card, and sometimes picks a different one. The fan is a wide-screen
       flourish; here the centred card would be flat anyway. */
    if (oneCard.matches) return;
    const mid = innerWidth / 2;
    const reach = mid * 1.05;
    /* Position comes from layout, never from getBoundingClientRect: the rect
       already has this transform baked into it, so feeding it back in would
       let the arc chase its own output and the cards jitter as they cross. */
    const origin = railEl.getBoundingClientRect().left - railEl.offsetLeft - railEl.scrollLeft;
    for (let i = 0; i < cards.length; i++) {
      const n = Math.max(-1.35, Math.min(1.35, (origin + base[i] - mid) / reach));
      const c = cards[i];
      if (placed.get(c) === n) continue;   // off past the clamp, or simply not moved
      placed.set(c, n);
      const a = Math.min(Math.abs(n), 1);
      /* z runs 0 at the centre to +depth at the edges, and must never go
         negative — the perspective in Fan.astro is set against this range. */
      c.style.transform =
        `translate3d(0,${(-(a * a) * lift).toFixed(1)}px,${(a * depth).toFixed(1)}px)` +
        `rotateY(${(n * angle).toFixed(2)}deg)rotateZ(${(n * 1.2).toFixed(2)}deg)`;
    }
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(shape); };

  readArc();
  if (!reduced) {
    /* Only the rail's own scroll moves a card sideways. Listening to the page
       scroll too meant re-shaping all thirty cards on every frame of every
       vertical scroll, for a result that never differed. */
    railEl.addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', () => { readArc(); setW = setWidth(); measure(); queue(); });
    oneCard.addEventListener('change', () => {
      if (oneCard.matches) for (const c of cards) c.style.transform = '';
      placed.clear();
      queue();
    });
    queue();
  }

  const centre = (i: number) => {
    const c = cards[Math.max(0, Math.min(cards.length - 1, i))];
    if (c) railEl.scrollLeft = c.offsetLeft - railEl.clientWidth / 2 + c.offsetWidth / 2;
  };

  /* Keep the scroll position one set in from either end. Crossing that line
     jumps by exactly one set width, which lands on an identical card — the
     rail reads as endless in both directions. */
  const wrap = () => {
    if (setW <= 0) return;
    const max = railEl.scrollWidth - railEl.clientWidth;
    if (railEl.scrollLeft < setW) railEl.scrollLeft += setW;
    else if (railEl.scrollLeft > max - setW) railEl.scrollLeft -= setW;
  };
  railEl.addEventListener('scroll', wrap, { passive: true });

  // Start on the first real card, one set in so there is material either side.
  requestAnimationFrame(() => { centre(0); railEl.scrollLeft += setW; queue(); });

  const step = () => (cards[0]?.offsetWidth ?? 220) * 2;
  hscroll(railEl, document.getElementById('fanPrev'), document.getElementById('fanNext'), step, true);

  /* The collection shows itself without being touched. On a phone only one card
     is meant to be in view, so it steps from snap point to snap point and lets
     them do the framing. On a wider screen several cards are in view at once and
     a slow continuous drift reads better. Either way it yields the moment anyone
     takes over — pointer, focus or wheel — and stays off entirely under reduced
     motion, where a permanent animation is exactly what the setting asks us not
     to run. */
  if (!reduced) {
    const SPEED = 14;                       // px per second, wide screens
    const EVERY = 3600;                     // ms between card steps, phones
    let last = 0, idle = 0, drift = 0, onScreen = true;
    let next = performance.now() + EVERY;
    const hold = (ms = 2600) => {
      const until = performance.now() + ms;
      idle = until;
      next = Math.max(next, until);         // a step must not land the instant a hand lifts
    };
    // No reason to run the arc while the collection is nowhere near the screen.
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }, { rootMargin: '20% 0px' }).observe(fan);

    /* Step to the card after whichever one is nearest the middle, by its own
       snap position, so the rail always comes to rest exactly on a card rather
       than wherever a fixed pixel step happened to leave it. */
    const advance = () => {
      const mid = railEl.scrollLeft + railEl.clientWidth / 2;
      let i = 0, best = Infinity;
      for (let k = 0; k < base.length; k++) {
        const d = Math.abs(base[k] - mid);
        if (d < best) { best = d; i = k; }
      }
      const c = cards[Math.min(i + 1, cards.length - 1)];
      if (c) railEl.scrollTo({ left: c.offsetLeft - railEl.clientWidth / 2 + c.offsetWidth / 2, behavior: 'smooth' });
    };

    const tick = (t: number) => {
      const dt = last ? Math.min(t - last, 64) : 0;
      last = t;
      const moving = onScreen && t > idle && !document.hidden;
      if (oneCard.matches) {
        railEl.classList.remove('drifting');   // mandatory snapping does the framing here
        if (moving && t > next) { advance(); next = t + EVERY; }
      } else {
        // Snap points would drag the drift back onto the nearest card, so they
        // only apply while a person is the one scrolling.
        railEl.classList.toggle('drifting', moving);
        if (moving) {
          drift += (SPEED * dt) / 1000;
          const whole = Math.trunc(drift);
          if (whole) { drift -= whole; railEl.scrollLeft += whole; }
        }
        next = t + EVERY;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    oneCard.addEventListener('change', () => { drift = 0; railEl.classList.remove('drifting'); hold(1200); });

    for (const ev of ['pointerdown', 'pointermove', 'wheel', 'touchstart', 'keydown'] as const) {
      railEl.addEventListener(ev, () => hold(), { passive: true });
    }
    railEl.addEventListener('focusin', () => hold(6000));
    railEl.addEventListener('pointerleave', () => hold(600));
    for (const b of ['fanPrev', 'fanNext']) document.getElementById(b)?.addEventListener('click', () => hold(5000));
  }
}

/* ---------- "More designs": birthdays, company events and other traditions ---------- */
const moreBtn = document.getElementById('moreBtn');
const morePanel = document.getElementById('morePanel');
if (moreBtn && morePanel) {
  moreBtn.addEventListener('click', () => {
    const open = moreBtn.getAttribute('aria-expanded') !== 'true';
    moreBtn.setAttribute('aria-expanded', String(open));
    morePanel.hidden = !open;
    if (open) morePanel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
  });
}

/* ---------- the seal on the cover: a shower of petals, then the collection ---------- */
const seal = document.getElementById('seal');
if (seal) {
  seal.addEventListener('click', () => {
    const go = () => document.getElementById('collection')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    if (reduced) return go();
    const r = seal.getBoundingClientRect();
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('i');
      p.className = 'burst';
      const a = (i / 22) * Math.PI * 2 + Math.random() * .3;
      const d = 70 + Math.random() * 110;
      p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--x:${(Math.cos(a) * d).toFixed(0)}px;--y:${(Math.sin(a) * d).toFixed(0)}px;--r:${(Math.random() * 540 - 270).toFixed(0)}deg`;
      document.body.append(p);
      p.addEventListener('animationend', () => p.remove(), { once: true });
    }
    setTimeout(go, 520);
  });
}

/* ---------- magnetic buttons (fine pointers only) ---------- */
if (fine && !reduced) {
  for (const el of document.querySelectorAll<HTMLElement>('[data-magnet]')) {
    let f = 0;
    el.addEventListener('pointermove', (e) => {
      if (f) return;
      f = requestAnimationFrame(() => {
        f = 0;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.22;
        const y = (e.clientY - r.top - r.height / 2) * 0.32;
        el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      });
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  }
}

/* ---------- "live by" date: reinforces the 24-hour promise ---------- */
const by = document.getElementById('liveBy');
if (by) {
  const d = new Date(Date.now() + 864e5);
  by.textContent = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
}
const yr = document.getElementById('year');
if (yr) yr.textContent = String(new Date().getFullYear());

/* ---------- smooth anchors ---------- */
addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  const id = a?.getAttribute('href');
  if (!a || !id || id.length < 2) return;
  const t = document.querySelector<HTMLElement>(id);
  if (!t) return;
  e.preventDefault();
  t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', id);
});

export {};

/* ---------- occasion filter (/templates/): chips show and hide cards ---------- */
for (const group of document.querySelectorAll<HTMLElement>('[data-filter]')) {
  const scope = document.getElementById(group.dataset.filter!);
  if (!scope) continue;
  const chips = [...group.parentElement!.querySelectorAll<HTMLButtonElement>('.chip')];
  const cards = [...scope.querySelectorAll<HTMLElement>('[data-occasion]')];
  const count = group.parentElement!.querySelector<HTMLElement>('[data-n]');
  /* "all" is the Indian collection; "more" is everything behind the More
     chip, which also unfolds the finer chips for those occasions. */
  const extra = group.parentElement!.querySelector<HTMLElement>('[data-more-chips]');
  const apply = (id: string) => {
    let n = 0;
    for (const c of cards) {
      const more = c.dataset.more !== undefined;
      const on = id === 'all' ? !more : id === 'more' ? more : c.dataset.occasion === id;
      c.hidden = !on; if (on) n++;
    }
    const inMore = id === 'more' || chips.some((b) => b.value === id && b.dataset.more !== undefined);
    for (const b of chips) b.setAttribute('aria-pressed', String(b.value === id || (b.value === 'more' && inMore)));
    if (extra) extra.hidden = !inMore;
    if (count) count.textContent = n === 1 ? '1 design' : `${n} designs`;
  };
  for (const b of chips) b.addEventListener('click', () => apply(b.value));
  // A link such as /templates/#company opens the collection already filtered.
  const want = location.hash.slice(1);
  apply(chips.some((b) => b.value === want) ? want : 'all');
}

/* ---------- reels (/videos/): a poster until tapped, so the page costs nothing to open ---------- */
for (const b of document.querySelectorAll<HTMLButtonElement>('[data-reel]')) {
  b.addEventListener('click', () => {
    for (const v of document.querySelectorAll<HTMLVideoElement>('video[data-playing]')) v.pause();
    const v = document.createElement('video');
    v.src = b.dataset.reel!; v.poster = b.dataset.poster ?? '';
    v.controls = true; v.loop = true; v.playsInline = true; v.autoplay = true; v.preload = 'auto';
    v.setAttribute('aria-label', b.getAttribute('aria-label') ?? 'Invitation video');
    v.dataset.playing = '';
    b.replaceWith(v);
    v.play().catch(() => {});
    v.focus();
  });
}
