import '@google/model-viewer';

// Loader
(function () {
  const c = document.getElementById('count');
  const loader = document.getElementById('loader');
  let n = 0;
  const t = setInterval(() => {
    n += Math.ceil(Math.random() * 9);
    if (n >= 100) {
      n = 100;
      clearInterval(t);
      setTimeout(() => loader.classList.add('done'), 250);
    }
    c.textContent = String(n).padStart(3, '0');
  }, 30);
  setTimeout(() => { clearInterval(t); loader.classList.add('done'); }, 2600);
})();

// Menu
(function () {
  const btn = document.getElementById('menuBtn');
  const menu = document.getElementById('menu');
  const set = (open) => {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Cerrar' : 'Menú';
  };
  btn.addEventListener('click', () => set(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
})();

// Booklet: page scroller
(function () {
  const t = document.getElementById('track');
  if (!t) return;
  const n = t.children.length;
  const c = document.getElementById('bCount');
  const step = () => t.clientWidth;
  const idx = () => Math.round(t.scrollLeft / step());
  const upd = () => { c.textContent = (idx() + 1) + ' / ' + n; };
  const go = (i) => t.scrollTo({ left: Math.max(0, Math.min(i, n - 1)) * step(), behavior: 'smooth' });
  document.getElementById('bPrev').addEventListener('click', () => go(idx() - 1));
  document.getElementById('bNext').addEventListener('click', () => go(idx() + 1));
  t.addEventListener('scroll', upd, { passive: true });
  upd();
  document.getElementById('booklet').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(idx() + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx() - 1); }
  });
})();

// Magazine cover in Books & Editorial opens the full booklet
(function () {
  const box = document.getElementById('booklet');
  const track = document.getElementById('track');
  const grid = document.querySelector('#books .grid');
  if (!box || !track || !grid) return;

  const art = document.createElement('article');
  art.className = 'item';
  art.innerHTML = '<div class="media"><img src="/assets/pg-01.jpg" alt="Ellatopia, portada"></div><h3>Ellatopia</h3>';
  grid.appendChild(art);
  const cover = art.querySelector('.media');

  const x = document.createElement('button');
  x.className = 'close';
  x.type = 'button';
  x.textContent = 'Cerrar revista';
  box.appendChild(x);

  const open = (on) => {
    box.classList.toggle('open', on);
    document.body.style.overflow = on ? 'hidden' : '';
    if (on) {
      box.focus();
      requestAnimationFrame(() => track.dispatchEvent(new Event('scroll')));
    }
  };
  cover.addEventListener('click', () => open(true));
  x.addEventListener('click', () => open(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
})();

// Textile Design photos
(function () {
  const grid = document.querySelector('#textile .grid');
  if (!grid) return;
  [
    ['/assets/textil01.jpg', 'Tejido, pieza doblada'],
    ['/assets/textil02.jpg', 'Tejido, sobre modelo'],
  ].forEach(([src, alt]) => {
    const art = document.createElement('article');
    art.className = 'item';
    art.innerHTML = '<div class="media"><img src="' + src + '" alt="' + alt + '"></div><h3>Floral Wedding: Tejido Plano de 8 Marcos. </h3>';
    grid.appendChild(art);
  });
})();

// Photography: two more photos
(function () {
  const grid = document.querySelector('#photo .grid');
  if (!grid) return;
  [
    ['/assets/gallery1.jpg', 'Fotografía, retrato en exterior'],
    ['/assets/gallery2.jpg', 'Fotografía, retrato en el atardecer'],
  ].forEach(([src, alt]) => {
    const art = document.createElement('article');
    art.className = 'item';
    art.innerHTML = '<div class="media"><img src="' + src + '" alt="' + alt + '"></div>';
    grid.appendChild(art);
  });
})();
