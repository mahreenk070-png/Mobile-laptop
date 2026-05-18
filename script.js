/* ===================================================
   NEXUS Tech Store — script.js
   =================================================== */

// ──────────────────────────────────────────────────
// PRODUCT DATA
// ──────────────────────────────────────────────────
const MOBILES = [
  {
    id: 'm1',
    name: 'Samsung Galaxy S25 Ultra',
    category: 'mobile',
    tag: 'flagship',
    price: 1299,
    original: 1499,
    badge: 'New',
    rating: 4.9,
    reviews: 2814,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80'
  },
  {
    id: 'm2',
    name: 'iPhone 16 Pro Max',
    category: 'mobile',
    tag: 'flagship',
    price: 1199,
    original: 1199,
    badge: 'Hot',
    rating: 4.8,
    reviews: 5421,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80'
  },
  {
    id: 'm3',
    name: 'Google Pixel 9 Pro',
    category: 'mobile',
    tag: 'flagship',
    price: 999,
    original: 1099,
    badge: 'Sale',
    rating: 4.7,
    reviews: 1203,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80'
  },
  {
    id: 'm4',
    name: 'OnePlus 12',
    category: 'mobile',
    tag: 'mid',
    price: 699,
    original: 799,
    badge: null,
    rating: 4.6,
    reviews: 988,
    image: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&q=80'
  },
  {
    id: 'm5',
    name: 'Xiaomi 14T Pro',
    category: 'mobile',
    tag: 'mid',
    price: 599,
    original: 699,
    badge: 'Sale',
    rating: 4.5,
    reviews: 643,
    image: 'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=600&q=80'
  },
  {
    id: 'm6',
    name: 'Motorola Edge 50',
    category: 'mobile',
    tag: 'budget',
    price: 349,
    original: 399,
    badge: null,
    rating: 4.3,
    reviews: 412,
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80'
  },
  {
    id: 'm7',
    name: 'Samsung Galaxy A55',
    category: 'mobile',
    tag: 'budget',
    price: 449,
    original: 499,
    badge: null,
    rating: 4.4,
    reviews: 729,
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&q=80'
  },
  {
    id: 'm8',
    name: 'Realme GT 6T',
    category: 'mobile',
    tag: 'mid',
    price: 529,
    original: 579,
    badge: 'New',
    rating: 4.4,
    reviews: 311,
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&q=80'
  }
];

const LAPTOPS = [
  {
    id: 'l1',
    name: 'MacBook Pro 16" M4',
    category: 'laptop',
    tag: 'workstation',
    price: 2499,
    original: 2699,
    badge: 'New',
    rating: 4.9,
    reviews: 3201,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80'
  },
  {
    id: 'l2',
    name: 'ASUS ROG Zephyrus G16',
    category: 'laptop',
    tag: 'gaming',
    price: 1899,
    original: 2199,
    badge: 'Sale',
    rating: 4.8,
    reviews: 1892,
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80'
  },
  {
    id: 'l3',
    name: 'Dell XPS 15 OLED',
    category: 'laptop',
    tag: 'ultrabook',
    price: 1799,
    original: 1999,
    badge: null,
    rating: 4.7,
    reviews: 1144,
    image: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=600&q=80'
  },
  {
    id: 'l4',
    name: 'Lenovo ThinkPad X1 Carbon',
    category: 'laptop',
    tag: 'ultrabook',
    price: 1599,
    original: 1799,
    badge: null,
    rating: 4.8,
    reviews: 2876,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80'
  },
  {
    id: 'l5',
    name: 'MSI Titan GT77 HX',
    category: 'laptop',
    tag: 'gaming',
    price: 2799,
    original: 3299,
    badge: 'Hot',
    rating: 4.7,
    reviews: 804,
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&q=80'
  },
  {
    id: 'l6',
    name: 'HP Spectre x360 14',
    category: 'laptop',
    tag: 'ultrabook',
    price: 1449,
    original: 1649,
    badge: 'Sale',
    rating: 4.6,
    reviews: 967,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&q=80'
  },
  {
    id: 'l7',
    name: 'Razer Blade 16 2025',
    category: 'laptop',
    tag: 'gaming',
    price: 2999,
    original: 3499,
    badge: 'New',
    rating: 4.9,
    reviews: 512,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80'
  },
  {
    id: 'l8',
    name: 'Surface Laptop Studio 2',
    category: 'laptop',
    tag: 'workstation',
    price: 2099,
    original: 2299,
    badge: null,
    rating: 4.6,
    reviews: 688,
    image: 'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=600&q=80'
  }
];

const FEATURED = [
  {
    id: 'f1',
    name: 'MacBook Pro 16" M4 Max',
    category: 'Laptop',
    tag: null,
    price: 3499,
    original: 3999,
    badge: 'Editor\'s Pick',
    rating: 5.0,
    reviews: 824,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=900&q=80',
    featured: true
  },
  {
    id: 'f2',
    name: 'iPhone 16 Pro Max',
    category: 'Mobile',
    tag: null,
    price: 1199,
    original: 1299,
    badge: 'Trending',
    rating: 4.9,
    reviews: 5421,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80',
    featured: false
  },
  {
    id: 'f3',
    name: 'Samsung Galaxy S25 Ultra',
    category: 'Mobile',
    tag: null,
    price: 1299,
    original: 1499,
    badge: 'Sale',
    rating: 4.8,
    reviews: 2814,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&q=80',
    featured: false
  }
];

