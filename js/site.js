(() => {
  'use strict';
  const $ = s => document.querySelector(s);

  // Opening: the cover film plays full screen, then dims to the introduction on scroll.
  const open = $('.open'), stage = $('.stage'), pitch = $('.pitch');
  const cover = $('#cover'), hold = $('#hold');
  const reach = $('.reach');
  const still = matchMedia('(prefers-reduced-motion:reduce)');
  const ramp = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));

  function paint() {
    const p = ramp(scrollY, 0, open.offsetHeight - innerHeight);
    const intro = ramp(p, .35, .65);
    stage.style.setProperty('--dim', intro * .84);
    stage.style.setProperty('--name', 1 - ramp(p, .2, .42));
    stage.style.setProperty('--pitch', intro);
    pitch.classList.toggle('on', intro > .05);
    hold.style.visibility = p < .42 ? '' : 'hidden';
    if (!still.matches) {
      const r = reach.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) reach.style.setProperty('--drift', (innerHeight - r.top) * .16 - 90);
    }
  }
  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; paint(); });
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  paint();

  // The film stays still for people who prefer reduced motion, until they press play,
  // and stops while it is off screen.
  let wanted = !still.matches, visible = true;
  const label = () => { hold.textContent = cover.paused ? 'Play film' : 'Pause film'; };
  const sync = () => {
    if (wanted && visible) cover.play().catch(label);
    else cover.pause();
  };
  cover.addEventListener('play', label);
  cover.addEventListener('pause', label);
  hold.addEventListener('click', () => { wanted = cover.paused; sync(); });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }).observe(open);
  hold.hidden = false;
  label();

  // Viewer: each pile has its own address (#work/street), so Back closes it and links can be shared.
  const viewer = $('#viewer'), reel = $('#reel');
  const piles = [...document.querySelectorAll('.pile')];
  let current = -1, openedHere = false;

  function show(i) {
    const pile = piles[i];
    current = i;
    $('#viewerTitle').textContent = pile.dataset.title;
    $('#viewerText').textContent = pile.querySelector('p').textContent;
    // The top print is last in the markup, so reverse to lead with it.
    reel.replaceChildren(...[...pile.querySelectorAll('img')].reverse().map(t => {
      const img = new Image(t.dataset.w, t.dataset.h);
      img.alt = t.alt;
      img.src = t.dataset.full;
      return img;
    }));
    if (!viewer.open) viewer.showModal();
    reel.scrollLeft = 0;
  }
  function route() {
    const i = piles.findIndex(p => p.hash === location.hash);
    if (i >= 0) show(i);
    else if (viewer.open) viewer.close();
  }
  piles.forEach(p => p.addEventListener('click', () => { openedHere = true; }));
  $('#next').addEventListener('click', () => {
    const i = (current + 1) % piles.length;
    history.replaceState(null, '', piles[i].hash);
    show(i);
  });
  $('#close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => {
    if (!location.hash.startsWith('#work/')) return;
    const pile = piles[current];
    if (openedHere) history.back();
    else history.replaceState(null, '', '#work');
    openedHere = false;
    pile.focus({ preventScroll: true });
  });
  // A normal mouse wheel moves the strip sideways.
  reel.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || reel.scrollWidth <= reel.clientWidth) return;
    e.preventDefault();
    reel.scrollLeft += e.deltaY;
  }, { passive: false });
  addEventListener('hashchange', route);
  route();
})();
