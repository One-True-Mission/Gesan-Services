/* ========================================================
   GESAN CONSTRUCTION SERVICES
   OTM Web Design  //  script.js
   Hamburger, sticky header, language toggle, footer year
   ======================================================== */

(function () {
  'use strict';

  /* -------- Sticky header state -------- */
  var header = document.getElementById('header');
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* -------- Hamburger / mobile nav -------- */
  var hamburger = document.getElementById('hamburger');
  var nav = document.getElementById('primaryNav');

  function closeNav() {
    if (!hamburger || !nav) return;
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }

  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      var open = hamburger.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('is-open', open);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* -------- Language toggle (EN / ES) -------- */
  var langToggle = document.getElementById('langToggle');

  function setLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.body.setAttribute('data-lang', lang);

    /* Swap text content. Capture the English source on first call so we can
       always toggle back without losing it. */
    document.querySelectorAll('[data-es]').forEach(function (el) {
      if (!el.hasAttribute('data-en')) {
        el.setAttribute('data-en', el.textContent);
      }
      var next = el.getAttribute('data-' + lang);
      if (next !== null) el.textContent = next;
    });

    /* Swap form placeholders */
    document.querySelectorAll('[data-es-placeholder]').forEach(function (el) {
      if (!el.hasAttribute('data-en-placeholder')) {
        el.setAttribute('data-en-placeholder', el.getAttribute('placeholder') || '');
      }
      var next = el.getAttribute('data-' + lang + '-placeholder');
      if (next !== null) el.setAttribute('placeholder', next);
    });

    /* Update toggle UI state */
    if (langToggle) {
      langToggle.querySelectorAll('.lang-option').forEach(function (opt) {
        var active = opt.getAttribute('data-lang') === lang;
        opt.classList.toggle('is-active', active);
        opt.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
  }

  if (langToggle) {
    langToggle.querySelectorAll('.lang-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(this.getAttribute('data-lang'));
      });
    });
  }

  /* -------- Footer year -------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();