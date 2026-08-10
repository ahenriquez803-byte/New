/* =================================================================
   BuildingTech Pros - site behavior
   ================================================================= */

/* Where the contact form sends to.

   FormSubmit delivers submissions straight to CONTACT_EMAIL. There is no
   account: the first submission triggers a one-time confirmation email,
   and everything after that arrives without a further step.

   Set FORM_ENDPOINT to '' to fall back to opening the visitor's mail app
   instead, or swap in a Formspree/Basin endpoint - anything that accepts
   a JSON POST works unchanged. */
var CONTACT_EMAIL = 'ahenriquez803@gmail.com';
var FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + CONTACT_EMAIL;

(function () {
  'use strict';

  /* ------------------------- Mobile menu ------------------------- */

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    // Close the menu after tapping a link
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  /* ------------------- Skyline placeholder windows ---------------
     Lit windows for the illustration that stands in for the building
     photo. Deterministic, so the picture is identical on every load. */

  var skyline = document.querySelector('.skyline');
  if (skyline) {
    var towers = skyline.querySelectorAll('.towers rect');
    var group = skyline.querySelector('.windows');
    var svgNS = 'http://www.w3.org/2000/svg';
    var seed = 7;
    var rand = function () {           // small deterministic PRNG
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };

    towers.forEach(function (tower) {
      var x = +tower.getAttribute('x');
      var y = +tower.getAttribute('y');
      var w = +tower.getAttribute('width');
      var h = +tower.getAttribute('height');
      var stepX = 18, stepY = 22, pad = 11;

      for (var cy = y + pad + 6; cy < y + h - 8; cy += stepY) {
        for (var cx = x + pad; cx < x + w - pad; cx += stepX) {
          if (rand() > 0.42) continue;
          var win = document.createElementNS(svgNS, 'rect');
          win.setAttribute('x', cx);
          win.setAttribute('y', cy);
          win.setAttribute('width', 7);
          win.setAttribute('height', 10);
          win.setAttribute('opacity', (0.25 + rand() * 0.55).toFixed(2));
          group.appendChild(win);
        }
      }
    });
  }

  /* --------------------- Footer copyright year ------------------- */

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ----------------------- Contact form -------------------------- */

  var form = document.getElementById('contact-form');
  var note = document.getElementById('form-note');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Bots fill in every field they find, including ones a person cannot
    // see. Anything that touches this one is discarded without a trace.
    if (form._honey && form._honey.value) {
      form.reset();
      note.textContent = 'Thanks - your request has been sent.';
      return;
    }

    var data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      need: form.need.value,
      message: form.message.value.trim()
    };

    // Clear previous validation state
    ['name', 'email'].forEach(function (f) { form[f].classList.remove('field-error'); });
    note.className = 'form-note';

    var missing = [];
    if (!data.name) { missing.push('name'); form.name.classList.add('field-error'); }
    if (!data.email || data.email.indexOf('@') < 1) { missing.push('email'); form.email.classList.add('field-error'); }

    if (missing.length) {
      note.textContent = 'Please add your ' + missing.join(' and ') + '.';
      note.classList.add('error');
      form[missing[0]].focus();
      return;
    }

    if (FORM_ENDPOINT) {
      var submit = form.querySelector('button[type="submit"]');
      submit.disabled = true;                       // no double-sends
      note.textContent = 'Sending…';

      // The underscore-prefixed keys are FormSubmit settings rather than
      // form data: a readable subject line, a table-formatted email, and
      // no interstitial captcha page (this is a background request).
      var payload = {
        name: data.name,
        email: data.email,
        phone: data.phone || '-',
        need: data.need || '-',
        message: data.message,
        _subject: 'Consultation request from ' + data.name,
        _template: 'table',
        _captcha: 'false'
      };

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        form.reset();
        note.textContent = 'Thanks — your request has been sent. We’ll be in touch shortly.';
      }).catch(function () {
        note.textContent = 'Something went wrong. Please call or text us at (347) 391-1510.';
        note.classList.add('error');
      }).then(function () {
        submit.disabled = false;
      });
      return;
    }

    // No endpoint configured: hand off to the visitor's mail app.
    var body =
      'Name: ' + data.name + '\n' +
      'Email: ' + data.email + '\n' +
      'Phone: ' + (data.phone || '-') + '\n' +
      'Needs: ' + (data.need || '-') + '\n\n' +
      data.message;

    window.location.href = 'mailto:' + CONTACT_EMAIL +
      '?subject=' + encodeURIComponent('Consultation request from ' + data.name) +
      '&body=' + encodeURIComponent(body);

    note.textContent = 'Opening your email app to send this request…';
  });
})();
