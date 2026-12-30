// PO Tools web · arma las páginas finales en site/ (inglés en /, español en /es/)
// Uso (desde la raíz del repo):  node web/build_site.mjs
// Lee web/templates/*.html, site/data/*.json y manifest.json. Escribe:
//   site/index.html, site/tools/<slug>/index.html, site/docs/index.html  (inglés)
//   site/es/...                                                         (español)
//   site/404.html, site/sitemap.xml, site/robots.txt
// Cada página sale con su título, descripción, canonical, hreflang, Open Graph, datos estructurados
// y el contenido ya escrito (Google lo lee sin ejecutar JavaScript). El JavaScript después le da vida.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SITE = path.join(ROOT, 'site');
const TPL = path.join(ROOT, 'web', 'templates');
const BASE = 'https://tools.paoolea.com';
const TODAY = new Date().toISOString().slice(0, 10);
const LANGS = ['en', 'es'];

const read = (p) => fs.readFileSync(p, 'utf8');
const json = (p) => JSON.parse(read(p));
// links a otros sitios: se abren en otra pestaña (los de la propia web y las descargas no)
const isExt = (h) => /^https?:\/\//i.test(h) && !/^https?:\/\/tools\.paoolea\.com/i.test(h) && !/\/raw\/|\.tox(\?|$)/i.test(h);
const extLinks = (html) => html.replace(/<a\b([^>]*?)\shref="([^"]+)"([^>]*)>/gi, (m, a, h, b) =>
  (!isExt(h) || /\starget=/i.test(a + b)) ? m : `<a${a} href="${h}"${b} target="_blank" rel="noopener">`);
const write = (rel, s) => { const f = path.join(SITE, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, rel.endsWith('.html') ? extLinks(s) : s); };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const url = (lang, p) => BASE + (lang === 'es' ? '/es' + p : p);
const clip = (s, n = 158) => { s = s.replace(/\s+/g, ' ').trim(); if (s.length <= n) return s; s = s.slice(0, n - 1); return s.slice(0, s.lastIndexOf(' ')).replace(/[,;:·.\s]+$/, '') + '…'; };
const noDot = (s) => s.replace(/[.\s]+$/, '');

// ---------- el mismo código que usa el navegador (common.js + render.js) ----------
const ctx = { console, URL, URLSearchParams };
ctx.window = ctx;
ctx.window.matchMedia = () => ({ matches: false });
ctx.document = { documentElement: { lang: 'en' } };
vm.createContext(ctx);
for (const f of ['js/common.js', 'js/render.js']) vm.runInContext(read(path.join(SITE, f)), ctx, { filename: f });
const PO = ctx.PO;

// ---------- datos ----------
let manifest = null;
try { manifest = json(path.join(ROOT, 'manifest.json')); } catch (e) { console.warn('sin manifest.json: las versiones quedan vacías'); }
const DATA = PO.R.prep(json(path.join(SITE, 'data/tools.json')), manifest);
const DOCS = json(path.join(SITE, 'data/docs.json'));
const CHANGES = json(path.join(SITE, 'data/changelog.json'));
const BYSLUG = Object.fromEntries(DATA.tools.map((t) => [t.slug, t]));
const T = { index: read(path.join(TPL, 'index.html')), tool: read(path.join(TPL, 'tool.html')), docs: read(path.join(TPL, 'docs.html')),
  tools: read(path.join(TPL, 'tools.html')), soon: read(path.join(TPL, 'soon.html')), install: read(path.join(TPL, 'install.html')), patreon: read(path.join(TPL, 'patreon.html')) };

