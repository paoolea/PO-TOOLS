// PO Tools web · código compartido: idioma, scroll suave, cursor, acordeones, antes/después, iconos
var PO = window.PO = {};
PO.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
PO.MANIFEST = 'https://raw.githubusercontent.com/paoolea/PO-TOOLS/main/manifest.json';
PO.DOWNLOAD = 'https://github.com/paoolea/PO-TOOLS/raw/main/PO_Tools.tox';
PO.PATREON = 'https://www.patreon.com/pao_olea';

// ---------- idioma: viene de la dirección (/ en inglés, /es/ en español) ----------
PO.lang = document.documentElement.lang === 'es' ? 'es' : 'en';
// enlace interno en el idioma de la página: PO.href('/tools/dof/') → /es/tools/dof/
PO.href = function (p) { return PO.lang === 'es' ? '/es' + p : p; };
// cambiar de idioma = ir a la misma página en el otro idioma (y recordarlo)
PO.setLang = function (l) {
  l = l === 'es' ? 'es' : 'en';
  try { localStorage.setItem('po-lang', l); } catch (e) {}
  if (l === PO.lang) return;
  var alt = document.querySelector('link[rel=alternate][hreflang="' + l + '"]');
  location.href = (alt ? new URL(alt.href).pathname : (l === 'es' ? '/es/' : '/')) + location.hash;
};
PO.t = function (o, k) { return (o && (o[k + '_' + PO.lang] || o[k + '_en'])) || ''; };
PO.esc = function (s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
};

