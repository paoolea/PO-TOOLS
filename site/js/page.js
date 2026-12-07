// PO Tools web · página simple (/install/)
(function () {
  PO.init();
  PO.fonts().then(function () {
    PO.reveals(document);
    PO.magnetic();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    PO.goHash();
    PO.unveil();
  });
})();
