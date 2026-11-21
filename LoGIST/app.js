/* LoGIST project page: sticky nav, scroll reveal, chart tooltips.
   Adapted from the WMRL project page template (CC BY-SA 4.0); progressive enhancement only. */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- sticky nav appears once the hero is behind you ---------- */

  var nav = document.getElementById('nav');
  var header = document.querySelector('header');
  if (nav && header && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      nav.classList.toggle('show', !entries[0].isIntersecting);
    }, { rootMargin: '-70px 0px 0px 0px' }).observe(header);
  }

  /* ---------- reveal on scroll ---------- */

  var targets = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* ---------- chart tooltips ---------- */

  var tip = document.getElementById('tip');
  if (!tip) return;

  function show(el, r) {
    tip.innerHTML =
      '<span class="t-name"><i style="background:' + el.dataset.color + '"></i>' +
      el.dataset.name + '</span><span class="t-val">' + el.dataset.val + '</span>';
    // centred above the mark but kept inside the window, so tips near a phone's edge are not cut off;
    // measured at the left margin, where the full width is available (long values wrap on narrow screens)
    var pad = 8, vw = document.documentElement.clientWidth;
    tip.style.maxWidth = (vw - 2 * pad) + 'px';
    tip.style.left = pad + 'px';
    var box = tip.getBoundingClientRect();
    var left = r.left + r.width / 2 - box.width / 2;
    tip.style.left = Math.max(pad, Math.min(left, vw - pad - box.width)) + 'px';
    // above the mark, or below it when the mark sits too close to the top of the window
    tip.style.top = (r.top - 12 - box.height < pad ? r.bottom + 12 + box.height : r.top - 12) + 'px';
    tip.classList.add('on');
  }

  function hide() { tip.classList.remove('on'); }

  document.querySelectorAll('.chart').forEach(function (chart) {
    var hits = chart.querySelectorAll('.hit');
    if (!hits.length) return;

    hits.forEach(function (hit) {
      function enter(ev) {
        var r = hit.getBoundingClientRect();
        show(hit, r);
        chart.classList.add('dim');
        // the hit rect trails the mark it belongs to, sometimes past its label
        var mark = hit.previousElementSibling;
        for (var i = 0; i < 4 && mark && !mark.classList.contains('mark'); i++) {
          mark = mark.previousElementSibling;
        }
        if (mark && mark.classList.contains('mark')) mark.classList.add('on');
        if (ev && ev.cancelable) ev.preventDefault();
      }
      function leave() {
        hide();
        chart.classList.remove('dim');
        chart.querySelectorAll('.mark.on').forEach(function (m) { m.classList.remove('on'); });
      }
      hit.addEventListener('mouseenter', enter);
      hit.addEventListener('mouseleave', leave);
      hit.addEventListener('touchstart', enter, { passive: false });
      hit.addEventListener('touchend', leave);
    });

    chart.addEventListener('mouseleave', function () {
      hide();
      chart.classList.remove('dim');
      chart.querySelectorAll('.mark.on').forEach(function (m) { m.classList.remove('on'); });
    });
  });

  window.addEventListener('scroll', hide, { passive: true });
})();