// ---------- datos ----------
PO.loadData = function () {
  var tools = fetch('/data/tools.json').then(function (r) { return r.json(); });
  var man = Promise.race([
    fetch(PO.MANIFEST, { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { return null; }),
    new Promise(function (r) { setTimeout(function () { r(null); }, 1200); })
  ]);
  return Promise.all([tools, man]).then(function (res) {
    var d = res[0], m = res[1], ver = {};
    if (m && m.tools) m.tools.forEach(function (t) { ver[t.id] = t.version; });
    d.tools.forEach(function (t, i) {
      t.num = ('0' + (i + 1)).slice(-2);
      t.version = ver[t.id] || (t.id === 'PO_Bar' && m ? String(m.release || '').replace(/^v/, '') : '');
    });
    (d.soon || []).forEach(function (t, i) { t.num = ('0' + (d.tools.length + i + 1)).slice(-2); });   // las que vienen pronto siguen la numeración
    d.release = m ? m.release : '';
    return d;
  });
};
PO.img = function (n, small) { return '/img/' + n + (small && n.indexOf('ui_') !== 0 ? '-s' : '') + '.webp'; };

// ---------- iconos (líneas, 24px) ----------
PO.ICONS = {
  focus: '<circle cx="12" cy="12" r="3"/><path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/>',
  bokeh: '<path d="M9 3.5l4 2.3v4.6l-4 2.3-4-2.3V5.8z"/><circle cx="16.5" cy="15.5" r="4.5"/>',
  styles: '<path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z"/><path d="M19 17.5c.2 1.3.9 2 2.2 2.2-1.3.2-2 .9-2.2 2.2-.2-1.3-.9-2-2.2-2.2 1.3-.2 2-.9 2.2-2.2z"/>',
  depth: '<path d="M12 4l8 4-8 4-8-4z"/><path d="M4 12l8 4 8-4"/><path d="M4 16l8 4 8-4"/>',
  prism: '<path d="M12 4l7 14H5z"/><path d="M2 13l7-1.5M15.5 11.5L22 9M15.8 12.5L22 13M15.6 13.5L22 17"/>',
  color: '<circle cx="9" cy="9" r="5"/><circle cx="15" cy="9" r="5"/><circle cx="12" cy="14.5" r="5"/>',
  film: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 3v18M16 3v18M4 7h4M4 11h4M4 15h4M16 7h4M16 11h4M16 15h4"/>',
  frame: '<rect x="2.5" y="5" width="19" height="14" rx="1"/><path d="M2.5 8.5h19M2.5 15.5h19"/>',
  bloom: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  flare: '<circle cx="6" cy="7" r="2.5"/><path d="M1.5 7h9"/><circle cx="13" cy="13" r="1.4"/><circle cx="18.5" cy="18" r="3"/>',
  vignette: '<rect x="2.5" y="4.5" width="19" height="15" rx="1"/><ellipse cx="12" cy="12" rx="6.5" ry="4.5"/>',
  grain: '<circle cx="5" cy="6" r=".6"/><circle cx="10" cy="4.5" r=".6"/><circle cx="16" cy="7" r=".6"/><circle cx="20" cy="4" r=".6"/><circle cx="7" cy="11" r=".6"/><circle cx="13" cy="10.5" r=".6"/><circle cx="19" cy="12" r=".6"/><circle cx="4" cy="16" r=".6"/><circle cx="10" cy="16.5" r=".6"/><circle cx="15.5" cy="15" r=".6"/><circle cx="8" cy="20.5" r=".6"/><circle cx="14" cy="20" r=".6"/><circle cx="20" cy="19" r=".6"/>',
  particles: '<circle cx="6" cy="7" r="1.5"/><circle cx="14" cy="5" r="1"/><circle cx="19" cy="10" r="2"/><circle cx="9" cy="14" r="2.2"/><circle cx="16" cy="17" r="1.2"/><circle cx="5" cy="20" r="1"/>',
  motion: '<path d="M2 9c3-3 5 3 8 0s5-3 8 0 3 1 4 0"/><path d="M2 15c3-3 5 3 8 0s5-3 8 0 3 1 4 0"/>',
  camera: '<rect x="2.5" y="7" width="13" height="10" rx="1"/><path d="M15.5 10.5l6-3v9l-6-3"/><circle cx="7" cy="4.5" r="2"/><circle cx="12" cy="4.5" r="2"/>',
  timeline: '<path d="M2 12h20"/><path d="M6 9l3 3-3 3-3-3zM15 9l3 3-3 3-3-3z"/><path d="M11 5v14"/>',
  scenes: '<rect x="3" y="8" width="14" height="12" rx="1"/><path d="M6 5h14v11M9 2h13v11"/>',
  palette: '<rect x="2.5" y="6" width="4.5" height="12"/><rect x="7" y="6" width="5" height="12"/><rect x="12" y="6" width="5" height="12"/><rect x="17" y="6" width="4.5" height="12"/>',
  export: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 15v5h16v-5"/>',
  bar: '<rect x="2" y="4" width="20" height="5" rx="1"/><path d="M5 6.5h1M8.5 6.5h1M12 6.5h1"/><path d="M4 13h16M4 17h11"/>'
};
PO.icon = function (k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (PO.ICONS[k] || '') + '</svg>'; };

// ---------- antes / después ----------
PO.beforeAfter = function (el) {
  var set = function (p) { el.style.setProperty('--x', (Math.max(0, Math.min(1, p)) * 100) + '%'); };
  var drag = false;
  var pos = function (e) { var r = el.getBoundingClientRect(); var x = (e.touches ? e.touches[0].clientX : e.clientX); return (x - r.left) / r.width; };
  el.addEventListener('pointerdown', function (e) { drag = true; set(pos(e)); el.setPointerCapture(e.pointerId); el.dataset.touched = '1'; });
  el.addEventListener('pointermove', function (e) { if (drag) set(pos(e)); });
  el.addEventListener('pointerup', function () { drag = false; });
  el.addEventListener('pointercancel', function () { drag = false; });
  set(.5);
  // movimiento suave al aparecer, para que se note que se puede arrastrar
  if (!PO.reduce && window.gsap && !(PO.arrived() && PO.inView(el))) {
    var o = { p: .5 };
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 75%', once: true } })
      .to(o, { p: .22, duration: 1.1, ease: 'power3.inOut', onUpdate: function () { if (!el.dataset.touched) set(o.p); } })
      .to(o, { p: .62, duration: 1.3, ease: 'power3.inOut', onUpdate: function () { if (!el.dataset.touched) set(o.p); } });
  }
};
PO.baHTML = function (before, after, lb, la) {
  return '<div class="ba" data-ba><img src="' + before + '" alt="' + PO.esc(lb) + '" draggable="false">' +
    '<img class="after" src="' + after + '" alt="' + PO.esc(la) + '" draggable="false">' +
    '<div class="bar"></div><div class="knob">&lt;&gt;</div>' +
    '<span class="lab l">' + PO.esc(lb) + '</span><span class="lab r">' + PO.esc(la) + '</span></div>';
};

// ---------- acordeones ----------
PO.accordion = function (root) {
  root.querySelectorAll('.acc-item > button').forEach(function (b) {
    if (b.dataset.bound) return; b.dataset.bound = '1';
    b.addEventListener('click', function () {
      var item = b.parentElement, body = item.querySelector('.acc-body'), open = !item.classList.contains('open');
      item.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open);
      if (window.gsap && !PO.reduce) {
        gsap.to(body, { height: open ? 'auto' : 0, duration: .5, ease: 'power3.inOut', onComplete: function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); } });
      } else { body.style.height = open ? 'auto' : '0'; }
    });
  });
};

