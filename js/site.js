// PhotoReady — before/after sliders, mobile menu, form handling
(function () {
  // Before/after sliders
  document.querySelectorAll('.pr-ba').forEach(function (box) {
    var input = box.querySelector('input[type=range]');
    if (!input) return;
    var set = function () { box.style.setProperty('--pos', input.value + '%'); };
    input.addEventListener('input', set);
    set();
  });

  // Reveal sticky CTAs after scrolling past the hero
  var revealEls = document.querySelectorAll('.pr-reveal');
  if (revealEls.length) {
    var hero = document.querySelector('[data-hero]');
    var threshold = hero ? hero.offsetHeight * 0.6 : 400;
    var onScroll = function () {
      var show = window.scrollY > threshold;
      revealEls.forEach(function (el) { el.classList.toggle('is-visible', show); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // "What we handle" accordion
  var hItems = document.querySelectorAll('.pr-handle-item');
  var hImg = document.getElementById('pr-handle-img');
  var hCap = document.getElementById('pr-handle-cap');
  hItems.forEach(function (item) {
    var btn = item.querySelector('.pr-handle-btn');
    btn.addEventListener('click', function () {
      var wasOpen = btn.getAttribute('aria-expanded') === 'true';
      hItems.forEach(function (o) {
        var b = o.querySelector('.pr-handle-btn');
        b.setAttribute('aria-expanded', 'false');
        b.style.color = '#5B6676';
        b.querySelector('path').setAttribute('d', 'M8 1v14M1 8h14');
        o.querySelector('.pr-handle-body').hidden = true;
      });
      if (!wasOpen) {
        btn.setAttribute('aria-expanded', 'true');
        btn.style.color = '#0B1A2E';
        btn.querySelector('path').setAttribute('d', 'M3 3l10 10M13 3L3 13');
        item.querySelector('.pr-handle-body').hidden = false;
        if (hImg) { hImg.src = item.dataset.img; hImg.alt = item.dataset.alt; }
        if (hCap) hCap.textContent = item.dataset.cap;
      }
    });
  });

  // Mobile menu
  var btn = document.querySelector('.pr-menubtn');
  var menu = document.getElementById('pr-menu');
  if (btn && menu) {
    var path = btn.querySelector('path');
    btn.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (path) path.setAttribute('d', open ? 'M3 1l14 12M17 1L3 13' : 'M0 1h20M0 7h20M0 13h20');
    });
  }

  // Forms: submit to Netlify Forms via AJAX so the page doesn't reload.
  document.querySelectorAll('form.pr-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var msg = form.querySelector('.pr-form-status');
      if (!msg) {
        msg = document.createElement('p');
        msg.className = 'pr-form-status';
        msg.setAttribute('role', 'status');
        form.appendChild(msg);
      }

      var submitBtn = form.querySelector('button[type=submit]');
      if (submitBtn) submitBtn.disabled = true;

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (res) {
        if (!res.ok) throw new Error('Submission failed');
        form.reset();
        msg.textContent = form.dataset.success || 'Thanks. We got your details and will call you to set up a walkthrough.';
      }).catch(function () {
        msg.textContent = 'Something went wrong sending that. Please call us at (717) 317-2862 or try again.';
      }).finally(function () {
        if (submitBtn) submitBtn.disabled = false;
      });
    });
  });
})();
