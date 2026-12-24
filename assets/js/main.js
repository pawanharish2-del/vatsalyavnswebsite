/* Vatsalya Superspeciality Children Hospital — Vanilla JS (under 15 KB) */
(function () {
  'use strict';

  var docEl = document.documentElement;
  var PREF_KEY = 'vatsalya_anim_paused';
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Opt-in reveal mode only when JS runs & user allows motion
  function isPaused() {
    return docEl.classList.contains('anim-paused') || reducedMotion;
  }

  function applyPausedState(paused) {
    docEl.classList.toggle('anim-paused', paused);
    document.querySelectorAll('[data-anim-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(paused));
      var lbl = btn.querySelector('[data-anim-toggle-label]');
      if (lbl) lbl.textContent = paused ? 'Play animations' : 'Pause animations';
    });
    if (paused) {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-revealed'); });
      document.querySelectorAll('[data-height-chart]').forEach(function (el) { el.classList.add('is-grown'); });
      document.querySelectorAll('[data-bird-trail]').forEach(function (el) { el.classList.add('is-drawn'); });
    }
  }

  var savedPause = false;
  try { savedPause = localStorage.getItem(PREF_KEY) === '1'; } catch (e) {}
  if (savedPause || reducedMotion) {
    applyPausedState(true);
  } else {
    docEl.classList.add('js-anim');
  }

  document.querySelectorAll('[data-anim-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = !docEl.classList.contains('anim-paused');
      try { localStorage.setItem(PREF_KEY, next ? '1' : '0'); } catch (e) {}
      if (!next && !reducedMotion) docEl.classList.add('js-anim');
      applyPausedState(next);
    });
  });

  // Pause looping animations when tab is hidden
  document.addEventListener('visibilitychange', function () {
    docEl.classList.toggle('anim-tab-hidden', document.hidden);
  });

  // 1. Mobile navigation drawer toggle
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      mobileNav.classList.toggle('is-open', !open);
      mobileNav.setAttribute('aria-hidden', String(open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        mobileNav.setAttribute('aria-hidden', 'true');
        menuBtn.focus();
      }
    });
  }

  // 2. Desktop dropdown button toggle
  document.querySelectorAll('.nav__trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.nav__item');
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.nav__item.is-open').forEach(function (el) {
        el.classList.remove('is-open');
        var t = el.querySelector('.nav__trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__item')) {
      document.querySelectorAll('.nav__item.is-open').forEach(function (el) {
        el.classList.remove('is-open');
        var t = el.querySelector('.nav__trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // 3. Click-to-load Google Maps iframe
  document.querySelectorAll('[data-map-load]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('[data-map-box]');
      if (!box) return;
      var src = box.getAttribute('data-map-src');
      if (!src) return;
      var iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = box.getAttribute('data-map-title') || 'Vatsalya Hospital map';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      box.innerHTML = '';
      box.appendChild(iframe);
    });
  });

  // 4. IntersectionObserver: pause off-screen loops, reveal cards, giraffe chart & bird path
  var revealEls = document.querySelectorAll('.reveal');
  var loopEls = document.querySelectorAll('[data-anim-loop]');
  var chartEls = document.querySelectorAll('[data-height-chart]');
  var trailEls = document.querySelectorAll('[data-bird-trail]');

  if ('IntersectionObserver' in window && !isPaused()) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-revealed');
          revealIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach(function (el) { revealIO.observe(el); });

    var loopIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        en.target.classList.toggle('is-inview', en.isIntersecting);
      });
    }, { threshold: 0.01 });
    loopEls.forEach(function (el) { loopIO.observe(el); });

    var onceIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          if (en.target.hasAttribute('data-height-chart')) en.target.classList.add('is-grown');
          if (en.target.hasAttribute('data-bird-trail')) en.target.classList.add('is-drawn');
          onceIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.2 });
    chartEls.forEach(function (el) { onceIO.observe(el); });
    trailEls.forEach(function (el) { onceIO.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-revealed'); });
    loopEls.forEach(function (el) { el.classList.add('is-inview'); });
    chartEls.forEach(function (el) { el.classList.add('is-grown'); });
    trailEls.forEach(function (el) { el.classList.add('is-drawn'); });
  }

  // 5. Tappable popping balloons (real <button> elements)
  document.querySelectorAll('[data-balloon]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('is-popped')) return;
      btn.classList.add('is-popped');
      btn.setAttribute('aria-label', 'Balloon popped');
      setTimeout(function () {
        btn.disabled = true;
      }, 420);
    });
  });

  // 6. Lightweight CSS confetti & mascot thumbs-up celebration (for appointment success)
  window.vatsalyaCelebrate = function (container) {
    if (!container || isPaused()) return;
    var existing = container.querySelector('.celebration-wrap');
    if (existing) existing.remove();
    var wrap = document.createElement('div');
    wrap.className = 'celebration-wrap';
    wrap.setAttribute('aria-hidden', 'true');
    var colors = ['#0B63B8', '#F4C44E', '#1F9D82', '#E8655A', '#D81274'];
    for (var i = 0; i < 18; i++) {
      var dot = document.createElement('span');
      dot.className = 'confetti-piece';
      dot.style.left = (10 + Math.random() * 80) + '%';
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--dx', ((Math.random() - 0.5) * 140).toFixed(0) + 'px');
      dot.style.animationDelay = (i * 0.03).toFixed(2) + 's';
      wrap.appendChild(dot);
    }
    container.appendChild(wrap);
    var thumbs = container.querySelector('[data-mascot-thumbsup]');
    if (thumbs) thumbs.hidden = false;
    setTimeout(function () { wrap.remove(); }, 2200);
  };

  // 7. Appointment form progressive enhancement (PHP handler)
  document.querySelectorAll('[data-appointment-form]').forEach(function (form) {
    var status = form.querySelector('[data-form-status]');
    var submitBtn = form.querySelector('button[type="submit"]');
    function showStatus(msg, ok) {
      if (!status) return;
      status.textContent = msg;
      status.className = 'form-status ' + (ok ? 'is-success' : 'is-error');
      status.setAttribute('role', ok ? 'status' : 'alert');
      status.focus();
      if (ok && form.parentElement) window.vatsalyaCelebrate(form.parentElement);
    }
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) { e.preventDefault(); form.reportValidity(); return; }
      var phoneInput = form.querySelector('input[type="tel"]');
      if (phoneInput && phoneInput.value.replace(/\D/g, '').length < 10) {
        e.preventDefault();
        showStatus('Please enter a valid 10-digit phone number so we can call you back.', false);
        phoneInput.focus();
        return;
      }
      var action = form.getAttribute('action');
      if (!action || !window.fetch) return;
      e.preventDefault();
      var label = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending request...'; }
      fetch(action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) {
          return res.json().then(function (d) { return { ok: res.ok && d.ok, message: d.message }; })
            .catch(function () { return { ok: res.ok, message: 'Thank you. Your appointment request has been sent.' }; });
        })
        .then(function (r) {
          if (r.ok) {
            form.reset();
            showStatus(r.message || 'Thank you. This is a request, not a confirmed booking. Our desk will call you to confirm your slot.', true);
          } else {
            showStatus(r.message || 'Could not send your request right now. Please call +91-9838713111.', false);
          }
        })
        .catch(function () {
          showStatus('Could not reach the server. Please call +91-9838713111 or +91-9838585111 directly.', false);
        })
        .finally(function () {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = label; }
        });
    });
  });

  // 8. Footer current year
  var year = String(new Date().getFullYear());
  document.querySelectorAll('[data-current-year]').forEach(function (el) { el.textContent = year; });
})();
