// PO Tools web · página de una herramienta (/tools/<slug>)
(function () {
  PO.init();
  var slug = (location.pathname.match(/\/tools\/([a-z0-9-]+)/) || [])[1] || new URLSearchParams(location.search).get('t') || 'dof';
  var DATA, T, IDX, cur = 0, first = true;

  function render() {
    document.getElementById('tool').innerHTML = PO.R.tool(DATA, IDX);
    var root = document.getElementById('tool');
    PO.accordion(root);
    var ba = root.querySelector('[data-ba]');
    if (ba) PO.beforeAfter(ba);
    root.querySelectorAll('.thumb').forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i, true); }); });
    show(cur, false);
    PO.reveals(root);
    PO.magnetic();
    if (first && PO.arrived()) first = false;
    if (first && window.gsap && !PO.reduce) {
      first = false;
      var o = { v: 0 }, big = document.getElementById('bignum'), target = +T.num;
      gsap.from(big, { yPercent: 40, opacity: 0, duration: 1.2, ease: 'power4.out' });
      gsap.to(o, { v: target, duration: 1.2, ease: 'power3.out', onUpdate: function () { big.textContent = ('0' + Math.round(o.v)).slice(-2); } });
      gsap.from('.tp-info h1, .tp-info .lead, .tp-info .acc-item, .tp-cta, .tp-note', { y: 24, opacity: 0, stagger: .06, duration: .9, ease: 'power3.out', delay: .15 });
      gsap.from('.viewer', { clipPath: 'inset(0 0 100% 0)', duration: 1.4, ease: 'power4.inOut', delay: .1 });
      if (document.querySelector('.thumb')) gsap.from('.thumb', { y: 20, opacity: 0, stagger: .06, duration: .7, delay: .7 });
    }
  }

  // cambia la imagen principal (con fundido) según la miniatura
  function show(i, anim) {
    cur = i;
    var t = T, isUI = !t.before, list = (isUI ? [] : [[t.before, '']]).concat(t.gallery);
    document.querySelectorAll('.thumb').forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); });
    var g = list[i]; if (!g) return;
    var img = isUI ? document.getElementById('mainImg') : document.querySelector('.ba .after');
    var ba = document.querySelector('.ba');
    if (!isUI) {
      // "Antes" muestra el render completo; un estilo muestra la comparación
      if (i === 0) { ba.style.setProperty('--x', '100%'); ba.dataset.touched = '1'; return; }
      document.querySelector('.ba .lab.r').textContent = g[1];
      if (ba.style.getPropertyValue('--x') === '100%') ba.style.setProperty('--x', '50%');
    }
    var src = PO.img(g[0]);
    if (img.getAttribute('src') === src) return;
    if (anim && window.gsap && !PO.reduce) {
      gsap.to(img, { opacity: 0, duration: .2, onComplete: function () { img.src = src; img.onload = function () { gsap.to(img, { opacity: 1, duration: .45 }); }; } });
    } else img.src = src;
  }

  PO.loadData().then(function (d) {
    DATA = d;
    IDX = Math.max(0, d.tools.findIndex(function (t) { return t.slug === slug; }));
    T = d.tools[IDX];
    cur = T.before ? 1 : 0;
    PO.fonts().then(function () {
      render();
      PO.unveil();
    });
  }, function () { PO.unveil(); });
})();
