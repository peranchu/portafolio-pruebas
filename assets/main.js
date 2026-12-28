/* ============================================================
   LA PRIMAVERA DE LOS PÁJAROS — comportamiento mínimo
   Tres cosas: revelar al hacer scroll, dar fondo a la cabecera
   y abrir/cerrar el menú en móvil. Si el JS falla, la página
   se ve igual (todo visible y la navegación de escritorio funciona).
   ============================================================ */

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function showAll() {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Ventanas muy altas (capturas, pantallas 4K) → todo visible de golpe */
  if (reduce || window.innerHeight > 2400 || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });
  }

  /* Cabecera: fondo al bajar */
  var head = document.querySelector('.site-head');
  function onScroll() {
    if (!head) return;
    head.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menú móvil (solo se ve por debajo de 900 px; en escritorio la nav es fija) */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (head && toggle && nav) {
    var setMenu = function (open) {
      head.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    var isOpen = function () { return head.classList.contains('is-open'); };

    toggle.addEventListener('click', function () { setMenu(!isOpen()); });

    /* Al elegir una sección, cerrar; también con Escape o tocando fuera */
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', function (e) {
      if (isOpen() && !head.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }
})();
