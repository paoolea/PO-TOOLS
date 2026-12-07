// PO Tools web · HTML de las páginas (lo usa el navegador y también build_site.mjs para dejar las páginas ya escritas)
// Solo arma texto: no toca el documento. Depende de common.js (PO.esc, PO.img, PO.t, PO.icon, PO.href, PO.lang).
(function () {
  var PO = (typeof window !== 'undefined' ? window : globalThis).PO;
  var R = PO.R = {};
  function L(en, es) { return PO.lang === 'es' ? es : en; }
  R.L = L;

  // ---------- inicio: filas de herramientas ----------
  R.toolRow = function (t) {
    var isUI = !t.before;
    var media = isUI
      ? '<img class="a" src="' + PO.img(t.after) + '" alt="' + PO.esc(t.name) + ' panel" loading="lazy">'
      : '<img class="a" src="' + PO.img(t.after, true) + '" alt="' + PO.esc(t.name + ' · ' + PO.t(t, 'tag')) + '" loading="lazy"><img class="b" src="' + PO.img(t.before, true) + '" alt="" loading="lazy">' +
        '<span class="lab"><span class="al">' + PO.esc(t.name) + '</span><span class="bl">' + L('Before', 'Antes') + '</span></span>';
    var icons = t.icons.map(function (k, i) { return '<div class="ico">' + PO.icon(k) + '<span>' + PO.esc((t['icons_' + PO.lang] || t.icons_en)[i]) + '</span></div>'; }).join('');
    var cta = t.tier === 'free'
      ? '<a class="btn solid sm" href="' + PO.DOWNLOAD + '">' + L('Download free', 'Descargar gratis') + '</a>'
      : '<a class="btn pat sm" href="' + PO.PATREON + '">' + L('Get on Patreon', 'En Patreon') + '</a>';
    var url = PO.href('/tools/' + t.slug + '/');
    return '<article class="trow' + (isUI ? ' ui' : '') + '">' +
      '<div class="info">' +
        '<div class="num"><b>' + t.num + '</b><span class="vline"></span></div>' +
        '<h3>' + PO.esc(t.name) + ' <span class="tag ' + t.tier + '">' + (t.tier === 'free' ? 'Free' : 'Patreon') + '</span></h3>' +
        '<p>' + PO.esc(PO.t(t, 'tag')) + ' ' + PO.esc(PO.t(t, 'desc')) + '</p>' +
        '<div class="stagel mono dim">↳ ' + PO.esc(PO.t(t, 'stage')) + (t.version ? ' · v' + PO.esc(t.version) : '') + '</div>' +
        '<div class="icons">' + icons + '</div>' +
        '<div class="more"><a class="btn line sm" href="' + url + '">' + L('See the tool', 'Ver herramienta') + ' →</a>' + cta + '</div>' +
      '</div>' +
      '<a class="media clip" href="' + url + '" data-cursor="View" data-cursor-es="Ver" aria-label="' + PO.esc(t.name) + '">' + media + '</a>' +
    '</article>';
  };
  // barra "Dónde va": todas las herramientas en orden; la actual (si hay) marcada
  R.miniPipe = function (D, cur) {
    return D.pipeline.filter(function (p) { return p.slug; }).map(function (p) {
      return '<a href="' + PO.href('/tools/' + p.slug + '/') + '" class="' + (p.slug === cur ? 'on' : '') + '">' + PO.esc(p.label) + '<small>' + PO.esc(PO.t(p, 'sub')) + '</small></a>';
    }).join('') + ['shots', 'palette'].map(function (s) {
      var x = D.tools.filter(function (k) { return k.slug === s; })[0];
      return '<a href="' + PO.href('/tools/' + s + '/') + '" class="' + (s === cur ? 'on' : '') + '">' + PO.esc(x.name.toUpperCase()) + '<small>' + PO.esc(PO.t(x, 'stage')) + '</small></a>';
    }).join('');
  };
  R.toolRows = function (D) { return D.tools.map(R.toolRow).join(''); };
  R.tierList = function (D) {
    return D.tools.map(function (t) {
      return '<li><a href="' + PO.href('/tools/' + t.slug + '/') + '">' + PO.esc(t.name) + '</a><span class="' + (t.tier === 'free' ? 'acc' : '') + '" style="' + (t.tier === 'free' ? '' : 'color:var(--lil)') + '">' + (t.tier === 'free' ? 'Free' : 'Adventurer+') + '</span></li>';
    }).join('');
  };

  // ---------- página de una herramienta ----------
  R.tool = function (D, idx) {
    var n = D.tools.length, t = D.tools[idx], isUI = !t.before;
    var caps = (t['caps_' + PO.lang] || t.caps_en).map(function (c) { return '<li>' + PO.esc(c) + '</li>'; }).join('');
    var chips = t.styles.map(function (s) { return '<span class="chip">' + PO.esc(s) + '</span>'; }).join('');
    var ctrls = t.controls.map(function (c) { return '<div class="ctrl"><b>' + PO.esc(c[0]) + '</b><span>' + PO.esc(c[1]) + '</span></div>'; }).join('');
    var free = t.tier === 'free';
    var cta = free
      ? '<a class="btn solid" href="' + PO.DOWNLOAD + '">' + L('Download free', 'Descargar gratis') + '</a><a class="btn line" href="' + PO.href('/install/') + '">' + L('How to install', 'Cómo instalar') + '</a>'
      : '<a class="btn solid" href="' + PO.PATREON + '">' + L('Get it on Patreon', 'Obtener en Patreon') + '</a><a class="btn line" href="' + PO.DOWNLOAD + '">' + L('Start with the free tools', 'Empieza con las gratis') + '</a>';
    var note = free
      ? L('Free with PO_Tools.tox. Install it from the installer.', 'Gratis con PO_Tools.tox. Se instala desde el instalador.')
      : L('For Patreon members from the Adventurer tier up. Sign in from the installer and it downloads like the free ones.', 'Para mecenas desde el nivel Adventurer. Entra desde el instalador y se descarga igual que las gratis.');
    var acc = function (title, body, open) {
      return '<div class="acc-item' + (open ? ' open' : '') + '"><button aria-expanded="' + !!open + '"><span>' + title + '</span><i class="pm"></i></button><div class="acc-body" style="height:' + (open ? 'auto' : '0') + '"><div>' + body + '</div></div></div>';
    };
    var thumbs = (isUI ? [] : [[t.before, L('Before', 'Antes')]]).concat(t.gallery).map(function (g, i) {
      return '<button class="thumb" data-i="' + i + '"><img src="' + PO.img(g[0], true) + '" alt="' + PO.esc(t.name + ' · ' + g[1]) + '" loading="lazy"><span><i>' + ('0' + i).slice(-2) + '</i>' + PO.esc(g[1]) + '</span></button>';
    }).join('');
    var main = isUI
      ? '<div class="ba" style="cursor:default"><img id="mainImg" src="' + PO.img(t.gallery[0][0]) + '" alt="' + PO.esc(t.name) + '" style="object-fit:contain"></div>'
      : PO.baHTML(PO.img(t.before), PO.img(t.gallery[0][0]), L('Before', 'Antes'), t.gallery[0][1]);
    var showUI = t.gallery.every(function (g) { return g[0] !== t.ui; });
    var mini = R.miniPipe(D, t.slug);
    var nx = D.tools[(idx + 1) % n];

    return '<div class="tp-top mono dim"><a href="' + PO.href('/tools/') + '">← ' + L('All tools', 'Todas las herramientas') + '</a><span>' + L('Tool', 'Herramienta') + ' ' + t.num + ' / ' + ('0' + n).slice(-2) + '</span><span>' + (t.version ? 'v' + PO.esc(t.version) : '') + '</span></div>' +
      '<div class="tp-grid">' +
        '<div class="tp-info">' +
          '<div class="row"><span class="mono dim">' + PO.esc(PO.t(t, 'stage')) + '</span><span class="tag ' + t.tier + '">' + (free ? 'Free' : 'Patreon · Adventurer+') + '</span></div>' +
          '<div class="bignum" id="bignum" aria-hidden="true">' + t.num + '</div>' +
          '<h1>' + PO.esc(t.name) + '</h1>' +
          '<p class="lead">' + PO.esc(PO.t(t, 'tag')) + ' ' + PO.esc(PO.t(t, 'desc')) + '</p>' +
          '<div class="acc-list">' +
            acc(L('What it does', 'Qué hace'), '<ul>' + caps + '</ul>', true) +
            (chips ? acc(t.slug === 'shots' ? L('Transition curves', 'Curvas de transición') : (t.slug === 'palette' ? L('Color order', 'Orden de colores') : L('Styles', 'Estilos')), '<div class="chips">' + chips + '</div>') : '') +
            acc(L('Controls', 'Controles'), ctrls) +
            acc(L('Requirements', 'Requisitos'), L('TouchDesigner 2025.33230 or newer · tested on Windows.', 'TouchDesigner 2025.33230 o más nuevo · probado en Windows.')) +
            acc(L('License', 'Licencia'), L('Use it in personal and commercial work and sell what you make. Do not share or resell the tool.', 'Úsala en trabajos personales y comerciales y vende lo que hagas. No compartas ni revendas la herramienta.') + ' <a class="acc" href="https://github.com/paoolea/PO-TOOLS/blob/main/LICENSE.md">' + L('Full license', 'Licencia completa') + '</a>') +
          '</div>' +
          '<div class="tp-cta">' + cta + '</div>' +
          '<p class="tp-note">' + note + '</p>' +
          (t.video && D.video ? '<a class="tp-doc tp-vid" href="https://youtu.be/' + D.video.id + '?t=' + t.video + '" target="_blank" rel="noopener"><span class="mono">' + L('Video', 'Video') + '</span><span>' + L('Watch it in the video', 'Mírala en el video') + ' · ' + Math.floor(t.video / 60) + ':' + ('0' + t.video % 60).slice(-2) + ' ↗</span></a>' : '') +
          (t.slug === 'po-bar' ? '' : '<a class="tp-doc" href="' + PO.href('/docs/#' + t.slug) + '"><span class="mono">' + L('Docs', 'Documentación') + '</span><span>' + L('How it works, setup and every parameter', 'Cómo funciona, cómo se usa y cada parámetro') + ' →</span></a>') +
        '</div>' +
        '<div class="viewer">' + main + ((isUI ? 0 : 1) + t.gallery.length > 1 ? '<div class="strip">' + thumbs + '</div>' : '') +
          (isUI ? '' : '<div class="mono dim" style="margin-top:12px">' + L('Drag the line to compare · click a style below', 'Arrastra la línea para comparar · haz clic en un estilo') + '</div>') +
        '</div>' +
      '</div>' +
      (showUI ? '<section class="uiwrap"><div class="shead" style="margin-bottom:28px"><div class="idx mono dim">( ' + L('Panel', 'Panel') + ' )</div><h2 class="rv">' + L('A native panel inside TouchDesigner.', 'Un panel nativo dentro de TouchDesigner.') + '</h2><p class="rv">' + L('Drag to change a value, click the number to type it, right-click to reset it.', 'Arrastra para cambiar un valor, haz clic en el número para escribirlo y clic derecho para volver al inicial.') + '</p></div>' +
        '<div class="frame clip"><div class="bar"><i></i><i></i><i></i></div><img src="' + PO.img(t.ui) + '" alt="' + PO.esc(t.name) + ' ' + L('panel in TouchDesigner', 'panel en TouchDesigner') + '" loading="lazy"></div></section>' : '') +
      '<section class="uiwrap"><div class="mono dim">( ' + L('Where it goes', 'Dónde va') + ' )</div><div class="mini-pipe">' + mini + '</div></section>' +
      '<a class="nexttool" href="' + PO.href('/tools/' + nx.slug + '/') + '" data-cursor="Next" data-cursor-es="Sigue"><div class="mono dim">' + L('Next tool', 'Siguiente herramienta') + ' · ' + nx.num + '</div><div class="n"><span>' + PO.esc(nx.name) + '</span><svg viewBox="0 0 90 40" aria-hidden="true"><path d="M0 20h86M66 2l20 18-20 18"/></svg></div></a>';
  };

  // ---------- documentación ----------
  function tx(o) { return PO.esc(o ? (o[PO.lang] || o.en) : ''); }
  function flow(steps) {
    return '<div class="dflow">' + steps.map(function (s, i) {
      return (i ? '<span class="arr">→</span>' : '') + '<span class="box">' + PO.esc(s) + '</span>';
    }).join('') + '</div>';
  }
  function table(rows, head) {
    return '<div class="dtable">' + (head ? '<div class="dh"><span>' + head[0] + '</span><span>' + head[1] + '</span></div>' : '') +
      rows.map(function (r) { return '<div class="dr"><b>' + PO.esc(r.name) + '</b><span>' + PO.esc(r[PO.lang] || r.en) + '</span></div>'; }).join('') + '</div>';
  }
  function list(items, cls) { return '<ul class="' + (cls || 'dlist') + '">' + items.map(function (i) { return '<li>' + tx(i) + '</li>'; }).join('') + '</ul>'; }
  function sub(title) { return '<h4 class="dsub mono">' + title + '</h4>'; }

  function toolSection(x, i, TOOLS) {
    var meta = TOOLS[x.id] || {};
    var styleTitle = x.id === 'glass' ? L('Modes', 'Modos') : x.id === 'shots' ? L('Transition curves', 'Curvas de transición') : L('Styles', 'Estilos');
    var h = '<section class="dsec" id="' + x.id + '">' +
      '<div class="dtop"><span class="dnum">' + ('0' + (i + 1)).slice(-2) + '</span>' +
        '<div><h2>' + PO.esc(x.name) + ' <span class="tag ' + x.tier + '">' + (x.tier === 'free' ? 'Free' : 'Patreon') + '</span></h2>' +
        '<div class="mono dim">' + PO.esc(x.op) + (meta.version ? ' · v' + PO.esc(meta.version) : '') + ' · <a href="' + PO.href('/tools/' + x.id + '/') + '">' + L('Tool page', 'Página de la herramienta') + ' →</a></div></div></div>' +
      sub(L('How it works', 'Cómo funciona')) + '<p class="dp">' + tx(x.how) + '</p>' + flow(x.flow) +
      sub(L('Setup', 'Cómo se usa')) + '<ol class="dsteps">' + x.setup.map(function (s) { return '<li>' + tx(s) + '</li>'; }).join('') + '</ol>' +
      sub(L('Parameters', 'Parámetros')) +
      x.pages.map(function (pg) { return '<div class="dpage"><span class="chip">' + PO.esc(pg.page) + '</span>' + table(pg.pars) + '</div>'; }).join('');
    if (x.panel) h += sub(L('Using the panel', 'Uso del panel')) + list(x.panel);
    if (x.styles && x.styles.length) h += sub(styleTitle) + table(x.styles);
    if (x.exports) h += sub(L('Exports', 'Exportar')) + table(x.exports) + '<pre class="dcode"><code>' + PO.esc(x.code) + '</code></pre>';
    h += '<div class="dcols"><div>' + sub(L('Tips', 'Consejos')) + list(x.tips) + '</div>' +
      '<div>' + sub(L('If something looks wrong', 'Si algo se ve mal')) + list(x.issues, 'dlist warn') + '</div></div>';
    return h + '</section>';
  }

  // D: docs.json · TOOLS: herramientas por slug (para la versión)
  R.docs = function (D, TOOLS) {
    var b = D.basics;
    var side = '<nav class="dside" aria-label="' + L('Contents', 'Contenido') + '"><div class="mono dim">' + L('Contents', 'Contenido') + '</div>' +
      '<a href="#basics">' + tx(b.title) + '</a>' +
      D.tools.map(function (x, i) { return '<a href="#' + x.id + '"><i>' + ('0' + (i + 1)).slice(-2) + '</i>' + PO.esc(x.name) + '</a>'; }).join('') +
      '<a href="#issues">' + L('Troubleshooting', 'Problemas comunes') + '</a></nav>';
    var basics = '<section class="dsec" id="basics"><div class="dtop"><span class="dnum">00</span><div><h2>' + tx(b.title) + '</h2><div class="mono dim">' + L('Read this once', 'Léelo una vez') + '</div></div></div>' +
      b.blocks.map(function (k) {
        return '<div class="dblock"><h3>' + tx(k.h) + '</h3>' + (k.p ? '<p class="dp">' + tx(k.p) + '</p>' : '') + (k.list ? list(k.list) : '') + (k.flow ? flow(k.flow) : '') + '</div>';
      }).join('') + '</section>';
    var issues = '<section class="dsec" id="issues"><div class="dtop"><span class="dnum">?</span><div><h2>' + L('Troubleshooting', 'Problemas comunes') + '</h2></div></div>' + list(D.issues, 'dlist warn') +
      '<p class="dp dim" style="margin-top:20px">' + L('Each tool also has its own list above, under “If something looks wrong”.', 'Cada herramienta tiene además su propia lista arriba, en “Si algo se ve mal”.') + '</p></section>';
    return '<header class="dhead"><div class="mono dim">( Docs )</div><h1>' + L('Documentation', 'Documentación') + '</h1>' +
      '<p>' + L('How each tool works inside, how to connect it, and what every parameter does.', 'Cómo funciona cada herramienta por dentro, cómo conectarla y qué hace cada parámetro.') + '</p></header>' +
      '<div class="dgrid">' + side + '<div class="dmain">' + basics + D.tools.map(function (x, i) { return toolSection(x, i, TOOLS); }).join('') + issues + '</div></div>';
  };

  // números y versiones (igual que PO.loadData)
  R.prep = function (d, m) {
    var ver = {};
    if (m && m.tools) m.tools.forEach(function (t) { ver[t.id] = t.version; });
    d.tools.forEach(function (t, i) {
      t.num = ('0' + (i + 1)).slice(-2);
      t.version = ver[t.id] || (t.id === 'PO_Bar' && m ? String(m.release || '').replace(/^v/, '') : '');
    });
    d.release = m ? m.release : '';
    return d;
  };
})();
