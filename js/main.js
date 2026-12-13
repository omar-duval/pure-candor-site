/* Pure Candor Publishing: small, dependency-free behaviour.
 *
 * TODO (backend): every form posts nowhere yet (data-endpoint="TODO"). The backend must:
 *   1. Newsletter: store the email, send a confirmation email (double opt-in), honour unsubscribe.
 *   2. Interest forms: store the email with its "format" value (Poetry, Books or Podcasts) and
 *      email that list when the format opens.
 *      RULE: the format-interest list is never merged into the newsletter list or used for
 *      anything else. The site promises "We'll only use your email to tell you when this opens."
 *   3. Submission form: validate every field again on the server, store the submission,
 *      send an acknowledgement email, and notify the Pure Candor team.
 *   4. All forms: spam protection (honeypot or rate limiting), HTTPS only, and a privacy
 *      notice that matches privacy.html once it exists.
 */
(function () {
  'use strict';

  /* ---------- Sticky header: keep in-page links from landing under it ---------- */
  var header = document.querySelector('.site-header');
  function setHeaderHeight() {
    if (header) { document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px'); }
  }
  setHeaderHeight();
  window.addEventListener('resize', setHeaderHeight);
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(setHeaderHeight); }

  /* ---------- Image slots: show the CSS fallback block if a photo is missing ---------- */
  document.querySelectorAll('.photo-slot img').forEach(function (img) {
    var slot = img.closest('.photo-slot');
    function missing() { slot.classList.add('is-missing'); }
    if (img.complete && img.naturalWidth === 0) { missing(); }
    img.addEventListener('error', missing);
  });

  /* ---------- "Coming soon" links do nothing yet ---------- */
  document.querySelectorAll('a[aria-disabled="true"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  /* ---------- Show / hide toggles (interest forms) ---------- */
  document.querySelectorAll('[data-toggle]').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) { return; }
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
      if (!open) {
        var first = panel.querySelector('input:not([type="hidden"])');
        if (first) { first.focus(); }
      }
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq__q').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
  });

  /* ---------- Conditional fields on the submission form ---------- */
  function bindConditional(selectId, targetId, showWhen) {
    var select = document.getElementById(selectId);
    var target = document.getElementById(targetId);
    if (!select || !target) { return; }
    function update() {
      var show = select.value === showWhen;
      target.hidden = !show;
      target.querySelectorAll('input, select, textarea').forEach(function (el) {
        el.disabled = !show;
      });
    }
    select.addEventListener('change', update);
    update();
  }
  bindConditional('s-format', 's-pro-field', 'Songs');
  bindConditional('s-deal', 's-deal-details-field', 'Yes');

  /* AI question: show "Which parts, and which tools?" only when Yes is chosen */
  (function () {
    var target = document.getElementById('s-ai-details-field');
    var radios = document.querySelectorAll('input[name="ai_used"]');
    if (!target || !radios.length) { return; }
    function update() {
      var yes = document.getElementById('s-ai-yes');
      var show = !!(yes && yes.checked);
      target.hidden = !show;
      target.querySelectorAll('input, select, textarea').forEach(function (el) { el.disabled = !show; });
    }
    radios.forEach(function (r) { r.addEventListener('change', update); });
    update();
  })();

  /* ---------- Front-end validation and success messages ---------- */
  function errorFor(field) {
    var id = field.getAttribute('aria-describedby');
    return id ? document.getElementById(id.split(' ')[0]) : null;
  }

  function showError(field) {
    var el = errorFor(field);
    if (el) { el.textContent = field.validationMessage; }
    field.setAttribute('aria-invalid', 'true');
  }

  function clearError(field) {
    var el = errorFor(field);
    if (el) { el.textContent = ''; }
    field.removeAttribute('aria-invalid');
  }

  document.querySelectorAll('form[data-endpoint]').forEach(function (form) {
    form.setAttribute('novalidate', '');
    var fields = form.querySelectorAll('input:not([type="hidden"]), select, textarea');

    fields.forEach(function (field) {
      field.addEventListener('input', function () { if (field.checkValidity()) { clearError(field); } });
      field.addEventListener('change', function () { if (field.checkValidity()) { clearError(field); } });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstInvalid = null;
      fields.forEach(function (field) {
        if (field.disabled) { clearError(field); return; }
        if (field.checkValidity()) { clearError(field); }
        else { showError(field); if (!firstInvalid) { firstInvalid = field; } }
      });
      if (firstInvalid) { firstInvalid.focus(); return; }

      // TODO: send the request once the endpoint exists, e.g.
      // fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form) })
      var success = document.getElementById(form.getAttribute('data-success'));
      if (success) {
        form.hidden = true;
        success.hidden = false;
        success.setAttribute('tabindex', '-1');
        success.focus();
      }
    });
  });

  /* ---------- "Submit another work" resets the submission form ---------- */
  document.querySelectorAll('[data-reset-form]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var form = document.getElementById(btn.getAttribute('data-reset-form'));
      var success = btn.closest('[id]');
      if (!form) { return; }
      form.reset();
      form.querySelectorAll('select, input[type="radio"]').forEach(function (s) { s.dispatchEvent(new Event('change')); });
      success.hidden = true;
      form.hidden = false;
      var first = form.querySelector('input, select, textarea');
      if (first) { first.focus(); }
    });
  });
})();
