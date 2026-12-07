// PO Tools web · documentación: /docs/ (inicio), /docs/<herramienta>/ y /docs/changelog/ (novedades)
(function () {
  // links viejos /docs/#dof → /docs/dof/
  var m = location.pathname.match(/^(\/es)?\/docs\/?$/), h = location.hash.slice(1);
  if (m && h && h !== 'basics' && h !== 'issues' && h !== 'tools') { location.replace((m[1] || '') + '/docs/' + h + '/'); return; }
  PO.init();
  var sub = (location.pathname.match(/\/docs\/([a-z0-9-]+)\/?$/) || [])[1] || '';
  var D, C, TOOLS = {};
  function render() {
    var box = document.getElementById('docs');
    if (sub === 'changelog') box.innerHTML = PO.R.changelog(C, D);
    else if (sub) box.innerHTML = PO.R.docTool(D, TOOLS, sub);
    else box.innerHTML = PO.R.docs(D, TOOLS);
    PO.reveals(box);
  }
  var get = function (u) { return fetch(u).then(function (r) { return r.json(); }); };
  Promise.all([get('/data/docs.json'), sub === 'changelog' ? get('/data/changelog.json') : null, PO.loadData(), PO.fonts()]).then(function (r) {
    D = r[0]; C = r[1];
    r[2].tools.forEach(function (x) { TOOLS[x.slug] = x; });
    render();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    PO.goHash();
    PO.unveil();
  }, function () { PO.unveil(); });
})();
