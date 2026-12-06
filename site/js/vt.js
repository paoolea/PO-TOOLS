// PO Tools web · transición entre páginas «banda que invierte» (View Transitions entre documentos)
// Va en el <head> para escuchar pageswap / pagereveal antes del primer dibujo.
(function () {
  var html = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ok = 'onpagereveal' in window && 'onpageswap' in window && !reduce;
  // color de destino: familias de operadores de TouchDesigner
  var COL = {
    'particles': '#6b6be8',                                             // POPs
    'dof': '#8b7fc7', 'glass': '#8b7fc7', 'movie': '#8b7fc7', 'lens-fx': '#8b7fc7', // TOPs
    'shots': '#8a8a8e', 'po-bar': '#8a8a8e',                            // COMPs
    'palette': '#c55ea0'                                                // DATs (exporta tablas / JSON)
  };
  function colorFor(path) {
    var m = String(path || '').match(/\/tools\/([a-z0-9-]+)/);
    return (m && COL[m[1]]) || '#8f8cf0';
  }
  var st = { done: false, paused: false, anims: [], t: 0, cap: 0 };
  window.POVT = { on: ok, inTransition: false, colorFor: colorFor };

  function resume() {
    clearTimeout(st.t); clearTimeout(st.cap);
    html.classList.remove('vt-wait');
    if (!st.paused) return;
    st.paused = false;
    st.anims.forEach(function (a) { try { a.currentTime = 0; a.play(); } catch (e) {} });
  }
  // la página avisa cuando ya tiene su alto final, letras y datos
  window.POVT.ready = function () { st.done = true; resume(); };
  if (!ok) return;

  // página que se va: agrega la banda con el color de la página de destino
  window.addEventListener('pageswap', function (e) {
    if (!e.viewTransition) return;
    var url = e.activation && e.activation.entry ? e.activation.entry.url : '';
    var path = ''; try { path = new URL(url).pathname; } catch (er) {}
    var b = document.createElement('div');
    b.className = 'vt-band';
    b.style.background = colorFor(path);
    document.body.appendChild(b);
  });

  // página que llega: congela la transición hasta que esté lista
  window.addEventListener('pagereveal', function (e) {
    document.querySelectorAll('.vt-band').forEach(function (b) { b.remove(); });   // al volver con «atrás»
    if (!e.viewTransition) return;
    window.POVT.inTransition = true;
    html.classList.add('vt-in');
    html.style.setProperty('--vt-color', colorFor(location.pathname));
    e.viewTransition.ready.then(function () {
      if (st.done) return;
      st.anims = document.getAnimations().filter(function (a) {
        var pe = a.effect && a.effect.pseudoElement;
        return pe && pe.indexOf('::view-transition') === 0 && pe.indexOf('po-load') < 0;
      });
      st.anims.forEach(function (a) { a.pause(); });
      st.paused = true;
      st.t = setTimeout(function () { html.classList.add('vt-wait'); }, 250);   // línea de carga
      st.cap = setTimeout(resume, 3500);                                           // tope
    }, function () {});
    e.viewTransition.finished.finally(function () {
      html.classList.remove('vt-wait');
      window.POVT.inTransition = false;
    });
  });
})();
