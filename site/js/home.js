// PO Tools web · inicio: héroe, polvo animado, diagrama isométrico, lista de herramientas
(function () {
  PO.init();
  var DATA = null;

  // ---------- polvo flotante en el héroe (canvas 2D liviano) ----------
  (function dust() {
    var cv = document.getElementById('dust'); if (!cv) return;
    var cx = cv.getContext('2d'), W, H, DPR = Math.min(window.devicePixelRatio || 1, 2), pts = [], mx = -9999, my = -9999;
    var cols = ['255,255,255', '255,255,255', '255,255,255', '179,224,163', '179,154,208'];
    function size() {
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var n = Math.round(Math.min(220, W * H / 7000));
      pts = [];
      for (var i = 0; i < n; i++) {
        var z = Math.random();
        pts.push({ x: Math.random() * W, y: Math.random() * H, z: z, r: .4 + z * z * 2.6, s: .08 + z * .35, ph: Math.random() * 6.28, c: cols[(Math.random() * cols.length) | 0] });
      }
    }
    size(); window.addEventListener('resize', size);
    cv.parentElement.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    cv.parentElement.addEventListener('pointerleave', function () { mx = my = -9999; });
    var vis = true;
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; }).observe(cv);
    function frame(t) {
      requestAnimationFrame(frame);
      if (!vis) return;
      cx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!PO.reduce) {
          p.y -= p.s; p.x += Math.sin(t * .0004 + p.ph) * p.s * .6;
          var dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
          if (d2 < 14000) { var f = (1 - d2 / 14000) * 2.2 * (.3 + p.z); p.x += dx / Math.sqrt(d2 + 1) * f; p.y += dy / Math.sqrt(d2 + 1) * f; }
          if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
          if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
        }
        var tw = .55 + .45 * Math.sin(t * .002 + p.ph * 3);
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283);
        cx.fillStyle = 'rgba(' + p.c + ',' + (.18 + p.z * .6) * tw + ')';
        cx.fill();
      }
    }
    requestAnimationFrame(frame);
  })();

  // ---------- héroe ----------
  function heroIntro() {
    if (!window.gsap || PO.reduce) return;
    if (PO.arrived()) {   // llegó con la banda: el héroe ya está en su lugar, solo queda el efecto al hacer scroll
      gsap.fromTo('.hero .htitle', { yPercent: 0, opacity: 1 }, { yPercent: -18, opacity: .25, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      document.querySelectorAll('.hero .rv').forEach(function (el) { el.dataset.rv = 1; });
      return;
    }
    // solo el título visible se divide en letras (el oculto daría espacios raros)
    var split = function () {
      var h = document.querySelector('h1[data-split].' + PO.lang); if (!h || h.dataset.done) return;
      h.dataset.done = 1;
      if (window.SplitText) {
        var st = new SplitText(h.querySelectorAll('.line'), { type: 'words,chars', charsClass: 'ch' });
        gsap.from(st.chars, { yPercent: 110, rotate: 6, opacity: 0, duration: 1.1, ease: 'power4.out', stagger: .025, delay: .1 });
      } else {
        gsap.from(h.querySelectorAll('.line'), { yPercent: 100, opacity: 0, duration: 1.1, stagger: .1, ease: 'power4.out' });
      }
    };
    // se oculta solo hasta que carguen las letras (visibility, no opacity, para no chocar con el scroll)
    var h1s = document.querySelectorAll('h1[data-split]');
    h1s.forEach(function (h) { h.style.visibility = 'hidden'; });
    var showTitle = function () { h1s.forEach(function (h) { h.style.visibility = ''; }); split(); };
    var fr = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.race([fr, new Promise(function (r) { setTimeout(r, 1500); })]).then(showTitle, showTitle);
    document.addEventListener('po:lang', split);
    gsap.from('.hero .kicker', { opacity: 0, y: 14, duration: .8, delay: .05 });
    document.querySelectorAll('.hero .rv').forEach(function (el) {
      el.dataset.rv = 1;
      gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', delay: +(el.dataset.d || 0) + .3 });
    });
    document.querySelectorAll('[data-count]').forEach(function (b) {
      var o = { v: 0 }, n = +b.dataset.count;
      gsap.to(o, { v: n, duration: 1.6, delay: .8, ease: 'power2.out', onUpdate: function () { b.textContent = ('0' + Math.round(o.v)).slice(-2); } });
    });
    // el título se aleja un poco al hacer scroll
    gsap.fromTo('.hero .htitle', { yPercent: 0, opacity: 1 }, { yPercent: -18, opacity: .25, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  // ---------- diagrama isométrico ----------
  function pipeline(d) {
    var stage = document.getElementById('stage'), stack = document.getElementById('stack'), labs = document.getElementById('plabels'), svg = document.getElementById('arcs');
    var P = d.pipeline, L = [], T = [], N = P.length, MID = (N - 1) / 2;
    P.forEach(function (p, i) {
      var a = document.createElement('a');
      a.className = 'layer'; a.href = (p.slug ? '/tools/' + p.slug : '#tools'); a.dataset.cursor = 'Open'; a.dataset.cursorEs = 'Abrir';
      a.innerHTML = '<div class="fl"><div class="face"><img src="' + PO.img(p.img, true) + '" alt="' + PO.esc(p.label) + '" loading="lazy"></div></div>';
      a.style.zIndex = 10 + i;
      stack.appendChild(a); L.push(a);
      var lb = document.createElement('a');
      lb.className = 'plabel'; lb.href = (p.slug ? '/tools/' + p.slug : '#tools');
      lb.innerHTML = '<span class="tick"></span><span class="n">0' + (i + 1) + '</span><span class="t">' + PO.esc(p.label) + '<small>' + PO.esc(PO.t(p, 'sub')) + '</small></span><span class="brk"></span>';
      labs.appendChild(lb); T.push(lb);
      var hover = function (on) { a.classList.toggle('on', on); lb.classList.toggle('on', on); };
      [a, lb].forEach(function (el) { el.addEventListener('pointerenter', function () { hover(true); }); el.addEventListener('pointerleave', function () { hover(false); }); });
    });
    document.addEventListener('po:lang', function () { T.forEach(function (lb, i) { lb.querySelector('small').textContent = PO.t(P[i], 'sub'); }); });

    var st = { gap: 10, s: 1, G: 100, cx: 0, cy: 0 };
    var arcA = document.createElementNS('http://www.w3.org/2000/svg', 'path'), arcB = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    var headA = document.createElementNS('http://www.w3.org/2000/svg', 'path'), headB = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    arcB.setAttribute('class', 'thin'); headB.setAttribute('class', 'thin');
    [arcA, arcB, headA, headB].forEach(function (p) { svg.appendChild(p); });

    function layout() {
      var W = stage.clientWidth, H = stage.clientHeight, mob = W < 760;
      st.s = Math.max(.42, Math.min(1, W / (mob ? 820 : 1250), H / 980));
      var face = 212 * st.s;                       // alto del rombo proyectado
      var head = stage.querySelector('.head h2'), hb = head ? head.getBoundingClientRect().bottom - stage.getBoundingClientRect().top : 120;
      var topLim = hb + 16, botLim = H - 56;       // el stack queda entre el título y el borde de abajo
      st.G = Math.max(30, Math.min(110, (botLim - topLim - face) / (N - 1)));
      st.cx = W * (mob ? .42 : .55); st.cy = topLim + face / 2 + MID * st.G;
      stack.style.setProperty('--s', st.s);
      stack.style.left = st.cx + 'px'; stack.style.top = st.cy + 'px';
      place(); placeStatic();
    }
    function yOf(i) { return (MID - i) * st.gap; }
    function place() {
      L.forEach(function (a, i) { a.style.transform = 'translateY(' + yOf(i) + 'px)'; });
    }
    function placeStatic() {
      var half = 212 * st.s, W = stage.clientWidth;
      T.forEach(function (lb, i) {
        var y = st.cy + (MID - i) * st.G;
        lb.style.top = y + 'px';
        var left = lb.offsetLeft, tick = Math.max(0, left - (st.cx + half * .62) - 14);
        lb.querySelector('.tick').style.width = tick + 'px';
      });
      // flechas curvas a la izquierda (estilo Palantir): de la capa de arriba a la de abajo
      var top = st.cy - MID * st.G, bot = st.cy + MID * st.G, xl = st.cx - half * 1.0;
      var reach = Math.min(st.cx - 40, half * 1.9), reach2 = reach * .62;
      var x0 = st.cx - half * .25, y0 = top - 105 * st.s;
      arcA.setAttribute('d', 'M' + x0 + ' ' + y0 + ' C ' + (st.cx - reach * 1.2) + ' ' + (y0 - 60) + ', ' + (st.cx - reach * 1.25) + ' ' + (bot + 40) + ', ' + (xl - 6) + ' ' + (bot + 6));
      arcB.setAttribute('d', 'M' + (x0 + 20) + ' ' + (y0 + 24) + ' C ' + (st.cx - reach2 * 1.25) + ' ' + (y0 - 10) + ', ' + (st.cx - reach2 * 1.3) + ' ' + (bot - st.G * 1.6) + ', ' + (xl + 26) + ' ' + (bot - st.G * 1.6 + 26));
      var head = function (x, y, s) { return 'M' + (x - 30 * s) + ' ' + (y - 2 * s) + ' L' + x + ' ' + y + ' L' + (x + 2 * s) + ' ' + (y - 30 * s); };
      headA.setAttribute('d', head(xl - 6, bot + 6, st.s));
      headB.setAttribute('d', head(xl + 26, bot - st.G * 1.6 + 26, st.s * .8));
      var sA = document.getElementById('sideShots'), sB = document.getElementById('sidePal');
      sA.style.top = (st.cy - st.G * 1.1) + 'px';
      sB.style.top = (st.cy + st.G * .7) + 'px';
      sA.style.display = sB.style.display = (W < 760 ? 'none' : '');
    }
    window.addEventListener('resize', layout);
    layout();

    // flotan suavemente, siempre (se siente vivo)
    if (window.gsap && !PO.reduce) {
      L.forEach(function (a, i) {
        gsap.to(a.querySelector('.fl'), { y: -6 - i, duration: 2.4 + i * .3, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: i * .2 });
      });
    }

    if (!window.gsap || PO.reduce) { st.gap = st.G; place(); return; }
    // la flecha se dibuja con un largo fijo (1) usando pathLength
    [arcA, arcB, headA, headB].forEach(function (p) { p.setAttribute('pathLength', 1); });
    [arcA, arcB, headA, headB].forEach(function (p) { p.style.strokeDasharray = 1; p.style.strokeDashoffset = 1; });
    gsap.set(T, { opacity: 0, x: 30 });
    gsap.set(['#sideShots', '#sidePal'], { opacity: 0, x: -20 });
    var tl = gsap.timeline({
      scrollTrigger: { trigger: stage, start: 'top top', end: '+=220%', pin: true, scrub: .8, anticipatePin: 1,
        onUpdate: function (s) {
          // la capa activa sube de abajo hacia arriba
          var k = Math.floor(gsap.utils.clamp(0, N - .01, (s.progress - .35) / .45 * N));
          L.forEach(function (a, i) { a.classList.toggle('dim', s.progress > .35 && s.progress < .82 && i > k); });
          T.forEach(function (lb, i) { lb.classList.toggle('on', s.progress > .35 && s.progress < .82 && i === k); });
        } }
    });
    tl.to(st, { gap: function () { return st.G; }, duration: 1, ease: 'power2.inOut', onUpdate: place }, 0)
      .to(T, { opacity: 1, x: 0, stagger: .08, duration: .4 }, .45)
      .to({}, { duration: 1.2 })
      .to([arcA, arcB], { strokeDashoffset: 0, duration: .8, stagger: .15, ease: 'none' }, 1.6)
      .to([headA, headB], { strokeDashoffset: 0, duration: .15 }, 2.4)
      .to(['#sideShots', '#sidePal'], { opacity: 1, x: 0, stagger: .1, duration: .4 }, 2.2)
      .to({}, { duration: .5 });
  }

  // ---------- lista de herramientas ----------
  function toolRow(t) {
    var isUI = !t.before;
    var media = isUI
      ? '<img class="a" src="' + PO.img(t.after) + '" alt="' + PO.esc(t.name) + ' panel" loading="lazy">'
      : '<img class="a" src="' + PO.img(t.after, true) + '" alt="' + PO.esc(t.name) + '" loading="lazy"><img class="b" src="' + PO.img(t.before, true) + '" alt="" loading="lazy">' +
        '<span class="lab"><span class="al">' + PO.esc(t.name) + '</span><span class="bl">' + (PO.lang === 'es' ? 'Antes' : 'Before') + '</span></span>';
    var icons = t.icons.map(function (k, i) { return '<div class="ico">' + PO.icon(k) + '<span>' + PO.esc((t['icons_' + PO.lang] || t.icons_en)[i]) + '</span></div>'; }).join('');
    var cta = t.tier === 'free'
      ? '<a class="btn solid sm" href="' + PO.DOWNLOAD + '">' + (PO.lang === 'es' ? 'Descargar gratis' : 'Download free') + '</a>'
      : '<a class="btn pat sm" href="' + PO.PATREON + '">' + (PO.lang === 'es' ? 'En Patreon' : 'Get on Patreon') + '</a>';
    return '<article class="trow' + (isUI ? ' ui' : '') + '">' +
      '<div class="info">' +
        '<div class="num"><b>' + t.num + '</b><span class="vline"></span></div>' +
        '<h3>' + PO.esc(t.name) + ' <span class="tag ' + t.tier + '">' + (t.tier === 'free' ? 'Free' : 'Patreon') + '</span></h3>' +
        '<p>' + PO.esc(PO.t(t, 'tag')) + ' ' + PO.esc(PO.t(t, 'desc')) + '</p>' +
        '<div class="stagel mono dim">↳ ' + PO.esc(PO.t(t, 'stage')) + (t.version ? ' · v' + PO.esc(t.version) : '') + '</div>' +
        '<div class="icons">' + icons + '</div>' +
        '<div class="more"><a class="btn line sm" href="/tools/' + t.slug + '">' + (PO.lang === 'es' ? 'Ver herramienta' : 'See the tool') + ' →</a>' + cta + '</div>' +
      '</div>' +
      '<a class="media clip" href="/tools/' + t.slug + '" data-cursor="View" data-cursor-es="Ver">' + media + '</a>' +
    '</article>';
  }
  function renderTools(anim) {
    var box = document.getElementById('toolList');
    box.innerHTML = DATA.tools.map(toolRow).join('');
    var ul = document.getElementById('tierList');
    ul.innerHTML = DATA.tools.map(function (t) {
      return '<li><a href="/tools/' + t.slug + '">' + PO.esc(t.name) + '</a><span class="' + (t.tier === 'free' ? 'acc' : '') + '" style="' + (t.tier === 'free' ? '' : 'color:var(--lil)') + '">' + (t.tier === 'free' ? 'Free' : 'Adventurer+') + '</span></li>';
    }).join('');
    if (anim && window.gsap && !PO.reduce) {
      box.querySelectorAll('.trow').forEach(function (row) {
        if (PO.arrived() && PO.inView(row)) return;
        var num = row.querySelector('.num b');
        gsap.from(num, { yPercent: 60, duration: 1.3, ease: 'power4.out', scrollTrigger: { trigger: row, start: 'top 80%', once: true } });
        gsap.from(row.querySelectorAll('h3, p, .stagel, .ico, .more'), { y: 24, opacity: 0, stagger: .05, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: row, start: 'top 78%', once: true } });
        var img = row.querySelector('.media .a');
        if (!row.classList.contains('ui')) gsap.fromTo(img, { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    }
    if (anim) PO.reveals(box); else box.querySelectorAll('.clip').forEach(function (e) { e.style.clipPath = 'none'; });
    PO.magnetic();
  }

  document.getElementById('heroBA').innerHTML = PO.baHTML('/img/l_render.webp', '/img/l_movie.webp', 'Render TOP', 'PO Tools');
  PO.beforeAfter(document.querySelector('#heroBA .ba'));

  // todo se arma debajo del velo; recién cuando la página tiene su alto final, se muestra
  var start = function (d) {
    if (d) {
      DATA = d;
      pipeline(d);
      renderTools(true);
      document.addEventListener('po:lang', function () { renderTools(false); });
    }
    heroIntro();
    PO.reveals(document);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    PO.goHash();
    PO.unveil();
  };
  Promise.all([PO.loadData(), PO.fonts()]).then(function (r) { start(r[0]); }, function () { start(null); });
})();
