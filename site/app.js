// PO Tools web: idioma EN/ES y lista de herramientas desde manifest.json de GitHub
var MANIFEST = 'https://raw.githubusercontent.com/paoolea/PO-TOOLS/main/manifest.json';

function setLang(l) {
  document.body.classList.toggle('es', l === 'es');
  document.getElementById('b-en').classList.toggle('on', l !== 'es');
  document.getElementById('b-es').classList.toggle('on', l === 'es');
  try { localStorage.setItem('po-lang', l); } catch (e) {}
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function card(t) {
  var free = t.tier === 'free';
  var tag = free ? '<b class="tag free">FREE</b>' : '<b class="tag pat">PATREON · ADVENTURER+</b>';
  return '<div class="card"><div class="row"><h3>' + esc(t.name) + '</h3>' + tag + '</div>' +
    '<p><span class="en">' + esc(t.description_en) + '</span><span class="es">' + esc(t.description_es || t.description_en) + '</span></p>' +
    '<small>v' + esc(t.version) + '</small></div>';
}

function render(man) {
  var tools = (man && man.tools) || [];
  var bar = { name: 'PO Bar', tier: 'free', version: String((man && man.release) || '').replace(/^v/, ''),
    description_en: 'Icons in TouchDesigner’s top bar: open, turn on/off and add PO tools',
    description_es: 'Iconos en la barra superior de TD: abrir, activar/desactivar y agregar herramientas PO' };
  var list = [bar].concat(tools.slice().sort(function (a, b) { return (a.tier === 'free' ? 0 : 1) - (b.tier === 'free' ? 0 : 1); }));
  document.getElementById('tools').innerHTML = list.map(card).join('');
}

(function () {
  var l = 'en';
  try { l = localStorage.getItem('po-lang') || ((navigator.language || '').slice(0, 2) === 'es' ? 'es' : 'en'); } catch (e) {}
  setLang(l);
  document.getElementById('year').textContent = new Date().getFullYear();
  fetch(MANIFEST, { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(render).catch(function () {
    document.getElementById('tools').innerHTML = '<p class="dim"><span class="en">Tool list not available right now.</span><span class="es">La lista no está disponible ahora.</span></p>';
  });
})();
