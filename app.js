/* ============ LSPD Guide — App (single page + interactive landing + tools) ============ */
(function () {
  'use strict';

  var CONVEX_URL = 'REPLACE_WITH_YOUR_CONVEX_URL';
  var DISCORD_BOT_URL = 'http://localhost:3000/notify'; // change to your bot server URL

  var SECTIONS = window.LSPD_SECTIONS || [];
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ICONS = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/></svg>',
    radio: '<svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M8 8V5a2 2 0 012-2h4"/><path d="M8 13h4M8 16h7"/><circle cx="17" cy="13" r="1"/></svg>',
    book: '<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z"/><path d="M4 21a2 2 0 012-2h13"/><path d="M8 7h7M8 11h7"/></svg>',
    users: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20v-1a5 5 0 015-5h2a5 5 0 015 5v1"/><path d="M16 5.5a3 3 0 010 5.5M17 14a4 4 0 014 4v2"/></svg>',
    compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/></svg>',
    force: '<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M12 8v5M12 16h.01"/></svg>',
    robbery: '<svg viewBox="0 0 24 24"><path d="M3 10l9-6 9 6"/><path d="M5 10v10h14V10"/><path d="M9 20v-5h6v5"/><circle cx="12" cy="10" r="1"/></svg>',
    badge: '<svg viewBox="0 0 24 24"><path d="M12 3l2.2 2.8 3.5-.4 1 3.4 3 1.9-1.6 3.1.7 3.5-3.4 1-1.9 3-3.5-1.6-3.5 1.6-1.9-3-3.4-1 .7-3.5L3.3 10.7l3-1.9 1-3.4 3.5.4L12 3z"/><path d="M9 12l2 2 4-4"/></svg>',
    shirt: '<svg viewBox="0 0 24 24"><path d="M8 4l-5 3 2.5 4L8 9.5V20h8V9.5L18.5 11 21 7l-5-3a4 4 0 01-8 0z"/></svg>',
    gavel: '<svg viewBox="0 0 24 24"><path d="M4 20h10"/><path d="M6 15l8-8"/><path d="M10 5l5 5"/><path d="M15 4l5 5-2 2-5-5z"/><path d="M6 14l4 4-2 2-4-4z"/></svg>',
    trend: '<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>'
  };
  var arrowSvg = '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  };

  var convexGlobal = window.convex || {};
  var ConvexClient = convexGlobal.ConvexClient;
  var convexClient = null;
  try {
    if (ConvexClient && CONVEX_URL && CONVEX_URL.indexOf('REPLACE') === -1) {
      convexClient = new ConvexClient(CONVEX_URL);
    }
  } catch (e) { console.error('convex init', e); }

  function findSection(id) {
    for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].id === id) return SECTIONS[i];
    return null;
  }

  /* ---------- Language (AR / EN) ---------- */
  var UI = {
    ar: {
      title: 'LSPD | دليل قسم شرطة لوس سانتوس',
      searchPh: 'ابحث في الدليل... (مثال: تيزر، رتبة، مخالفة)',
      searchAria: 'بحث في الدليل',
      focusTitle: 'وضع التركيز (إخفاء الفهرس)',
      focusAria: 'وضع التركيز',
      focusOffTitle: 'إيقاف وضع التركيز',
      focusOffAria: 'إيقاف وضع التركيز',
      menuOpen: 'فتح الفهرس',
      menuClose: 'إغلاق الفهرس',
      sideHead: 'فهرس الدليل',
      sideFootNote: 'اضغط على أي عنوان للانتقال إليه.',
      landingSub: 'شرطة لوس سانتوس',
      enter: 'تصفح الدليل',
      sealAria: 'شعار شرطة لوس سانتوس — اضغط للتفاعل',
      sealAlt: 'شعار شرطة لوس سانتوس',
      guideTitle: 'فهرس الدليل',
      guideLead: 'اختر القسم الذي تريد قراءته، أو استخدم البحث السريع في الأعلى.',
      backTop: 'العودة إلى الأعلى',
      footerText: 'دليل مرجعي منظم من وثائق القسم: قواعد السلوك، إجراءات التشغيل القياسية، جدول 2S | LSPD، وجدول الأنظمة والمخالفات.',
      footerHome: 'العودة إلى الأعلى',
      resumePrefix: 'أكمل من: ',
      copyOk: 'تم نسخ الكود: ',
      copyFail: 'تعذّر النسخ: ',
      noResults: 'لا توجد نتائج مطابقة لـ «',
      noResultsEnd: '»',
      home: 'الرئيسية',
      homeTitle: 'الرئيسية — دليل قسم شرطة لوس سانتوس',
    }
  };
  function t(key) { return UI.ar[key] || ''; }
  function secField(s, field) { return s[field] || ''; }
  function groupName(g) { return g; }

  /* ---------- Render sections ---------- */
  var content = $('#content');
  function renderSections() {
    content.innerHTML = SECTIONS.map(function (s) {
      return '<section class="section" id="' + s.id + '">' +
        '<div class="section-head">' +
        '<div class="sec-ico" aria-hidden="true">' + (ICONS[s.icon] || ICONS.book) + '</div>' +
        '<div>' +
        '<p class="sec-kicker">' + esc(s.kicker || '') + '</p>' +
        '<h2 data-sec-title="' + s.id + '">' + esc(secField(s, 'title')) + '</h2>' +
        (s.lead ? '<p class="lead" data-sec-lead="' + s.id + '">' + esc(secField(s, 'lead')) + '</p>' : '') +
        '</div></div>' +
        s.html +
        '</section>';
    }).join('');

    /* Run deferred content builders (tables, uniform cards, etc.) */
    (window.LSPD_BUILDERS || []).forEach(function (fn) {
      try { fn(); } catch (e) { console.error('LSPD builder error:', e); }
    });
    setupCodeCopy();
    setupReveal();
  }

  /* ---------- Interactive guide index (second view) ---------- */
  var indexGrid = $('#indexGrid');
  if (indexGrid) {
    indexGrid.innerHTML = SECTIONS.map(function (s, i) {
      var n = (i + 1 < 10 ? '0' : '') + (i + 1);
      return '<a class="idx-card" href="#' + s.id + '">' +
        '<span class="idx-top-row"><span class="idx-num">' + n + '</span>' +
        '<span class="idx-ico" aria-hidden="true">' + (ICONS[s.icon] || ICONS.book) + '</span></span>' +
        '<strong data-idx-title="' + s.id + '">' + esc(secField(s, 'title')) + '</strong>' +
        '<small>' + esc(s.kicker || '') + '</small>' +
        '<span class="idx-arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></span>' +
        '</a>';
    }).join('');
  }

  /* ---------- Toast ---------- */
  var toastEl = $('#toast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  /* ---------- Copy radio / protocol codes on click ---------- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) resolve(); else reject(new Error('copy failed'));
      } catch (e) { reject(e); }
    });
  }
  function setupCodeCopy() {
    $$('.code-card .code', content).forEach(function (el) {
      el.title = 'اضغط لنسخ الكود';
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
    });
  }
  function copyCode(el) {
    var code = el.textContent.trim();
    copyText(code).then(function () {
      el.classList.add('copied');
      showToast(t('copyOk') + code);
      window.setTimeout(function () { el.classList.remove('copied'); }, 1300);
    }, function () {
      showToast(t('copyFail') + code);
    });
  }
  content.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('.code-card .code') : null;
    if (el) copyCode(el);
  });
  content.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target.closest ? e.target.closest('.code-card .code') : null;
    if (el) { e.preventDefault(); copyCode(el); }
  });

  /* ---------- Sidebar nav ---------- */
  var nav = $('#nav');
  var homeLink = '<a class="nav-link" href="#home" data-nav="home">' +
    '<span class="nav-ico" aria-hidden="true">' + ICONS.home + '</span>' +
    '<span data-i18n="home">' + esc(t('home')) + '</span></a>';
  var complaintsLink = '<a class="nav-link" href="#complaints" data-nav="complaints">' +
    '<span class="nav-ico" aria-hidden="true">' + ICONS.badge + '</span>' +
    '<span>شكاوي</span></a>';

  var groups = [];
  SECTIONS.forEach(function (s) {
    var g = s.group || 'أقسام';
    var found = null;
    groups.forEach(function (x) { if (x.name === g) found = x; });
    if (!found) { found = { name: g, items: [] }; groups.push(found); }
    found.items.push(s);
  });

  var navHtml = groups.map(function (g, gi) {
    return '<div class="nav-group"><div class="nav-group-title" data-group="' + esc(g.name) + '">' + esc(groupName(g.name)) + '</div>' +
      (gi === 0 ? homeLink + complaintsLink : '') +
      g.items.map(function (s) {
        return '<a class="nav-link" href="#' + s.id + '" data-nav="' + s.id + '">' +
          '<span class="nav-ico" aria-hidden="true">' + (ICONS[s.icon] || ICONS.book) + '</span>' +
          '<span data-sec-nav="' + s.id + '">' + esc(secField(s, 'title')) + '</span></a>';
      }).join('') + '</div>';
  }).join('');
  nav.innerHTML = navHtml;

  /* ---------- Mobile drawer ---------- */
  var body = document.body;
  var menuBtn = $('#menuBtn');
  var overlay = $('#overlay');
  function setNav(open) {
    body.classList.toggle('nav-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'إغلاق الفهرس' : 'فتح الفهرس');
  }
  menuBtn.addEventListener('click', function () {
    setNav(!body.classList.contains('nav-open'));
  });
  overlay.addEventListener('click', function () { setNav(false); });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setNav(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setNav(false);
      hideResults();
    }
  });

  /* ---------- Focus mode (hide sidebar for wider reading) ---------- */
  var focusBtn = $('#focusBtn');
  function setFocus(on) {
    body.classList.toggle('focus-mode', on);
    if (focusBtn) {
      focusBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      focusBtn.setAttribute('title', on ? t('focusOffTitle') : t('focusTitle'));
      focusBtn.setAttribute('aria-label', on ? t('focusOffAria') : t('focusAria'));
    }
    store.set('lspd-focus', on ? '1' : '0');
  }
  if (store.get('lspd-focus') === '1') setFocus(true);
  if (focusBtn) {
    focusBtn.addEventListener('click', function () {
      setFocus(!body.classList.contains('focus-mode'));
    });
  }

  /* ---------- Interactive landing emblem ---------- */
  (function initLanding() {
    var stage = document.getElementById('landingStage');
    var seal = document.getElementById('landingSeal');
    if (!stage || !seal) return;

    var tx = 0, ty = 0, cx = 0, cy = 0, ts = 1, cs = 1;
    if (!reduceMotion) {
      window.addEventListener('pointermove', function (e) {
        tx = (e.clientX / window.innerWidth - 0.5) * 2;
        ty = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });
      window.addEventListener('pointerleave', function () { tx = 0; ty = 0; }, { passive: true });
      document.addEventListener('pointerdown', function () { ts = 0.95; }, { passive: true });
      document.addEventListener('pointerup', function () { ts = 1; }, { passive: true });
      (function tick() {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        cs += (ts - cs) * 0.14;
        seal.style.transform = 'perspective(900px) rotateX(' + (-cy * 12).toFixed(2) + 'deg) rotateY(' + (cx * 16).toFixed(2) + 'deg) scale(' + cs.toFixed(3) + ')';
        stage.style.setProperty('--px', cx.toFixed(3));
        stage.style.setProperty('--py', cy.toFixed(3));
        window.requestAnimationFrame(tick);
      })();
    }

    seal.addEventListener('click', function () {
      seal.classList.remove('pulse');
      stage.classList.remove('flash');
      void seal.offsetWidth;
      seal.classList.add('pulse');
      stage.classList.add('flash');
      window.setTimeout(function () { stage.classList.remove('flash'); }, 800);
    });
  })();

  /* ---------- Scroll spy + progress + resume reading ---------- */
  var ids = ['home', 'complaints'].concat(SECTIONS.map(function (s) { return s.id; }));
  var links = {};
  $$('.nav-link').forEach(function (a) { links[a.getAttribute('data-nav')] = a; });
  var progress = $('#progress');
  var toTop = $('#toTop');
  var resumeBtn = $('#resumeBtn');
  var resumeText = $('#resumeText');
  var lastActive = '';
  var headerH = 68;
  var ticking = false;

  function updateResume() {
    if (!resumeBtn) return;
    var last = store.get('lspd-last');
    if (!last || last === lastActive || !document.getElementById(last)) {
      resumeBtn.hidden = true;
      return;
    }
    var s = findSection(last);
    resumeText.textContent = t('resumePrefix') + (s ? secField(s, 'title') : last);
    resumeBtn.hidden = false;
    resumeBtn.setAttribute('data-target', last);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (docH > 0 ? Math.min(100, (y / docH) * 100) : 0) + '%';
      toTop.classList.toggle('show', y > 600);

      var cur = ids[0];
      for (var i = 0; i < ids.length; i++) {
        var el = document.getElementById(ids[i]);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= headerH + 130) cur = ids[i];
      }
      if (cur !== lastActive) {
        if (links[lastActive]) {
          links[lastActive].classList.remove('active');
          links[lastActive].removeAttribute('aria-current');
        }
        if (links[cur]) {
          links[cur].classList.add('active');
          links[cur].setAttribute('aria-current', 'true');
        }
        lastActive = cur;
        if (cur !== 'home') store.set('lspd-last', cur);
        updateResume();
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
  updateResume();

  if (resumeBtn) {
    resumeBtn.addEventListener('click', function () {
      var id = resumeBtn.getAttribute('data-target');
      var el = id && document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  }

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- Search + Ctrl+K ---------- */
  var searchInput = $('#search');
  var resultsBox = $('#searchResults');
  var searchIndex = [];
  function buildSearchIndex() {
    searchIndex = SECTIONS.map(function (s) {
      var el = document.getElementById(s.id);
      return {
        id: s.id,
        title: secField(s, 'title'),
        kicker: s.kicker || '',
        text: el ? el.textContent.replace(/\s+/g, ' ').trim() : ''
      };
    });
    var homeEl = document.getElementById('home');
    if (homeEl) {
      searchIndex.unshift({
        id: 'home',
        title: t('homeTitle'),
        kicker: 'LSPD',
        text: homeEl.textContent.replace(/\s+/g, ' ').trim()
      });
    }
  }
  buildSearchIndex();

  function hideResults() {
    resultsBox.hidden = true;
    resultsBox.innerHTML = '';
  }

  function highlight(text, q) {
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i === -1) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + q.length)) + '</mark>' +
      esc(text.slice(i + q.length));
  }

  function runSearch() {
    var q = searchInput.value.trim();
    if (q.length < 2) { hideResults(); return; }
    var ql = q.toLowerCase();
    var hits = [];
    searchIndex.forEach(function (item) {
      var titleHit = item.title.toLowerCase().indexOf(ql) !== -1;
      var bodyIdx = item.text.toLowerCase().indexOf(ql);
      if (!titleHit && bodyIdx === -1) return;
      var snip = '';
      if (bodyIdx !== -1) {
        var start = Math.max(0, bodyIdx - 45);
        var end = Math.min(item.text.length, bodyIdx + q.length + 75);
        snip = (start > 0 ? '… ' : '') + item.text.slice(start, end) + (end < item.text.length ? ' …' : '');
      } else {
        snip = item.text.slice(0, 110) + ' …';
      }
      hits.push({ item: item, titleHit: titleHit, bodyIdx: bodyIdx, snip: snip });
    });
    hits.sort(function (a, b) {
      if (a.titleHit !== b.titleHit) return a.titleHit ? -1 : 1;
      return 0;
    });
    if (!hits.length) {
      resultsBox.innerHTML = '<div class="sr-empty">' + esc(t('noResults') + q + t('noResultsEnd')) + '</div>';
      resultsBox.hidden = false;
      return;
    }
    resultsBox.innerHTML = hits.slice(0, 8).map(function (h) {
      return '<button type="button" data-target="' + h.item.id + '">' +
        '<span class="sr-title">' + (h.titleHit ? highlight(h.item.title, q) : esc(h.item.title)) + '</span>' +
        '<span class="sr-snip">' + highlight(h.snip, q) + '</span></button>';
    }).join('');
    resultsBox.hidden = false;
  }

  var searchTimer = null;
  searchInput.addEventListener('input', function () {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(runSearch, 130);
  });
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      var first = resultsBox.querySelector('button[data-target]');
      if (first) first.click();
    }
  });
  resultsBox.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-target]');
    if (!btn) return;
    var id = btn.getAttribute('data-target');
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    hideResults();
    searchInput.value = '';
    searchInput.blur();
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.search-wrap')) hideResults();
  });

  var searchKbd = $('#searchKbd');
  function focusSearch() {
    searchInput.focus();
    searchInput.select();
  }
  if (searchKbd) searchKbd.addEventListener('click', focusSearch);
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      focusSearch();
      return;
    }
    if (e.key === '/' && document.activeElement !== searchInput) {
      var ae = document.activeElement;
      var tag = (ae && ae.tagName) || '';
      if (/INPUT|TEXTAREA|SELECT/.test(tag) || (ae && ae.isContentEditable)) return;
      e.preventDefault();
      focusSearch();
    }
  });

  /* ---------- Scroll reveal ---------- */
  function setupReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    var revealEls = $$('.idx-card, .section .card, .section .mini, .section .rank-group, .section .code-card, .section .gear-card, .section details.acc, .section .table-wrap', content.parentNode);
    revealEls.forEach(function (el, i) {
      if (el.classList.contains('in') || el.classList.contains('reveal')) return;
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(i % 6, 4) * 35 + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.04 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Pointer tilt (3D feel on cards) ---------- */
  (function initTilt() {
    if (reduceMotion) return;
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var SEL = '.card, .mini, .code-card, .gear-card, .idx-card';
    var active = null;
    function reset(el) {
      if (!el) return;
      el.style.transform = '';
      el.style.transition = '';
      el.classList.remove('tilting');
    }
    document.addEventListener('pointermove', function (e) {
      var el = e.target.closest ? e.target.closest(SEL) : null;
      if (active && active !== el) { reset(active); active = null; }
      if (!el) return;
      if (el !== active) { active = el; el.classList.add('tilting'); }
      var r = el.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = 'perspective(1000px) rotateX(' + (-py * 5).toFixed(2) + 'deg) rotateY(' + (px * 6).toFixed(2) + 'deg) translateY(-3px)';
    }, { passive: true });
    document.addEventListener('pointerdown', function () { if (active) { reset(active); active = null; } }, { passive: true });
    window.addEventListener('scroll', function () { if (active) { reset(active); active = null; } }, { passive: true });
  })();

  /* ---------- Fullscreen ---------- */
  var fsBtn = $('#fullscreenBtn');
  function fsSupported() { return !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen); }
  function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function updateFsBtn() {
    if (!fsBtn) return;
    var on = isFs();
    var label = on ? 'إنهاء ملء الشاشة' : 'ملء الشاشة';
    fsBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    fsBtn.setAttribute('aria-label', label);
    fsBtn.setAttribute('title', label);
  }
  if (fsBtn) {
    if (!fsSupported()) fsBtn.hidden = true;
    fsBtn.addEventListener('click', function () {
      if (isFs()) {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) {
          var p1 = exit.call(document);
          if (p1 && p1.catch) p1.catch(function () {});
        }
      } else {
        var el = document.documentElement;
        var req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (req) {
          var p2 = req.call(el);
          if (p2 && p2.catch) p2.catch(function () {});
        }
      }
    });
    document.addEventListener('fullscreenchange', updateFsBtn);
    document.addEventListener('webkitfullscreenchange', updateFsBtn);
    updateFsBtn();
  }

  /* ---------- Complaints: officers from Google Sheet ---------- */
  var SHEET_CSV = 'https://docs.google.com/spreadsheets/d/1kH2MmYpBijDVN34A2r1OuL3NvPeAnqYiLgSL-rFiKAE/export?format=csv&gid=632033284';
  var RANK_CATEGORY = {
    'Cadet': 'academy', 'Solo Cadet': 'academy', 'Officer I': 'academy',
    'Officer II': 'ia', 'Officer III': 'ia', 'Senior Officer': 'ia', 'Sergeant': 'ia', 'Staff Sergeant': 'ia', 'First Sergeant': 'ia',
    'Lieutenant': 'leadership', 'First Lieutenant': 'leadership', 'Captain': 'leadership', 'Major': 'leadership', 'Colonel': 'leadership', 'High Commander': 'leadership', 'Police Chief': 'leadership', 'Deputy Police Chief': 'leadership'
  };
  function normalizeRank(h) {
    h = (h || '').trim();
    var low = h.toLowerCase();
    if (low.indexOf('chief') !== -1) return 'Police Chief';
    if (low === 'high commander') return 'High Commander';
    if (low === 'colonel') return 'Colonel';
    if (low === 'major') return 'Major';
    if (low === 'captain') return 'Captain';
    if (low === 'first lieutenant') return 'First Lieutenant';
    if (low === 'lieutenant') return 'Lieutenant';
    if (low.indexOf('staff') !== -1 && low.indexOf('serg') !== -1) return 'Staff Sergeant';
    if (low.indexOf('first') !== -1 && low.indexOf('serg') !== -1) return 'First Sergeant';
    if (low.indexOf('serg') !== -1) return 'Sergeant';
    if (low.indexOf('senior') !== -1) return 'Senior Officer';
    if (low === 'officer iii' || low === 'officer 3') return 'Officer III';
    if (low === 'officer ii' || low === 'officer 2') return 'Officer II';
    if (low === 'officer i' || low === 'officer 1') return 'Officer I';
    if (low.indexOf('solo cadet') !== -1) return 'Solo Cadet';
    if (low.indexOf('cadet') !== -1) return 'Cadet';
    return h;
  }
  function parseCSV(text) {
    var rows = []; var cur = []; var cell = ''; var inQ = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (inQ) {
        if (ch === '"') { if (text[i+1] === '"') { cell += '"'; i++; } else inQ = false; }
        else cell += ch;
      } else {
        if (ch === '"') inQ = true;
        else if (ch === ',') { cur.push(cell); cell = ''; }
        else if (ch === '\n') { cur.push(cell); rows.push(cur); cur = []; cell = ''; }
        else if (ch === '\r') {}
        else cell += ch;
      }
    }
    if (cell !== '' || cur.length) { cur.push(cell); rows.push(cur); }
    return rows;
  }
  var officersCache = [];
  function loadOfficers() {
    var sel = document.getElementById('cOfficer');
    var status = document.getElementById('officerStatus');
    if (!sel) return;
    fetch(SHEET_CSV).then(function (r) { return r.text(); }).then(function (text) {
      var rows = parseCSV(text);
      var currentRank = '';
      var list = [];
      var sectionHeaders = ['Chiefs','High Commander','Colonel','Major','Captain','First Lieutenant','Lieutenant','Staff Sergent','Staff Sergeant','First Seargent','First Sergeant','Seargent','Sergeant','Senior Officer','Officer III','Officer II','Officer I','Solo Cadet','Cadet'];
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        if (!r || r.length === 0) continue;
        var first = (r[0] || '').trim();
        // detect section header row: first cell matches a known header (case-insensitive) and no character name
        var isHeader = false;
        for (var k = 0; k < sectionHeaders.length; k++) {
          if (first.toLowerCase() === sectionHeaders[k].toLowerCase()) { isHeader = true; break; }
        }
        if (isHeader) { currentRank = normalizeRank(first); continue; }
        // skip header row / total row
        if (first.toLowerCase() === 'callsign' || first.toLowerCase().indexOf('total') === 0) continue;
        if (first === '' && (r[1] || '').trim() === '') continue;
        // officer row: name from Character Name (col3) or Discord (col1)? columns: 0 callsign,1 discord,2 rank,3 character name
        var name = (r[3] || '').trim();
        if (!name) name = (r[1] || '').trim();
        if (!name) continue;
        // clean newlines
        name = name.replace(/\s+/g, ' ').trim();
        if (!currentRank) continue;
        var rank = currentRank;
        list.push({ name: name, rank: rank, category: RANK_CATEGORY[rank] || 'ia' });
      }
      // de-dup by name
      var seen = {};
      var uniq = [];
      list.forEach(function (o) { if (!seen[o.name]) { seen[o.name] = true; uniq.push(o); } });
      officersCache = uniq;
      // populate select
      sel.innerHTML = '<option value="">— غير محدد —</option>';
      uniq.forEach(function (o, idx) {
        var opt = document.createElement('option');
        opt.value = idx;
        opt.textContent = o.name + ' — ' + o.rank;
        sel.appendChild(opt);
      });
      if (status) status.textContent = 'تم تحميل ' + uniq.length + ' ضابط. (تتحدث تلقائياً عند إعادة تحميل الصفحة)';
    }).catch(function (e) {
      console.error('sheet load', e);
      if (status) status.textContent = 'تعذّر تحميل قائمة الضباط.';
    });
  }
  loadOfficers();

  /* ---------- Complaints form ---------- */
  function setMsg(text, ok) {
    var el = document.getElementById('cMsg');
    if (!el) return;
    el.textContent = text;
    el.style.color = ok ? '#4ade80' : '#f87171';
  }
  var form = document.getElementById('complaintForm');
  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var desc = (document.getElementById('cDesc').value || '').trim();
      if (!desc) { setMsg('يرجى إدخال شرح الحادثة.', false); return; }
      if (!convexClient) { setMsg('الخادم (Convex) غير مهيأ. عيّن CONVEX_URL.', false); return; }
      var btn = document.getElementById('cSubmit');
      btn.disabled = true;
      setMsg('جاري الإرسال...', true);
      try {
        // upload files
        var files = document.getElementById('cFiles').files;
        var attachments = [];
        for (var i = 0; i < files.length; i++) {
          var f = files[i];
          var url = await convexClient.mutation('complaints:generateUploadUrl', {});
          var res = await fetch(url, { method: 'POST', headers: { 'Content-Type': f.type }, body: f });
          var json = await res.json();
          attachments.push({ storageId: json.storageId, name: f.name, type: f.type, size: f.size });
        }
        var sel = document.getElementById('cOfficer');
        var officer = null;
        if (sel && sel.value !== '') {
          officer = officersCache[parseInt(sel.value, 10)];
        }
        var name = (document.getElementById('cName').value || '').trim();
        var result = await convexClient.mutation('complaints:submitComplaint', {
          description: desc,
          submitterName: name || undefined,
          officerName: officer ? officer.name : undefined,
          officerRank: officer ? officer.rank : undefined,
          rankCategory: officer ? officer.category : 'ia',
          attachments: attachments.length ? attachments : undefined,
        });
        setMsg('تم إرسال الشكوى. كودك: ' + result.code, true);
        form.reset();
        // notify discord bot
        // (bot runs separately; endpoint optional)
        try {
          await fetch(DISCORD_BOT_URL, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: result.code })
          });
        } catch (e) { /* bot may be offline */ }
      } catch (err) {
        console.error(err);
        setMsg('فشل الإرسال: ' + (err && err.message ? err.message : err), false);
      } finally {
        btn.disabled = false;
      }
    });
  }

  /* ---------- Tracking ---------- */
  var trackBtn = document.getElementById('trackBtn');
  if (trackBtn) {
    trackBtn.addEventListener('click', async function () {
      var code = (document.getElementById('trackCode').value || '').trim();
      var out = document.getElementById('trackResult');
      if (!code) { out.textContent = 'أدخل الكود.'; return; }
      if (!convexClient) { out.textContent = 'الخادم (Convex) غير مهيأ.'; return; }
      out.textContent = 'جاري البحث...';
      try {
        var c = await convexClient.query('complaints:getComplaintByCode', { code: code });
        if (!c) { out.textContent = 'لم يتم العثور على شكوى بهذا الكود.'; return; }
        var html = '<div class="card"><p><strong>الكود:</strong> ' + code + '</p>' +
          '<p><strong>الحالة:</strong> ' + c.status + '</p>' +
          '<p><strong>المستلم:</strong> ' + (c.recipient || '—') + '</p>' +
          '<p><strong>النتيجة:</strong> ' + (c.result || '—') + '</p>' +
          '<p><strong>الضابط:</strong> ' + (c.officerName || 'غير محدد') + '</p>' +
          '<p><strong>الوصف:</strong> ' + c.description + '</p>';
        if (c.attachments && c.attachments.length) {
          html += '<p><strong>المرفقات:</strong></p><ul>';
          c.attachments.forEach(function (a) { html += '<li><a href="' + a.url + '" target="_blank">' + a.name + '</a></li>'; });
          html += '</ul>';
        }
        html += '</div>';
        out.innerHTML = html;
      } catch (err) {
        out.textContent = 'خطأ: ' + (err && err.message ? err.message : err);
      }
    });
  }

  renderSections();
  onScroll();

})();