// ──────────────────────────────────────────────────
// CART STATE
// ──────────────────────────────────────────────────
let cart = [];

function saveCart() {
  // Cart is session-only — clears on refresh
}

function addToCart(product) {
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name.split(' ').slice(0,3).join(' ')} added to cart`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = count;

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = `$${total.toLocaleString()}`;

  const footer = document.getElementById('cartFooter');
  if (footer) footer.style.display = cart.length ? 'block' : 'none';
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (!container) return;

  if (!cart.length) {
    container.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${(item.price * item.qty).toLocaleString()} ${item.qty > 1 ? `<small style="color:var(--text-muted);font-size:.7rem">x${item.qty}</small>` : ''}</div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">Remove</button>
      </div>
    </div>
  `).join('');
}

// ──────────────────────────────────────────────────
// RENDER HELPERS
// ──────────────────────────────────────────────────
function starsHtml(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let s = '';
  for (let i = 0; i < full; i++) s += '&#9733;';
  if (half) s += '&#9734;';
  return s;
}

function productCardHtml(p, isFeatured = false) {
  const badgeHtml = p.badge
    ? `<span class="product-badge ${p.badge === 'Sale' ? 'sale' : ''}">${p.badge}</span>`
    : '';
  const originalHtml = p.original > p.price
    ? `<span class="price-original">$${p.original.toLocaleString()}</span>`
    : '';

  return `
    <div class="product-card ${isFeatured ? 'featured' : ''} reveal" data-id="${p.id}" data-tag="${p.tag || ''}">
      <div class="product-card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        ${badgeHtml}
        <div class="product-actions">
          <button class="product-action-btn" title="Quick view" onclick="showToast('Quick view coming soon')">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <button class="product-action-btn" title="Wishlist" onclick="showToast('Added to wishlist')">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category || 'Device'}</p>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-rating">
          <span class="stars-small">${starsHtml(p.rating)}</span>
          <span class="rating-count">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-footer">
          <div class="product-price">
            ${originalHtml}
            <span class="price-current">$${p.price.toLocaleString()}</span>
          </div>
          <button class="add-to-cart" onclick="handleAddToCart('${p.id}')" title="Add to cart">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

function handleAddToCart(id) {
  const all = [...MOBILES, ...LAPTOPS, ...FEATURED];
  const product = all.find(p => p.id === id);
  if (product) addToCart(product);
}
window.handleAddToCart = handleAddToCart;

// ──────────────────────────────────────────────────
// RENDER SECTIONS
// ──────────────────────────────────────────────────
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  grid.innerHTML = FEATURED.map((p, i) => productCardHtml(p, i === 0)).join('');
}

function renderMobiles(filter = 'all') {
  const grid = document.getElementById('mobileGrid');
  if (!grid) return;
  const items = filter === 'all' ? MOBILES : MOBILES.filter(p => p.tag === filter);
  grid.innerHTML = items.map(p => productCardHtml(p)).join('');
  observeReveal();
}

function renderLaptops(filter = 'all') {
  const grid = document.getElementById('laptopGrid');
  if (!grid) return;
  const items = filter === 'all' ? LAPTOPS : LAPTOPS.filter(p => p.tag === filter);
  grid.innerHTML = items.map(p => productCardHtml(p)).join('');
  observeReveal();
}

// ──────────────────────────────────────────────────
// FILTER TABS
// ──────────────────────────────────────────────────
function initFilters(containerId, renderFn) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.addEventListener('click', e => {
    const btn = e.target.closest('.filter-tab');
    if (!btn) return;
    container.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderFn(btn.dataset.filter);
  });
}

// ──────────────────────────────────────────────────
// COUNTDOWN TIMER
// ──────────────────────────────────────────────────
function initCountdown() {
  // Target: 8 hours 34 minutes from page load
  const end = Date.now() + (8 * 3600 + 34 * 60) * 1000;

  function tick() {
    const diff = Math.max(0, end - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const fmt = n => String(n).padStart(2, '0');
    const hEl = document.getElementById('hours');
    const mEl = document.getElementById('minutes');
    const sEl = document.getElementById('seconds');
    if (hEl) hEl.textContent = fmt(h);
    if (mEl) mEl.textContent = fmt(m);
    if (sEl) sEl.textContent = fmt(s);
  }
  tick();
  setInterval(tick, 1000);
}

// ──────────────────────────────────────────────────
// TESTIMONIAL SLIDER
// ──────────────────────────────────────────────────
function initSlider() {
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('sliderDots');
  if (!track || !dotsContainer) return;

  const cards = track.querySelectorAll('.testimonial-card');
  let current = 0;
  let autoInterval;

  dotsContainer.innerHTML = Array.from(cards).map((_, i) =>
    `<button class="dot-btn ${i === 0 ? 'active' : ''}" data-idx="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join('');

  function goTo(idx) {
    current = (idx + cards.length) % cards.length;
    track.scrollTo({ left: current * track.offsetWidth, behavior: 'smooth' });
    dotsContainer.querySelectorAll('.dot-btn').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }

  document.getElementById('prevBtn')?.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  document.getElementById('nextBtn')?.addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  dotsContainer.addEventListener('click', e => {
    const btn = e.target.closest('.dot-btn');
    if (btn) { goTo(+btn.dataset.idx); resetAuto(); }
  });

  function resetAuto() {
    clearInterval(autoInterval);
    autoInterval = setInterval(() => goTo(current + 1), 5000);
  }
  resetAuto();
}

