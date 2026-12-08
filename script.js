(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- форма ---------- */
  var mode = 'tasting';
  var qty = { classic: 8, jasmine: 8, karkade: 8 };
  var form = $('#form'), done = $('#done'), submit = $('#submit');
  var fmt = function (n) { return n.toLocaleString('uk-UA'); };

  function total() { return qty.classic + qty.jasmine + qty.karkade; }

  function render() {
    var w = mode === 'wholesale', t = total(), ok = t >= 24;
    $('#sw-tasting').className = 'btn ' + (w ? 'btn-ghost' : 'btn-primary');
    $('#sw-wholesale').className = 'btn ' + (w ? 'btn-primary' : 'btn-ghost');
    $('#form-title').textContent = w ? 'Оптове замовлення' : 'Замовити дегустаційний набір';
    $('#form-lead').textContent = w
      ? '60 грн за пляшку, від 24 штук. Оберіть смаки й кількість, решту уточнимо в повідомленні.'
      : 'Три пляшки, по одній кожного смаку. Безкоштовно для закладів, один набір на заклад.';
    submit.textContent = w ? 'Надіслати замовлення' : 'Замовити дегустаційний набір';
    $('#qty').hidden = !w;
    Object.keys(qty).forEach(function (k) { $('#q-' + k).textContent = qty[k]; });
    $('#q-total').textContent = t + ' шт';
    $('#q-sum').textContent = fmt(t * 60) + ' грн';
    var note = $('#q-note');
    note.textContent = ok ? 'Мінімальне замовлення виконано.' : 'Мінімум 24 пляшки, додайте ще ' + (24 - t) + '.';
    submit.disabled = w && !ok;
  }

  function setMode(m) { mode = m; render(); }

  $$('[data-mode]').forEach(function (el) {
    el.addEventListener('click', function () { setMode(el.getAttribute('data-mode')); });
  });
  $$('[data-k]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-k'), d = +b.getAttribute('data-d');
      qty[k] = Math.max(0, qty[k] + d);
      render();
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    // TODO (Блок 9): надіслати заявку. Дані: new FormData(form), режим mode, кількість qty.
    form.hidden = true; done.hidden = false;
  });
  $('#reset').addEventListener('click', function () { done.hidden = true; form.hidden = false; });
  render();

  /* ---------- рух ---------- */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var logo = $('#logo');
  if (reduced && logo && logo.pauseAnimations) { logo.pauseAnimations(); logo.setCurrentTime(0); }
  if (reduced) return;

  // поява блоків
  var targets = [];
  $$('main > section, footer').forEach(function (sec) {
    var kids = sec.tagName === 'FOOTER' ? [sec] : $$(':scope > *', sec);
    kids.forEach(function (c) {
      if (c.getAttribute('data-reveal') === 'stagger') $$(':scope > *', c).forEach(function (a, i) { targets.push([a, i * 90]); });
      else targets.push([c, 0]);
    });
  });
  targets.forEach(function (p) {
    var el = p[0], d = p[1];
    el.style.opacity = '0'; el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 500ms ease-out ' + d + 'ms, transform 500ms cubic-bezier(.2,.7,.2,1) ' + d + 'ms';
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.opacity = '1'; e.target.style.transform = '';
        io.unobserve(e.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
    targets.forEach(function (p) { io.observe(p[0]); });
  } else {
    targets.forEach(function (p) { p[0].style.opacity = '1'; p[0].style.transform = ''; });
  }

  // паралакс фону першого екрана
  var bg = $('#parallax'), raf = 0;
  function upd() { raf = 0; var y = window.scrollY; if (y < window.innerHeight * 1.2) bg.style.transform = 'translate3d(0,' + (y * 0.3).toFixed(1) + 'px,0)'; }
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  upd();

  // нахил карток за курсором (тільки з мишею)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.tilt').forEach(function (el) {
      var lift = '0 18px 40px rgba(26,53,54,0.18)';
      var base = getComputedStyle(el).boxShadow;
      var baseOn = base && base !== 'none';
      el.addEventListener('mouseenter', function () { el.style.boxShadow = baseOn ? base + ', ' + lift : lift; });
      el.addEventListener('mousemove', function (ev) {
        var r = el.getBoundingClientRect();
        var px = (ev.clientX - r.left) / r.width - 0.5, py = (ev.clientY - r.top) / r.height - 0.5;
        el.style.transition = 'transform 120ms ease-out, box-shadow 300ms ease';
        el.style.transform = 'perspective(900px) rotateX(' + (-py * 10).toFixed(2) + 'deg) rotateY(' + (px * 10).toFixed(2) + 'deg) translateY(-4px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transition = 'transform 400ms cubic-bezier(.2,.7,.2,1), box-shadow 300ms ease';
        el.style.transform = ''; el.style.boxShadow = '';
      });
    });
  }
})();