// ---------- animaciones comunes ----------
PO.reveals = function (root) {
  if (!window.gsap || PO.reduce) return;
  var skip = PO.arrived();
  (root || document).querySelectorAll('.rv:not([data-rv]), .rule:not([data-rv]), .clip:not([data-rv])').forEach(function (el) {
    if (skip && PO.inView(el)) el.dataset.rv = 1;
  });
  (root || document).querySelectorAll('.rv:not([data-rv])').forEach(function (el) {
    el.dataset.rv = 1;
    gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', delay: +(el.dataset.d || 0), scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  (root || document).querySelectorAll('.rule:not([data-rv])').forEach(function (el) {
    el.dataset.rv = 1;
    gsap.from(el, { scaleX: 0, duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  (root || document).querySelectorAll('.clip:not([data-rv])').forEach(function (el) {
    el.dataset.rv = 1;
    gsap.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
};

PO.cursor = function () {
  var c = document.querySelector('.cursor');
  if (!c || !window.gsap || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var xTo = gsap.quickTo(c, 'x', { duration: .35, ease: 'power3' }), yTo = gsap.quickTo(c, 'y', { duration: .35, ease: 'power3' });
  window.addEventListener('pointermove', function (e) { xTo(e.clientX); yTo(e.clientY); });
  document.addEventListener('pointerover', function (e) {
    var t = e.target.closest('[data-cursor]');
    c.classList.toggle('big', !!t);
    c.querySelector('span').textContent = t ? (PO.lang === 'es' ? (t.dataset.cursorEs || t.dataset.cursor) : t.dataset.cursor) : '';
  });
};

PO.magnetic = function () {
  if (!window.gsap || PO.reduce || !window.matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll('.btn').forEach(function (b) {
    b.addEventListener('pointermove', function (e) {
      var r = b.getBoundingClientRect();
      gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .18, y: (e.clientY - r.top - r.height / 2) * .3, duration: .4, ease: 'power3.out' });
    });
    b.addEventListener('pointerleave', function () { gsap.to(b, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1, .4)' }); });
  });
};

PO.footer = function () {
  var w = document.querySelector('.wordmark');
  if (!w || !window.gsap || PO.reduce) return;
  // letra por letra, sin perder el <b> de "PO" (grueso) frente a "TOOLS" (fino)
  var chars = function (t) { return t.split('').map(function (ch) { return '<span>' + (ch === ' ' ? '&nbsp;' : ch) + '</span>'; }).join(''); };
  w.innerHTML = Array.prototype.map.call(w.childNodes, function (n) {
    return n.nodeType === 1 ? '<' + n.tagName.toLowerCase() + '>' + chars(n.textContent) + '</' + n.tagName.toLowerCase() + '>' : chars(n.textContent);
  }).join('');
  gsap.from(w.querySelectorAll('span'), { yPercent: 100, opacity: 0, stagger: .05, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: w, start: 'top 95%', once: true } });
};

// ---------- velo: tapa la carga y hace la transición entre páginas ----------
PO.fonts = function () {
  var fr = document.fonts ? document.fonts.ready : Promise.resolve();
  return Promise.race([fr, new Promise(function (r) { setTimeout(r, 1500); })]);
};
// llegó con la banda: la página aparece completa, sin su cascada de entrada
PO.arrived = function () { return !!(window.POVT && POVT.inTransition); };
PO.inView = function (el) { var r = el.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; };
PO.unveil = function () {
  if (window.POVT) POVT.ready();
  var v = document.querySelector('.veil');
  if (!v || v.dataset.gone) return;
  v.dataset.gone = 1;
  if (window.ScrollTrigger) ScrollTrigger.refresh();
  if (window.gsap && !PO.reduce) gsap.to(v, { opacity: 0, duration: .22, ease: 'power1.out', onComplete: function () { v.style.display = 'none'; } });
  else v.style.display = 'none';
};
PO.goHash = function () {
  if (!location.hash) return;
  var t = document.querySelector(location.hash); if (!t) return;
  var go = function () {
    if (PO.lenis) { PO.lenis.resize(); PO.lenis.scrollTo(t, { offset: -84, immediate: true, force: true }); }
    else window.scrollTo(0, t.getBoundingClientRect().top + window.scrollY - 84);
  };
  go(); requestAnimationFrame(go);   // otra vez en el siguiente cuadro, cuando el alto ya está calculado
};
PO.leave = function (href) {
  var v = document.querySelector('.veil');
  if (!v || !window.gsap || PO.reduce) { location.href = href; return; }
  v.style.display = ''; v.dataset.gone = '';
  gsap.fromTo(v, { opacity: 0 }, { opacity: 1, duration: .14, ease: 'power1.in', onComplete: function () { location.href = href; } });
};

// ---------- menú en celular: botón + pantalla con los mismos enlaces del menú ----------
PO.mobileMenu = function () {
  var nav = document.querySelector('.nav'), links = nav && nav.querySelector('.links');
  if (!links || nav.querySelector('.menu-btn')) return;
  var btn = document.createElement('button');
  btn.className = 'menu-btn'; btn.setAttribute('aria-label', 'Menu'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<i></i><i></i>';
  nav.querySelector('.right').appendChild(btn);
  var m = document.createElement('div');
  m.className = 'mnav'; m.setAttribute('aria-hidden', 'true');
  m.innerHTML = '<div class="wrap"><div class="mono dim mlabel"><span class="en">Menu</span><span class="es">Menú</span></div><nav class="mlinks">' +
    Array.prototype.map.call(links.querySelectorAll('a'), function (a, i) {
      return '<a href="' + a.getAttribute('href') + '"><i class="mono">0' + (i + 1) + '</i>' + a.innerHTML + '</a>';
    }).join('') +
    '</nav><div class="mfoot"><a class="btn solid" href="' + PO.DOWNLOAD + '"><span class="en">Download PO Tools</span><span class="es">Descargar PO Tools</span></a>' +
    '<a class="btn pat" href="' + PO.PATREON + '">Patreon</a></div></div>';
  document.body.appendChild(m);
  var open = false;
  var set = function (o) {
    open = o;
    document.body.classList.toggle('menu-open', o);
    btn.setAttribute('aria-expanded', o); m.setAttribute('aria-hidden', !o);
    if (PO.lenis) { if (o) PO.lenis.stop(); else PO.lenis.start(); }
    if (o && window.gsap && !PO.reduce) gsap.fromTo(m.querySelectorAll('.mlinks a, .mfoot'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, duration: .6, ease: 'power3.out' });
  };
  btn.addEventListener('click', function () { set(!open); });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) set(false); });
  window.addEventListener('resize', function () { if (open && window.innerWidth > 860) set(false); });
};

// ---------- video de YouTube: se cambia la portada por el reproductor al hacer clic ----------
PO.youtube = function () {
  var play = function (b, start) {
    var f = b.querySelector('iframe');
    var src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0&modestbranding=1&hl=' + PO.lang + (start ? '&start=' + start : '');
    if (!f) {
      f = document.createElement('iframe');
      f.title = 'PO Tools video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      b.appendChild(f);
      b.removeAttribute('data-cursor');
    }
    f.src = src;
  };
  document.querySelectorAll('.yt[data-yt]').forEach(function (b) {
    b.addEventListener('click', function () { if (!b.querySelector('iframe')) play(b, 0); });
  });
  // capítulos: reproducen el video de la página desde ese minuto
  document.querySelectorAll('.vid-ch a[data-t]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var b = document.querySelector('.yt[data-yt]'); if (!b) return;
      e.preventDefault(); play(b, +a.dataset.t);
      if (PO.lenis) PO.lenis.scrollTo(b, { offset: -100 }); else b.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
};

// ---------- inicio ----------
PO.init = function () {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  setTimeout(PO.unveil, 3000);   // por si algo falla, el velo nunca queda puesto
  window.addEventListener('pageshow', function (e) { if (e.persisted) { var v = document.querySelector('.veil'); if (v) { v.style.display = 'none'; v.style.opacity = 0; } } });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || a.target) return;
    var u = new URL(a.href, location.href);
    if (u.origin !== location.origin || /\.(tox|zip|jpg|webp)$/i.test(u.pathname)) return;
    if (u.pathname === location.pathname) return;      // misma página (anclas): lo maneja Lenis
    if (window.POVT && POVT.on) return;                 // la banda la hace el navegador (View Transitions)
    e.preventDefault(); PO.leave(u.href);
  });
  document.body.classList.toggle('es', PO.lang === 'es');
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.classList.toggle('on', b.dataset.lang === PO.lang);
    b.addEventListener('click', function (e) {
      try { localStorage.setItem('po-lang', b.dataset.lang); } catch (x) {}
      if (b.tagName !== 'A') { e.preventDefault(); PO.setLang(b.dataset.lang); }
      else if (location.hash) { e.preventDefault(); location.href = b.getAttribute('href') + location.hash; }
    });
  });
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  if (window.gsap) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis && !PO.reduce) {
      var lenis = PO.lenis = new Lenis({ lerp: .1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href*="#"]'); if (!a) return;
        var u = new URL(a.href, location.href);
        if (u.pathname !== location.pathname || !u.hash) return;
        var t = document.querySelector(u.hash); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -84 }); }
      });
    }
  }
  var nav = document.querySelector('.nav');
  var onScroll = function () { if (nav) nav.classList.toggle('solid', window.scrollY > 30); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  PO.mobileMenu();
  PO.cursor();
  PO.accordion(document);
  PO.youtube();
  PO.footer();
  PO.extLinks();
  PO.support();
};

