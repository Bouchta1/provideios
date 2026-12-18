/* provideios storefront — app.js */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var ICONS = {
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.6 6.1 20.7l1.2-6.6L2.5 9.5l6.6-.9z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2l1.5 3H21l-2.4 8.4a2 2 0 01-1.9 1.4H9.3a2 2 0 01-1.9-1.4L4.6 5.2A2 2 0 002.7 4H2"/><circle cx="9.5" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M19.1 4.9l-1.6 1.6M6.5 17.5l-1.6 1.6"/></svg>',
    feather: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 3.8a6 6 0 00-8.5 0L4 11.5V20h8.5l7.7-7.7a6 6 0 000-8.5z"/><path d="M16 8L8 16M12.5 6.5l-6 6M14 12.5l-6 6"/></svg>',
    drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5s6 6.4 6 11a6 6 0 11-12 0c0-4.6 6-11 6-11z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6.5h11v9H2zM13 9.5h4.5l3.5 3.4v2.6h-8z"/><circle cx="6" cy="18" r="1.7"/><circle cx="17" cy="18" r="1.7"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l7.5 3v5.7c0 4.6-3.1 8.2-7.5 9.7-4.4-1.5-7.5-5.1-7.5-9.7V5.8z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/></svg>',
    return: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 3.5v5h5"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.6-.9-2.2-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.8 3.3.7.5-.1 1.6-.7 1.9-1.3.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.6-.4z"/><path d="M12 2.2C6.6 2.2 2.2 6.6 2.2 12c0 1.9.5 3.6 1.4 5.1L2 22l5.1-1.5A9.7 9.7 0 0012 21.8c5.4 0 9.8-4.4 9.8-9.8S17.4 2.2 12 2.2zm0 17.8c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .9.9-2.9-.2-.3A7.9 7.9 0 014 12a8 8 0 1116 0 8 8 0 01-8 8z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.7V21z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3h-2.7v11.6a2.2 2.2 0 11-2.2-2.2c.2 0 .4 0 .6.1V9.7a5 5 0 103.9 4.9V8.3a5.6 5.6 0 003.4 1.2V6.8a3.3 3.3 0 01-3-3.8z"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>'
  };

  var CITIES = ['طنجة', 'تطوان', 'الرباط', 'سلا', 'الدار البيضاء', 'المحمدية', 'القنيطرة', 'فاس', 'مكناس', 'مراكش', 'أكادير', 'وجدة', 'الجديدة', 'بني ملال', 'خريبكة', 'آسفي', 'تازة', 'الناظور', 'الحسيمة', 'العرائش', 'أصيلة', 'خنيفرة', 'ورزازات', 'تارودانت', 'إنزكان', 'تزنيت', 'العيون', 'الداخلة', 'الصويرة', 'أزرو', 'إفران', 'برشيد', 'سطات', 'تيفلت', 'تمارة', 'الرشيدية', 'كلميم', 'سيدي إفني', 'الفقيه بن صالح', 'أزيلال', 'شفشاون', 'وزان', 'تاوريرت', 'جرادة', 'طانطان', 'بوجدور', 'السمارة', 'ميدلت', 'بولمان', 'أخرى'];

  var DEFAULT = JSON.parse(document.getElementById('content-default').textContent);
  var C = DEFAULT;

  function isObj(v) { return v && typeof v === 'object' && !Array.isArray(v); }
  function merge(base, over) {
    var out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
    if (!isObj(over)) return out;
    Object.keys(over).forEach(function (k) {
      var b = out[k], o = over[k];
      if (isObj(b) && isObj(o)) out[k] = merge(b, o);
      else if (o !== undefined && o !== null) out[k] = o;
    });
    return out;
  }
  function get(path) {
    return path.split('.').reduce(function (o, k) { return (o == null ? o : o[k]); }, C);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) { return Number(n || 0).toLocaleString('en-US'); }
  function stars(n) {
    var out = '', i;
    for (i = 1; i <= 5; i++) out += '<span style="opacity:' + (i <= n ? 1 : .22) + '">' + ICONS.star + '</span>';
    return out;
  }

  /* ---------- state ---------- */
  var LS_CART = 'provideios_cart_v1';
  var LS_ORDERS = 'provideios_orders_v1';
  var state = { sizeId: null, qty: 1, cart: [], lastOrder: null };

  function loadCart() {
    try { state.cart = JSON.parse(localStorage.getItem(LS_CART) || '[]') || []; } catch (e) { state.cart = []; }
    if (!Array.isArray(state.cart)) state.cart = [];
  }
  function saveCart() {
    try { localStorage.setItem(LS_CART, JSON.stringify(state.cart)); } catch (e) {}
  }
  function sizes() { return (get('product.sizes') || []); }
  function currentSize() {
    var list = sizes();
    for (var i = 0; i < list.length; i++) if (String(list[i].id) === String(state.sizeId)) return list[i];
    return list[0];
  }
  function totals() {
    var sub = state.cart.reduce(function (s, it) { return s + it.price * it.qty; }, 0);
    var fee = Number(get('site.deliveryFee') || 0);
    var freeFrom = Number(get('site.freeDeliveryFrom') || 0);
    var ship = (freeFrom > 0 && sub >= freeFrom) || sub === 0 ? 0 : fee;
    return { sub: sub, ship: ship, total: sub + ship, freeFrom: freeFrom };
  }

  /* ---------- render: text + media bindings ---------- */
  function applyContent(c) {
    C = c;
    var root = document.documentElement.style;
    if (c.colors) {
      root.setProperty('--pink', c.colors.pink);
      root.setProperty('--pink-deep', c.colors.pinkDeep);
      root.setProperty('--gold', c.colors.gold);
      root.setProperty('--cream', c.colors.cream);
      root.setProperty('--brown', c.colors.brown);
    }
    $$('[data-c]').forEach(function (el) {
      var v = get(el.getAttribute('data-c'));
      if (v !== undefined && v !== null && typeof v !== 'object') el.textContent = v;
    });
    $$('[data-img]').forEach(function (el) {
      var v = get(el.getAttribute('data-img'));
      if (v) { el.setAttribute('src', v); }
    });
    $$('[data-href]').forEach(function (el) {
      var v = get(el.getAttribute('data-href'));
      if (v) el.setAttribute('href', v);
    });
    $$('[data-html]').forEach(function (el) {
      var v = get(el.getAttribute('data-html'));
      if (v) el.innerHTML = v;
    });
    document.title = get('site.seoTitle') || document.title;
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', get('site.seoDescription') || '');
    var ogt = $('meta[property="og:title"]'); if (ogt) ogt.setAttribute('content', get('site.seoTitle') || '');
    var ogd = $('meta[property="og:description"]'); if (ogd) ogd.setAttribute('content', get('site.seoDescription') || '');
    var ogi = $('meta[property="og:image"]'); if (ogi) ogi.setAttribute('content', get('site.ogImage') || '');
    var can = $('link[rel="canonical"]'); if (can) can.setAttribute('href', get('site.siteUrl') || '');
    var ld = $('#ld-product');
    if (ld) {
      try {
        var first = sizes()[0] || { price: 0 };
        var data = JSON.parse(ld.textContent);
        data.name = get('product.name');
        data.description = get('product.desc');
        data.brand.name = get('site.brand');
        data.image = (get('product.gallery') || []).map(function (p) { return new URL(p, location.href).href; });
        data.offers.price = String(first.price);
        data.offers.priceCurrency = 'MAD';
        data.offers.url = get('site.siteUrl');
        ld.textContent = JSON.stringify(data);
      } catch (e) {}
    }
    renderAll();
  }

  function renderAll() {
    renderAnnounce();
    renderChips();
    renderTrust();
    renderGallery();
    renderSizes();
    renderBullets();
    renderBenefits();
    renderSteps();
    renderIngredients();
    renderReviews();
    renderBeforeAfter();
    renderFaq();
    renderZones();
    renderAboutPoints();
    renderSocials();
    renderCityOptions();
    renderSections();
    renderPrice();
    renderCart();
    setupReveal();
  }

  function renderAnnounce() {
    var a = get('announce') || {};
    var el = $('#announce');
    if (!el) return;
    el.hidden = !a.enabled;
    var t = $('#announce-text'); if (t) t.textContent = a.text || '';
  }

  function renderChips() {
    var box = $('#hero-chips'); if (!box) return;
    box.innerHTML = (get('hero.chips') || []).map(function (t) {
      return '<span class="chip">' + esc(t) + '</span>';
    }).join('');
  }

  function renderTrust() {
    var box = $('#trust-grid'); if (!box) return;
    box.innerHTML = (get('trust') || []).map(function (it) {
      return '<div class="trust__item"><div class="trust__ico">' + (ICONS[it.icon] || ICONS.shield) + '</div><div><div class="trust__t">' + esc(it.title) + '</div><div class="trust__s">' + esc(it.text) + '</div></div></div>';
    }).join('');
  }

  var galleryIndex = 0;
  function gallery() { return get('product.gallery') || []; }
  function renderGallery() {
    var list = gallery();
    var main = $('#gallery-main'); if (!main) return;
    var src = list[galleryIndex] || list[0];
    if (src) main.setAttribute('src', src);
    main.setAttribute('alt', get('product.name') + ' — provideios');
    var thumbs = $('#gallery-thumbs');
    if (thumbs) {
      thumbs.innerHTML = list.map(function (p, i) {
        return '<button class="thumb" type="button" data-i="' + i + '" aria-current="' + (i === galleryIndex) + '" aria-label="صورة ' + (i + 1) + '"><img src="' + esc(p) + '" alt="" loading="lazy"></button>';
      }).join('');
    }
  }

  function renderSizes() {
    var box = $('#sizes'); if (!box) return;
    var list = sizes();
    if (!state.sizeId && list.length) state.sizeId = String(list[0].id);
    box.innerHTML = list.map(function (s) {
      var on = String(s.id) === String(state.sizeId);
      return '<button class="size" type="button" role="button" data-id="' + esc(s.id) + '" aria-pressed="' + on + '"><b>' + esc(s.label) + '</b><span>' + money(s.price) + ' ' + esc(get('site.currency')) + '</span></button>';
    }).join('');
  }

  function renderBullets() {
    var box = $('#bullets'); if (!box) return;
    box.innerHTML = (get('product.bullets') || []).map(function (t) {
      return '<li>' + ICONS.check + '<span>' + esc(t) + '</span></li>';
    }).join('');
  }

  function renderBenefits() {
    var box = $('#benefits-grid'); if (!box) return;
    box.innerHTML = (get('benefits.items') || []).map(function (it, i) {
      return '<article class="card" data-reveal style="transition-delay:' + (i * 70) + 'ms"><div class="card__ico">' + (ICONS[it.icon] || ICONS.sun) + '</div><h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p></article>';
    }).join('');
  }

  function renderSteps() {
    var box = $('#steps'); if (!box) return;
    box.innerHTML = (get('howto.steps') || []).map(function (s, i) {
      return '<div class="step"><div class="step__n">' + (i + 1) + '</div><div><h4>' + esc(s.title) + '</h4><p>' + esc(s.text) + '</p></div></div>';
    }).join('');
  }

  function renderIngredients() {
    var box = $('#ing-chips'); if (!box) return;
    box.innerHTML = (get('howto.ingredients') || []).map(function (t) {
      return '<span class="ing">' + esc(t) + '</span>';
    }).join('');
  }

  function renderReviews() {
    var box = $('#reviews-track'); if (!box) return;
    box.innerHTML = (get('reviews.items') || []).map(function (r) {
      return '<article class="review"><div class="review__stars">' + stars(Number(r.stars) || 5) + '</div><p>' + esc(r.text) + '</p><div class="review__who"><div class="avatar">' + esc((r.name || '?').charAt(0)) + '</div><div><div class="review__name">' + esc(r.name) + '</div><div class="review__city">' + esc(r.city) + '</div></div></div></article>';
    }).join('');
    var note = $('#reviews-demo');
    if (note) {
      var demo = !!get('reviews.demo');
      note.hidden = !demo;
      var t = $('#reviews-demo-text'); if (t) t.textContent = get('reviews.demoNote') || '';
    }
  }

  function renderBeforeAfter() {
    var b = $('#ba-before'), a = $('#ba-after');
    if (b) b.setAttribute('src', get('beforeafter.before') || '');
    if (a) a.setAttribute('src', get('beforeafter.after') || '');
    var bl = $('#ba-before-label'), al = $('#ba-after-label');
    if (bl) bl.textContent = get('beforeafter.beforeLabel') || '';
    if (al) al.textContent = get('beforeafter.afterLabel') || '';
    var pts = $('#ba-points');
    if (pts) pts.innerHTML = (get('beforeafter.points') || []).map(function (t) {
      return '<span class="chip">' + esc(t) + '</span>';
    }).join('');
    var cap = $('#ba-caption'); if (cap) cap.textContent = get('beforeafter.caption') || '';
  }

  function renderFaq() {
    var box = $('#faq-list'); if (!box) return;
    box.innerHTML = (get('faq.items') || []).map(function (it) {
      return '<details class="faq__item"><summary><span class="faq__plus">' + ICONS.plus + '</span><span>' + esc(it.q) + '</span></summary><div class="faq__a">' + esc(it.a) + '</div></details>';
    }).join('');
  }

  function renderZones() {
    var box = $('#zones'); if (!box) return;
    box.innerHTML = (get('delivery.zones') || []).map(function (z) {
      return '<div class="zone"><div class="zone__time">' + esc(z.time) + '</div><h3>' + esc(z.title) + '</h3><p>' + esc(z.text) + '</p></div>';
    }).join('');
  }

  function renderAboutPoints() {
    var box = $('#about-points'); if (!box) return;
    box.innerHTML = (get('about.points') || []).map(function (t) {
      return '<li>' + ICONS.check + '<span>' + esc(t) + '</span></li>';
    }).join('');
  }

  function waLink(text) {
    return 'https://wa.me/' + get('site.whatsapp') + '?text=' + encodeURIComponent(text);
  }

  function renderSocials() {
    var map = [['instagram', ICONS.instagram], ['facebook', ICONS.facebook], ['tiktok', ICONS.tiktok]];
    map.forEach(function (pair) {
      var el = $('#social-' + pair[0]);
      if (!el) return;
      var url = get('site.' + pair[0]);
      if (url) { el.href = url; el.hidden = false; } else { el.hidden = true; el.removeAttribute('href'); }
    });
    $$('[data-wa]').forEach(function (el) {
      el.href = waLink(get('site.whatsappHello') || '');
    });
    var num = $('#wa-number');
    if (num) num.textContent = '+' + get('site.whatsapp');
  }

  function renderCityOptions() {
    var sel = $('#f-city'); if (!sel || sel.dataset.done) return;
    sel.innerHTML = '<option value="">اختاري المدينة</option>' + CITIES.map(function (c) {
      return '<option value="' + esc(c) + '">' + esc(c) + '</option>';
    }).join('');
    sel.dataset.done = '1';
  }

  function renderSections() {
    var s = get('sections') || {};
    var map = { reviews: ['#sec-reviews', 'reviews.enabled'], beforeafter: ['#sec-ba', 'beforeafter.enabled'], delivery: ['#sec-delivery', 'delivery.enabled'], contact: ['#sec-contact', 'contact.enabled'], about: ['#sec-about', 'about.enabled'] };
    Object.keys(map).forEach(function (k) {
      var el = $(map[k][0]);
      if (!el) return;
      var on = s[k] !== false && get(map[k][1]) !== false;
      el.hidden = !on;
    });
    var nl = $('#newsletter-block');
    if (nl) nl.hidden = s.newsletter === false;
  }

  function renderPrice() {
    var sz = currentSize() || { price: 0, compare: 0, label: '' };
    var cur = get('site.currency');
    var p = $('#price-now'); if (p) p.innerHTML = money(sz.price) + '<small>' + esc(cur) + '</small>';
    var c = $('#price-was');
    if (c) {
      if (Number(sz.compare) > Number(sz.price)) { c.textContent = money(sz.compare) + ' ' + cur; c.hidden = false; } else { c.hidden = true; }
    }
    var sv = $('#save-tag');
    if (sv) {
      var diff = Number(sz.compare) - Number(sz.price);
      if (diff > 0) { sv.textContent = 'توفير ' + money(diff) + ' ' + cur; sv.hidden = false; } else { sv.hidden = true; }
    }
    var bp = $('#buybar-price'); if (bp) bp.textContent = money(sz.price) + ' ' + cur;
    var hp = $('#hero-price'); if (hp) hp.textContent = money(sz.price) + ' ' + cur;
    var hw = $('#hero-was');
    if (hw) { if (Number(sz.compare) > Number(sz.price)) { hw.textContent = money(sz.compare) + ' ' + cur; hw.hidden = false; } else { hw.hidden = true; } }
    var bs = $('#buybar-size'); if (bs) bs.textContent = sz.label || '';
    var q = $('#qty-val'); if (q) q.textContent = state.qty;
  }

  /* ---------- cart ---------- */
  function cartCount() { return state.cart.reduce(function (s, i) { return s + i.qty; }, 0); }

  function renderCart() {
    var badge = $('#cart-count');
    var n = cartCount();
    if (badge) { badge.textContent = n; badge.classList.toggle('is-on', n > 0); }
    var body = $('#cart-body');
    if (!body) return;
    if (!state.cart.length) {
      body.innerHTML = '<div class="empty">' + ICONS.box + '<p>السلة خاوية دابا.</p><p style="font-size:13px">زيدي المنتج وكملي الطلب.</p></div>';
    } else {
      body.innerHTML = state.cart.map(function (it, i) {
        return '<div class="line-item"><img src="' + esc(it.img) + '" alt=""><div class="line-item__main"><div class="line-item__t">' + esc(it.name) + '</div><div class="line-item__s">' + esc(it.sizeLabel) + '</div><div class="line-item__row"><div class="qty-mini"><button type="button" data-act="dec" data-i="' + i + '" aria-label="نقص">−</button><span>' + it.qty + '</span><button type="button" data-act="inc" data-i="' + i + '" aria-label="زيد">+</button></div><div class="line-item__p">' + money(it.price * it.qty) + ' ' + esc(get('site.currency')) + '</div></div><button class="remove" type="button" data-act="rm" data-i="' + i + '">حيد</button></div></div>';
      }).join('');
    }
    var t = totals();
    var sum = $('#cart-sum');
    if (sum) {
      var cur = get('site.currency');
      var hint = '';
      if (t.sub > 0 && t.ship === 0) hint = '<div class="free-hint">التوصيل مجاني 🎉</div>';
      else if (t.sub > 0 && t.freeFrom > 0) hint = '<div class="free-hint">زيد ' + money(t.freeFrom - t.sub) + ' ' + cur + ' وتوصلك مجاناً</div>';
      sum.innerHTML = '<div class="sum-row"><span>المجموع الفرعي</span><span>' + money(t.sub) + ' ' + cur + '</span></div><div class="sum-row"><span>التوصيل</span><span>' + (t.ship === 0 ? 'مجاني' : money(t.ship) + ' ' + cur) + '</span></div>' + hint + '<div class="sum-row sum-row--total"><span>المجموع</span><span>' + money(t.total) + ' ' + cur + '</span></div>';
    }
    var co = $('#go-checkout');
    if (co) co.disabled = !state.cart.length;
    renderOrderPreview();
  }

  function addToCart() {
    var sz = currentSize();
    if (!sz) return;
    var found = null;
    for (var i = 0; i < state.cart.length; i++) if (String(state.cart[i].sizeId) === String(sz.id)) found = state.cart[i];
    if (found) found.qty += state.qty;
    else state.cart.push({ sizeId: String(sz.id), sizeLabel: sz.label, price: Number(sz.price), qty: state.qty, name: get('product.name'), img: (gallery()[0] || '') });
    saveCart(); renderCart(); openDrawer();
    state.qty = 1; renderPrice();
  }

  /* ---------- drawer / modal ---------- */
  function openDrawer() {
    $('#drawer').classList.add('is-on');
    $('#overlay').classList.add('is-on');
    document.body.classList.add('lock');
  }
  function closeDrawer() {
    $('#drawer').classList.remove('is-on');
    if (!$('#modal').classList.contains('is-on')) { $('#overlay').classList.remove('is-on'); document.body.classList.remove('lock'); }
  }
  function openModal() {
    $('#modal').classList.add('is-on');
    $('#overlay').classList.add('is-on');
    document.body.classList.add('lock');
    renderOrderPreview();
  }
  function closeModal() {
    $('#modal').classList.remove('is-on');
    if (!$('#drawer').classList.contains('is-on')) { $('#overlay').classList.remove('is-on'); document.body.classList.remove('lock'); }
  }

  /* ---------- order ---------- */
  function orderNumber() {
    var d = new Date();
    var s = 'PB-' + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '-' + Math.random().toString(36).slice(2, 5).toUpperCase();
    return s;
  }

  function readForm() {
    return {
      name: ($('#f-name') || {}).value || '',
      phone: ($('#f-phone') || {}).value || '',
      city: ($('#f-city') || {}).value || '',
      cityOther: ($('#f-city-other') || {}).value || '',
      address: ($('#f-address') || {}).value || '',
      notes: ($('#f-notes') || {}).value || '',
      pay: (document.querySelector('input[name="pay"]:checked') || {}).value || 'cod'
    };
  }

  function buildMessage(order, no) {
    var cur = get('site.currency');
    var t = totals();
    var lines = [];
    lines.push('🛍️ طلب جديد — متجر ' + get('site.storeName'));
    lines.push(get('site.brand') + ' · ' + get('product.name'));
    lines.push('━━━━━━━━━━━━');
    state.cart.forEach(function (it) {
      lines.push('• ' + it.name + ' — ' + it.sizeLabel + ' × ' + it.qty + ' = ' + money(it.price * it.qty) + ' ' + cur);
    });
    lines.push('━━━━━━━━━━━━');
    lines.push('المجموع الفرعي: ' + money(t.sub) + ' ' + cur);
    lines.push('التوصيل: ' + (t.ship === 0 ? 'مجاني' : money(t.ship) + ' ' + cur));
    lines.push('المجموع: ' + money(t.total) + ' ' + cur);
    lines.push('━━━━━━━━━━━━');
    lines.push('الاسم: ' + order.name);
    lines.push('الهاتف: ' + order.phone);
    lines.push('المدينة: ' + (order.city === 'أخرى' ? order.cityOther : order.city));
    lines.push('العنوان: ' + order.address);
    lines.push('طريقة الدفع: ' + (order.pay === 'card' ? 'البطاقة البنكية (لينك أداء)' : 'الدفع عند التسليم'));
    if (order.notes) lines.push('ملاحظات: ' + order.notes);
    lines.push('━━━━━━━━━━━━');
    lines.push('رقم الطلب: ' + no);
    return lines.join('\n');
  }

  function renderOrderPreview() {
    var box = $('#order-preview');
    if (!box) return;
    var o = readForm();
    var t = totals();
    var cur = get('site.currency');
    var lines = state.cart.map(function (it) { return '• ' + it.name + ' (' + it.sizeLabel + ') × ' + it.qty + ' = ' + money(it.price * it.qty) + ' ' + cur; });
    lines.push('المجموع: ' + money(t.total) + ' ' + cur + (t.ship === 0 ? ' (التوصيل مجاني)' : ' (مع التوصيل)'));
    box.textContent = lines.join('\n');
  }

  function validate(o) {
    var errs = [];
    if (!o.name.trim() || o.name.trim().length < 2) errs.push('الاسم');
    var ph = o.phone.replace(/[\s\-\.]/g, '');
    if (!/^(?:\+212|00212|0)([5-7]\d{8})$/.test(ph)) errs.push('رقم الهاتف (مثال: 0612345678)');
    if (!o.city) errs.push('المدينة');
    if (o.city === 'أخرى' && !o.cityOther.trim()) errs.push('اسم المدينة');
    if (!o.address.trim() || o.address.trim().length < 5) errs.push('العنوان');
    return errs;
  }

  function submitOrder(e) {
    e.preventDefault();
    var o = readForm();
    var errs = validate(o);
    var box = $('#form-err');
    if (errs.length) {
      box.textContent = 'خاصنا: ' + errs.join(' · ');
      box.classList.add('is-on');
      return;
    }
    box.classList.remove('is-on');
    var no = orderNumber();
    var msg = buildMessage(o, no);
    var url = waLink(msg);
    var order = { no: no, at: new Date().toISOString(), items: state.cart.slice(), totals: totals(), customer: o, message: msg };
    try {
      var all = JSON.parse(localStorage.getItem(LS_ORDERS) || '[]');
      all.unshift(order);
      localStorage.setItem(LS_ORDERS, JSON.stringify(all.slice(0, 200)));
    } catch (err) {}
    state.lastOrder = { no: no, msg: msg, url: url };
    $('#checkout-form').hidden = true;
    var ok = $('#order-success');
    ok.hidden = false;
    $('#success-no').textContent = no;
    $('#success-preview').textContent = msg;
    var a = $('#success-wa'); a.href = url;
    var box = document.querySelector('.modal__box'); if (box) box.scrollTop = 0;
    window.open(url, '_blank', 'noopener');
  }

  /* ---------- forms to whatsapp ---------- */
  function contactSubmit(e) {
    e.preventDefault();
    var name = ($('#c-name') || {}).value || '';
    var phone = ($('#c-phone') || {}).value || '';
    var msg = ($('#c-msg') || {}).value || '';
    var text = 'السلام، أنا ' + name + '\nالهاتف: ' + phone + '\n' + msg;
    window.open(waLink(text), '_blank', 'noopener');
  }
  function newsSubmit(e) {
    e.preventDefault();
    var email = ($('#n-email') || {}).value || '';
    window.open(waLink('بغيت نتسجل فالنشرة ديال provideios.\nالإيميل: ' + email), '_blank', 'noopener');
  }

  /* ---------- reveal ---------- */
  var revealIO = null;
  function setupReveal() {
    var items = $$('[data-reveal]:not(.is-in)');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('is-in'); }); return; }
    if (!revealIO) {
      revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: .06 });
    }
    items.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------- events ---------- */
  function bind() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-act],[data-id],[data-i]') : null;
      if (!t) return;
      if (t.matches('.thumb')) {
        galleryIndex = Number(t.dataset.i) || 0;
        renderGallery();
        return;
      }
      if (t.matches('.size')) {
        state.sizeId = t.dataset.id;
        renderSizes(); renderPrice();
        return;
      }
      var act = t.dataset.act;
      if (!act) return;
      var i = Number(t.dataset.i);
      if (act === 'inc' && state.cart[i]) state.cart[i].qty++;
      if (act === 'dec' && state.cart[i]) { state.cart[i].qty--; if (state.cart[i].qty < 1) state.cart.splice(i, 1); }
      if (act === 'rm') state.cart.splice(i, 1);
      saveCart(); renderCart();
    });

    var qp = $('#qty-plus'), qm = $('#qty-minus');
    if (qp) qp.addEventListener('click', function () { state.qty = Math.min(20, state.qty + 1); renderPrice(); });
    if (qm) qm.addEventListener('click', function () { state.qty = Math.max(1, state.qty - 1); renderPrice(); });

    var add = $('#add-to-cart'); if (add) add.addEventListener('click', addToCart);
    var addBar = $('#buybar-add'); if (addBar) addBar.addEventListener('click', addToCart);
    var openCart = $$('[data-open-cart]');
    openCart.forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); openDrawer(); }); });
    var cl = $('#drawer-close'); if (cl) cl.addEventListener('click', closeDrawer);
    var ov = $('#overlay'); if (ov) ov.addEventListener('click', function () { closeDrawer(); closeModal(); });
    var md = $('#modal'); if (md) md.addEventListener('click', function (e) { if (e.target === md) closeModal(); });
    var gc = $('#go-checkout'); if (gc) gc.addEventListener('click', function () { if (!state.cart.length) return; closeDrawer(); openModal(); });
    var mc = $('#modal-close'); if (mc) mc.addEventListener('click', closeModal);
    var form = $('#checkout-form'); if (form) form.addEventListener('submit', submitOrder);
    var city = $('#f-city');
    if (city) city.addEventListener('change', function () {
      var other = $('#f-city-wrap');
      if (other) other.hidden = city.value !== 'أخرى';
      renderOrderPreview();
    });
    var cf = $('#contact-form'); if (cf) cf.addEventListener('submit', contactSubmit);
    var nf = $('#newsletter-form'); if (nf) nf.addEventListener('submit', newsSubmit);
    var cont = $('#success-continue');
    if (cont) cont.addEventListener('click', function () {
      closeModal();
      $('#checkout-form').hidden = false;
      $('#order-success').hidden = true;
      form.reset();
      state.cart = []; saveCart(); renderCart();
    });
    var cc = $('#success-close');
    if (cc) cc.addEventListener('click', function () {
      closeModal();
      $('#checkout-form').hidden = false;
      $('#order-success').hidden = true;
      if (form) form.reset();
      state.cart = []; saveCart(); renderCart();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeDrawer(); closeModal(); }
    });

    /* scroll effects */
    var header = $('#header');
    var buybar = $('#buybar');
    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle('is-stuck', y > 8);
      if (buybar) {
        var on = y > 420 && window.innerWidth < 860;
        buybar.classList.toggle('is-on', on);
        document.body.classList.toggle('has-bar', on);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    /* dashboard preview */
    window.addEventListener('message', function (e) {
      if (e.data && e.data.type === 'provideios:preview' && e.data.content) {
        applyContent(merge(DEFAULT, e.data.content));
      }
    });
    if (window.parent !== window) {
      try { window.parent.postMessage({ type: 'provideios:ready' }, '*'); } catch (err) {}
    }
  }

  /* ---------- boot ---------- */
  loadCart();
  applyContent(DEFAULT);
  bind();
  renderOrderPreview();

  fetch('content.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (json) { if (json) applyContent(merge(DEFAULT, json)); })
    .catch(function () {});
})();
