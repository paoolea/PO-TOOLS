// PO Tools web · documentación técnica (/docs), armada desde data/docs.json
(function () {
  PO.init();
  var D, TOOLS = {};
  var L = function (en, es) { return PO.lang === 'es' ? es : en; };
  var t = function (o) { return PO.esc(o ? (o[PO.lang] || o.en) : ''); };

  function flow(steps) {
    return '<div class="dflow">' + steps.map(function (s, i) {
      return (i ? '<span class="arr">→</span>' : '') + '<span class="box">' + PO.esc(s) + '</span>';
    }).join('') + '</div>';
  }
  function table(rows, head) {
    return '<div class="dtable">' + (head ? '<div class="dh"><span>' + head[0] + '</span><span>' + head[1] + '</span></div>' : '') +
      rows.map(function (r) { return '<div class="dr"><b>' + PO.esc(r.name) + '</b><span>' + PO.esc(r[PO.lang] || r.en) + '</span></div>'; }).join('') + '</div>';
  }
  function list(items, cls) { return '<ul class="' + (cls || 'dlist') + '">' + items.map(function (i) { return '<li>' + t(i) + '</li>'; }).join('') + '</ul>'; }
  function sub(title) { return '<h4 class="dsub mono">' + title + '</h4>'; }

  function toolSection(x, i) {
    var meta = TOOLS[x.id] || {};
    var styleTitle = x.id === 'glass' ? L('Modes', 'Modos') : x.id === 'shots' ? L('Transition curves', 'Curvas de transición') : L('Styles', 'Estilos');
    var h = '<section class="dsec" id="' + x.id + '">' +
      '<div class="dtop"><span class="dnum">' + ('0' + (i + 1)).slice(-2) + '</span>' +
        '<div><h2>' + PO.esc(x.name) + ' <span class="tag ' + x.tier + '">' + (x.tier === 'free' ? 'Free' : 'Patreon') + '</span></h2>' +
        '<div class="mono dim">' + PO.esc(x.op) + (meta.version ? ' · v' + PO.esc(meta.version) : '') + ' · <a href="/tools/' + x.id + '">' + L('Tool page', 'Página de la herramienta') + ' →</a></div></div></div>' +
      sub(L('How it works', 'Cómo funciona')) + '<p class="dp">' + t(x.how) + '</p>' + flow(x.flow) +
      sub(L('Setup', 'Cómo se usa')) + '<ol class="dsteps">' + x.setup.map(function (s) { return '<li>' + t(s) + '</li>'; }).join('') + '</ol>' +
      sub(L('Parameters', 'Parámetros')) +
      x.pages.map(function (pg) { return '<div class="dpage"><span class="chip">' + PO.esc(pg.page) + '</span>' + table(pg.pars) + '</div>'; }).join('');
    if (x.panel) h += sub(L('Using the panel', 'Uso del panel')) + list(x.panel);
    if (x.styles && x.styles.length) h += sub(styleTitle) + table(x.styles);
    if (x.exports) h += sub(L('Exports', 'Exportar')) + table(x.exports) + '<pre class="dcode"><code>' + PO.esc(x.code) + '</code></pre>';
    h += '<div class="dcols"><div>' + sub(L('Tips', 'Consejos')) + list(x.tips) + '</div>' +
      '<div>' + sub(L('If something looks wrong', 'Si algo se ve mal')) + list(x.issues, 'dlist warn') + '</div></div>';
    return h + '</section>';
  }

  function render() {
    var b = D.basics;
    var side = '<nav class="dside"><div class="mono dim">' + L('Contents', 'Contenido') + '</div>' +
      '<a href="#basics">' + t(b.title) + '</a>' +
      D.tools.map(function (x, i) { return '<a href="#' + x.id + '"><i>' + ('0' + (i + 1)).slice(-2) + '</i>' + PO.esc(x.name) + '</a>'; }).join('') +
      '<a href="#issues">' + L('Troubleshooting', 'Problemas comunes') + '</a></nav>';
    var basics = '<section class="dsec" id="basics"><div class="dtop"><span class="dnum">00</span><div><h2>' + t(b.title) + '</h2><div class="mono dim">' + L('Read this once', 'Léelo una vez') + '</div></div></div>' +
      b.blocks.map(function (k) {
        return '<div class="dblock"><h3>' + t(k.h) + '</h3>' + (k.p ? '<p class="dp">' + t(k.p) + '</p>' : '') + (k.list ? list(k.list) : '') + (k.flow ? flow(k.flow) : '') + '</div>';
      }).join('') + '</section>';
    var issues = '<section class="dsec" id="issues"><div class="dtop"><span class="dnum">?</span><div><h2>' + L('Troubleshooting', 'Problemas comunes') + '</h2></div></div>' + list(D.issues, 'dlist warn') +
      '<p class="dp dim" style="margin-top:20px">' + L('Each tool also has its own list above, under “If something looks wrong”.', 'Cada herramienta tiene además su propia lista arriba, en “Si algo se ve mal”.') + '</p></section>';
    document.getElementById('docs').innerHTML =
      '<header class="dhead"><div class="mono dim">( Docs )</div><h1>' + L('Documentation', 'Documentación') + '</h1>' +
      '<p>' + L('How each tool works inside, how to connect it, and what every parameter does.', 'Cómo funciona cada herramienta por dentro, cómo conectarla y qué hace cada parámetro.') + '</p></header>' +
      '<div class="dgrid">' + side + '<div class="dmain">' + basics + D.tools.map(toolSection).join('') + issues + '</div></div>';
    spy();
  }

  // resalta en el índice la sección que se está leyendo
  var io;
  function spy() {
    if (io) io.disconnect();
    var links = {}; document.querySelectorAll('.dside a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === e.target.id); });
        var a = links[e.target.id]; if (a && a.scrollIntoView && window.innerWidth < 900) a.parentNode.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.dsec').forEach(function (s) { io.observe(s); });
  }

  Promise.all([fetch('/data/docs.json').then(function (r) { return r.json(); }), PO.loadData(), PO.fonts()]).then(function (r) {
    D = r[0];
    r[1].tools.forEach(function (x) { TOOLS[x.slug] = x; });
    render();
    document.addEventListener('po:lang', render);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    PO.goHash();
    PO.unveil();
  }, function () { PO.unveil(); });
})();
