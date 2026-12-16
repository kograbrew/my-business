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
    $('#form-title').textContent = w ? 'Опт по 60 грн за пляшку' : 'Шість пляшок для вашого закладу безкоштовно';
    $('#form-lead').textContent = w
      ? 'Від 24 пляшок (1 440 грн), смаки можна поєднувати. Оберіть кількість нижче.'
      : 'По дві пляшки кожного смаку. Один набір на заклад, тільки для бізнесу.';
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
  // напис навколо логотипа обертається завжди, навіть при «зменшити рух» (рішення власника).
  // Рух рахуємо від часу на кожному кадрі замість вбудованої SVG-анімації: та на перезапуску
  // кола раз на 24 с «спотикалась». Без скрипта лишається вбудована анімація.
  var ringPath = $('.logo-ring textPath');
  if (ringPath) {
    var smil = ringPath.querySelector('animate');
    if (smil) smil.parentNode.removeChild(smil);
    var spinStart = performance.now();
    (function spin(now) {
      var turn = ((now - spinStart) / 24000) % 1;   // одне коло за 24 с
      ringPath.setAttribute('startOffset', (turn * 50).toFixed(3) + '%');
      requestAnimationFrame(spin);
    })(spinStart);
  }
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
    var show = function (es, obs) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.opacity = '1'; e.target.style.transform = '';
        obs.unobserve(e.target);
      });
    };
    var io = new IntersectionObserver(show, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
    // футер стоїть у самому низу і ніколи не виходить вище нижніх 10% вікна, тому для нього без відступу
    var ioEnd = new IntersectionObserver(show, { threshold: 0 });
    targets.forEach(function (p) { (p[0].tagName === 'FOOTER' ? ioEnd : io).observe(p[0]); });
    // після появи прибираємо тимчасовий перехід, щоб він не заважав станам наведення
    targets.forEach(function (p) {
      p[0].addEventListener('transitionend', function clean(ev) {
        if (ev.propertyName !== 'opacity') return;
        p[0].style.transition = ''; p[0].removeEventListener('transitionend', clean);
      });
    });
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
      el.addEventListener('mousemove', function (ev) {
        var r = el.getBoundingClientRect();
        var px = (ev.clientX - r.left) / r.width - 0.5, py = (ev.clientY - r.top) / r.height - 0.5;
        el.style.transition = 'transform 120ms ease-out';
        el.style.transform = 'perspective(900px) rotateX(' + (-py * 10).toFixed(2) + 'deg) rotateY(' + (px * 10).toFixed(2) + 'deg) translateY(-4px)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transition = 'transform 400ms cubic-bezier(.2,.7,.2,1)';
        el.style.transform = '';
      });
    });
  }
})();
