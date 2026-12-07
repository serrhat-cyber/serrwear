/* ---------- Build the page from config.js ---------- */
(function applySite() {
  const S = SITE, B = S.brand, C = S.colors, root = document.documentElement.style;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const $ = id => document.getElementById(id);

  // Colors
  const map = { brand:'--brand', accent:'--brand-accent', background:'--background', backgroundAlt:'--background-alt',
    text:'--text', textMuted:'--text-muted', tshirts:'--tshirts', jeans:'--jeans', jackets:'--jackets', accessories:'--accessories' };
  Object.keys(map).forEach(k => C[k] && root.setProperty(map[k], C[k]));

  // Title, description, favicon
  const fullName = (B.nameMain + B.nameAccent).replace(/\s+/g, ' ').trim();
  document.title = fullName + ' — ' + B.pageTitle;
  document.querySelector('meta[name="description"]').setAttribute('content', B.description);
  if (B.favicon) { const l = document.createElement('link'); l.rel = 'icon'; l.href = B.favicon; document.head.appendChild(l); }

  // Logo (header + footer)
  document.querySelectorAll('[data-logo]').forEach(el => {
    const img = B.logo ? `<img src="${esc(B.logo)}" alt="${esc(fullName)} logo" class="logo-img">` : '';
    const text = (!B.logo || B.showNameWithLogo) ? `<span class="logo-text">${esc(B.nameMain)}${B.nameAccent ? '<span>' + esc(B.nameAccent) + '</span>' : ''}</span>` : '';
    el.innerHTML = img + text;
  });
  $('footName').textContent = fullName;

  // Hero text
  $('heroEyebrow').textContent = S.hero.eyebrow;
  $('heroTitle').innerHTML = S.hero.title;
  $('heroSub').textContent = S.hero.subtitle;
  $('heroBtn').textContent = S.hero.button;
  $('heroTag').innerHTML = S.hero.tagline;

  // Products
  $('productGrid').innerHTML = S.products.map(p => `
    <article class="product" data-cat="${esc(p.cat)}">
      ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}">` : `<div class="image-box cat-${esc(p.cat)}"></div>`}
      <h3>${esc(p.name)}</h3><p class="price">${esc(p.price)}</p>
    </article>`).join('');

  // About, contact, footer links
  $('aboutTitle').textContent = S.about.title;
  $('aboutText').textContent = S.about.text;
  $('contactForm').action = 'https://formspree.io/f/' + S.contact.formspreeId;
  const links = [];
  if (S.contact.instagram) links.push(`<a href="${esc(S.contact.instagram)}" target="_blank" rel="noopener">Instagram</a>`);
  if (S.contact.tiktok)    links.push(`<a href="${esc(S.contact.tiktok)}" target="_blank" rel="noopener">TikTok</a>`);
  if (S.contact.email)     links.push(`<a href="mailto:${esc(S.contact.email)}">Email</a>`);
  $('footLinks').innerHTML = links.join(' · ');
})();

// Mobile menu
const nav = document.getElementById('nav');
document.getElementById('menuBtn').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Product filtering
const filterButtons = document.querySelectorAll('.filter');
const products = document.querySelectorAll('.product');

function applyFilter(type) {
  filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === type));
  products.forEach(p => p.classList.toggle('hidden', type !== 'all' && p.dataset.cat !== type));
}

filterButtons.forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.filter)));

// Category cards also filter products
document.querySelectorAll('.cat').forEach(c =>
  c.addEventListener('click', () => applyFilter(c.dataset.filter))
);

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

function jacketSVG(color) {
  const id = 'g' + Math.random().toString(36).slice(2, 7);
  return `
  <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jacket">
    <defs>
      <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".35"/>
        <stop offset=".5" stop-color="#fff" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".35"/>
      </linearGradient>
    </defs>
    <g fill="${color}">
      <path d="M115 105 Q70 130 52 250 Q48 300 62 318 Q86 328 108 314 L116 190 Z"/>
      <path d="M285 105 Q330 130 348 250 Q352 300 338 318 Q314 328 292 314 L284 190 Z"/>
      <path d="M115 100 Q200 70 285 100 L296 318 Q200 340 104 318 Z"/>
      <rect x="150" y="62" width="100" height="52" rx="26"/>
    </g>
    <g fill="url(#${id})">
      <path d="M115 105 Q70 130 52 250 Q48 300 62 318 Q86 328 108 314 L116 190 Z"/>
      <path d="M285 105 Q330 130 348 250 Q352 300 338 318 Q314 328 292 314 L284 190 Z"/>
      <path d="M115 100 Q200 70 285 100 L296 318 Q200 340 104 318 Z"/>
      <rect x="150" y="62" width="100" height="52" rx="26"/>
    </g>
    <g stroke="#000" stroke-opacity=".28" stroke-width="3" stroke-linecap="round" fill="none">
      <path d="M108 160 Q200 140 292 160"/><path d="M106 215 Q200 195 294 215"/>
      <path d="M104 270 Q200 250 296 270"/><path d="M104 318 Q200 340 296 318"/>
      <path d="M200 112 V330" stroke-opacity=".4"/>
      <path d="M62 200 Q85 195 110 205"/><path d="M56 255 Q80 250 108 260"/>
      <path d="M338 200 Q315 195 290 205"/><path d="M344 255 Q320 250 292 260"/>
    </g>
  </svg>`;
}
const visual = s => s.image ? `<img src="${s.image}" alt="${s.name}">` : jacketSVG(s.jacket);

const hero = document.getElementById('home');
const productEl = document.getElementById('heroProduct');
const nextImg = document.getElementById('heroNextImg');
const dotsEl = document.getElementById('dots');
const slides = SITE.slides;
let current = 0, timer;

slides.forEach((_, i) => {
  const d = document.createElement('button');
  d.className = 'dot'; d.setAttribute('aria-label', 'Color ' + (i + 1));
  d.addEventListener('click', () => { go(i); restart(); });
  dotsEl.appendChild(d);
});

function render(i) {
  const s = slides[i], n = slides[(i + 1) % slides.length];
  hero.style.setProperty('--bg1', s.bg1);
  hero.style.setProperty('--bg2', s.bg2);
  hero.style.setProperty('--fg', s.fg);
  hero.style.setProperty('--on', s.on);
  productEl.innerHTML = visual(s);
  nextImg.innerHTML = visual(n);
  document.getElementById('heroName').textContent = s.name;
  document.getElementById('heroPrice').textContent = s.price;
  document.getElementById('heroOld').textContent = s.old;
  dotsEl.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('active', k === i));
}

function go(i) {
  productEl.classList.add('swap');
  setTimeout(() => {
    current = (i + slides.length) % slides.length;
    render(current);
    productEl.classList.remove('swap');
  }, 450);
}

function restart() {
  clearInterval(timer);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    timer = setInterval(() => go(current + 1), SITE.slideSeconds * 1000);
}

document.getElementById('heroNext').addEventListener('click', () => { go(current + 1); restart(); });
document.querySelectorAll('.size').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('.size').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
}));

render(0);
restart();
