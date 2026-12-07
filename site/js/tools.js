// PO Tools web · lista de herramientas (/tools/)
(function () {
  PO.init();
  function render(D, anim) {
    var box = document.getElementById('toolList');
    if (D) box.innerHTML = PO.R.toolRows(D);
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
    PO.reveals(document);
    PO.magnetic();
  }
  var start = function (D) {
    render(D, true);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    PO.goHash();
    PO.unveil();
  };
  Promise.all([PO.loadData(), PO.fonts()]).then(function (r) { start(r[0]); }, function () { start(null); });
})();
