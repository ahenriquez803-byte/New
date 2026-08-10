/* =================================================================
   BuildingTech Pros - site behavior
   ================================================================= */

/* Where the contact form sends to.
   Leave empty and the form opens the visitor's mail app addressed to you.
   Paste a Formspree/Basin/Netlify endpoint here to receive submissions
   in your inbox instead, without the visitor needing a mail app. */
var FORM_ENDPOINT = '';
var CONTACT_EMAIL = 'ahenriquez803@gmail.com';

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
      note.textContent = 'Sending…';
      fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (res) {
        if (!res.ok) throw new Error('Request failed');
        form.reset();
        note.textContent = 'Thanks — your request has been sent. We’ll be in touch shortly.';
      }).catch(function () {
        note.textContent = 'Something went wrong. Please call or email us directly.';
        note.classList.add('error');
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
