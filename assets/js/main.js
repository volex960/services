/* ==========================================================================
   الأفق — سكربت الموقع
   JavaScript خالص، بدون أي مكتبة خارجية.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // ?anim=off يعطّل حركة الظهور (مفيد للطباعة ولأخذ اللقطات)
  var noAnim = /(?:\?|&)anim=off/.test(window.location.search);

  /* ---------- 1. ظهور العناصر عند التمرير ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || noAnim || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  }

  /* ---------- 2. ظل الهيدر عند التمرير ---------- */
  var head = document.querySelector('.site-head');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 3. قائمة الموبايل ---------- */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');
  var closeBtn = document.querySelector('.drawer__close');
  var backdrop = document.querySelector('.drawer__backdrop');

  function openNav() {
    document.body.classList.add('nav-open');
    document.body.style.overflow = 'hidden';
    if (burger) burger.setAttribute('aria-expanded', 'true');
  }
  function closeNav() {
    document.body.classList.remove('nav-open');
    document.body.style.overflow = '';
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }
  if (burger) burger.addEventListener('click', function () {
    document.body.classList.contains('nav-open') ? closeNav() : openNav();
  });
  if (closeBtn) closeBtn.addEventListener('click', closeNav);
  if (backdrop) backdrop.addEventListener('click', closeNav);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });
  if (drawer) drawer.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeNav);
  });

  /* ---------- 4. عدّاد الأرقام ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var decimals = (el.getAttribute('data-count').split('.')[1] || '').length;
    function fmt(v) {
      return (decimals ? v.toFixed(decimals).replace('.', '٫') : Math.round(v).toLocaleString('ar-EG')) + suffix;
    }
    if (reduceMotion || noAnim) { el.textContent = fmt(target); return; }
    var start = performance.now();
    var dur = 1400;
    function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if (counters.length) {
    if (!('IntersectionObserver' in window)) {
      counters.forEach(runCounter);
    } else {
      var cObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { runCounter(e.target); cObs.unobserve(e.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (c) { cObs.observe(c); });
    }
  }

  /* ---------- 5. تبويبات الأخبار ---------- */
  var tabs = document.querySelectorAll('.tab');
  if (tabs.length) {
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-filter');
        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        });
        document.querySelectorAll('[data-cat]').forEach(function (card) {
          var show = key === 'all' || card.getAttribute('data-cat') === key;
          card.style.display = show ? '' : 'none';
          if (show && !reduceMotion) {
            card.animate(
              [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
              { duration: 320, easing: 'ease-out' }
            );
          }
        });
      });
    });
  }

  /* ---------- 6. الأكورديون ---------- */
  document.querySelectorAll('.acc').forEach(function (acc) {
    var q = acc.querySelector('.acc__q');
    var a = acc.querySelector('.acc__a');
    if (!q || !a) return;
    q.addEventListener('click', function () {
      var open = acc.classList.contains('is-open');
      var group = acc.closest('[data-acc-group]');
      if (group && !open) {
        group.querySelectorAll('.acc.is-open').forEach(function (other) {
          other.classList.remove('is-open');
          other.querySelector('.acc__a').style.maxHeight = '0px';
          other.querySelector('.acc__q').setAttribute('aria-expanded', 'false');
        });
      }
      acc.classList.toggle('is-open', !open);
      a.style.maxHeight = open ? '0px' : a.scrollHeight + 'px';
      q.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  });

  /* ---------- 7. التحقق من النماذج ---------- */
  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll('[required]').forEach(function (input) {
        var field = input.closest('.field');
        var valid = input.value.trim() !== '';
        if (valid && input.type === 'email') {
          valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
        }
        if (valid && input.type === 'tel') {
          valid = input.value.replace(/[^\d]/g, '').length >= 8;
        }
        if (field) field.classList.toggle('is-invalid', !valid);
        if (!valid && ok) { input.focus(); ok = false; }
      });
      if (!ok) return;
      var okBox = form.querySelector('.form-ok');
      if (okBox) {
        okBox.classList.add('is-on');
        okBox.textContent = 'تم إرسال الطلب. سنتواصل معك خلال يوم عمل واحد.';
        okBox.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
      form.reset();
    });
    form.querySelectorAll('input,textarea,select').forEach(function (input) {
      input.addEventListener('input', function () {
        var field = input.closest('.field');
        if (field) field.classList.remove('is-invalid');
      });
    });
  });

  /* ---------- 8. سنة الفوتر ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
