// PO Tools web · documentación técnica (/docs), armada desde data/docs.json
(function () {
  PO.init();
  var D, TOOLS = {};
  function render() {
    document.getElementById('docs').innerHTML = PO.R.docs(D, TOOLS);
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
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    PO.goHash();
    PO.unveil();
  }, function () { PO.unveil(); });
})();
