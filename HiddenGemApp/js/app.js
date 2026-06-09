/* ============================================================
   HIDDEN GEM COLLECTIONS — Application Engine
   Vanilla JS SPA · hash router · persisted state
   ============================================================ */
(function () {
  "use strict";
  const { CATEGORIES, PRODUCTS, ORDERS, JOBS, INVENTORY, INSIGHTS, IMG, SUPPORT } = window.HG_DATA;

  /* ---------------- Utilities ---------------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const money = n => 'KES ' + Number(n).toLocaleString('en-KE');
  const byId = id => PRODUCTS.find(p => p.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
  const stars = r => {
    let h = '';
    for (let i = 1; i <= 5; i++) h += `<span class="material-symbols-outlined text-[15px] text-tertiary" style="font-variation-settings:'FILL' ${i <= Math.round(r) ? 1 : 0}">star</span>`;
    return h;
  };
  const img = (src, alt, cls = '') =>
    `<img src="${src}" alt="${esc(alt)}" class="lazy-img ${cls}" onload="this.classList.add('loaded')" onerror="this.classList.add('loaded');this.style.opacity=1"/>`;

  /* ---------------- Persisted State ---------------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('hg_' + k)) ?? d; } catch { return d; } },
    set(k, v) { localStorage.setItem('hg_' + k, JSON.stringify(v)); }
  };
  const state = {
    role: store.get('role', 'customer'),
    theme: store.get('theme', 'dark'),
    cart: store.get('cart', []),
    wishlist: store.get('wishlist', []),
    orders: store.get('orders', []),    // user-placed orders (prepended to demo ORDERS)
    inventory: store.get('inventory', null) || INVENTORY.map(x => ({ ...x }))
  };
  const persist = () => { store.set('role', state.role); store.set('cart', state.cart); store.set('wishlist', state.wishlist); store.set('orders', state.orders); store.set('inventory', state.inventory); };

  /* ---------------- Toasts ---------------- */
  function toast(msg, type = 'success', icon) {
    const ic = icon || ({ success: 'check_circle', info: 'info', warn: 'warning', error: 'error' }[type]);
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.innerHTML = `<span class="material-symbols-outlined" style="font-size:20px">${ic}</span><span>${esc(msg)}</span>`;
    $('#toast-wrap').appendChild(el);
    setTimeout(() => { el.classList.add('leaving'); setTimeout(() => el.remove(), 300); }, 2600);
  }

  /* ---------------- Cart helpers ---------------- */
  const cartCount = () => state.cart.reduce((s, i) => s + i.qty, 0);
  const cartSubtotal = () => state.cart.reduce((s, i) => { const p = byId(i.id); return s + (p ? p.price * i.qty : 0); }, 0);
  function addToCart(id, size, color, qty = 1) {
    const p = byId(id); if (!p) return;
    size = size || p.sizes[0]; color = color || p.colors[0].name;
    const key = state.cart.find(i => i.id === id && i.size === size && i.color === color);
    if (key) key.qty += qty; else state.cart.push({ id, size, color, qty });
    persist(); syncBadges();
    toast(`${p.name} added to bag`);
  }
  function removeFromCart(idx) { state.cart.splice(idx, 1); persist(); syncBadges(); }
  function setQty(idx, q) { if (q < 1) return removeFromCart(idx); state.cart[idx].qty = q; persist(); syncBadges(); }

  function toggleWish(id) {
    const i = state.wishlist.indexOf(id);
    if (i > -1) { state.wishlist.splice(i, 1); toast('Removed from saved', 'info', 'favorite'); }
    else { state.wishlist.push(id); toast('Saved to wishlist', 'success', 'favorite'); }
    persist(); syncBadges();
    $$('.wish-toggle[data-id="' + id + '"]').forEach(b => paintWish(b, id));
  }
  const paintWish = (b, id) => {
    const on = state.wishlist.includes(id);
    const ic = b.querySelector('.material-symbols-outlined');
    if (ic) { ic.textContent = 'favorite'; ic.style.fontVariationSettings = `'FILL' ${on ? 1 : 0}`; ic.classList.toggle('text-error', on); }
  };

  function syncBadges() {
    const cb = $('#cart-badge'), wb = $('#wishlist-badge');
    const c = cartCount(), w = state.wishlist.length;
    cb.textContent = c; cb.classList.toggle('hide', c === 0);
    wb.textContent = w; wb.classList.toggle('hide', w === 0);
    const navCart = $('#bottom-nav [data-badge="cart"] .cart-badge');
    if (navCart) { navCart.textContent = c; navCart.classList.toggle('hide', c === 0); }
  }

  /* ---------------- Roles & Nav config ---------------- */
  const ROLES = [
    { id: 'customer',  label: 'Customer View',  icon: 'person',                 home: 'home' },
    { id: 'rider',     label: 'Rider View',     icon: 'local_shipping',         home: 'jobs' },
    { id: 'attendant', label: 'Attendant View', icon: 'inventory_2',            home: 'inventory' },
    { id: 'manager',   label: 'Manager View',   icon: 'admin_panel_settings',   home: 'insights' }
  ];
  const NAV = {
    customer: [
      { route: 'home', label: 'Home', icon: 'home' },
      { route: 'shop', label: 'Shop', icon: 'storefront' },
      { route: 'cart', label: 'Cart', icon: 'shopping_bag', badge: 'cart' },
      { route: 'orders', label: 'Orders', icon: 'receipt_long' },
      { route: 'wishlist', label: 'Saved', icon: 'favorite' }
    ],
    rider: [
      { route: 'jobs', label: 'Jobs', icon: 'local_shipping' },
      { route: 'earnings', label: 'Earnings', icon: 'account_balance_wallet' },
      { route: 'account', label: 'Account', icon: 'person' }
    ],
    attendant: [
      { route: 'inventory', label: 'Inventory', icon: 'inventory_2' },
      { route: 'add-product', label: 'Add Item', icon: 'add_box' },
      { route: 'account', label: 'Account', icon: 'person' }
    ],
    manager: [
      { route: 'insights', label: 'Insights', icon: 'insights' },
      { route: 'fleet', label: 'Fleet', icon: 'map' },
      { route: 'account', label: 'Account', icon: 'person' }
    ]
  };

  /* ---------------- Shell rendering ---------------- */
  function renderRoleNav() {
    $('#role-nav').innerHTML = ROLES.map(r => `
      <button data-role="${r.id}" class="role-btn flex items-center gap-4 px-4 py-3 rounded-full transition-all ${state.role === r.id ? 'bg-primary text-white' : 'text-on-surface-variant hover:bg-surface-variant'}">
        <span class="material-symbols-outlined">${r.icon}</span><span>${r.label}</span>
      </button>`).join('');
    $$('#role-nav .role-btn').forEach(b => b.onclick = () => switchRole(b.dataset.role));

    const cur = ROLES.find(r => r.id === state.role);
    $('#drawer-role-icon').textContent = cur.icon;
    $('#drawer-role-label').textContent = cur.label;

    // quick links = current role's nav + always-on Help & Support
    const links = [...NAV[state.role], { route: 'support', label: 'Help & Support', icon: 'support_agent' }];
    $('#quick-links').innerHTML = links.map(n => `
      <button data-link="${n.route}" class="flex items-center gap-4 px-4 py-3 rounded-full text-on-surface-variant hover:bg-surface-variant transition-all">
        <span class="material-symbols-outlined">${n.icon}</span><span>${n.label}</span>
      </button>`).join('');
  }

  function renderBottomNav() {
    const items = NAV[state.role];
    $('#bottom-nav').innerHTML = items.map(n => `
      <button data-link="${n.route}" ${n.badge ? `data-badge="${n.badge}"` : ''} class="nav-item relative flex flex-col items-center justify-center gap-1 px-3 py-1 rounded-2xl text-on-surface-variant">
        <span class="material-symbols-outlined">${n.icon}</span>
        <span class="text-label-md">${n.label}</span>
        ${n.badge ? '<span class="cart-badge hide" style="top:-2px;right:6px">0</span>' : ''}
      </button>`).join('');
    // desktop tabs
    $('#desktop-nav').innerHTML = items.map(n => `
      <button data-link="${n.route}" class="desk-tab px-4 py-2 rounded-full text-label-lg text-on-surface-variant hover:bg-surface-variant/50 transition-colors flex items-center gap-2">
        <span class="material-symbols-outlined text-[20px]">${n.icon}</span>${n.label}
      </button>`).join('');
  }

  function highlightNav(route) {
    const base = route.split('/')[0];
    const map = { product: 'shop', checkout: 'cart', job: 'jobs' };
    const active = map[base] || base;
    $$('#bottom-nav .nav-item').forEach(b => {
      const on = b.dataset.link === active;
      b.classList.toggle('text-primary', on);
      b.classList.toggle('bg-primary/10', on);
      b.classList.toggle('text-on-surface-variant', !on);
    });
    $$('#desktop-nav .desk-tab').forEach(b => {
      const on = b.dataset.link === active;
      b.classList.toggle('bg-primary', on); b.classList.toggle('text-white', on);
      b.classList.toggle('text-on-surface-variant', !on);
    });
  }

  function switchRole(id) {
    state.role = id; persist();
    renderRoleNav(); renderBottomNav();
    document.body.classList.toggle('role-customer', id === 'customer');
    $$('.customer-only').forEach(e => e.classList.toggle('hide', id !== 'customer'));
    closeDrawer();
    const home = ROLES.find(r => r.id === id).home;
    location.hash = '#/' + home;
    toast(ROLES.find(r => r.id === id).label + ' active', 'info', ROLES.find(r => r.id === id).icon);
  }

  /* ---------------- Drawer ---------------- */
  function openDrawer() {
    $('#drawer-overlay').classList.remove('hidden');
    document.body.classList.add('lock');
    requestAnimationFrame(() => { $('#drawer-overlay').classList.remove('opacity-0'); $('#nav-drawer').classList.remove('-translate-x-full'); });
  }
  function closeDrawer() {
    $('#drawer-overlay').classList.add('opacity-0'); $('#nav-drawer').classList.add('-translate-x-full');
    document.body.classList.remove('lock');
    setTimeout(() => $('#drawer-overlay').classList.add('hidden'), 300);
  }

  /* ---------------- Search ---------------- */
  function openSearch() {
    const o = $('#search-overlay'); o.classList.remove('hidden'); o.classList.add('flex');
    document.body.classList.add('lock');
    $('#search-suggestions').innerHTML = ['Dresses', 'Heels', 'Silk', 'Bags', 'Gold', 'Under 5000']
      .map(t => `<button class="sugg px-4 py-1.5 rounded-full bg-surface-container-high text-on-surface text-label-md hover:bg-primary hover:text-white transition-colors">${t}</button>`).join('');
    $$('#search-suggestions .sugg').forEach(b => b.onclick = () => { $('#search-input').value = b.textContent; runSearch(); });
    runSearch();
    setTimeout(() => $('#search-input').focus(), 50);
  }
  function closeSearch() { const o = $('#search-overlay'); o.classList.add('hidden'); o.classList.remove('flex'); document.body.classList.remove('lock'); }
  function runSearch() {
    const q = $('#search-input').value.trim().toLowerCase();
    let res = PRODUCTS;
    if (q) {
      const max = q.match(/under\s*(\d+)/);
      if (max) res = res.filter(p => p.price <= +max[1]);
      else res = res.filter(p => (p.name + ' ' + p.category + ' ' + p.tags.join(' ') + ' ' + p.desc).toLowerCase().includes(q));
    }
    $('#search-results').innerHTML = res.length ? res.map(productCard).join('')
      : `<div class="col-span-full empty-state"><span class="material-symbols-outlined text-5xl text-on-surface-variant mb-3">search_off</span><p class="text-on-surface-variant">No gems match “${esc(q)}”.</p></div>`;
    wireProductCards($('#search-results'));
  }

  /* ---------------- Theme ---------------- */
  function applyTheme() {
    const dark = state.theme === 'dark';
    document.documentElement.classList.toggle('dark', dark);
    $('#theme-icon').textContent = dark ? 'light_mode' : 'dark_mode';
    $('meta[name=theme-color]').setAttribute('content', dark ? '#0b1326' : '#f6f8fb');
  }
  function toggleTheme() { state.theme = state.theme === 'dark' ? 'light' : 'dark'; persist(); applyTheme(); }

  /* ============================================================
     SHARED COMPONENTS
     ============================================================ */
  function productCard(p) {
    const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
    const badgeColor = { 'Flash Sale': 'bg-error text-white', 'Sale': 'bg-error text-white', 'New': 'bg-tertiary text-on-tertiary', 'New Arrival': 'bg-tertiary text-on-tertiary', 'Exclusive': 'bg-tertiary text-on-tertiary', 'Low Stock': 'bg-error text-white' }[p.badge] || 'bg-tertiary text-on-tertiary';
    return `
    <div class="product-card group bg-surface-container border border-outline-variant/30 rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-xl cursor-pointer" data-product="${p.id}">
      <div class="relative aspect-[4/5] overflow-hidden bg-surface-container-high">
        ${img(p.image, p.name, 'w-full h-full object-cover transition-transform duration-500 group-hover:scale-105')}
        ${p.badge ? `<span class="absolute top-3 left-3 ${badgeColor} text-label-md px-3 py-1 rounded-full font-medium shadow">${p.badge}</span>` : ''}
        <button class="wish-toggle absolute top-3 right-3 w-9 h-9 rounded-full bg-black/40 backdrop-blur flex items-center justify-center btn-press" data-id="${p.id}" aria-label="Save">
          <span class="material-symbols-outlined text-white text-[20px]" style="font-variation-settings:'FILL' ${state.wishlist.includes(p.id) ? 1 : 0}">favorite</span>
        </button>
      </div>
      <div class="p-4">
        <div class="flex items-center gap-1 mb-1">${stars(p.rating)}<span class="text-label-md text-on-surface-variant ml-1">(${p.reviews})</span></div>
        <h3 class="font-display text-label-lg text-on-surface truncate">${p.name}</h3>
        <div class="flex items-center gap-2 mt-1">
          <span class="font-display text-headline-sm text-primary">${money(p.price)}</span>
          ${p.compareAt ? `<span class="text-label-md text-on-surface-variant line-through">${money(p.compareAt)}</span>` : ''}
          ${off ? `<span class="text-label-md text-error font-bold ml-auto">-${off}%</span>` : ''}
        </div>
      </div>
    </div>`;
  }
  function wireProductCards(scope = document) {
    $$('[data-product]', scope).forEach(c => c.addEventListener('click', e => {
      if (e.target.closest('.wish-toggle')) return;
      location.hash = '#/product/' + c.dataset.product;
    }));
    $$('.wish-toggle', scope).forEach(b => { paintWish(b, b.dataset.id); b.onclick = e => { e.stopPropagation(); toggleWish(b.dataset.id); }; });
  }
  function sectionTitle(t, sub, action) {
    return `<div class="flex justify-between items-end mb-4">
      <div><h3 class="font-display text-headline-md text-on-surface">${t}</h3>${sub ? `<p class="text-label-md text-on-surface-variant mt-1">${sub}</p>` : ''}</div>
      ${action || ''}</div>`;
  }

  /* ============================================================
     VIEWS
     ============================================================ */

  /* ---------- CUSTOMER: HOME ---------- */
  function viewHome() {
    const featured = PRODUCTS.filter(p => p.tags.includes('New In') || p.badge).slice(0, 6);
    const flash = byId('p1');
    const order = ORDERS[0];
    const off = flash.compareAt ? Math.round((1 - flash.price / flash.compareAt) * 100) : 0;
    return `
    <section class="fade-in">
      <header class="mb-stack-lg">
        <p class="text-label-md text-primary uppercase tracking-widest mb-2">Curated for you</p>
        <h2 class="font-display text-headline-lg-mobile md:text-headline-xl text-on-surface mb-2">Good morning, Sarah.</h2>
        <p class="text-body-lg text-on-surface-variant">Discover the rare finds picked for you today.</p>
      </header>

      <!-- search trigger -->
      <button id="home-search" class="w-full flex items-center gap-3 bg-surface-container border border-outline-variant/30 rounded-full px-5 py-3.5 mb-stack-lg text-on-surface-variant hover:border-primary/50 transition-colors">
        <span class="material-symbols-outlined">search</span><span class="text-body-md">Search jerseys, dresses, shoes…</span>
      </button>

      <!-- Hero promo banner -->
      <div class="relative overflow-hidden rounded-2xl mb-stack-lg p-6 md:p-9 shadow-xl" style="background:linear-gradient(120deg,#0d9488 0%,#0f766e 42%,#1e293b 100%)">
        <div class="absolute -right-10 -top-10 w-52 h-52 rounded-full" style="background:radial-gradient(circle,rgba(234,179,8,0.40),transparent 70%)"></div>
        <div class="absolute right-16 bottom-0 w-32 h-32 rounded-full" style="background:radial-gradient(circle,rgba(244,63,94,0.35),transparent 70%)"></div>
        <div class="relative z-10 max-w-xl">
          <span class="inline-flex items-center gap-1 bg-white/15 text-white text-label-md px-3 py-1 rounded-full mb-3 backdrop-blur"><span class="material-symbols-outlined text-[16px]">sports_soccer</span> Just Dropped · Live</span>
          <h3 class="font-display text-headline-md md:text-headline-lg text-white mb-2 leading-tight">Premier League &amp; World Cup<br class="hidden md:block"/> Jersey Drop</h3>
          <p class="text-body-md text-white/85 mb-5">Arsenal, Man United, Man City & national-team kits — authentic fits, up to <span class="text-tertiary font-bold">30% off</span> this week.</p>
          <div class="flex gap-3 flex-wrap">
            <button class="go-cat bg-white text-emerald font-display text-label-lg px-5 py-3 rounded-xl btn-press inline-flex items-center gap-2 hover:bg-white/90" data-cat="jerseys"><span class="material-symbols-outlined">bolt</span> Shop the Drop</button>
            <button class="go-cat bg-white/10 border border-white/30 text-white font-display text-label-lg px-5 py-3 rounded-xl btn-press inline-flex items-center gap-2 backdrop-blur hover:bg-white/20" data-cat="jerseys">World Cup Kits</button>
          </div>
        </div>
      </div>

      <!-- Category bento -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-stack-lg">
        <div data-cat="dresses" class="cat-tile col-span-2 row-span-2 rounded-2xl overflow-hidden relative group cursor-pointer aspect-square md:aspect-auto">
          ${img(IMG.dress, 'Dresses', 'w-full h-full object-cover transition-transform duration-500 group-hover:scale-105')}
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
            <span class="bg-tertiary text-on-tertiary text-label-md px-3 py-1 rounded-full w-max mb-2 font-medium">New Arrival</span>
            <h3 class="font-display text-headline-md text-white">Dresses</h3>
          </div>
        </div>
        <div data-cat="shoes" class="cat-tile rounded-2xl overflow-hidden relative group cursor-pointer aspect-square">
          ${img(IMG.heels, 'Shoes', 'w-full h-full object-cover transition-transform duration-500 group-hover:scale-105')}
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4"><h3 class="font-display text-headline-sm text-white">Shoes</h3></div>
        </div>
        <div data-cat="accessories" class="cat-tile rounded-2xl overflow-hidden relative group cursor-pointer aspect-square bg-surface-container-high flex flex-col justify-center items-center p-4">
          <span class="material-symbols-outlined text-4xl text-primary mb-2">diamond</span>
          <h3 class="font-display text-headline-sm text-on-surface text-center">Accessories</h3>
        </div>
        <div data-cat="bags" class="cat-tile col-span-2 rounded-2xl overflow-hidden relative group cursor-pointer h-44 md:h-auto">
          ${img(IMG.bag, 'Bags', 'w-full h-full object-cover transition-transform duration-500 group-hover:scale-105')}
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4"><h3 class="font-display text-headline-sm text-white">Bags</h3></div>
        </div>
      </div>

      <!-- Jersey drop -->
      <div class="mb-stack-lg">
        ${sectionTitle('⚽ Jersey Drop', 'Premier League &amp; World Cup kits — fresh sale', `<button class="go-cat text-primary text-label-lg flex items-center gap-1 hover:gap-2 transition-all" data-cat="jerseys">View all <span class="material-symbols-outlined text-[18px]">arrow_forward</span></button>`)}
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 stagger">
          ${PRODUCTS.filter(p => p.category === 'jerseys').map(productCard).join('')}
        </div>
      </div>

      <!-- Flash sale -->
      <div class="mb-stack-lg">
        <div class="flex justify-between items-end mb-4">
          <h3 class="font-display text-headline-md text-on-surface">Flash Sale <span class="text-error ml-1 animate-pulse text-label-lg align-middle">● Live</span></h3>
          <div class="text-label-md text-on-surface-variant bg-surface-container py-1.5 px-3 rounded-full border border-outline-variant/30">Ends in <span id="flash-timer" class="text-primary font-bold">02:14:59</span></div>
        </div>
        <div class="glass-panel rounded-2xl p-4 flex flex-col md:flex-row gap-6 shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
          <div class="w-full md:w-1/3 aspect-[4/5] rounded-xl overflow-hidden relative cursor-pointer" data-product="${flash.id}">
            ${img(flash.image, flash.name, 'w-full h-full object-cover')}
            ${off ? `<div class="absolute top-2 left-2 bg-error text-white text-label-md px-2 py-1 rounded-full">-${off}%</div>` : ''}
          </div>
          <div class="flex-1 flex flex-col justify-between">
            <div>
              <h4 class="font-display text-headline-sm text-on-surface mb-2">${flash.name}</h4>
              <p class="text-body-md text-on-surface-variant mb-4">${flash.desc}</p>
              <div class="flex gap-3 items-baseline mb-4">
                <span class="font-display text-headline-md text-primary">${money(flash.price)}</span>
                <span class="text-body-md text-on-surface-variant line-through">${money(flash.compareAt)}</span>
              </div>
            </div>
            <button class="quick-add w-full py-4 bg-primary text-white text-label-lg rounded-xl btn-press shadow-lg flex justify-center items-center gap-2 hover:bg-primary/90" data-id="${flash.id}">
              <span class="material-symbols-outlined">shopping_bag</span> Add to Bag
            </button>
          </div>
        </div>
      </div>

      <!-- Featured grid -->
      ${sectionTitle('New &amp; Notable', 'Fresh drops and editor picks', `<button data-link="shop" class="text-primary text-label-lg flex items-center gap-1 hover:gap-2 transition-all">View all <span class="material-symbols-outlined text-[18px]">arrow_forward</span></button>`)}
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 stagger mb-stack-lg">
        ${featured.map(productCard).join('')}
      </div>

      <!-- Active delivery tracker -->
      <div class="mb-stack-lg">
        <h3 class="font-display text-headline-sm text-on-surface mb-4">Active Delivery</h3>
        ${orderTrackerCard(order)}
      </div>

      <!-- AI assistant -->
      <div class="glass-panel rounded-2xl p-[1px] bg-gradient-to-r from-primary/30 via-surface-container to-tertiary/30">
        <div class="bg-surface-dim rounded-2xl p-4 flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0"><span class="material-symbols-outlined">auto_awesome</span></div>
          <div class="flex-1"><p class="text-label-md text-primary mb-1">AI Styling Assistant</p><p class="text-body-md text-on-surface">“Looking for something to match those velvet heels?”</p></div>
          <button id="ai-ask" class="p-2 rounded-full border border-outline-variant hover:bg-surface-variant btn-press"><span class="material-symbols-outlined text-on-surface">arrow_forward</span></button>
        </div>
      </div>
    </section>`;
  }
  function wireHome() {
    $('#home-search') && ($('#home-search').onclick = openSearch);
    $$('.cat-tile').forEach(t => t.onclick = () => { location.hash = '#/shop?cat=' + t.dataset.cat; });
    $$('.go-cat').forEach(b => b.onclick = e => { e.stopPropagation(); location.hash = '#/shop?cat=' + b.dataset.cat; });
    $$('.quick-add').forEach(b => b.onclick = e => { e.stopPropagation(); addToCart(b.dataset.id); });
    $('#ai-ask') && ($('#ai-ask').onclick = () => toast('Curating matches for your heels…', 'info', 'auto_awesome'));
    wireProductCards();
    startFlashTimer();
  }
  let flashInt;
  function startFlashTimer() {
    clearInterval(flashInt);
    let t = 2 * 3600 + 14 * 60 + 59;
    const el = () => $('#flash-timer');
    flashInt = setInterval(() => {
      if (!el()) return clearInterval(flashInt);
      t = t > 0 ? t - 1 : 0;
      const h = String(Math.floor(t / 3600)).padStart(2, '0');
      const m = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
      const s = String(t % 60).padStart(2, '0');
      el().textContent = `${h}:${m}:${s}`;
    }, 1000);
  }

  /* ---------- CUSTOMER: SHOP ---------- */
  let shopCat = 'all', shopSort = 'featured';
  function viewShop(params) {
    if (params.get('cat')) shopCat = params.get('cat');
    return `
    <section class="fade-in">
      <header class="mb-stack-md flex flex-wrap justify-between items-end gap-3">
        <div><h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">The Collection</h2>
        <p class="text-body-md text-on-surface-variant mt-1"><span id="shop-count"></span> rare finds, freshly curated.</p></div>
        <div class="flex items-center gap-2">
          <select id="shop-sort" class="bg-surface-container border border-outline-variant/40 rounded-full px-4 py-2 text-label-lg text-on-surface outline-none focus:border-primary">
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
          <button id="shop-search" class="p-2.5 rounded-full bg-surface-container border border-outline-variant/40 hover:border-primary btn-press"><span class="material-symbols-outlined text-on-surface">search</span></button>
        </div>
      </header>
      <div class="flex overflow-x-auto gap-2 pb-3 mb-stack-md hide-scrollbar" id="cat-chips">
        ${CATEGORIES.map(c => `<button data-cat="${c.id}" class="cat-chip shrink-0 px-5 py-2 rounded-full text-label-lg whitespace-nowrap flex items-center gap-2 transition-colors ${shopCat === c.id ? 'bg-primary text-white' : 'bg-surface-container text-on-surface border border-outline-variant/40 hover:border-primary'}"><span class="material-symbols-outlined text-[18px]">${c.icon}</span>${c.name}</button>`).join('')}
      </div>
      <div id="shop-grid" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"></div>
    </section>`;
  }
  function renderShopGrid() {
    let list = shopCat === 'all' ? PRODUCTS.slice() : PRODUCTS.filter(p => p.category === shopCat);
    if (shopSort === 'low') list.sort((a, b) => a.price - b.price);
    if (shopSort === 'high') list.sort((a, b) => b.price - a.price);
    if (shopSort === 'rating') list.sort((a, b) => b.rating - a.rating);
    $('#shop-count').textContent = list.length;
    const g = $('#shop-grid');
    g.className = 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 stagger';
    g.innerHTML = list.length ? list.map(productCard).join('') : `<div class="col-span-full empty-state"><span class="material-symbols-outlined text-5xl text-on-surface-variant mb-3">inventory_2</span><p class="text-on-surface-variant">Nothing here yet.</p></div>`;
    wireProductCards(g);
  }
  function wireShop() {
    $('#shop-search').onclick = openSearch;
    $('#shop-sort').onchange = e => { shopSort = e.target.value; renderShopGrid(); };
    $$('#cat-chips .cat-chip').forEach(c => c.onclick = () => {
      shopCat = c.dataset.cat;
      $$('#cat-chips .cat-chip').forEach(x => { const on = x.dataset.cat === shopCat; x.className = `cat-chip shrink-0 px-5 py-2 rounded-full text-label-lg whitespace-nowrap flex items-center gap-2 transition-colors ${on ? 'bg-primary text-white' : 'bg-surface-container text-on-surface border border-outline-variant/40 hover:border-primary'}`; });
      renderShopGrid();
    });
    renderShopGrid();
  }

  /* ---------- CUSTOMER: PRODUCT DETAIL ---------- */
  const sel = { size: null, color: null, qty: 1, gi: 0 };
  function viewProduct(id) {
    const p = byId(id); if (!p) return notFound();
    sel.size = p.sizes[0]; sel.color = p.colors[0].name; sel.qty = 1; sel.gi = 0;
    const off = p.compareAt ? Math.round((1 - p.price / p.compareAt) * 100) : 0;
    const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);
    const low = p.stock <= 3;
    return `
    <section class="fade-in">
      <button data-back class="flex items-center gap-1 text-on-surface-variant hover:text-primary mb-stack-md text-label-lg"><span class="material-symbols-outlined">arrow_back</span> Back</button>
      <div class="grid md:grid-cols-2 gap-stack-lg">
        <!-- gallery -->
        <div>
          <div class="rounded-2xl overflow-hidden bg-surface-container-high aspect-square relative">
            <img id="hero-img" src="${p.image}" alt="${esc(p.name)}" class="w-full h-full object-cover"/>
            ${p.badge ? `<span class="absolute top-4 left-4 bg-tertiary text-on-tertiary text-label-md px-3 py-1 rounded-full">${p.badge}</span>` : ''}
          </div>
          <div class="flex gap-3 mt-3">
            ${p.gallery.map((g, i) => `<button class="gthumb w-20 h-20 rounded-xl overflow-hidden border-2 ${i === 0 ? 'border-primary' : 'border-transparent'}" data-i="${i}" data-src="${g}">${img(g, 'view', 'w-full h-full object-cover')}</button>`).join('')}
          </div>
        </div>
        <!-- info -->
        <div>
          <p class="text-label-md text-on-surface-variant uppercase tracking-widest mb-2">${p.category} · ${p.sku}</p>
          <h1 class="font-display text-headline-lg text-on-surface mb-2">${p.name}</h1>
          <div class="flex items-center gap-2 mb-4">${stars(p.rating)}<span class="text-label-md text-on-surface-variant">${p.rating} · ${p.reviews} reviews</span></div>
          <div class="flex items-baseline gap-3 mb-1">
            <span class="font-display text-headline-lg text-primary">${money(p.price)}</span>
            ${p.compareAt ? `<span class="text-body-lg text-on-surface-variant line-through">${money(p.compareAt)}</span>` : ''}
            ${off ? `<span class="text-label-lg text-error font-bold">Save ${off}%</span>` : ''}
          </div>
          ${low ? `<p class="text-error text-label-md mb-4 flex items-center gap-1"><span class="material-symbols-outlined text-[16px]">whatshot</span> Only ${p.stock} left — selling fast</p>` : '<div class="mb-4"></div>'}
          <p class="text-body-md text-on-surface-variant mb-6">${p.desc}</p>

          <div class="mb-5">
            <span class="text-label-md text-on-surface-variant block mb-2">Color: <span id="color-name" class="text-on-surface font-medium">${p.colors[0].name}</span></span>
            <div class="flex gap-3" id="color-pick">
              ${p.colors.map((c, i) => `<button class="color-btn w-9 h-9 rounded-full border-2 ${i === 0 ? 'border-primary ring-2 ring-primary/30' : 'border-outline-variant'}" data-color="${c.name}" style="background:${c.hex}" aria-label="${c.name}"></button>`).join('')}
            </div>
          </div>
          <div class="mb-6">
            <span class="text-label-md text-on-surface-variant block mb-2">Size</span>
            <div class="flex flex-wrap gap-2" id="size-pick">
              ${p.sizes.map((s, i) => `<button class="size-btn min-w-[44px] h-11 px-3 rounded-lg border ${i === 0 ? 'bg-primary text-white border-primary' : 'border-outline-variant text-on-surface hover:border-primary'} text-label-lg transition-colors" data-size="${s}">${s}</button>`).join('')}
            </div>
          </div>
          <div class="flex items-center gap-4 mb-6">
            <div class="flex items-center gap-3 bg-surface-container-high rounded-full px-3 py-2 border border-outline-variant/40">
              <button id="qm" class="qty-btn text-on-surface-variant hover:text-primary"><span class="material-symbols-outlined">remove</span></button>
              <span id="qv" class="w-6 text-center font-bold text-on-surface">1</span>
              <button id="qp" class="qty-btn text-on-surface-variant hover:text-primary"><span class="material-symbols-outlined">add</span></button>
            </div>
            <button class="wish-toggle flex items-center gap-2 px-4 h-11 rounded-full border border-outline-variant text-on-surface hover:border-error btn-press" data-id="${p.id}">
              <span class="material-symbols-outlined" style="font-variation-settings:'FILL' ${state.wishlist.includes(p.id) ? 1 : 0}">favorite</span> Save
            </button>
          </div>
          <div class="flex flex-col sm:flex-row gap-3">
            <button id="pd-add" class="flex-1 py-4 bg-primary text-white text-label-lg rounded-xl btn-press shadow-lg hover:bg-primary/90 flex justify-center items-center gap-2"><span class="material-symbols-outlined">shopping_bag</span> Add to Bag</button>
            <button id="pd-buy" class="flex-1 py-4 bg-tertiary text-on-tertiary text-label-lg rounded-xl btn-press shadow-lg hover:opacity-90 flex justify-center items-center gap-2"><span class="material-symbols-outlined">bolt</span> Buy Now</button>
          </div>
          <div class="grid grid-cols-3 gap-3 mt-6 text-center">
            ${[['local_shipping', 'Free delivery'], ['verified_user', 'Authentic'], ['cached', '7-day returns']].map(x => `<div class="bg-surface-container rounded-xl p-3"><span class="material-symbols-outlined text-primary">${x[0]}</span><p class="text-label-md text-on-surface-variant mt-1">${x[1]}</p></div>`).join('')}
          </div>
        </div>
      </div>
      ${related.length ? `<div class="mt-stack-lg pt-stack-lg border-t border-outline-variant/20">${sectionTitle('You may also love', 'More from ' + p.category)}<div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 stagger">${related.map(productCard).join('')}</div></div>` : ''}
    </section>`;
  }
  function wireProduct(id) {
    const p = byId(id); if (!p) return;
    $$('.gthumb').forEach(t => t.onclick = () => { $('#hero-img').src = t.dataset.src; $$('.gthumb').forEach(x => x.classList.remove('border-primary')); $$('.gthumb').forEach(x => x.classList.add('border-transparent')); t.classList.add('border-primary'); t.classList.remove('border-transparent'); });
    $$('#color-pick .color-btn').forEach(b => b.onclick = () => { sel.color = b.dataset.color; $('#color-name').textContent = sel.color; $$('#color-pick .color-btn').forEach(x => x.classList.remove('border-primary', 'ring-2', 'ring-primary/30')); $$('#color-pick .color-btn').forEach(x => x.classList.add('border-outline-variant')); b.classList.add('border-primary', 'ring-2', 'ring-primary/30'); b.classList.remove('border-outline-variant'); });
    $$('#size-pick .size-btn').forEach(b => b.onclick = () => { sel.size = b.dataset.size; $$('#size-pick .size-btn').forEach(x => { x.classList.remove('bg-primary', 'text-white', 'border-primary'); x.classList.add('border-outline-variant', 'text-on-surface'); }); b.classList.add('bg-primary', 'text-white', 'border-primary'); b.classList.remove('border-outline-variant', 'text-on-surface'); });
    $('#qm').onclick = () => { sel.qty = Math.max(1, sel.qty - 1); $('#qv').textContent = sel.qty; };
    $('#qp').onclick = () => { sel.qty++; $('#qv').textContent = sel.qty; };
    $('#pd-add').onclick = () => addToCart(p.id, sel.size, sel.color, sel.qty);
    $('#pd-buy').onclick = () => { addToCart(p.id, sel.size, sel.color, sel.qty); location.hash = '#/cart'; };
    wireProductCards();
  }

  /* ---------- CUSTOMER: CART ---------- */
  function viewCart() {
    if (!state.cart.length) return emptyState('shopping_bag', 'Your bag is empty', 'Discover something rare and bring it home.', 'Browse the collection', 'shop');
    const sub = cartSubtotal(), tax = Math.round(sub * 0.07), total = sub + tax;
    return `
    <section class="fade-in flex flex-col md:flex-row gap-stack-lg">
      <div class="flex-1">
        <div class="flex justify-between items-end mb-stack-md">
          <h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">Your Selection</h2>
          <span class="text-label-lg text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">${cartCount()} item${cartCount() > 1 ? 's' : ''}</span>
        </div>
        <div class="flex flex-col gap-4">
          ${state.cart.map((it, i) => { const p = byId(it.id); return `
          <div class="bg-surface-container border border-outline-variant/30 rounded-2xl p-4 flex gap-4 group hover:border-primary/50 transition-colors">
            <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-surface-container-high cursor-pointer" data-product="${p.id}">${img(p.image, p.name, 'w-full h-full object-cover')}</div>
            <div class="flex-1 flex flex-col justify-between">
              <div class="flex justify-between items-start">
                <div><h3 class="font-display text-headline-sm text-on-surface">${p.name}</h3><p class="text-body-md text-on-surface-variant mt-1">Size ${it.size} · ${it.color}</p></div>
                <button class="cart-remove text-on-surface-variant hover:text-error p-1 rounded-full hover:bg-error/10 btn-press" data-i="${i}"><span class="material-symbols-outlined">close</span></button>
              </div>
              <div class="flex justify-between items-end mt-3">
                <div class="flex items-center gap-3 bg-surface-container-high rounded-full px-3 py-1.5 border border-outline-variant/40">
                  <button class="cart-dec qty-btn text-on-surface-variant hover:text-primary" data-i="${i}"><span class="material-symbols-outlined text-[18px]">remove</span></button>
                  <span class="w-6 text-center font-bold text-on-surface">${it.qty}</span>
                  <button class="cart-inc qty-btn text-on-surface-variant hover:text-primary" data-i="${i}"><span class="material-symbols-outlined text-[18px]">add</span></button>
                </div>
                <span class="font-display text-headline-sm text-primary">${money(p.price * it.qty)}</span>
              </div>
            </div>
          </div>`; }).join('')}
        </div>
        <button data-link="shop" class="mt-stack-md text-primary text-label-lg flex items-center gap-1 hover:gap-2 transition-all"><span class="material-symbols-outlined text-[18px]">arrow_back</span> Continue shopping</button>
      </div>
      <!-- summary -->
      <aside class="w-full md:w-[380px] shrink-0">
        <div class="bg-surface-container border border-outline-variant/30 rounded-2xl p-stack-md flex flex-col gap-4 md:sticky md:top-24 shadow-lg">
          <h2 class="font-display text-headline-sm text-on-surface border-b border-outline-variant/30 pb-3 flex items-center gap-2"><span class="material-symbols-outlined text-primary">receipt_long</span> Order Summary</h2>
          <div class="flex justify-between text-on-surface-variant"><span>Subtotal</span><span class="text-on-surface font-medium">${money(sub)}</span></div>
          <div class="flex justify-between text-on-surface-variant items-center"><span>Shipping</span><span class="text-primary bg-primary/10 px-2 py-0.5 rounded text-label-md font-medium">Complimentary</span></div>
          <div class="flex justify-between text-on-surface-variant"><span>Taxes (est.)</span><span class="text-on-surface font-medium">${money(tax)}</span></div>
          <div class="flex items-center gap-2 pt-1">
            <input id="promo" placeholder="Promo code" class="flex-1 bg-surface-container-high border border-outline-variant/40 rounded-lg px-3 py-2 text-on-surface outline-none focus:border-primary text-label-lg"/>
            <button id="promo-apply" class="px-4 py-2 rounded-lg bg-surface-container-high text-on-surface text-label-lg border border-outline-variant/40 hover:border-primary btn-press">Apply</button>
          </div>
          <div class="border-t border-outline-variant/30 pt-3 flex justify-between items-end">
            <span class="text-body-lg text-on-surface font-medium">Total</span>
            <span id="cart-total" class="font-display text-headline-md text-primary">${money(total)}</span>
          </div>
          <!-- M-Pesa highlight -->
          <div class="rounded-xl p-4 flex items-center gap-4 border border-[#43B02A]/40 relative overflow-hidden" style="background:rgba(67,176,42,0.08)">
            <div class="w-11 h-11 rounded-full bg-[#43B02A] flex items-center justify-center shrink-0 text-white font-bold shadow-[0_0_15px_rgba(67,176,42,0.4)]">M</div>
            <div class="flex-1"><p class="text-label-lg text-on-surface font-bold tracking-wide">M-PESA</p><p class="text-label-md text-[#43B02A]">Secure mobile checkout</p></div>
            <span class="material-symbols-outlined text-[#43B02A]">verified</span>
          </div>
          <button id="checkout-btn" class="w-full bg-primary text-white font-display text-headline-sm py-4 rounded-xl btn-press shadow-[0_4px_20px_rgba(13,148,136,0.35)] flex justify-center items-center gap-2 hover:bg-primary/90"><span class="material-symbols-outlined">lock</span> Secure Checkout</button>
        </div>
      </aside>
    </section>`;
  }
  function wireCart() {
    $$('.cart-remove').forEach(b => b.onclick = () => { removeFromCart(+b.dataset.i); render(); });
    $$('.cart-inc').forEach(b => b.onclick = () => { setQty(+b.dataset.i, state.cart[+b.dataset.i].qty + 1); render(); });
    $$('.cart-dec').forEach(b => b.onclick = () => { setQty(+b.dataset.i, state.cart[+b.dataset.i].qty - 1); render(); });
    $('#promo-apply') && ($('#promo-apply').onclick = () => { const v = $('#promo').value.trim().toUpperCase(); toast(v === 'GEM10' ? '10% promo applied!' : 'Invalid promo code', v === 'GEM10' ? 'success' : 'error'); });
    $('#checkout-btn') && ($('#checkout-btn').onclick = openMpesa);
    wireProductCards();
  }

  /* ---------- M-PESA CHECKOUT FLOW ---------- */
  function openMpesa() {
    const total = cartSubtotal() + Math.round(cartSubtotal() * 0.07);
    const o = $('#mpesa-overlay'); o.classList.remove('hidden'); o.classList.add('flex'); document.body.classList.add('lock');
    o.innerHTML = `
    <div class="bg-surface-container-high w-full max-w-md rounded-2xl p-6 fade-in border border-outline-variant/30 shadow-2xl">
      <div class="flex items-center gap-3 mb-5">
        <div class="w-12 h-12 rounded-full bg-[#43B02A] flex items-center justify-center text-white font-bold text-lg shrink-0">M</div>
        <div><h3 class="font-display text-headline-sm text-on-surface">M-Pesa Checkout</h3><p class="text-label-md text-on-surface-variant">Pay ${money(total)} securely</p></div>
        <button id="mp-close" class="ml-auto p-2 rounded-full hover:bg-surface-variant btn-press"><span class="material-symbols-outlined text-on-surface-variant">close</span></button>
      </div>
      <div id="mp-body">
        <label class="text-label-md text-on-surface-variant block mb-2">M-Pesa phone number</label>
        <div class="flex items-center bg-surface-container border border-outline-variant/40 rounded-xl px-4 py-3 mb-2 focus-within:border-primary">
          <span class="text-on-surface-variant mr-2">+254</span>
          <input id="mp-phone" inputmode="numeric" maxlength="9" placeholder="7XX XXX XXX" class="flex-1 bg-transparent outline-none text-on-surface text-body-md"/>
        </div>
        <p class="text-label-md text-on-surface-variant mb-5">An STK push will be sent to your phone to authorize payment.</p>
        <button id="mp-pay" class="w-full bg-[#43B02A] text-white py-4 rounded-xl text-label-lg btn-press shadow-lg flex justify-center items-center gap-2 hover:opacity-90"><span class="material-symbols-outlined">smartphone</span> Send Payment Request</button>
        <p class="text-center text-label-md text-on-surface-variant mt-3">🔒 Secured · You won't be charged until you confirm on your phone</p>
      </div>
    </div>`;
    $('#mp-close').onclick = closeMpesa;
    $('#mp-pay').onclick = () => {
      const ph = $('#mp-phone').value.replace(/\D/g, '');
      if (ph.length < 9) return toast('Enter a valid M-Pesa number', 'error');
      mpesaProcessing(total, ph);
    };
  }
  function mpesaProcessing(total, ph) {
    $('#mp-body').innerHTML = `
      <div class="flex flex-col items-center text-center py-6">
        <div class="mpesa-spinner mb-5"></div>
        <h4 class="font-display text-headline-sm text-on-surface mb-1">Request sent</h4>
        <p class="text-body-md text-on-surface-variant">Check +254 ${ph} and enter your M-Pesa PIN to authorise <span class="text-on-surface font-medium">${money(total)}</span>.</p>
      </div>`;
    setTimeout(() => mpesaSuccess(total), 3200);
  }
  function mpesaSuccess(total) {
    const code = 'Q' + Math.floor(100000 + Math.random() * 899999) + 'HG';
    const orderId = 'HDN-' + Math.floor(900 + Math.random() * 99);
    state.orders.unshift({
      id: orderId, date: 'Just now', total, payment: 'M-Pesa', status: 'confirmed', rider: 'Pending assignment', area: 'Nairobi', eta: 'Processing',
      items: state.cart.map(i => ({ name: byId(i.id).name, qty: i.qty, image: byId(i.id).image })),
      timeline: [{ label: 'Order Placed', time: 'Just now', done: true }, { label: 'Payment Confirmed', time: 'M-Pesa ' + code, done: true }, { label: 'Preparing', time: 'At Hub HQ', done: false, active: true }, { label: 'Out for Delivery', time: 'Pending', done: false }, { label: 'Delivered', time: 'Pending', done: false }]
    });
    state.cart = []; persist(); syncBadges();
    $('#mp-body').innerHTML = `
      <div class="flex flex-col items-center text-center py-6">
        <div class="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white mb-4 shadow-lg shadow-primary/40"><span class="material-symbols-outlined text-3xl">check_circle</span></div>
        <h4 class="font-display text-headline-sm text-on-surface mb-1">Payment Confirmed</h4>
        <p class="text-body-md text-on-surface-variant mb-1">${money(total)} received via M-Pesa</p>
        <p class="text-label-md text-on-surface-variant mb-5">Receipt ${code} · Order ${orderId}</p>
        <button id="mp-track" class="w-full bg-primary text-white py-3.5 rounded-xl text-label-lg btn-press mb-2">Track my order</button>
        <button id="mp-shop" class="w-full text-primary py-2 text-label-lg">Continue shopping</button>
      </div>`;
    $('#mp-track').onclick = () => { closeMpesa(); location.hash = '#/orders'; };
    $('#mp-shop').onclick = () => { closeMpesa(); location.hash = '#/shop'; };
    toast('Order ' + orderId + ' confirmed!', 'success');
  }
  function closeMpesa() { const o = $('#mpesa-overlay'); o.classList.add('hidden'); o.classList.remove('flex'); o.innerHTML = ''; document.body.classList.remove('lock'); }

  /* ---------- CUSTOMER: ORDERS ---------- */
  function viewOrders() {
    const all = [...state.orders, ...ORDERS];
    if (!all.length) return emptyState('receipt_long', 'No orders yet', 'When you place an order it will appear here.', 'Start shopping', 'shop');
    return `
    <section class="fade-in">
      <h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface mb-stack-md">Your Orders</h2>
      <div class="flex flex-col gap-stack-md">${all.map(orderTrackerCard).join('')}</div>
    </section>`;
  }
  function orderTrackerCard(o) {
    const statusColor = o.status === 'delivered' ? 'text-primary' : o.status === 'confirmed' ? 'text-tertiary' : 'text-primary';
    return `
    <div class="glass-panel rounded-2xl p-5 md:p-6 border-l-4 border-l-primary relative overflow-hidden">
      <div class="flex justify-between items-start mb-5 gap-3 flex-wrap">
        <div>
          <h4 class="text-label-lg text-on-surface mb-1">Order #${o.id}</h4>
          <p class="text-label-md ${statusColor} font-bold">${o.eta}</p>
          <p class="text-label-md text-on-surface-variant mt-0.5">${o.date} · ${money(o.total)}</p>
        </div>
        <span class="bg-surface-container px-3 py-1 rounded-full text-label-md text-on-surface-variant border border-outline-variant/30 flex items-center gap-1"><span class="material-symbols-outlined text-[16px] text-primary">payments</span> ${o.payment}</span>
      </div>
      <div class="flex gap-2 mb-5">
        ${o.items.map(it => `<div class="relative w-14 h-14 rounded-lg overflow-hidden border border-outline-variant/30 bg-surface-container-high">${img(it.image, it.name, 'w-full h-full object-cover')}${it.qty > 1 ? `<span class="absolute bottom-0 right-0 bg-surface-dim/80 text-on-surface text-[10px] px-1 rounded-tl">×${it.qty}</span>` : ''}</div>`).join('')}
      </div>
      <div class="relative pl-6 space-y-5">
        <div class="absolute left-[11px] top-2 bottom-2 w-0.5 bg-surface-container-highest"></div>
        ${o.timeline.map(t => `
        <div class="relative z-10 flex gap-4 ${!t.done && !t.active ? 'opacity-45' : ''}">
          ${t.done ? `<div class="w-6 h-6 rounded-full bg-primary flex items-center justify-center mt-0.5 shadow-[0_0_10px_rgba(13,148,136,0.5)]"><span class="material-symbols-outlined text-[13px] text-white">check</span></div>`
            : t.active ? `<div class="w-6 h-6 rounded-full border-2 border-primary bg-surface flex items-center justify-center mt-0.5 live-dot"><div class="w-2 h-2 bg-primary rounded-full"></div></div>`
            : `<div class="w-6 h-6 rounded-full bg-surface-container-highest border border-outline mt-0.5"></div>`}
          <div><p class="text-label-lg text-on-surface ${t.active ? 'font-bold' : ''}">${t.label}</p><p class="text-label-md ${t.active ? 'text-primary' : 'text-on-surface-variant'}">${t.time}</p></div>
        </div>`).join('')}
      </div>
    </div>`;
  }

  /* ---------- CUSTOMER: WISHLIST ---------- */
  function viewWishlist() {
    const list = state.wishlist.map(byId).filter(Boolean);
    if (!list.length) return emptyState('favorite', 'No saved gems yet', 'Tap the heart on any item to save it for later.', 'Find something to love', 'shop');
    return `<section class="fade-in"><h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface mb-stack-md">Saved Items</h2>
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 stagger">${list.map(productCard).join('')}</div></section>`;
  }

  /* ---------- RIDER: JOBS ---------- */
  let jobTab = 'active';
  function viewJobs() {
    const s = JOBS.stats;
    return `
    <section class="fade-in">
      <div class="flex justify-between items-center mb-stack-md flex-wrap gap-3">
        <div><h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">Logistics View</h2><p class="text-body-md text-on-surface-variant mt-1">Your delivery board for today.</p></div>
        <label class="flex items-center cursor-pointer gap-2 group">
          <span class="text-label-md text-on-surface-variant">Offline</span>
          <div class="relative"><input id="online-toggle" type="checkbox" checked class="sr-only peer"/>
          <div class="w-11 h-6 bg-surface-variant rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5"></div></div>
          <span class="text-label-lg text-primary">Online</span>
        </label>
      </div>
      <div class="grid grid-cols-3 gap-3 mb-stack-md">
        <div class="glass-panel rounded-xl p-4 border border-primary/40 bg-primary/5"><p class="text-label-md text-on-surface-variant mb-1">Active</p><p class="font-display text-headline-lg text-primary">${s.active}</p></div>
        <div class="glass-panel rounded-xl p-4 border border-outline-variant/30"><p class="text-label-md text-on-surface-variant mb-1">Completed</p><p class="font-display text-headline-lg text-on-surface">${s.completed}</p></div>
        <div class="glass-panel rounded-xl p-4 border border-tertiary/40"><p class="text-label-md text-on-surface-variant mb-1">Earned</p><p class="font-display text-headline-lg text-tertiary">${money(s.earnings).replace('KES ', '')}</p></div>
      </div>
      <div class="flex bg-surface-container-high rounded-full p-1 w-full max-w-sm border border-outline-variant/20 mb-stack-md">
        <button data-tab="active" class="job-tab flex-1 text-label-lg py-2 rounded-full transition-all ${jobTab === 'active' ? 'bg-primary text-white shadow-sm' : 'text-on-surface-variant'}">Active (${JOBS.active.length})</button>
        <button data-tab="completed" class="job-tab flex-1 text-label-lg py-2 rounded-full transition-all ${jobTab === 'completed' ? 'bg-primary text-white shadow-sm' : 'text-on-surface-variant'}">Completed</button>
      </div>
      <div id="jobs-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"></div>
    </section>`;
  }
  function renderJobsGrid() {
    const list = JOBS[jobTab];
    const g = $('#jobs-grid'); g.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter stagger';
    g.innerHTML = list.map(j => {
      const urgent = j.priority === 'urgent', done = j.priority === 'done';
      return `
      <article class="glass-panel rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden border ${urgent ? 'border-tertiary/40' : 'border-outline-variant/30'}">
        ${urgent ? '<div class="absolute top-0 right-0 w-32 h-32 bg-tertiary/10 rounded-full blur-3xl -mr-10 -mt-10"></div>' : ''}
        <div class="flex justify-between items-start z-10">
          <div><span class="text-label-md font-bold flex items-center gap-1 ${urgent ? 'text-tertiary' : done ? 'text-on-surface-variant' : 'text-primary'}">${urgent ? '<span class="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>' : ''}${j.label}</span><h3 class="font-display text-headline-sm text-on-surface mt-1">Order #${j.id}</h3></div>
          <span class="bg-surface-container-high text-on-surface text-label-md px-3 py-1 rounded-full border border-outline-variant/40">${j.eta}</span>
        </div>
        <div class="flex flex-col gap-2 z-10">
          <div class="flex items-center gap-3 bg-surface/40 p-2 rounded-lg border border-outline-variant/20"><span class="material-symbols-outlined text-on-surface-variant text-[20px] bg-surface-variant rounded-full p-1.5">person</span><span class="text-body-md text-on-surface">${j.customer}</span></div>
          <div class="flex items-center gap-3 bg-surface/40 p-2 rounded-lg border border-outline-variant/20"><span class="material-symbols-outlined text-on-surface-variant text-[20px] bg-surface-variant rounded-full p-1.5">location_on</span><span class="text-body-md text-on-surface">${j.address}</span></div>
          <div class="flex items-center gap-2 text-label-md text-on-surface-variant"><span class="material-symbols-outlined text-[16px] text-primary">payments</span> ${j.payment}</div>
        </div>
        ${done ? '' : `<div class="mt-auto pt-2 flex gap-3 z-10">
          <button class="job-open flex-1 bg-primary text-white text-label-lg py-3 rounded-lg btn-press flex items-center justify-center gap-2 hover:bg-primary/90" data-id="${j.id}"><span class="material-symbols-outlined" style="font-variation-settings:'FILL' 1">map</span> Open Job</button>
          <a href="tel:${j.phone.replace(/\s/g, '')}" class="p-3 bg-surface-container-high rounded-lg text-primary border border-outline-variant/40 hover:bg-surface-variant btn-press"><span class="material-symbols-outlined">call</span></a>
        </div>`}
      </article>`;
    }).join('');
    $$('.job-open').forEach(b => b.onclick = () => location.hash = '#/job/' + b.dataset.id);
  }
  function wireJobs() {
    renderJobsGrid();
    $('#online-toggle').onchange = e => toast(e.target.checked ? 'You are now online' : 'You are offline', e.target.checked ? 'success' : 'info');
    $$('.job-tab').forEach(t => t.onclick = () => { jobTab = t.dataset.tab; $$('.job-tab').forEach(x => { const on = x.dataset.tab === jobTab; x.className = `job-tab flex-1 text-label-lg py-2 rounded-full transition-all ${on ? 'bg-primary text-white shadow-sm' : 'text-on-surface-variant'}`; }); renderJobsGrid(); });
  }

  /* ---------- RIDER: JOB DETAIL (OTP handover) ---------- */
  function viewJob(id) {
    const j = JOBS.active.find(x => x.id === id); if (!j) return notFound();
    return `
    <section class="fade-in max-w-xl mx-auto">
      <button data-back class="flex items-center gap-1 text-on-surface-variant hover:text-primary mb-stack-md text-label-lg"><span class="material-symbols-outlined">arrow_back</span> Back to jobs</button>
      <div class="rounded-2xl overflow-hidden border border-outline-variant/30 mb-stack-md relative h-48">
        ${img(IMG.map, 'Route map', 'w-full h-full object-cover opacity-70')}
        <div class="absolute inset-0 bg-gradient-to-t from-surface-dim to-transparent flex items-end p-4"><span class="bg-surface/80 backdrop-blur text-on-surface text-label-md px-3 py-1.5 rounded-full border border-outline-variant/40 flex items-center gap-1"><span class="material-symbols-outlined text-[16px] text-primary live-dot rounded-full">navigation</span> ${j.eta} · ${j.address.split(',').pop().trim()}</span></div>
      </div>
      <div class="glass-panel rounded-2xl p-5 border border-outline-variant/30">
        <div class="flex justify-between items-start mb-4 border-b border-outline-variant/30 pb-4">
          <div class="flex items-center gap-3"><div class="w-11 h-11 rounded-full bg-surface-container-highest flex items-center justify-center"><span class="material-symbols-outlined text-on-surface">person</span></div>
          <div><h4 class="font-display text-headline-sm text-on-surface">${j.customer}</h4><p class="text-label-md text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">call</span> ${j.phone}</p></div></div>
          <span class="bg-tertiary/20 text-tertiary px-3 py-1 rounded-full text-label-md border border-tertiary/30">${j.payment}</span>
        </div>
        <div class="mb-6 flex gap-3"><span class="material-symbols-outlined text-primary mt-1">location_on</span><div><p class="text-label-lg text-on-surface">${j.address}</p><p class="text-body-md text-on-surface-variant">Order #${j.id}</p></div></div>
        <div id="otp-box" class="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant border-dashed">
          <p class="text-label-md text-on-surface text-center mb-1">Customer Handover Verification</p>
          <p class="text-label-md text-on-surface-variant text-center mb-3">Demo code: <span class="text-primary font-bold">${j.otp}</span></p>
          <div class="flex justify-center gap-2 mb-4" id="otp-inputs">
            ${[0, 1, 2, 3].map(() => `<input maxlength="1" inputmode="numeric" class="otp-digit w-12 h-14 rounded-lg bg-surface text-center font-display text-headline-md text-on-surface border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none"/>`).join('')}
          </div>
          <button id="verify-otp" class="w-full py-3 bg-surface-bright text-on-surface text-label-lg rounded-lg flex justify-center items-center gap-2 border border-outline-variant/50 transition-colors"><span class="material-symbols-outlined">lock</span> Verify Handover</button>
        </div>
        <div id="job-success" class="hide bg-primary/10 rounded-xl p-6 border border-primary/30 flex-col items-center text-center">
          <div class="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white mb-4 shadow-lg shadow-primary/40"><span class="material-symbols-outlined text-3xl">check_circle</span></div>
          <h4 class="font-display text-headline-sm text-on-surface mb-1">Delivery Confirmed</h4>
          <p class="text-label-md text-on-surface-variant">Handover successful · payment collected.</p>
        </div>
        <div id="job-actions" class="flex gap-2 mt-4">
          <button class="flex-1 py-4 bg-primary text-white text-label-lg rounded-xl flex justify-center items-center gap-2 btn-press hover:bg-primary/90" onclick="alert('Opening turn-by-turn navigation…')"><span class="material-symbols-outlined">directions</span> Navigate</button>
          <a href="tel:${j.phone.replace(/\s/g, '')}" class="p-4 bg-surface-container-high text-on-surface rounded-xl border border-outline-variant btn-press"><span class="material-symbols-outlined">call</span></a>
        </div>
      </div>
    </section>`;
  }
  function wireJob(id) {
    const j = JOBS.active.find(x => x.id === id); if (!j) return;
    const inputs = $$('.otp-digit'), vbtn = $('#verify-otp');
    const check = () => inputs.every(i => i.value.length === 1);
    const paint = () => { const ok = check(); vbtn.classList.toggle('bg-primary', ok); vbtn.classList.toggle('text-white', ok); vbtn.classList.toggle('bg-surface-bright', !ok); };
    inputs.forEach((inp, i) => {
      inp.oninput = () => { inp.value = inp.value.replace(/\D/g, ''); if (inp.value && i < 3) inputs[i + 1].focus(); paint(); };
      inp.onkeydown = e => { if (e.key === 'Backspace' && !inp.value && i > 0) inputs[i - 1].focus(); };
    });
    vbtn.onclick = () => {
      if (!check()) return toast('Enter the 4-digit code', 'warn');
      const code = inputs.map(i => i.value).join('');
      if (code !== j.otp) return toast('Incorrect code — please retry', 'error');
      vbtn.innerHTML = '<span class="material-symbols-outlined animate-spin">sync</span> Verifying…';
      setTimeout(() => { $('#otp-box').classList.add('hide'); $('#job-actions').classList.add('hide'); const s = $('#job-success'); s.classList.remove('hide'); s.classList.add('flex', 'fade-in'); toast('Delivery #' + j.id + ' completed', 'success'); }, 1000);
    };
  }

  /* ---------- RIDER: EARNINGS ---------- */
  function viewEarnings() {
    const days = [['Mon', 2400], ['Tue', 3100], ['Wed', 1800], ['Thu', 3850], ['Fri', 4200], ['Sat', 5100], ['Sun', 3850]];
    const max = Math.max(...days.map(d => d[1]));
    const week = days.reduce((s, d) => s + d[1], 0);
    return `
    <section class="fade-in">
      <h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface mb-stack-md">Earnings</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-stack-lg">
        ${[['Today', money(3850), 'today', 'primary'], ['This week', money(week), 'date_range', 'tertiary'], ['Deliveries', '12', 'local_shipping', 'neutral'], ['Avg / trip', money(321), 'trending_up', 'neutral']].map(k => `
          <div class="glass-panel rounded-2xl p-5 border border-outline-variant/30"><div class="flex justify-between items-start mb-2"><span class="material-symbols-outlined ${k[3] === 'primary' ? 'text-primary' : k[3] === 'tertiary' ? 'text-tertiary' : 'text-on-surface-variant'}">${k[2]}</span></div><p class="text-label-md text-on-surface-variant mb-1">${k[0]}</p><p class="font-display text-headline-sm text-on-surface">${k[1]}</p></div>`).join('')}
      </div>
      <div class="glass-panel rounded-2xl p-6 mb-stack-lg">
        <h3 class="font-display text-headline-sm text-on-surface mb-6">This Week</h3>
        <div class="flex items-end justify-between gap-3 h-48">
          ${days.map(d => `<div class="flex-1 flex flex-col items-center gap-2 h-full justify-end"><div class="w-full bar-grow rounded-t-md ${d[1] === max ? 'bg-primary shadow-[0_0_15px_rgba(13,148,136,0.4)]' : 'bg-surface-container-highest'}" style="height:${(d[1] / max) * 100}%"></div><span class="text-label-md text-on-surface-variant">${d[0]}</span></div>`).join('')}
        </div>
      </div>
      <button id="cashout" class="w-full md:w-auto bg-tertiary text-on-tertiary px-6 py-4 rounded-xl text-label-lg btn-press flex items-center justify-center gap-2"><span class="material-symbols-outlined">account_balance_wallet</span> Cash out to M-Pesa</button>
    </section>`;
  }
  function wireEarnings() { $('#cashout').onclick = () => toast('KES 3,850 sent to your M-Pesa', 'success', 'payments'); }

  /* ---------- ATTENDANT: INVENTORY ---------- */
  let invFilter = 'all';
  function viewInventory() {
    const total = state.inventory.reduce((s, i) => s + i.stock, 0);
    const low = state.inventory.filter(i => i.badge === 'low').length;
    return `
    <section class="fade-in">
      <div class="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-stack-md">
        <div><h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">Inventory Hub</h2><p class="text-body-md text-on-surface-variant mt-1">Store HQ · Westlands · manage stock and listings.</p></div>
        <div class="flex gap-3">
          <button id="inv-scan" class="flex-1 md:flex-none flex items-center justify-center gap-2 border-2 border-error text-on-surface px-5 py-2.5 rounded-full text-label-lg hover:bg-error/10 btn-press"><span class="material-symbols-outlined">barcode_scanner</span> Scan</button>
          <button data-link="add-product" class="flex-1 md:flex-none flex items-center justify-center gap-2 bg-primary text-white px-5 py-2.5 rounded-full text-label-lg btn-press"><span class="material-symbols-outlined">add</span> New Item</button>
        </div>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-stack-md">
        <div class="bg-surface-container-highest rounded-2xl p-5 border border-outline-variant/30"><p class="text-label-md text-on-surface-variant uppercase tracking-wide mb-2">Total Units</p><p class="font-display text-headline-lg text-primary">${total}</p></div>
        <div class="bg-surface-container-highest rounded-2xl p-5 border border-error/40"><p class="text-label-md text-on-surface-variant uppercase tracking-wide mb-2">Low Stock</p><div class="flex items-center gap-2"><span class="material-symbols-outlined text-error">warning</span><span class="font-display text-headline-lg text-error">${low}</span></div></div>
        <div class="bg-surface-container-highest rounded-2xl p-5 border border-outline-variant/30"><p class="text-label-md text-on-surface-variant uppercase tracking-wide mb-2">SKUs</p><p class="font-display text-headline-lg text-on-surface">${state.inventory.length}</p></div>
        <div class="bg-surface-container-highest rounded-2xl p-5 border border-outline-variant/30"><p class="text-label-md text-on-surface-variant uppercase tracking-wide mb-2">Stock Value</p><p class="font-display text-headline-sm text-on-surface mt-1">${money(state.inventory.reduce((s, i) => s + i.price * i.stock, 0))}</p></div>
      </div>
      <div class="flex overflow-x-auto gap-2 pb-3 mb-stack-md hide-scrollbar" id="inv-chips">
        ${['all', 'dresses', 'shoes', 'bags', 'tops', 'low'].map(c => `<button data-f="${c}" class="inv-chip shrink-0 px-5 py-2 rounded-full text-label-lg whitespace-nowrap transition-colors ${invFilter === c ? 'bg-primary text-white' : c === 'low' ? 'bg-surface-container-high text-error border border-error/40' : 'bg-surface-container-high text-on-surface border border-outline-variant/40'}">${c === 'all' ? 'All Items' : c === 'low' ? 'Low Stock' : c[0].toUpperCase() + c.slice(1)}</button>`).join('')}
      </div>
      <div id="inv-grid" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"></div>
    </section>`;
  }
  function renderInvGrid() {
    let list = state.inventory.slice();
    if (invFilter === 'low') list = list.filter(i => i.badge === 'low');
    else if (invFilter !== 'all') list = list.filter(i => i.category === invFilter);
    const g = $('#inv-grid'); g.className = 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 stagger';
    g.innerHTML = list.map((it, idx) => {
      const realIdx = state.inventory.indexOf(it);
      const low = it.badge === 'low';
      return `
      <div class="bg-surface-container-highest rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all border ${low ? 'border-error/50' : 'border-outline-variant/30'} relative group">
        ${low ? `<span class="absolute top-3 left-3 z-10 bg-error text-white px-3 py-1.5 rounded-full text-label-md flex items-center gap-1 shadow-lg"><span class="material-symbols-outlined text-[14px]">warning</span> Low (${it.stock})</span>` : it.badge === 'new' ? '<span class="absolute top-3 left-3 z-10 bg-tertiary text-on-tertiary px-3 py-1.5 rounded-full text-label-md font-bold">New</span>' : ''}
        <div class="h-44 bg-surface-variant overflow-hidden">${img(it.image, it.name, 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500')}</div>
        <div class="p-4">
          <h3 class="font-display text-label-lg text-on-surface truncate">${it.name}</h3>
          <p class="text-label-md text-on-surface-variant">SKU: ${it.sku}</p>
          <div class="flex justify-between items-center mt-3">
            <span class="font-display text-headline-sm text-primary">${money(it.price)}</span>
            <span class="text-label-md ${low ? 'text-error bg-error/10' : 'text-on-surface-variant bg-surface-variant'} px-2.5 py-1 rounded-md font-medium">${it.stock} in stock</span>
          </div>
          <div class="flex gap-2 mt-3">
            <button class="restock flex-1 bg-surface-container text-primary text-label-md py-2 rounded-lg border border-primary/30 hover:bg-primary/10 btn-press" data-i="${realIdx}">+ Restock</button>
          </div>
        </div>
      </div>`;
    }).join('') || `<div class="col-span-full empty-state"><span class="material-symbols-outlined text-5xl text-on-surface-variant mb-3">inventory_2</span><p class="text-on-surface-variant">No items in this filter.</p></div>`;
    $$('.restock').forEach(b => b.onclick = () => { const it = state.inventory[+b.dataset.i]; it.stock += 10; if (it.stock > 3) it.badge = it.badge === 'low' ? null : it.badge; persist(); renderInvGrid(); toast('Restocked ' + it.name + ' (+10)', 'success'); });
  }
  function wireInventory() {
    renderInvGrid();
    $('#inv-scan').onclick = () => toast('Point camera at barcode…', 'info', 'barcode_scanner');
    $$('#inv-chips .inv-chip').forEach(c => c.onclick = () => { invFilter = c.dataset.f; $$('#inv-chips .inv-chip').forEach(x => { const on = x.dataset.f === invFilter; x.className = `inv-chip shrink-0 px-5 py-2 rounded-full text-label-lg whitespace-nowrap transition-colors ${on ? 'bg-primary text-white' : x.dataset.f === 'low' ? 'bg-surface-container-high text-error border border-error/40' : 'bg-surface-container-high text-on-surface border border-outline-variant/40'}`; }); renderInvGrid(); });
  }

  /* ---------- ATTENDANT: ADD PRODUCT ---------- */
  function viewAddProduct() {
    const fieldCls = 'w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-outline';
    return `
    <section class="fade-in max-w-3xl mx-auto">
      <button data-link="inventory" class="flex items-center gap-1 text-on-surface-variant hover:text-primary mb-stack-md text-label-lg"><span class="material-symbols-outlined">arrow_back</span> Inventory</button>
      <h1 class="font-display text-headline-lg text-primary mb-1">Add New Product</h1>
      <p class="text-body-md text-on-surface-variant mb-stack-lg">Create a new listing for the catalog.</p>
      <form id="add-form" class="space-y-stack-md">
        <section class="glass-panel p-6 rounded-2xl">
          <h2 class="font-display text-headline-sm text-on-surface mb-4">Media</h2>
          <div class="grid grid-cols-3 gap-4">
            <div class="col-span-2 aspect-[4/3] rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-lowest flex flex-col items-center justify-center hover:border-primary cursor-pointer group">
              <span class="material-symbols-outlined text-outline group-hover:text-primary text-3xl mb-2">add_photo_alternate</span>
              <span class="text-label-lg text-on-surface">Upload Primary Image</span><span class="text-label-md text-on-surface-variant">High-res JPG / PNG</span>
            </div>
            <div class="grid grid-rows-2 gap-4">
              <div class="rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-lowest flex items-center justify-center hover:border-primary cursor-pointer"><span class="material-symbols-outlined text-outline">add</span></div>
              <div class="rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-lowest flex items-center justify-center hover:border-primary cursor-pointer"><span class="material-symbols-outlined text-outline">add</span></div>
            </div>
          </div>
        </section>
        <section class="glass-panel p-6 rounded-2xl space-y-5">
          <h2 class="font-display text-headline-sm text-on-surface">Basic Details</h2>
          <div><label class="block text-label-md text-on-surface-variant mb-2">Product Name *</label><input name="name" required placeholder="e.g. Silk Velvet Evening Gown" class="${fieldCls}"/></div>
          <div><label class="block text-label-md text-on-surface-variant mb-2">Description</label><textarea name="desc" rows="3" placeholder="Materials, fit, aesthetic…" class="${fieldCls} resize-none"></textarea></div>
          <div class="grid grid-cols-2 gap-5">
            <div><label class="block text-label-md text-on-surface-variant mb-2">Price *</label><div class="relative"><span class="absolute left-4 top-1/2 -translate-y-1/2 text-label-lg text-on-surface-variant">KES</span><input name="price" type="number" required placeholder="0" class="${fieldCls} pl-14"/></div></div>
            <div><label class="block text-label-md text-on-surface-variant mb-2">Stock *</label><input name="stock" type="number" required placeholder="Quantity" class="${fieldCls}"/></div>
          </div>
        </section>
        <section class="glass-panel p-6 rounded-2xl space-y-5">
          <h2 class="font-display text-headline-sm text-on-surface">Organization</h2>
          <div><label class="block text-label-md text-on-surface-variant mb-3">Category</label><div class="flex flex-wrap gap-2" id="add-cats">
            ${['Dresses', 'Shoes', 'Bags', 'Accessories', 'Tops'].map((c, i) => `<button type="button" data-cat="${c}" class="add-cat px-4 py-2 rounded-full text-label-md border ${i === 0 ? 'bg-primary text-white border-primary' : 'border-outline-variant text-on-surface-variant hover:border-primary'}">${c}</button>`).join('')}
          </div></div>
          <div><label class="block text-label-md text-on-surface-variant mb-3">Available Sizes</label><div class="flex flex-wrap gap-2">
            ${['S', 'M', 'L', 'XL'].map(s => `<label class="cursor-pointer"><input type="checkbox" class="peer sr-only"/><span class="w-12 h-12 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary transition-colors">${s}</span></label>`).join('')}
          </div></div>
        </section>
        <section class="glass-panel p-6 rounded-2xl space-y-4">
          <h2 class="font-display text-headline-sm text-on-surface">Publishing Options</h2>
          ${[['Featured Product', 'Highlight on the homepage showcase'], ['Publish to Flash Sale', 'Include in the next 24hr drop']].map(o => `
          <label class="flex items-center justify-between cursor-pointer p-4 rounded-xl border border-outline-variant hover:bg-surface-variant/40 transition-colors">
            <div><span class="block text-label-lg text-on-surface font-bold">${o[0]}</span><span class="block text-label-md text-on-surface-variant mt-1">${o[1]}</span></div>
            <div class="relative"><input type="checkbox" class="peer sr-only"/><div class="w-11 h-6 bg-surface-container-highest rounded-full border border-outline-variant peer-checked:bg-primary peer-checked:border-primary transition-colors"></div><div class="absolute left-1 top-1 bg-on-surface-variant w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5 peer-checked:bg-white"></div></div>
          </label>`).join('')}
        </section>
        <div class="flex flex-col sm:flex-row gap-4 pt-2 pb-8">
          <button type="submit" class="flex-1 bg-primary text-white font-display text-headline-sm py-4 rounded-xl shadow-lg btn-press hover:bg-primary/90">Publish Product</button>
          <button type="button" id="save-draft" class="flex-1 border-2 border-outline-variant text-on-surface font-display text-headline-sm py-4 rounded-xl hover:bg-surface-variant btn-press">Save as Draft</button>
        </div>
      </form>
    </section>`;
  }
  function wireAddProduct() {
    let cat = 'Dresses';
    $$('#add-cats .add-cat').forEach(b => b.onclick = () => { cat = b.dataset.cat; $$('#add-cats .add-cat').forEach(x => { const on = x.dataset.cat === cat; x.className = `add-cat px-4 py-2 rounded-full text-label-md border ${on ? 'bg-primary text-white border-primary' : 'border-outline-variant text-on-surface-variant hover:border-primary'}`; }); });
    $('#save-draft').onclick = () => toast('Saved as draft', 'info', 'save');
    $('#add-form').onsubmit = e => {
      e.preventDefault();
      const f = e.target;
      if (!f.name.value || !f.price.value || !f.stock.value) return toast('Fill in required fields', 'warn');
      const catId = cat.toLowerCase();
      state.inventory.unshift({ name: f.name.value, sku: catId.slice(0, 2).toUpperCase() + '-' + Math.floor(100 + Math.random() * 899) + '-NW', price: +f.price.value, stock: +f.stock.value, category: catId === 'accessories' ? 'accessories' : catId, image: IMG.blouse, badge: +f.stock.value <= 3 ? 'low' : 'new' });
      persist();
      toast(f.name.value + ' published!', 'success');
      location.hash = '#/inventory';
    };
  }

  /* ---------- MANAGER: INSIGHTS ---------- */
  function viewInsights() {
    const I = INSIGHTS, max = Math.max(...I.weekly);
    const toneCls = t => t === 'primary' ? 'text-primary' : t === 'tertiary' ? 'text-tertiary' : 'text-on-surface-variant';
    return `
    <section class="fade-in">
      <header class="mb-stack-md"><h1 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">Manager Insights</h1><p class="text-body-md text-on-surface-variant mt-1">Real-time performance & predictive analytics.</p></header>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-stack-lg">
        ${I.kpis.map(k => `<div class="glass-panel rounded-2xl p-5 shadow-lg"><div class="flex justify-between items-start mb-2"><span class="text-label-md text-on-surface-variant uppercase tracking-widest">${k.label}</span><span class="material-symbols-outlined ${toneCls(k.tone)}">${k.icon}</span></div><div class="font-display text-headline-md ${k.tone === 'primary' ? 'text-primary' : 'text-on-surface'} mb-1">${k.value}</div><div class="flex items-center gap-1"><span class="material-symbols-outlined text-[15px] ${toneCls(k.tone)}">trending_up</span><span class="text-label-md ${toneCls(k.tone)}">${k.delta}</span></div></div>`).join('')}
      </div>
      <div class="grid md:grid-cols-3 gap-stack-md mb-stack-lg">
        <div class="md:col-span-2 glass-panel rounded-2xl p-6 shadow-lg">
          <div class="flex justify-between items-center mb-6"><div><h2 class="font-display text-headline-sm text-on-surface">Weekly Sales Volume</h2><p class="text-label-md text-on-surface-variant mt-1">KES, last 7 days</p></div><span class="bg-primary/10 text-primary px-3 py-1 rounded-full text-label-md border border-primary/20">+12.5%</span></div>
          <div class="flex items-end justify-between gap-2 md:gap-4 h-56">
            ${I.weekly.map((v, i) => `<div class="flex-1 flex flex-col items-center gap-2 h-full justify-end"><div class="w-full bar-grow rounded-t-md ${v === max ? 'bg-primary shadow-[0_0_20px_rgba(13,148,136,0.4)]' : 'bg-surface-container-highest hover:bg-primary/50'} transition-colors" style="height:${v}%"></div><span class="text-label-md text-on-surface-variant">${I.weekDays[i]}</span></div>`).join('')}
          </div>
        </div>
        <div class="glass-panel rounded-2xl p-6 shadow-lg border-t-2 border-t-primary/50 relative overflow-hidden">
          <div class="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 blur-3xl rounded-full"></div>
          <div class="flex items-center gap-2 mb-4 relative z-10"><span class="material-symbols-outlined text-primary">auto_awesome</span><h2 class="font-display text-headline-sm text-on-surface">Predictive AI</h2></div>
          <div class="flex flex-col gap-3 relative z-10">
            ${I.alerts.map(a => `<div class="bg-surface-container-high p-4 rounded-lg border-l-4 ${a.tone === 'primary' ? 'border-l-primary' : 'border-l-tertiary'} flex gap-3 items-start hover:bg-surface-bright transition-colors">
              <span class="material-symbols-outlined ${a.tone === 'primary' ? 'text-primary' : 'text-tertiary'} mt-0.5">${a.icon}</span>
              <div class="flex-1"><div class="flex justify-between items-center mb-1"><h3 class="text-label-lg text-on-surface font-bold">${a.title}</h3><span class="text-[10px] uppercase font-bold ${a.tone === 'primary' ? 'text-primary' : 'text-tertiary'}">${a.level}</span></div>
              <p class="text-label-md text-on-surface-variant ${a.action ? 'mb-3' : ''}">${a.body}</p>
              ${a.action ? `<button class="insight-action w-full bg-surface-container-highest hover:bg-tertiary/20 ${a.tone === 'primary' ? 'text-primary' : 'text-tertiary'} px-4 py-1.5 rounded-md text-label-md border ${a.tone === 'primary' ? 'border-primary/20' : 'border-tertiary/20'} btn-press">${a.action}</button>` : ''}</div></div>`).join('')}
          </div>
        </div>
      </div>
    </section>`;
  }
  function wireInsights() { $$('.insight-action').forEach(b => b.onclick = () => toast('Action queued: ' + b.textContent, 'success')); }

  /* ---------- MANAGER: FLEET ---------- */
  function viewFleet() {
    const active = ORDERS.filter(o => o.status !== 'delivered');
    return `
    <section class="fade-in">
      <h2 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface mb-stack-md">Live Fleet</h2>
      <div class="rounded-2xl overflow-hidden relative h-72 border border-outline-variant/30 mb-stack-lg">
        ${img(IMG.map, 'Nairobi fleet map', 'w-full h-full object-cover opacity-70')}
        <div class="absolute inset-0 bg-gradient-to-t from-surface-dim to-transparent flex items-end p-5">
          <div class="flex flex-wrap gap-2">
            ${INSIGHTS.fleet.map(f => `<span class="flex items-center gap-1.5 bg-surface/80 backdrop-blur text-on-surface text-label-md px-3 py-1.5 rounded-full border border-outline-variant/40"><span class="w-2 h-2 rounded-full bg-primary live-dot"></span> ${f.area} (${f.count})</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-stack-lg">
        ${[['Riders online', '842', 'two_wheeler'], ['In transit', '37', 'local_shipping'], ['Avg ETA', '18 min', 'schedule'], ['On-time', '98%', 'verified']].map(k => `<div class="glass-panel rounded-2xl p-5"><span class="material-symbols-outlined text-primary mb-2">${k[2]}</span><p class="text-label-md text-on-surface-variant">${k[0]}</p><p class="font-display text-headline-sm text-on-surface">${k[1]}</p></div>`).join('')}
      </div>
      ${sectionTitle('Active Deliveries')}
      <div class="flex flex-col gap-stack-md">${active.length ? active.map(orderTrackerCard).join('') : '<p class="text-on-surface-variant">No active deliveries.</p>'}</div>
    </section>`;
  }

  /* ---------- ACCOUNT (shared) ---------- */
  function viewAccount() {
    const cur = ROLES.find(r => r.id === state.role);
    return `
    <section class="fade-in max-w-2xl mx-auto">
      <div class="flex items-center gap-4 mb-stack-lg">
        <div class="w-20 h-20 rounded-full flex items-center justify-center text-white font-display text-headline-md shrink-0" style="background:linear-gradient(135deg,#14b8a6,#0d9488)">S</div>
        <div><h2 class="font-display text-headline-md text-on-surface">Sarah Wanjiru</h2><p class="text-body-md text-on-surface-variant">kithinjiz@gmail.com</p><span class="inline-flex items-center gap-1 mt-1 bg-primary/10 text-primary px-3 py-0.5 rounded-full text-label-md"><span class="material-symbols-outlined text-[14px]">${cur.icon}</span> ${cur.label}</span></div>
      </div>
      <div class="glass-panel rounded-2xl divide-y divide-outline-variant/20 mb-stack-md overflow-hidden">
        ${[['person', 'Edit profile'], ['location_on', 'Delivery addresses'], ['payments', 'M-Pesa & payment'], ['notifications', 'Notifications'], ['help', 'Help & support']].map(r => `<button class="acct-row w-full flex items-center gap-4 p-4 hover:bg-surface-variant/40 transition-colors text-left"><span class="material-symbols-outlined text-on-surface-variant">${r[0]}</span><span class="flex-1 text-body-md text-on-surface">${r[1]}</span><span class="material-symbols-outlined text-on-surface-variant">chevron_right</span></button>`).join('')}
      </div>
      <div class="glass-panel rounded-2xl p-4 mb-stack-md flex items-center justify-between">
        <div class="flex items-center gap-3"><span class="material-symbols-outlined text-on-surface-variant">dark_mode</span><span class="text-body-md text-on-surface">Dark theme</span></div>
        <button id="acct-theme" class="relative w-11 h-6 rounded-full transition-colors ${state.theme === 'dark' ? 'bg-primary' : 'bg-surface-container-highest'}"><span class="absolute top-0.5 ${state.theme === 'dark' ? 'left-[22px]' : 'left-0.5'} w-5 h-5 rounded-full bg-white transition-all"></span></button>
      </div>
      <p class="text-label-md text-on-surface-variant uppercase tracking-widest mb-2 px-1">Switch workspace</p>
      <div class="grid grid-cols-2 gap-3 mb-stack-lg">
        ${ROLES.map(r => `<button data-role="${r.id}" class="acct-role flex items-center gap-3 p-4 rounded-2xl border ${state.role === r.id ? 'border-primary bg-primary/10' : 'border-outline-variant/30 hover:border-primary/50'} transition-colors"><span class="material-symbols-outlined ${state.role === r.id ? 'text-primary' : 'text-on-surface-variant'}">${r.icon}</span><span class="text-label-lg text-on-surface text-left">${r.label.replace(' View', '')}</span></button>`).join('')}
      </div>
      <button id="acct-signout" class="w-full border border-error/40 text-error py-3.5 rounded-xl text-label-lg hover:bg-error/10 btn-press">Sign out</button>
    </section>`;
  }
  function wireAccount() {
    $$('.acct-row').forEach(b => b.onclick = () => {
      const label = b.textContent.trim();
      if (label === 'Help & support') return location.hash = '#/support';
      toast('Opening ' + label + '…', 'info');
    });
    $('#acct-theme').onclick = toggleTheme;
    $$('.acct-role').forEach(b => b.onclick = () => switchRole(b.dataset.role));
    $('#acct-signout').onclick = () => toast('Signed out (demo)', 'info', 'logout');
  }

  /* ---------- Shared helpers ---------- */
  function emptyState(icon, title, sub, cta, link) {
    return `<section class="fade-in"><div class="empty-state glass-panel rounded-2xl">
      <div class="w-20 h-20 rounded-full bg-surface-container-high flex items-center justify-center mb-5"><span class="material-symbols-outlined text-4xl text-on-surface-variant">${icon}</span></div>
      <h2 class="font-display text-headline-sm text-on-surface mb-2">${title}</h2><p class="text-body-md text-on-surface-variant mb-6 max-w-xs">${sub}</p>
      <button data-link="${link}" class="bg-primary text-white px-6 py-3 rounded-xl text-label-lg btn-press">${cta}</button></div></section>`;
  }
  function notFound() { return emptyState('error', 'Not found', 'We couldn’t find that page.', 'Go home', ROLES.find(r => r.id === state.role).home); }

  /* ============================================================
     CUSTOMER SERVICE — HELP CENTER (view)
     ============================================================ */
  let faqQuery = '';
  function viewSupport() {
    const wa = `https://wa.me/${SUPPORT.whatsapp}?text=${encodeURIComponent('Hi Hidden Gem, I need help with…')}`;
    const channels = [
      { id: 'chat', icon: 'chat', tone: 'primary', title: 'Live Chat', sub: 'Concierge online now', tag: 'Online' },
      { id: 'wa', icon: 'sms', tone: 'wa', title: 'WhatsApp', sub: SUPPORT.phone, href: wa },
      { id: 'call', icon: 'call', tone: 'tertiary', title: 'Call us', sub: SUPPORT.phone, href: `tel:${SUPPORT.phone.replace(/\s/g, '')}` },
      { id: 'email', icon: 'mail', tone: 'neutral', title: 'Email', sub: SUPPORT.email, href: `mailto:${SUPPORT.email}` }
    ];
    const toneCls = { primary: 'text-primary', tertiary: 'text-tertiary', wa: 'text-[#43B02A]', neutral: 'text-on-surface-variant' };
    return `
    <section class="fade-in max-w-4xl mx-auto">
      <header class="mb-stack-lg text-center md:text-left">
        <p class="text-label-md text-primary uppercase tracking-widest mb-2">We’re here for you</p>
        <h1 class="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">Help &amp; Support</h1>
        <p class="text-body-md text-on-surface-variant mt-2">Real answers, real people. Reach the Gem Concierge any way you like.</p>
      </header>

      <!-- contact channels -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-stack-lg stagger">
        ${channels.map(c => {
          const inner = `
            <div class="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center mb-3 ${toneCls[c.tone]}"><span class="material-symbols-outlined">${c.icon}</span></div>
            <h3 class="font-display text-label-lg text-on-surface flex items-center gap-2">${c.title}${c.tag ? `<span class="text-[10px] uppercase tracking-wide bg-primary/15 text-primary px-2 py-0.5 rounded-full flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-primary live-dot"></span>${c.tag}</span>` : ''}</h3>
            <p class="text-label-md text-on-surface-variant mt-1 truncate w-full">${c.sub}</p>`;
          return c.href
            ? `<a href="${c.href}" ${c.id === 'wa' ? 'target="_blank" rel="noopener"' : ''} class="glass-panel rounded-2xl p-4 flex flex-col items-start hover:border-primary/50 hover:-translate-y-0.5 transition-all btn-press">${inner}</a>`
            : `<button data-support="${c.id}" class="support-ch glass-panel rounded-2xl p-4 flex flex-col items-start text-left hover:border-primary/50 hover:-translate-y-0.5 transition-all btn-press">${inner}</button>`;
        }).join('')}
      </div>

      <!-- FAQ -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-stack-md">
        <h2 class="font-display text-headline-md text-on-surface">Frequently asked</h2>
        <div class="flex items-center gap-2 bg-surface-container border border-outline-variant/40 rounded-full px-4 py-2 w-full md:w-72 focus-within:border-primary">
          <span class="material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
          <input id="faq-search" value="${esc(faqQuery)}" placeholder="Search help articles…" class="flex-1 bg-transparent outline-none text-on-surface text-label-lg placeholder:text-on-surface-variant"/>
        </div>
      </div>
      <div id="faq-list" class="flex flex-col gap-3 mb-stack-lg"></div>

      <!-- still need help -->
      <div class="glass-panel rounded-2xl p-6 md:p-8 mb-stack-lg">
        <div class="flex items-center gap-3 mb-1">
          <span class="material-symbols-outlined text-primary">forum</span>
          <h2 class="font-display text-headline-sm text-on-surface">Still need help?</h2>
        </div>
        <p class="text-body-md text-on-surface-variant mb-6">Send us a message and a concierge will get back to you within a few hours.</p>
        <form id="support-form" class="space-y-stack-md">
          <div class="grid md:grid-cols-2 gap-4">
            <div><label class="block text-label-md text-on-surface-variant mb-2">Your name</label><input name="name" value="Sarah Wanjiru" class="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"/></div>
            <div><label class="block text-label-md text-on-surface-variant mb-2">Order number <span class="text-on-surface-variant/60">(optional)</span></label><input name="order" placeholder="e.g. HDN-892" class="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none placeholder:text-outline"/></div>
          </div>
          <div><label class="block text-label-md text-on-surface-variant mb-2">Topic</label>
            <select name="topic" class="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-on-surface focus:border-primary outline-none">
              <option>Order &amp; delivery</option><option>Returns &amp; refunds</option><option>Payments</option><option>Product question</option><option>Something else</option>
            </select></div>
          <div><label class="block text-label-md text-on-surface-variant mb-2">How can we help? *</label><textarea name="message" rows="4" required placeholder="Tell us what’s going on…" class="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-none placeholder:text-outline"></textarea></div>
          <button type="submit" class="w-full md:w-auto bg-primary text-white font-display text-headline-sm px-8 py-4 rounded-xl btn-press shadow-lg flex items-center justify-center gap-2"><span class="material-symbols-outlined">send</span> Send message</button>
        </form>
      </div>

      <!-- support hours -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-label-md text-on-surface-variant pb-4">
        <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-[18px] text-primary">schedule</span> ${SUPPORT.hours}</span>
        <span class="hidden sm:inline opacity-40">·</span>
        <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-[18px] text-primary">verified_user</span> Average reply under 10 minutes</span>
      </div>
    </section>`;
  }
  function renderFaqList() {
    const q = faqQuery.trim().toLowerCase();
    const list = q ? SUPPORT.faqs.filter(f => (f.q + ' ' + f.a + ' ' + f.cat).toLowerCase().includes(q)) : SUPPORT.faqs;
    const el = $('#faq-list'); if (!el) return;
    el.innerHTML = list.length ? list.map(f => `
      <details class="faq-item glass-panel rounded-2xl overflow-hidden">
        <summary class="flex items-center gap-3 p-4 md:p-5 text-on-surface select-none">
          <span class="material-symbols-outlined text-primary shrink-0">${f.icon}</span>
          <span class="flex-1 font-display text-label-lg">${f.q}</span>
          <span class="material-symbols-outlined faq-chevron text-on-surface-variant">expand_more</span>
        </summary>
        <div class="px-4 md:px-5 pb-5 pl-[52px] md:pl-[60px] text-body-md text-on-surface-variant">${f.a}</div>
      </details>`).join('')
      : `<div class="empty-state glass-panel rounded-2xl"><span class="material-symbols-outlined text-4xl text-on-surface-variant mb-3">search_off</span><p class="text-on-surface-variant">No articles match “${esc(faqQuery)}”. Try the live chat below.</p></div>`;
  }
  function wireSupport() {
    renderFaqList();
    $('#faq-search') && ($('#faq-search').oninput = e => { faqQuery = e.target.value; renderFaqList(); });
    $$('.support-ch').forEach(b => b.onclick = () => { if (b.dataset.support === 'chat') openChat(); });
    $('#support-form') && ($('#support-form').onsubmit = e => {
      e.preventDefault();
      if (!e.target.message.value.trim()) return toast('Add a short message first', 'warn');
      const ref = 'TKT-' + Math.floor(1000 + Math.random() * 8999);
      e.target.reset();
      toast('Message sent · ref ' + ref, 'success', 'mark_email_read');
    });
  }

  /* ============================================================
     CUSTOMER SERVICE — LIVE CHAT WIDGET
     ============================================================ */
  let chatStarted = false, chatTyping = false;
  const CHAT_REPLIES = {
    track:    'You can follow every order live under <b>Orders</b> — each step from “Order Placed” to “Delivered” updates in real time, and your rider’s name shows once dispatched. Want me to open it for you?',
    returns:  'No problem! We offer <b>7-day returns</b> on unworn items with tags. Tell me your order number and I’ll arrange a free pickup right away. 💚',
    payment:  'We use <b>M-Pesa</b> — at checkout you’ll get an STK push; just enter your PIN to authorise. You’re only charged once you confirm. Having trouble with a payment?',
    delivery: 'Delivery within Nairobi is <b>complimentary</b> and usually same-day or next-day. Outlying areas take 2–3 working days. Where are we delivering to?',
    agent:    'Connecting you to a human concierge… 👩🏽‍💼 <b>Mary</b> from our care team will join this chat shortly. Meanwhile, how can I help?',
    hi:       'Hi Sarah! 👋 Welcome to Hidden Gem care. I can help with orders, returns, payments and delivery. What do you need a hand with today?',
    thanks:   'Anytime! ✨ Is there anything else I can help you with?',
    default:  'Thanks for that! A concierge will review your message. In the meantime you might find a quick answer in our <a href="#/support">Help Center</a>, or pick one of the options below.'
  };
  function chatTime() {
    const d = new Date();
    return d.toLocaleTimeString('en-KE', { hour: '2-digit', minute: '2-digit' });
  }
  function chatAppend(who, html) {
    const log = $('#chat-log'); if (!log) return;
    const el = document.createElement('div');
    el.className = `chat-msg ${who}`;
    el.innerHTML = `${html}<span class="chat-time">${chatTime()}</span>`;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
  }
  function chatShowTyping() {
    const log = $('#chat-log'); if (!log) return;
    chatTyping = true;
    const el = document.createElement('div');
    el.id = 'chat-typing';
    el.className = 'chat-msg bot';
    el.innerHTML = '<span class="chat-typing"><span></span><span></span><span></span></span>';
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
  }
  function chatHideTyping() { const t = $('#chat-typing'); if (t) t.remove(); chatTyping = false; }
  function renderChatQuick() {
    const q = $('#chat-quick'); if (!q) return;
    q.innerHTML = SUPPORT.quickReplies.map(r => `<button class="chat-chip" data-key="${r.key}">${r.label}</button>`).join('');
    $$('#chat-quick .chat-chip').forEach(b => b.onclick = () => sendChat(b.textContent, b.dataset.key));
  }
  function botReply(text, key) {
    let reply = CHAT_REPLIES.default;
    const t = (text || '').toLowerCase();
    if (key && CHAT_REPLIES[key]) reply = CHAT_REPLIES[key];
    else if (/\b(hi|hello|hey|jambo|sasa)\b/.test(t)) reply = CHAT_REPLIES.hi;
    else if (/track|where.*order|order status|delivered/.test(t)) reply = CHAT_REPLIES.track;
    else if (/return|refund|exchange|wrong size/.test(t)) reply = CHAT_REPLIES.returns;
    else if (/pay|mpesa|m-pesa|card|charge|stk/.test(t)) reply = CHAT_REPLIES.payment;
    else if (/deliver|shipping|ship|when.*arrive|rider/.test(t)) reply = CHAT_REPLIES.delivery;
    else if (/agent|human|person|representative|talk/.test(t)) reply = CHAT_REPLIES.agent;
    else if (/thank|asante|cheers/.test(t)) reply = CHAT_REPLIES.thanks;
    chatShowTyping();
    setTimeout(() => { chatHideTyping(); chatAppend('bot', reply); }, 900 + Math.random() * 700);
  }
  function sendChat(text, key) {
    text = (text || '').trim(); if (!text) return;
    chatAppend('me', esc(text));
    botReply(text, key);
  }
  function openChat() {
    const w = $('#chat-widget'), o = $('#chat-overlay');
    o.classList.remove('hidden');
    w.classList.remove('hidden'); w.classList.add('flex');
    $('#help-fab').classList.add('hide-fab');
    if (window.matchMedia('(max-width: 767px)').matches) document.body.classList.add('lock');
    if (!chatStarted) {
      chatStarted = true;
      renderChatQuick();
      chatShowTyping();
      setTimeout(() => { chatHideTyping(); chatAppend('bot', CHAT_REPLIES.hi); }, 700);
    }
    setTimeout(() => $('#chat-input') && $('#chat-input').focus(), 100);
  }
  function closeChat() {
    const w = $('#chat-widget'), o = $('#chat-overlay');
    o.classList.add('hidden');
    w.classList.add('hidden'); w.classList.remove('flex');
    $('#help-fab').classList.remove('hide-fab');
    document.body.classList.remove('lock');
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  const ROUTES = {
    home:        { render: viewHome,        wire: wireHome,       roles: ['customer'] },
    shop:        { render: viewShop,        wire: wireShop,       roles: ['customer'] },
    cart:        { render: viewCart,        wire: wireCart,       roles: ['customer'] },
    orders:      { render: viewOrders,      wire: () => {},       roles: ['customer'] },
    wishlist:    { render: viewWishlist,    wire: wireProductCards, roles: ['customer'] },
    jobs:        { render: viewJobs,        wire: wireJobs,       roles: ['rider'] },
    earnings:    { render: viewEarnings,    wire: wireEarnings,   roles: ['rider'] },
    inventory:   { render: viewInventory,   wire: wireInventory,  roles: ['attendant', 'manager'] },
    'add-product':{ render: viewAddProduct, wire: wireAddProduct, roles: ['attendant'] },
    insights:    { render: viewInsights,    wire: wireInsights,   roles: ['manager'] },
    fleet:       { render: viewFleet,       wire: () => {},       roles: ['manager'] },
    account:     { render: viewAccount,     wire: wireAccount,    roles: ['customer', 'rider', 'attendant', 'manager'] },
    support:     { render: viewSupport,     wire: wireSupport,    roles: ['customer', 'rider', 'attendant', 'manager'] }
  };

  function parseHash() {
    const raw = (location.hash || '#/home').replace(/^#\/?/, '');
    const [path, query] = raw.split('?');
    const seg = path.split('/');
    return { base: seg[0] || 'home', param: seg[1], params: new URLSearchParams(query || '') };
  }

  function render() {
    const { base, param, params } = parseHash();
    const root = $('#view-root');

    // dynamic routes
    if (base === 'product') { root.innerHTML = viewProduct(param); wireProduct(param); finishRender('product'); return; }
    if (base === 'job')     { root.innerHTML = viewJob(param);     wireJob(param);     finishRender('job'); return; }

    const r = ROUTES[base];
    if (!r) { root.innerHTML = notFound(); finishRender(base); return; }
    // role guard — redirect to role's home if not allowed
    if (!r.roles.includes(state.role)) { location.hash = '#/' + ROLES.find(x => x.id === state.role).home; return; }

    root.innerHTML = r.render(params);
    r.wire();
    finishRender(base);
  }
  function finishRender(base) {
    highlightNav(base);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    wireDynamicLinks();
  }
  function wireDynamicLinks() {
    $$('[data-link]').forEach(b => { if (b._linked) return; b._linked = true; b.addEventListener('click', () => { location.hash = '#/' + b.dataset.link; }); });
    $$('[data-back]').forEach(b => { if (b._linked) return; b._linked = true; b.addEventListener('click', () => history.length > 1 ? history.back() : (location.hash = '#/' + ROLES.find(r => r.id === state.role).home)); });
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    applyTheme();
    renderRoleNav();
    renderBottomNav();
    $$('.customer-only').forEach(e => e.classList.toggle('hide', state.role !== 'customer'));
    syncBadges();

    // shell events
    $('#menu-btn').onclick = openDrawer;
    $('#close-drawer').onclick = closeDrawer;
    $('#drawer-overlay').onclick = closeDrawer;
    $('#theme-toggle').onclick = toggleTheme;
    $('#search-btn').onclick = openSearch;
    $('#close-search').onclick = closeSearch;
    $('#search-input').oninput = runSearch;
    $('#avatar-btn').onclick = () => { location.hash = '#/account'; };

    // support / live chat
    $('#help-fab').onclick = openChat;
    $('#chat-close').onclick = closeChat;
    $('#chat-overlay').onclick = closeChat;
    $('#chat-help-link').onclick = () => { closeChat(); location.hash = '#/support'; };
    $('#chat-form').onsubmit = e => { e.preventDefault(); const i = $('#chat-input'); sendChat(i.value); i.value = ''; };

    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); closeSearch(); closeMpesa(); closeChat(); } });

    // delegate quick-links & nav (re-rendered) via capture on drawer/navs
    document.body.addEventListener('click', e => {
      const link = e.target.closest('[data-link]');
      if (link && (link.closest('#quick-links') || link.closest('#bottom-nav') || link.closest('#desktop-nav') || link.closest('#top-bar'))) {
        location.hash = '#/' + link.dataset.link;
        if (link.closest('#quick-links')) closeDrawer();
      }
    });

    // ensure starting route matches role
    if (!location.hash || location.hash === '#/') location.hash = '#/' + ROLES.find(r => r.id === state.role).home;

    window.addEventListener('hashchange', render);
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