// botón flotante "Support" (Patreon): aparece al bajar, se esconde cuando ya se ve la sección de Patreon o el footer
PO.support = function () {
  if (document.querySelector('.support-fab')) return;
  var a = document.createElement('a');
  a.className = 'support-fab';
  a.href = PO.PATREON; a.target = '_blank'; a.rel = 'noopener';
  a.setAttribute('aria-label', PO.lang === 'es' ? 'Apóyame en Patreon' : 'Support me on Patreon');
  a.dataset.cursor = 'Patreon';
  a.innerHTML = '<i aria-hidden="true">♥</i><span class="l">' + (PO.lang === 'es' ? 'Apóyame' : 'Support') + '</span><span class="p"> · Patreon</span>';
  document.body.appendChild(a);
  var covered = 0, scrolled = false;
  var upd = function () { a.classList.toggle('show', scrolled && !covered); };
  var onScroll = function () { var s = window.scrollY > window.innerHeight * .6; if (s !== scrolled) { scrolled = s; upd(); } };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target._in = e.isIntersecting; });
      covered = Array.prototype.some.call(targets, function (t) { return t._in; }) ? 1 : 0; upd();
    });
    var targets = document.querySelectorAll('#patreon, footer');
    targets.forEach(function (t) { io.observe(t); });
  }
};

// links a otros sitios (Patreon, GitHub, YouTube...) en otra pestaña; los de la web y las descargas, normal
PO.extLinks = function () {
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target) return;
    var h = a.getAttribute('href');
    if (!/^https?:\/\//i.test(h) || a.host === location.host || /\/raw\/|\.tox(\?|$)/i.test(h)) return;
    e.preventDefault();
    window.open(a.href, '_blank', 'noopener');
  });
};
