/* ==========================================================================
   لوحات التحكم (ديمو) — الأفق
   لا يوجد خادم: الجلسة والديمو يعملان بالكامل في المتصفح.
   ========================================================================== */
(function () {
  'use strict';

  var DEMO_USERS = {
    admin:  { email: 'admin@demo.com',  password: 'demo1234', name: 'م. داليا فتحي', role: 'مديرة التشغيل' },
    client: { email: 'client@demo.com', password: 'demo1234', name: 'محمود عبد العال', role: 'مدير إداري — مجمع النخيل' }
  };

  var KEY = 'ufuq-demo-session';

  function getSession() {
    try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }
  function setSession(user) { sessionStorage.setItem(KEY, JSON.stringify(user)); }
  function clearSession() { sessionStorage.removeItem(KEY); }

  /* ---------- الدخول ---------- */
  var authForm = document.querySelector('[data-auth-form]');
  if (authForm) {
    var wanted = authForm.getAttribute('data-auth-role');
    var err = document.querySelector('[data-auth-error]');
    authForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (authForm.querySelector('[name=email]').value || '').trim().toLowerCase();
      var pass = authForm.querySelector('[name=password]').value || '';
      var user = DEMO_USERS[wanted];
      if (user && email === user.email && pass === user.password) {
        setSession({ email: user.email, name: user.name, role: user.role, kind: wanted, at: Date.now() });
        window.location.reload();
      } else {
        if (err) { err.classList.add('is-on'); err.textContent = 'بيانات الدخول غير صحيحة. استخدم بيانات الديمو الظاهرة بالأسفل.'; }
        authForm.querySelector('[name=password]').value = '';
      }
    });
    document.querySelectorAll('[data-fill-demo]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        authForm.querySelector('[name=email]').value = DEMO_USERS[wanted].email;
        authForm.querySelector('[name=password]').value = DEMO_USERS[wanted].password;
        if (err) err.classList.remove('is-on');
      });
    });
  }

  /* ---------- حماية الصفحة ---------- */
  var shell = document.querySelector('[data-shell]');
  if (shell) {
    var need = shell.getAttribute('data-shell');
    var session = getSession();
    if (!session || session.kind !== need) {
      window.location.replace('../demo/index.html?need=' + need);
      return;
    }
    document.querySelectorAll('[data-user-name]').forEach(function (el) { el.textContent = session.name; });
    document.querySelectorAll('[data-user-role]').forEach(function (el) { el.textContent = session.role; });
    document.querySelectorAll('[data-user-initial]').forEach(function (el) { el.textContent = session.name.trim().charAt(0); });
    document.querySelectorAll('[data-logout]').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); clearSession(); window.location.href = '../demo/index.html'; });
    });
    document.body.style.visibility = 'visible';
    document.querySelectorAll('[data-shell]').forEach(function (el) { el.style.visibility = 'visible'; });
  }

  /* ---------- قائمة الجانب على الموبايل ---------- */
  var burger = document.querySelector('.burger-dash');
  if (burger) {
    burger.addEventListener('click', function () { document.body.classList.toggle('side-open'); });
    var bd = document.querySelector('.side__backdrop');
    if (bd) bd.addEventListener('click', function () { document.body.classList.remove('side-open'); });
  }

  /* ---------- البحث في الجداول ---------- */
  document.querySelectorAll('[data-table]').forEach(function (table) {
    var input = document.querySelector('[data-table-search="' + table.getAttribute('data-table') + '"]');
    var filter = document.querySelector('[data-table-filter="' + table.getAttribute('data-table') + '"]');
    var count = document.querySelector('[data-table-count="' + table.getAttribute('data-table') + '"]');
    function apply() {
      var q = input ? input.value.trim().toLowerCase() : '';
      var f = filter ? filter.value : '';
      var shown = 0;
      table.querySelectorAll('tbody tr').forEach(function (tr) {
        var text = tr.textContent.toLowerCase();
        var okQ = !q || text.indexOf(q) !== -1;
        var okF = !f || (tr.getAttribute('data-status') || '') === f;
        var show = okQ && okF;
        tr.style.display = show ? '' : 'none';
        if (show) shown++;
      });
      if (count) count.textContent = shown;
    }
    if (input) input.addEventListener('input', apply);
    if (filter) filter.addEventListener('change', apply);
    apply();
  });

  /* ---------- مودال ---------- */
  document.querySelectorAll('[data-open-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var m = document.getElementById(btn.getAttribute('data-open-modal'));
      if (m) { m.classList.add('is-open'); var first = m.querySelector('input,select,textarea'); if (first) first.focus(); }
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () { btn.closest('.modal').classList.remove('is-open'); });
  });
  document.querySelectorAll('.modal__backdrop').forEach(function (bd) {
    bd.addEventListener('click', function () { bd.closest('.modal').classList.remove('is-open'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') document.querySelectorAll('.modal.is-open').forEach(function (m) { m.classList.remove('is-open'); });
  });

  /* ---------- إضافة طالب (ديمو، في الذاكرة فقط) ---------- */
  var addForm = document.querySelector('[data-add-student]');
  if (addForm) {
    addForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = addForm.querySelector('[name=sname]').value.trim();
      var grade = addForm.querySelector('[name=sgrade]').value;
      if (!name) return;
      var tbody = document.querySelector('[data-table="students"] tbody');
      var tr = document.createElement('tr');
      tr.setAttribute('data-status', 'active');
      tr.innerHTML = '<td><div class="cell-user"><span class="avatar">' + name.charAt(0) + '</span><div><b>' + name +
        '</b><small>طالب جديد — ديمو</small></div></div></td><td>' + grade +
        '</td><td><span class="badge badge--info">قيد المراجعة</span></td><td>—</td><td>٠٪</td><td>—</td>';
      tbody.prepend(tr);
      addForm.closest('.modal').classList.remove('is-open');
      addForm.reset();
      var input = document.querySelector('[data-table-search="students"]');
      if (input) { input.value = ''; input.dispatchEvent(new Event('input')); }
    });
  }

  /* ---------- رسم بياني بسيط ---------- */
  window.drawChart = function (el) {
    if (!el) return;
    var data = JSON.parse(el.getAttribute('data-series'));
    var labels = JSON.parse(el.getAttribute('data-labels'));
    var w = 640, h = 230, pad = { t: 16, r: 12, b: 26, l: 12 };
    var max = Math.max.apply(null, data) * 1.15;
    var innerW = w - pad.l - pad.r, innerH = h - pad.t - pad.b;
    var stepX = innerW / (data.length - 1);
    var pts = data.map(function (v, i) {
      return [pad.l + i * stepX, pad.t + innerH - (v / max) * innerH];
    });
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    var area = d + ' L' + (pad.l + innerW) + ' ' + (pad.t + innerH) + ' L' + pad.l + ' ' + (pad.t + innerH) + ' Z';
    var grid = '';
    for (var g = 0; g <= 4; g++) {
      var y = pad.t + (innerH / 4) * g;
      grid += '<line class="grid-line" x1="' + pad.l + '" y1="' + y + '" x2="' + (pad.l + innerW) + '" y2="' + y + '"/>';
    }
    var dots = pts.map(function (p, i) {
      return '<circle class="dot" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="4"/>' +
        '<text class="lbl" x="' + p[0].toFixed(1) + '" y="' + (h - 6) + '" text-anchor="middle">' + labels[i] + '</text>';
    }).join('');
    el.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="مخطط اتجاه">' +
      '<defs><linearGradient id="gradArea" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#0d5a4a" stop-opacity=".22"/><stop offset="100%" stop-color="#0d5a4a" stop-opacity="0"/>' +
      '</linearGradient></defs>' + grid +
      '<path class="area" d="' + area + '"/><path class="line" d="' + d + '"/>' + dots + '</svg>';
  };
  document.querySelectorAll('[data-series]').forEach(window.drawChart);

  /* ---------- تحويل القيم الرقمية في الأشرطة ---------- */
  document.querySelectorAll('[data-bar]').forEach(function (bar) {
    var v = Math.max(0, Math.min(100, parseFloat(bar.getAttribute('data-bar')) || 0));
    bar.style.width = v + '%';
  });
})();