// ---------- textos ----------
const TXT = {
  en: {
    homeTitle: 'PO Tools · Post-processing tools for TouchDesigner by Pao Olea',
    homeDesc: 'Native TouchDesigner tools by Pao Olea: depth of field, glass, film look, lens FX, GPU particles, camera shots and palettes. Install and update them from inside TouchDesigner.',
    homeAlt: 'A TouchDesigner render with PO Tools: particles, depth of field, lens light, film look and glass',
    toolTitle: (t) => `${pname(t)} for TouchDesigner · ${noDot(t.tag_en)}`,
    toolsCrumb: 'Tools', home: 'Home',
    toolsTitle: 'Tools · PO Tools for TouchDesigner: DOF, Glass, Movie, Lens FX, Particles',
    toolsDesc: 'All PO Tools for TouchDesigner in one list: depth of field, glass, film look, lens FX, GPU particles, camera shots, palettes and the PO Bar. Free and Patreon tools.',
    installTitle: 'Install · PO Tools for TouchDesigner in three steps',
    installDesc: 'How to install PO Tools in TouchDesigner: download PO_Tools.tox, pick your tools in the installer and add them from the PO Bar. Updates from inside TouchDesigner.',
    installCrumb: 'Install',
    soonTitle: 'Coming soon · New PO Tools for TouchDesigner: Style and Patterns',
    soonDesc: 'What is coming next to PO Tools: Style turns your render into a drawing (comic, manga, pencil, blueprint, riso, neon) and Patterns cuts your image into pieces.',
    soonCrumb: 'Soon',
    patreonTitle: 'Free vs Patreon · PO Tools for TouchDesigner: what each one includes',
    patreonDesc: 'Compare the free PO Tools with the Patreon ones: what you unlock (DOF, Glass, Movie, Shots), which Patreon tier you need and how to sign in from the installer.',
    docsTitle: 'Docs · PO Tools for TouchDesigner: setup and every parameter',
    docsDesc: 'Technical documentation of PO Tools for TouchDesigner: how each tool works inside, how to connect it, every parameter, styles, tips and troubleshooting.',
    docsHead: 'PO Tools documentation',
    docsToolTitle: (n) => `${n} docs · how it works and every parameter`,
    docsToolDesc: (n) => `${n} for TouchDesigner: how it works, setup and every parameter.`,
    news: 'What\u2019s new', newsTitle: 'What\u2019s new · PO Tools for TouchDesigner',
    newsDesc: 'New versions of PO Tools for TouchDesigner: what changed in each tool and in the installer.',
    nfTitle: 'Page not found · PO Tools',
    req: 'TouchDesigner 2025.33230 or newer',
    locale: 'en_US'
  },
  es: {
    homeTitle: 'PO Tools · Herramientas de postproceso para TouchDesigner por Pao Olea',
    homeDesc: 'Herramientas nativas para TouchDesigner por Pao Olea: profundidad de campo, vidrio, look de cine, luz de lente, partículas GPU, planos de cámara y paletas. Se instalan y actualizan desde TouchDesigner.',
    homeAlt: 'Un render de TouchDesigner con PO Tools: partículas, profundidad de campo, luz de lente, look de cine y vidrio',
    toolTitle: (t) => `${pname(t)} para TouchDesigner · ${noDot(t.tag_es)}`,
    toolsCrumb: 'Herramientas', home: 'Inicio',
    toolsTitle: 'Herramientas · PO Tools para TouchDesigner: DOF, Glass, Movie, Lens FX, Particles',
    toolsDesc: 'Todas las PO Tools para TouchDesigner en una lista: profundidad de campo, vidrio, look de cine, luz de lente, partículas GPU, planos de cámara, paletas y la PO Bar. Gratis y de Patreon.',
    installTitle: 'Instalar · PO Tools para TouchDesigner en tres pasos',
    installDesc: 'Cómo instalar PO Tools en TouchDesigner: baja PO_Tools.tox, elige tus herramientas en el instalador y agrégalas desde la PO Bar. Se actualizan desde TouchDesigner.',
    installCrumb: 'Instalar',
    soonTitle: 'Pronto · Nuevas PO Tools para TouchDesigner: Style y Patterns',
    soonDesc: 'Lo que viene en PO Tools: Style convierte tu render en un dibujo (cómic, manga, lápiz, plano, riso, neón) y Patterns corta tu imagen en piezas.',
    soonCrumb: 'Pronto',
    patreonTitle: 'Gratis vs Patreon · PO Tools para TouchDesigner: qué incluye cada una',
    patreonDesc: 'Compara las PO Tools gratis con las de Patreon: qué desbloqueas (DOF, Glass, Movie, Shots), qué nivel de Patreon necesitas y cómo entrar desde el instalador.',
    docsTitle: 'Documentación · PO Tools para TouchDesigner: uso y parámetros',
    docsDesc: 'Documentación técnica de PO Tools para TouchDesigner: cómo funciona cada herramienta por dentro, cómo conectarla, cada parámetro, estilos, consejos y problemas comunes.',
    docsHead: 'Documentación de PO Tools',
    docsToolTitle: (n) => `${n} · documentación: cómo funciona y cada parámetro`,
    docsToolDesc: (n) => `${n} para TouchDesigner: cómo funciona, cómo se usa y cada parámetro.`,
    news: 'Novedades', newsTitle: 'Novedades · PO Tools para TouchDesigner',
    newsDesc: 'Versiones nuevas de PO Tools para TouchDesigner: qué cambió en cada herramienta y en el instalador.',
    nfTitle: 'Página no encontrada · PO Tools',
    req: 'TouchDesigner 2025.33230 o más nuevo',
    locale: 'es_LA'
  }
};
function pname(t) { return /^PO\b/.test(t.name) ? t.name : 'PO ' + t.name; }