// ──────────────────────────────────────────────────
// NAVBAR SCROLL
// ──────────────────────────────────────────────────
function initNavScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ──────────────────────────────────────────────────
// HAMBURGER
// ──────────────────────────────────────────────────
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('mobile-open');
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('mobile-open');
    });
  });
}

// ──────────────────────────────────────────────────
// SEARCH
// ──────────────────────────────────────────────────
function initSearch() {
  const toggle = document.getElementById('searchToggle');
  const bar = document.getElementById('searchBar');
  const close = document.getElementById('searchClose');
  const input = document.getElementById('searchInput');
  if (!toggle || !bar) return;

  toggle.addEventListener('click', () => {
    bar.classList.toggle('open');
    if (bar.classList.contains('open')) input?.focus();
  });
  close?.addEventListener('click', () => bar.classList.remove('open'));

  input?.addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) return;
    const all = [...MOBILES, ...LAPTOPS];
    const results = all.filter(p => p.name.toLowerCase().includes(q));
    if (results.length) {
      const names = results.slice(0, 3).map(r => r.name).join(', ');
      // Just a hint — full search UI can be an extension
      console.log('Search results:', names);
    }
  });
}

// ──────────────────────────────────────────────────
// CART SIDEBAR
// ──────────────────────────────────────────────────
function initCartSidebar() {
  const cartBtn = document.getElementById('cartBtn');
  const closeCart = document.getElementById('closeCart');
  const overlay = document.getElementById('cartOverlay');
  const sidebar = document.getElementById('cartSidebar');

  function openCart() {
    sidebar?.classList.add('open');
    overlay?.classList.add('open');
    renderCartItems();
    document.body.style.overflow = 'hidden';
  }

  function closeCartFn() {
    sidebar?.classList.remove('open');
    overlay?.classList.remove('open');
    document.body.style.overflow = '';
  }

  cartBtn?.addEventListener('click', openCart);
  closeCart?.addEventListener('click', closeCartFn);
  overlay?.addEventListener('click', closeCartFn);
}

window.removeFromCart = removeFromCart;

// ──────────────────────────────────────────────────
// TOAST
// ──────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}
window.showToast = showToast;

// ──────────────────────────────────────────────────
// CONTACT FORM
// ──────────────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Message sent! We\'ll reply within 2 hours.');
    form.reset();
  });
}

// ──────────────────────────────────────────────────
// SCROLL REVEAL
// ──────────────────────────────────────────────────
function observeReveal() {
  const items = document.querySelectorAll('.reveal:not(.visible)');
  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  items.forEach(el => observer.observe(el));
}

// ──────────────────────────────────────────────────
// CUSTOM CURSOR
// ──────────────────────────────────────────────────
function initCursor() {
  // Only for pointer devices
  if (window.matchMedia('(hover: none)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'cursor';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);

  let mx = 0, my = 0;
  let rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, .product-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '56px';
      ring.style.height = '56px';
      ring.style.opacity = '0.8';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '36px';
      ring.style.height = '36px';
      ring.style.opacity = '0.5';
    });
  });
}

// ──────────────────────────────────────────────────
// SMOOTH ACTIVE NAV LINK
// ──────────────────────────────────────────────────
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => {
          l.style.color = '';
          if (l.getAttribute('href') === '#' + entry.target.id) {
            l.style.color = 'var(--text)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

// ──────────────────────────────────────────────────
// PARALLAX HERO
// ──────────────────────────────────────────────────
function initParallax() {
  const heroImg = document.querySelector('.hero-img');
  if (!heroImg) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroImg.style.transform = `translateY(${y * 0.3}px)`;
    }
  }, { passive: true });
}

// ──────────────────────────────────────────────────
// INIT
// ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  localStorage.removeItem('nexus_cart');
  renderFeatured();
  renderMobiles();
  renderLaptops();

  initFilters('mobileFilters', renderMobiles);
  initFilters('laptopFilters', renderLaptops);

  initNavScroll();
  initHamburger();
  initSearch();
  initCartSidebar();
  initSlider();
  initCountdown();
  initContactForm();
  initCursor();
  initActiveNav();
  initParallax();

  updateCartUI();

  // Initial reveal observation
  setTimeout(observeReveal, 100);
});