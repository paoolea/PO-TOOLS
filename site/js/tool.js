// PO Tools web · página de una herramienta (/tools/<slug>)
(function () {
  PO.init();
  var slug = (location.pathname.match(/\/tools\/([a-z0-9-]+)/) || [])[1] || new URLSearchParams(location.search).get('t') || 'dof';
  var DATA, T, IDX, cur = 0, first = true;

  function es() { return PO.lang === 'es'; }
  function L(en, esp) { return es() ? esp : en; }

  function render() {
    var n = DATA.tools.length, t = T, isUI = !t.before;
    var caps = (t['caps_' + PO.lang] || t.caps_en).map(function (c) { return '<li>' + PO.esc(c) + '</li>'; }).join('');
    var chips = t.styles.map(function (s) { return '<span class="chip">' + PO.esc(s) + '</span>'; }).join('');
    var ctrls = t.controls.map(function (c) { return '<div class="ctrl"><b>' + PO.esc(c[0]) + '</b><span>' + PO.esc(c[1]) + '</span></div>'; }).join('');
    var free = t.tier === 'free';
    var cta = free
      ? '<a class="btn solid" href="' + PO.DOWNLOAD + '">' + L('Download free', 'Descargar gratis') + '</a><a class="btn line" href="/#install">' + L('How to install', 'Cómo instalar') + '</a>'
      : '<a class="btn solid" href="' + PO.PATREON + '">' + L('Get it on Patreon', 'Obtener en Patreon') + '</a><a class="btn line" href="' + PO.DOWNLOAD + '">' + L('Start with the free tools', 'Empieza con las gratis') + '</a>';
    var note = free
      ? L('Free with PO_Tools.tox. Install it from the installer.', 'Gratis con PO_Tools.tox. Se instala desde el instalador.')
      : L('For Patreon members from the Adventurer tier up. Sign in from the installer and it downloads like the free ones.', 'Para mecenas desde el nivel Adventurer. Entra desde el instalador y se descarga igual que las gratis.');
    var acc = function (title, body, open) {
      return '<div class="acc-item' + (open ? ' open' : '') + '"><button aria-expanded="' + !!open + '"><span>' + title + '</span><i class="pm"></i></button><div class="acc-body" style="height:' + (open ? 'auto' : '0') + '"><div>' + body + '</div></div></div>';
    };
    var thumbs = (isUI ? [] : [[t.before, L('Before', 'Antes')]]).concat(t.gallery).map(function (g, i) {
      return '<button class="thumb" data-i="' + i + '"><img src="' + PO.img(g[0], true) + '" alt="" loading="lazy"><span><i>' + ('0' + i).slice(-2) + '</i>' + PO.esc(g[1]) + '</span></button>';
    }).join('');
    var main = isUI
      ? '<div class="ba" style="cursor:default"><img id="mainImg" src="' + PO.img(t.gallery[0][0]) + '" alt="' + PO.esc(t.name) + '" style="object-fit:contain"></div>'
      : PO.baHTML(PO.img(t.before), PO.img(t.gallery[0][0]), L('Before', 'Antes'), t.gallery[0][1]);
    var showUI = t.gallery.every(function (g) { return g[0] !== t.ui; });
    var mini = DATA.pipeline.filter(function (p) { return p.slug; }).map(function (p) {
      return '<a href="/tools/' + p.slug + '" class="' + (p.slug === t.slug ? 'on' : '') + '">' + PO.esc(p.label) + '<small>' + PO.esc(PO.t(p, 'sub')) + '</small></a>';
    }).join('') + ['shots', 'palette'].map(function (s) {
      var x = DATA.tools.filter(function (k) { return k.slug === s; })[0];
      return '<a href="/tools/' + s + '" class="' + (s === t.slug ? 'on' : '') + '">' + PO.esc(x.name.toUpperCase()) + '<small>' + PO.esc(PO.t(x, 'stage')) + '</small></a>';
    }).join('');
    var nx = DATA.tools[(IDX + 1) % n];

    document.getElementById('tool').innerHTML =
      '<div class="tp-top mono dim"><a href="/#tools">← ' + L('All tools', 'Todas las herramientas') + '</a><span>' + L('Tool', 'Herramienta') + ' ' + t.num + ' / ' + ('0' + n).slice(-2) + '</span><span>' + (t.version ? 'v' + PO.esc(t.version) : '') + '</span></div>' +
      '<div class="tp-grid">' +
        '<div class="tp-info">' +
          '<div class="row"><span class="mono dim">' + PO.esc(PO.t(t, 'stage')) + '</span><span class="tag ' + t.tier + '">' + (free ? 'Free' : 'Patreon · Adventurer+') + '</span></div>' +
          '<div class="bignum" id="bignum">' + t.num + '</div>' +
          '<h1>' + PO.esc(t.name) + '</h1>' +
          '<p class="lead">' + PO.esc(PO.t(t, 'tag')) + ' ' + PO.esc(PO.t(t, 'desc')) + '</p>' +
          '<div class="acc-list">' +
            acc(L('What it does', 'Qué hace'), '<ul>' + caps + '</ul>', true) +
            (chips ? acc(t.slug === 'shots' ? L('Transition curves', 'Curvas de transición') : (t.slug === 'palette' ? L('Color order', 'Orden de colores') : L('Styles', 'Estilos')), '<div class="chips">' + chips + '</div>') : '') +
            acc(L('Controls', 'Controles'), ctrls) +
            acc(L('Requirements', 'Requisitos'), L('TouchDesigner 2025.33230 or newer · tested on Windows · panel in English and Spanish.', 'TouchDesigner 2025.33230 o más nuevo · probado en Windows · panel en inglés y español.')) +
            acc(L('License', 'Licencia'), L('Use it in personal and commercial work and sell what you make. Do not share or resell the tool.', 'Úsala en trabajos personales y comerciales y vende lo que hagas. No compartas ni revendas la herramienta.') + ' <a class="acc" href="https://github.com/paoolea/PO-TOOLS/blob/main/LICENSE.md">' + L('Full license', 'Licencia completa') + '</a>') +
          '</div>' +
          '<div class="tp-cta">' + cta + '</div>' +
          '<p class="tp-note">' + note + '</p>' +
          '<a class="tp-doc" href="/docs#' + t.slug + '"><span class="mono">' + L('Docs', 'Documentación') + '</span><span>' + L('How it works, setup and every parameter', 'Cómo funciona, cómo se usa y cada parámetro') + ' →</span></a>' +
        '</div>' +
        '<div class="viewer">' + main + ((isUI ? 0 : 1) + t.gallery.length > 1 ? '<div class="strip">' + thumbs + '</div>' : '') +
          (isUI ? '' : '<div class="mono dim" style="margin-top:12px">' + L('Drag the line to compare · click a style below', 'Arrastra la línea para comparar · haz clic en un estilo') + '</div>') +
        '</div>' +
      '</div>' +
      (showUI ? '<section class="uiwrap"><div class="shead" style="margin-bottom:28px"><div class="idx mono dim">( ' + L('Panel', 'Panel') + ' )</div><h2 class="rv">' + L('A native panel inside TouchDesigner.', 'Un panel nativo dentro de TouchDesigner.') + '</h2><p class="rv">' + L('Drag to change a value, right-click to reset it. Switch the panel to Spanish anytime.', 'Arrastra para cambiar un valor, clic derecho para volver al inicial. Cambia el panel a español cuando quieras.') + '</p></div>' +
        '<div class="frame clip"><div class="bar"><i></i><i></i><i></i></div><img src="' + PO.img(t.ui) + '" alt="' + PO.esc(t.name) + ' panel" loading="lazy"></div></section>' : '') +
      '<section class="uiwrap"><div class="mono dim">( ' + L('Where it goes', 'Dónde va') + ' )</div><div class="mini-pipe">' + mini + '</div></section>' +
      '<a class="nexttool" href="/tools/' + nx.slug + '" data-cursor="Next" data-cursor-es="Sigue"><div class="mono dim">' + L('Next tool', 'Siguiente herramienta') + ' · ' + nx.num + '</div><div class="n"><span>' + PO.esc(nx.name) + '</span><svg viewBox="0 0 90 40"><path d="M0 20h86M66 2l20 18-20 18"/></svg></div></a>';

    document.title = t.name + ' · PO Tools for TouchDesigner';
    var md = document.querySelector('meta[name=description]'); if (md) md.content = t.name + ' for TouchDesigner by Pao Olea. ' + t.tag_en + ' ' + t.desc_en;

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
      var o = { v: 0 }, big = document.getElementById('bignum'), target = +t.num;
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
      document.addEventListener('po:lang', function () { render(); });
      PO.unveil();
    });
  }, function () { PO.unveil(); });
})();
