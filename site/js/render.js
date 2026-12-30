// PO Tools web · HTML de las páginas (lo usa el navegador y también build_site.mjs para dejar las páginas ya escritas)
// Solo arma texto: no toca el documento. Depende de common.js (PO.esc, PO.img, PO.t, PO.icon, PO.href, PO.lang).
(function () {
  var PO = (typeof window !== 'undefined' ? window : globalThis).PO;
  var R = PO.R = {};
  function L(en, es) { return PO.lang === 'es' ? es : en; }
  R.L = L;
  // nivel de Patreon que desbloquea una herramienta de pago (tools.json: min_tier)
  R.tierOf = function (t) { return (t && t.min_tier) || 'Traveler'; };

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
  // herramientas que vienen (tools.json: soon): galería de la página /soon/. Sin número, página propia ni botones
  R.soonGal = function (D) {
    return (D.soon || []).map(function (t) {
      var looks = (t.looks || []).map(function (k) {
        return '<figure><img src="' + PO.img(k.img, true) + '" alt="' + PO.esc(t.name + ' · ' + PO.t(k, 'label')) + '" width="800" height="450" loading="lazy">' +
          '<figcaption>' + PO.esc(PO.t(k, 'label')) + '</figcaption></figure>';
      }).join('');
      return '<article class="lgal n' + (t.looks || []).length + '" id="' + PO.esc(t.slug) + '">' +
        '<div class="info"><h2>' + PO.esc(t.name) + ' <span class="tag soon">' + L('Soon', 'Pronto') + '</span></h2>' +
        '<p class="lead">' + PO.esc(PO.t(t, 'tag')) + '</p><p>' + PO.esc(PO.t(t, 'desc')) + '</p></div>' +
        '<div class="strip">' + looks + '</div>' +
      '</article>';
    }).join('');
  };
  // al final de la lista de Tools: una línea que lleva a /soon/
  R.soonLink = function (D) {
    if (!(D.soon || []).length) return '';
    return '<a class="soonlink" href="' + PO.href('/soon/') + '"><b>' + L('What’s next', 'Lo que viene') + '</b>' +
      '<span>' + D.soon.map(function (t) { return PO.esc(t.name); }).join(' · ') + '</span><i>→</i></a>';
  };
  R.toolRows = function (D) { return D.tools.map(R.toolRow).join('') + R.soonLink(D); };
  R.tierList = function (D) {
    return D.tools.map(function (t) {
      return '<li><a href="' + PO.href('/tools/' + t.slug + '/') + '">' + PO.esc(t.name) + '</a><span class="' + (t.tier === 'free' ? 'acc' : '') + '" style="' + (t.tier === 'free' ? '' : 'color:var(--lil)') + '">' + (t.tier === 'free' ? 'Free' : PO.esc(R.tierOf(t)) + '+') + '</span></li>';
    }).join('');
  };

  // ---------- página Patreon: tabla Gratis / Patreon y lo que se desbloquea ----------
  R.compare = function (D) {
    var li = function (b, rest) { return '<li><i aria-hidden="true">✓</i><span><b>' + b + '</b> ' + rest + '</span></li>'; };
    var chip = function (name, slug) { return '<a class="pchip" href="' + PO.href('/tools/' + slug + '/') + '">' + PO.esc(name) + '</a>'; };
    var tools = D.tools.filter(function (t) { return t.slug !== 'po-bar'; });
    var free = tools.filter(function (t) { return t.tier === 'free'; }).map(function (t) { return chip(t.name, t.slug); }).join('') + chip('PO Bar + Hub', 'po-bar');
    var paidT = tools.filter(function (t) { return t.tier !== 'free'; });
    var TIERS = ['Traveler', 'Adventurer', 'Hiker'];
    var groups = TIERS.map(function (name, k) {
      var g = paidT.filter(function (t) { return R.tierOf(t) === name; });
      if (!g.length) return '';
      var lab = k === 0 ? L(name + ' · everything in Free, plus', name + ' · todo lo gratis, y además') : L(name + ' · and also', name + ' · y además');
      return '<div class="plan-all mono">' + lab + '</div><div class="pchips">' + g.map(function (t) { return chip(t.name, t.slug); }).join('') + '</div>';
    }).join('');
    var boxF = '<div class="plan">' +
      '<div class="plan-h"><span class="mono">' + L('Free', 'Gratis') + '</span><b>' + L('Free tools', 'Herramientas gratis') + '</b><small>' + L('They come with PO_Tools.tox.', 'Vienen con PO_Tools.tox.') + '</small></div>' +
      '<div class="plan-all mono">' + L('Includes', 'Incluye') + '</div><div class="pchips">' + free + '</div>' +
      '<ul>' +
        li(L('No account.', 'Sin cuenta.'), L('Download and use.', 'Descargas y usas.')) +
        li(L('Updates', 'Se actualizan'), L('from the installer.', 'desde el instalador.')) +
        li(L('Paid work allowed.', 'Trabajos pagados.'), L('Installations, shows, client work.', 'Instalaciones, shows, clientes.')) +
      '</ul><div class="plan-cta"><a class="btn line" href="' + PO.DOWNLOAD + '">' + L('Download free', 'Descargar gratis') + '</a></div></div>';
    var boxP = '<div class="plan pat">' +
      '<div class="plan-h"><span class="mono">Patreon</span><b>' + L('The full kit', 'El kit completo') + '</b><small>' + L('From the Traveler tier on Patreon.', 'Desde el nivel Traveler en Patreon.') + '</small></div>' +
      groups +
      '<ul>' +
        li(L('Same installer.', 'Mismo instalador.'), L('Sign in once with Patreon.', 'Entras una vez con Patreon.')) +
        li(L('Early access.', 'Acceso anticipado.'), L('New tools reach members first.', 'Las herramientas nuevas llegan primero a los mecenas.')) +
        li(L('You support', 'Apoyas'), L('new tools and tutorials.', 'nuevas herramientas y tutoriales.')) +
      '</ul><div class="plan-cta"><a class="btn solid" href="' + PO.PATREON + '">' + L('Join on Patreon', 'Únete en Patreon') + '</a></div></div>';
    return boxF + boxP;
  };
  R.unlock = function (D) {
    return D.tools.filter(function (t) { return t.tier !== 'free'; }).map(function (t) {
      var img = t.before ? PO.img(t.gallery[0][0], true) : PO.img(t.ui || t.gallery[0][0], true);
      return '<a class="unl" href="' + PO.href('/tools/' + t.slug + '/') + '" data-cursor="View" data-cursor-es="Ver">' +
        '<span class="unl-m clip"><img src="' + img + '" alt="' + PO.esc(t.name + ' · ' + PO.t(t, 'tag')) + '" loading="lazy"></span>' +
        '<span class="unl-t"><b>' + PO.esc(t.name) + '</b><span>' + PO.esc(PO.t(t, 'tag')) + '</span></span></a>';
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
      : L('For Patreon members from the ' + R.tierOf(t) + ' tier up. Sign in from the installer and it downloads like the free ones.', 'Para mecenas desde el nivel ' + R.tierOf(t) + '. Entra desde el instalador y se descarga igual que las gratis.');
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
          '<div class="row"><span class="mono dim">' + PO.esc(PO.t(t, 'stage')) + '</span><span class="tag ' + t.tier + '">' + (free ? 'Free' : 'Patreon · ' + PO.esc(R.tierOf(t)) + '+') + '</span></div>' +
          '<div class="bignum" id="bignum" aria-hidden="true">' + t.num + '</div>' +
          '<h1>' + PO.esc(t.name) + '</h1>' +
          '<p class="lead">' + PO.esc(PO.t(t, 'tag')) + ' ' + PO.esc(PO.t(t, 'desc')) + '</p>' +
          '<div class="acc-list">' +
            acc(L('What it does', 'Qué hace'), '<ul>' + caps + '</ul>', true) +
            (chips ? acc(t.slug === 'shots' ? L('Transition curves', 'Curvas de transición') : (t.slug === 'palette' ? L('Color order', 'Orden de colores') : L('Styles', 'Estilos')), '<div class="chips">' + chips + '</div>') : '') +
            acc(L('Controls', 'Controles'), ctrls) +
            acc(L('Requirements', 'Requisitos'), L('TouchDesigner 2025.33230 or newer · Windows and macOS.', 'TouchDesigner 2025.33230 o más nuevo · Windows y macOS.')) +
            acc(L('License', 'Licencia'), L('Use it in personal and commercial work and sell what you make. Do not share or resell the tool.', 'Úsala en trabajos personales y comerciales y vende lo que hagas. No compartas ni revendas la herramienta.') + ' <a class="acc" href="https://github.com/paoolea/PO-TOOLS/blob/main/LICENSE.md">' + L('Full license', 'Licencia completa') + '</a>') +
          '</div>' +
          '<div class="tp-cta">' + cta + '</div>' +
          '<p class="tp-note">' + note + '</p>' +
          (t.video && D.video ? '<a class="tp-doc tp-vid" href="https://youtu.be/' + D.video.id + '?t=' + t.video + '" target="_blank" rel="noopener"><span class="mono">' + L('Video', 'Video') + '</span><span>' + L('Watch it in the video', 'Mírala en el video') + ' · ' + Math.floor(t.video / 60) + ':' + ('0' + t.video % 60).slice(-2) + ' ↗</span></a>' : '') +
          (t.slug === 'po-bar' ? '' : '<a class="tp-doc" href="' + PO.href('/docs/' + t.slug + '/') + '"><span class="mono">' + L('Docs', 'Documentación') + '</span><span>' + L('How it works, setup and every parameter', 'Cómo funciona, cómo se usa y cada parámetro') + ' →</span></a>') +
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

  // ---------- documentación: una página de inicio, una por herramienta y "Novedades" ----------
  R.ISSUES = 'https://github.com/paoolea/PO-TOOLS/issues/new/choose';
  R.issueUrl = function (name) {
    return 'https://github.com/paoolea/PO-TOOLS/issues/new?template=bug_report.yml' + (name ? '&title=' + encodeURIComponent('[' + name + '] ') : '');
  };
  function report(name) {
    return '<a class="tp-doc dreport" href="' + R.issueUrl(name) + '"><span class="mono">GitHub</span><span>' +
      L('Something not working? Report a problem', '¿Algo no funciona? Reporta un problema') + ' ↗</span></a>';
  }
  // índice lateral: cur = 'home' | id de herramienta | 'changelog'
  function dside(D, cur) {
    var a = function (href, label, on) { return '<a href="' + PO.href(href) + '"' + (on ? ' class="on"' : '') + '>' + label + '</a>'; };
    return '<nav class="dside" aria-label="' + L('Contents', 'Contenido') + '"><div class="mono dim">' + L('Contents', 'Contenido') + '</div>' +
      a('/docs/', tx(D.basics.title), cur === 'home') +
      D.tools.map(function (x, i) { return a('/docs/' + x.id + '/', '<i>' + ('0' + (i + 1)).slice(-2) + '</i>' + PO.esc(x.name), cur === x.id); }).join('') +
      a('/docs/#issues', L('Troubleshooting', 'Problemas comunes'), false) +
      a('/docs/changelog/', L('What’s new', 'Novedades'), cur === 'changelog') + '</nav>';
  }
  function dhead(kicker, title, text) {
    return '<header class="dhead"><div class="mono dim">( ' + kicker + ' )</div><h1>' + title + '</h1>' + (text ? '<p>' + text + '</p>' : '') + '</header>';
  }

  // D: docs.json · TOOLS: herramientas por slug (para la versión)
  R.docs = function (D, TOOLS) {
    var b = D.basics;
    var basics = '<section class="dsec" id="basics"><div class="dtop"><span class="dnum">00</span><div><h2>' + tx(b.title) + '</h2><div class="mono dim">' + L('Read this once', 'Léelo una vez') + '</div></div></div>' +
      b.blocks.map(function (k) {
        return '<div class="dblock"><h3>' + tx(k.h) + '</h3>' + (k.p ? '<p class="dp">' + tx(k.p) + '</p>' : '') + (k.list ? list(k.list) : '') + (k.flow ? flow(k.flow) : '') + '</div>';
      }).join('') + '</section>';
    var cards = '<section class="dsec" id="tools"><div class="dtop"><span class="dnum">01</span><div><h2>' + L('Tools', 'Herramientas') + '</h2><div class="mono dim">' + L('One page per tool', 'Una página por herramienta') + '</div></div></div>' +
      '<div class="dcards">' + D.tools.map(function (x, i) {
        var meta = TOOLS[x.id] || {};
        return '<a class="dcard" href="' + PO.href('/docs/' + x.id + '/') + '"><span class="mono dim">' + ('0' + (i + 1)).slice(-2) + (meta.version ? ' · v' + PO.esc(meta.version) : '') + '</span>' +
          '<b>' + PO.esc(x.name) + ' <span class="tag ' + x.tier + '">' + (x.tier === 'free' ? 'Free' : 'Patreon') + '</span></b>' +
          '<span class="dim">' + PO.esc((x.how[PO.lang] || x.how.en).split('. ')[0] + '.') + '</span><span class="mono go">' + L('Open', 'Abrir') + ' →</span></a>';
      }).join('') + '</div>' +
      '<a class="tp-doc" href="' + PO.href('/docs/changelog/') + '"><span class="mono">' + L('What’s new', 'Novedades') + '</span><span>' + L('Every version and what changed', 'Cada versión y qué cambió') + ' →</span></a></section>';
    var issues = '<section class="dsec" id="issues"><div class="dtop"><span class="dnum">?</span><div><h2>' + L('Troubleshooting', 'Problemas comunes') + '</h2></div></div>' + list(D.issues, 'dlist warn') +
      '<p class="dp dim" style="margin-top:20px">' + L('Each tool also has its own list, under “If something looks wrong”.', 'Cada herramienta tiene además su propia lista, en “Si algo se ve mal”.') + '</p>' + report('') + '</section>';
    return dhead('Docs', L('Documentation', 'Documentación'), L('How each tool works inside, how to connect it, and what every parameter does.', 'Cómo funciona cada herramienta por dentro, cómo conectarla y qué hace cada parámetro.')) +
      '<div class="dgrid">' + dside(D, 'home') + '<div class="dmain">' + basics + cards + issues + '</div></div>';
  };

  // una herramienta
  R.docTool = function (D, TOOLS, id) {
    var i = Math.max(0, D.tools.findIndex(function (x) { return x.id === id; })), x = D.tools[i], n = D.tools.length;
    var pv = D.tools[(i - 1 + n) % n], nx = D.tools[(i + 1) % n];
    var nav = '<div class="dprevnext"><a href="' + PO.href('/docs/' + pv.id + '/') + '"><span class="mono dim">← ' + L('Previous', 'Anterior') + '</span><b>' + PO.esc(pv.name) + '</b></a>' +
      '<a href="' + PO.href('/docs/' + nx.id + '/') + '"><span class="mono dim">' + L('Next', 'Siguiente') + ' →</span><b>' + PO.esc(nx.name) + '</b></a></div>';
    return dhead('<a href="' + PO.href('/docs/') + '">Docs</a> / ' + PO.esc(x.name), PO.esc(x.name), '') +
      '<div class="dgrid">' + dside(D, x.id) + '<div class="dmain">' + toolSection(x, i, TOOLS).replace('</section>', report(x.name) + '</section>') + nav + '</div></div>';
  };

  // novedades (data/changelog.json)
  R.changelog = function (C, D) {
    var vers = '<div class="dcards">' + C.current.map(function (c) {
      return '<a class="dcard" href="' + PO.href(c.slug === 'po-tools' ? '/install/' : '/docs/' + c.slug + '/') + '"><span class="mono dim">' + PO.esc(c.stage || '') + '</span><b>' + PO.esc(c.name) + '</b><span class="mono go">v' + PO.esc(c.version) + '</span></a>';
    }).join('') + '</div>';
    var rel = C.releases.map(function (r) {
      return '<section class="dsec dlog"><div class="dtop"><div><h2>' + PO.esc(r.title) + '</h2><div class="mono dim">' + PO.esc(r.date) + '</div></div></div>' +
        r.items.map(function (it) {
          return '<div class="dblock"><h3>' + PO.esc(it.name) + (it.version ? ' <span class="mono dim">v' + PO.esc(it.version) + '</span>' : '') + '</h3>' + list(it.changes) + '</div>';
        }).join('') + '</section>';
    }).join('');
    return dhead('<a href="' + PO.href('/docs/') + '">Docs</a> / ' + L('What’s new', 'Novedades'), L('What’s new', 'Novedades'),
        L('New versions of PO Tools. Update from the installer: reload, then Update all.', 'Versiones nuevas de PO Tools. Actualiza desde el instalador: recarga y luego Update all.')) +
      '<div class="dgrid">' + dside(D, 'changelog') + '<div class="dmain"><section class="dsec"><div class="dtop"><div><h2>' + L('Current versions', 'Versiones actuales') + '</h2></div></div>' + vers + '</section>' + rel +
      '<section class="dsec">' + report('') + '</section></div></div>';
  };

  // números y versiones (igual que PO.loadData)
  R.prep = function (d, m) {
    var ver = {}, need = {};
    if (m && m.tools) m.tools.forEach(function (t) { ver[t.id] = t.version; need[t.id] = t.min_tier; });
    d.tools.forEach(function (t, i) {
      t.num = ('0' + (i + 1)).slice(-2);
      if (t.tier !== 'free' && need[t.id]) t.min_tier = need[t.id];   // el manifiesto manda; si no, vale tools.json
      t.version = ver[t.id] || (t.id === 'PO_Bar' && m ? String(m.release || '').replace(/^v/, '') : '');
    });
    d.release = m ? m.release : '';
    return d;
  };
})();
