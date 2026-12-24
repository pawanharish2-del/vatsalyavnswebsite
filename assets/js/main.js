/* Vatsalya Superspeciality Children Hospital — Minimal Vanilla JS */
(function () {
  'use strict';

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

  // 2. Desktop dropdown button toggle (hover/focus-within also work without JS)
  var dropdownTriggers = document.querySelectorAll('.nav__trigger');
  dropdownTriggers.forEach(function (btn) {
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

  // 3. Click-to-load Google Maps iframe (keeps initial page load fast)
  var mapButtons = document.querySelectorAll('[data-map-load]');
  mapButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('[data-map-box]');
      if (!box) return;
      var src = box.getAttribute('data-map-src');
      if (!src) return;
      var title = box.getAttribute('data-map-title') || 'Vatsalya Superspeciality Children Hospital location map';
      var iframe = document.createElement('iframe');
      iframe.src = src;
      iframe.title = title;
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      box.innerHTML = '';
      box.appendChild(iframe);
    });
  });

  // 4. Appointment form progressive enhancement (PHP handler)
  var forms = document.querySelectorAll('[data-appointment-form]');
  forms.forEach(function (form) {
    var status = form.querySelector('[data-form-status]');
    var submitBtn = form.querySelector('button[type="submit"]');

    function showStatus(msg, ok) {
      if (!status) return;
      status.textContent = msg;
      status.className = 'form-status ' + (ok ? 'is-success' : 'is-error');
      status.setAttribute('role', ok ? 'status' : 'alert');
      status.focus();
    }

    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        form.reportValidity();
        return;
      }
      var phoneInput = form.querySelector('input[type="tel"]');
      if (phoneInput) {
        var digits = phoneInput.value.replace(/\D/g, '');
        if (digits.length < 10) {
          e.preventDefault();
          showStatus('Please enter a valid 10-digit phone number so we can call you back.', false);
          phoneInput.focus();
          return;
        }
      }
      var action = form.getAttribute('action');
      if (!action || !window.fetch) return;
      e.preventDefault();

      var originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending request...';
      }

      fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
        .then(function (res) {
          return res.json().then(function (data) {
            return { ok: res.ok && data.ok, message: data.message };
          }).catch(function () {
            return { ok: res.ok, message: res.ok ? 'Thank you. Your appointment request has been sent.' : 'Could not send your request right now. Please call +91-9838713111.' };
          });
        })
        .then(function (result) {
          if (result.ok) {
            form.reset();
            showStatus(result.message || 'Thank you. This is a request, not a confirmed booking. Our desk will call you to confirm your slot.', true);
          } else {
            showStatus(result.message || 'We could not send your request right now. Please call +91-9838713111 or +91-9838585111.', false);
          }
        })
        .catch(function () {
          showStatus('Could not reach the server. Please call +91-9838713111 or +91-9838585111 directly.', false);
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
          }
        });
    });
  });

  // 5. Keep footer year current automatically
  var yearNodes = document.querySelectorAll('[data-current-year]');
  var year = String(new Date().getFullYear());
  yearNodes.forEach(function (el) {
    el.textContent = year;
  });
})();