// ---------- quitar el otro idioma: <x class="en">…</x> o <x class="es">…</x> ----------
function stripLang(html, drop) {
  const open = new RegExp(`<([a-z0-9]+)\\b[^>]*\\bclass="${drop}"[^>]*>`, 'gi');
  let out = '', i = 0, m;
  while ((m = open.exec(html))) {
    const tag = m[1].toLowerCase();
    const tre = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
    tre.lastIndex = open.lastIndex;
    let depth = 1, t;
    while (depth && (t = tre.exec(html))) depth += t[1] ? -1 : 1;
    if (depth) throw new Error('etiqueta sin cerrar: ' + m[0]);
    out += html.slice(i, m.index);
    i = open.lastIndex = tre.lastIndex;
  }
  return out + html.slice(i);
}
// enlaces internos al idioma de la página
function localize(html, lang) {
  if (lang !== 'es') return html;
  return html.replace(/href="(\/(?!es\/|img\/|css\/|js\/|data\/)[^"]*)"/g, (_, p) => `href="/es${p}"`);
}

// ---------- <head> ----------
const PAO = { '@type': 'Person', '@id': BASE + '/#pao', name: 'Pao Olea', url: 'https://www.paoolea.com', sameAs: ['https://www.patreon.com/pao_olea', 'https://github.com/paoolea'] };
function head(o) {
  const { lang, p, title, desc, img, imgAlt, type = 'website', ld, noindex } = o;
  const other = lang === 'en' ? 'es' : 'en';
  const h = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">',
    '<meta name="author" content="Pao Olea">',
    '<meta name="theme-color" content="#0a0a0a">',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    '<link rel="icon" href="/favicon-48.png" type="image/png" sizes="48x48">',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png">'
  ];
  if (!noindex) {
    h.push(
      `<link rel="canonical" href="${url(lang, p)}">`,
      `<link rel="alternate" hreflang="en" href="${url('en', p)}">`,
      `<link rel="alternate" hreflang="es" href="${url('es', p)}">`,
      `<link rel="alternate" hreflang="x-default" href="${url('en', p)}">`,
      `<meta property="og:type" content="${type}">`,
      '<meta property="og:site_name" content="PO Tools">',
      `<meta property="og:locale" content="${TXT[lang].locale}">`,
      `<meta property="og:locale:alternate" content="${TXT[other].locale}">`,
      `<meta property="og:url" content="${url(lang, p)}">`,
      `<meta property="og:title" content="${esc(title)}">`,
      `<meta property="og:description" content="${esc(desc)}">`,
      `<meta property="og:image" content="${BASE}${img}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${esc(imgAlt)}">`,
      '<meta name="twitter:card" content="summary_large_image">',
      `<meta name="twitter:title" content="${esc(title)}">`,
      `<meta name="twitter:description" content="${esc(desc)}">`,
      `<meta name="twitter:image" content="${BASE}${img}">`,
      // idioma: quien eligió español (o tiene el navegador en español y llega de afuera) va a /es/, y al revés
      `<script>try{var l=localStorage.getItem('po-lang'),x=document.referrer.indexOf(location.origin)!==0;` +
        (lang === 'en'
          ? `if(!l&&/^es\\b/i.test(navigator.language||''))l='es';if(l==='es'&&x)location.replace('${lang === 'en' ? '/es' + p : p}'+location.hash)`
          : `if(l==='en'&&x)location.replace('${p}'+location.hash)`) +
        `}catch(e){}</script>`
    );
  }
  if (ld) h.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>`);
  return h.join('\n');
}
function langSwitch(p) {
  return '<div class="lang">' + LANGS.map((l) => `<a href="${l === 'es' ? '/es' + p : p}" hreflang="${l}" lang="${l}" data-lang="${l}">${l.toUpperCase()}</a>`).join('') + '</div>';
}
function crumbs(lang, items) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: url(lang, p) })) };
}
function page(tpl, o, fill) {
  let s = tpl;
  for (const [k, v] of Object.entries(fill || {})) s = s.replace(k, () => v);
  s = stripLang(s, o.lang === 'en' ? 'es' : 'en');
  s = localize(s, o.lang);
  s = s.replace('<html lang="@LANG">', `<html lang="${o.lang}">`)
    .replace('<body>', o.lang === 'es' ? '<body class="es">' : '<body>')
    .replace('<!--@HEAD-->', () => head(o))
    .replace('<!--@LANGSWITCH-->', () => langSwitch(o.p))
    .replace('@YEAR', TODAY.slice(0, 4));
  const left = s.match(/<!--@[A-Z]+-->|@LANG\b/);
  if (left) throw new Error('marcador sin reemplazar: ' + left[0]);
  return s;
}

// ---------- páginas ----------
const pages = [];   // para el sitemap
const OG = (name) => `/img/og/${name}.jpg`;
const WEBSITE = (lang) => ({ '@type': 'WebSite', '@id': BASE + '/#website', name: 'PO Tools', url: BASE + '/', inLanguage: ['en', 'es'], publisher: { '@id': PAO['@id'] } });

function faq(tpl, lang) {
  // preguntas del inicio, tal cual están en la plantilla
  const s = stripLang(tpl, lang === 'en' ? 'es' : 'en');
  const out = [];
  const re = /<div class="acc-item"><button[^>]*><span>([\s\S]*?)<i class="pm"><\/i><\/button><div class="acc-body"><div>([\s\S]*?)<\/div><\/div><\/div>/g;
  let m; const txt = (h) => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  while ((m = re.exec(s))) out.push({ '@type': 'Question', name: txt(m[1]), acceptedAnswer: { '@type': 'Answer', text: txt(m[2]) } });
  return out;
}

// inicio: línea chica "+ 02 soon →" bajo "08 tools · 04 free"; el número sale de tools.json (soon). Sin herramientas en camino, no aparece
function soonMini() {
  const n = (DATA.soon || []).length;
  if (!n) return '';
  return `<div><a class="soonmini" href="/soon/"><b>+ ${('0' + n).slice(-2)}</b> <span class="en">soon</span><span class="es">pronto</span> →</a></div>`;
}

for (const lang of LANGS) {
  PO.lang = lang;
  const X = TXT[lang];
  const dir = lang === 'es' ? 'es/' : '';

  // inicio
  if (lang === 'en') pages.push('/');
  write(dir + 'index.html', page(T.index, {
    lang, p: '/', title: X.homeTitle, desc: X.homeDesc, img: OG('home'), imgAlt: X.homeAlt,
    ld: [
      WEBSITE(lang), PAO,
      { '@type': 'ItemList', name: 'PO Tools', itemListElement: DATA.tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: pname(t), url: url(lang, `/tools/${t.slug}/`) })) },
      { '@type': 'FAQPage', inLanguage: lang, mainEntity: faq(T.index, lang) }
    ]
  }, { '<!--@MINIPIPE-->': PO.R.miniPipe(DATA, ''), '<!--@TIERS-->': PO.R.tierList(DATA), '<!--@SOONMINI-->': soonMini() }));

  // lista de herramientas
  if (lang === 'en') pages.push('/tools/');
  write(dir + 'tools/index.html', page(T.tools, {
    lang, p: '/tools/', title: X.toolsTitle, desc: X.toolsDesc, img: OG('home'), imgAlt: X.homeAlt,
    ld: [PAO,
      { '@type': 'ItemList', name: 'PO Tools', itemListElement: DATA.tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: pname(t), url: url(lang, `/tools/${t.slug}/`) })) },
      crumbs(lang, [[X.home, '/'], [X.toolsCrumb, '/tools/']])]
  }, { '<!--@TOOLROWS-->': PO.R.toolRows(DATA) }));

  // lo que viene: herramientas en desarrollo (tools.json: soon)
  if (lang === 'en') pages.push('/soon/');
  write(dir + 'soon/index.html', page(T.soon, {
    lang, p: '/soon/', title: X.soonTitle, desc: X.soonDesc, img: OG('home'), imgAlt: X.homeAlt,
    ld: [PAO, crumbs(lang, [[X.home, '/'], [X.soonCrumb, '/soon/']])]
  }, { '<!--@SOONROWS-->': PO.R.soonGal(DATA) }));

  // instalación
  if (lang === 'en') pages.push('/install/');
  write(dir + 'install/index.html', page(T.install, {
    lang, p: '/install/', title: X.installTitle, desc: X.installDesc, img: OG('home'), imgAlt: X.homeAlt,
    ld: [PAO, crumbs(lang, [[X.home, '/'], [X.installCrumb, '/install/']])]
  }));

  // gratis vs Patreon
  if (lang === 'en') pages.push('/patreon/');
  write(dir + 'patreon/index.html', page(T.patreon, {
    lang, p: '/patreon/', title: X.patreonTitle, desc: X.patreonDesc, img: OG('home'), imgAlt: X.homeAlt,
    ld: [PAO, crumbs(lang, [[X.home, '/'], ['Patreon', '/patreon/']])]
  }, { '<!--@COMPARE-->': PO.R.compare(DATA), '<!--@UNLOCK-->': PO.R.unlock(DATA) }));

  // una página por herramienta
  DATA.tools.forEach((t, i) => {
    const p = `/tools/${t.slug}/`;
    if (lang === 'en') pages.push(p);
    const desc = clip(`${PO.t(t, 'tag')} ${PO.t(t, 'desc')}`);
    const img = t.before ? t.gallery[0][0] : t.gallery[0][0];
    const app = {
      '@type': 'SoftwareApplication', '@id': url(lang, p) + '#app', name: pname(t), url: url(lang, p), description: desc, inLanguage: lang,
      applicationCategory: 'MultimediaApplication', applicationSubCategory: 'TouchDesigner component', operatingSystem: 'Windows, macOS',
      softwareRequirements: X.req, image: [BASE + OG(t.slug), BASE + PO.img(img)], author: { '@id': PAO['@id'] }, isPartOf: { '@id': BASE + '/#website' },
      isAccessibleForFree: t.tier === 'free', featureList: (t['caps_' + lang] || t.caps_en).join(' · ')
    };
    if (t.version) app.softwareVersion = t.version;
    if (t.tier === 'free') app.offers = { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: PO.DOWNLOAD };
    write(dir + `tools/${t.slug}/index.html`, page(T.tool, {
      lang, p, title: X.toolTitle(t), desc, img: OG(t.slug), imgAlt: `${pname(t)} · ${noDot(PO.t(t, 'tag'))}`,
      ld: [PAO, app, crumbs(lang, [[X.home, '/'], [X.toolsCrumb, '/tools/'], [pname(t), p]])]
    }, { '<!--@MAIN-->': PO.R.tool(DATA, i) }));
  });

  // documentación: inicio, una página por herramienta y novedades
  if (lang === 'en') pages.push('/docs/');
  write(dir + 'docs/index.html', page(T.docs, {
    lang, p: '/docs/', title: X.docsTitle, desc: X.docsDesc, img: OG('home'), imgAlt: X.homeAlt, type: 'article',
    ld: [PAO,
      { '@type': 'TechArticle', headline: X.docsHead, description: X.docsDesc, inLanguage: lang, url: url(lang, '/docs/'), image: BASE + OG('home'), author: { '@id': PAO['@id'] }, dateModified: TODAY, about: DOCS.tools.map((x) => ({ '@type': 'SoftwareApplication', name: pname(x), url: url(lang, `/tools/${x.id}/`) })) },
      crumbs(lang, [[X.home, '/'], ['Docs', '/docs/']])]
  }, { '<!--@MAIN-->': PO.R.docs(DOCS, BYSLUG) }));
  DOCS.tools.forEach((x) => {
    const p = `/docs/${x.id}/`;
    if (lang === 'en') pages.push(p);
    const desc = clip(`${X.docsToolDesc(pname(x))} ${(x.how[lang] || x.how.en)}`);
    write(dir + `docs/${x.id}/index.html`, page(T.docs, {
      lang, p, title: X.docsToolTitle(pname(x)), desc, img: OG(x.id), imgAlt: pname(x), type: 'article',
      ld: [PAO,
        { '@type': 'TechArticle', headline: X.docsToolTitle(pname(x)), description: desc, inLanguage: lang, url: url(lang, p), image: BASE + OG(x.id), author: { '@id': PAO['@id'] }, dateModified: TODAY, about: { '@type': 'SoftwareApplication', name: pname(x), url: url(lang, `/tools/${x.id}/`) } },
        crumbs(lang, [[X.home, '/'], ['Docs', '/docs/'], [x.name, p]])]
    }, { '<!--@MAIN-->': PO.R.docTool(DOCS, BYSLUG, x.id) }));
  });
  if (lang === 'en') pages.push('/docs/changelog/');
  write(dir + 'docs/changelog/index.html', page(T.docs, {
    lang, p: '/docs/changelog/', title: X.newsTitle, desc: X.newsDesc, img: OG('home'), imgAlt: X.homeAlt, type: 'article',
    ld: [PAO, crumbs(lang, [[X.home, '/'], ['Docs', '/docs/'], [X.news, '/docs/changelog/']])]
  }, { '<!--@MAIN-->': PO.R.changelog(CHANGES, DOCS) }));
}

// 404 (Cloudflare Pages la usa para cualquier dirección que no existe, con estado 404)
PO.lang = 'en';
const nf = T.tool
  .replace('<!--@MAIN-->', '<section style="padding:22vh 0 18vh"><div class="mono dim">( 404 )</div>' +
    '<h1 style="font-size:clamp(48px,9vw,140px);line-height:.95;margin:18px 0 28px;font-weight:500"><span class="en">Page not found.</span><span class="es">Página no encontrada.</span></h1>' +
    '<div class="cta" style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn solid" href="/" data-home><span class="en">Go home</span><span class="es">Ir al inicio</span></a><a class="btn line" href="/docs/" data-docs>Docs</a></div></section>')
  .replace('<html lang="@LANG">', '<html lang="en">')
  .replace('<!--@HEAD-->', head({ lang: 'en', p: '/404', title: 'Page not found · PO Tools', desc: 'This page does not exist.', noindex: true }) +
    // en /es/… la 404 sale en español
    `\n<script>if(/^\\/es(\\/|$)/.test(location.pathname)){document.documentElement.lang='es'}</script>`)
  .replace('<!--@LANGSWITCH-->', langSwitch('/'))
  .replace('<script src="/js/tool.js"></script>', `<script>PO.init();if(PO.lang==='es')document.querySelectorAll('a[href^="/"]:not([hreflang])').forEach(function(a){a.setAttribute('href','/es'+a.getAttribute('href'))});PO.unveil();</script>`)
  .replace('@YEAR', TODAY.slice(0, 4));
write('404.html', nf);

// sitemap.xml + robots.txt
const alt = (p) => LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, p)}"/>`).join('\n') + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en', p)}"/>`;
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  LANGS.flatMap((l) => pages.map((p) => `  <url>\n    <loc>${url(l, p)}</loc>\n    <lastmod>${TODAY}</lastmod>\n${alt(p)}\n  </url>`)).join('\n') + '\n</urlset>\n');
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`);

// restos de la versión anterior (antes las páginas se armaban solo con JavaScript)
for (const f of ['tool.html', 'docs.html']) { try { fs.unlinkSync(path.join(SITE, f)); console.log('borrado', f); } catch (e) {} }

console.log(`listo: ${pages.length * LANGS.length} páginas + 404, sitemap.xml, robots.txt`);
