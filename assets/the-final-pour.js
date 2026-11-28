(function () {
  'use strict';
  const form = document.getElementById('final-pour-interest-form');
  if (!form) return;
  const interest = document.getElementById('fp-interest');
  const partnerFields = document.getElementById('fp-partner-fields');
  const level = document.getElementById('fp-level');
  const status = document.getElementById('fp-form-status');
  const submit = document.getElementById('fp-submit');
  let sending = false;

  function updateInterest() {
    const partnering = interest.value === 'Partnering' || interest.value === 'Attending and partnering';
    partnerFields.hidden = !partnering;
    partnerFields.querySelectorAll('input, select').forEach(field => { field.disabled = !partnering; });
  }
  interest.addEventListener('change', updateInterest);
  updateInterest();

  document.querySelectorAll('[data-partner-level]').forEach(link => {
    link.addEventListener('click', function () {
      interest.value = interest.value === 'Attending' || interest.value === 'Attending and partnering' ? 'Attending and partnering' : 'Partnering';
      updateInterest();
      level.value = link.dataset.partnerLevel;
    });
  });

  const menuButton = document.querySelector('.rrff-menu-btn');
  if (menuButton) menuButton.addEventListener('click', function () {
    const open = document.getElementById('rrff-mobile-menu').classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
  });

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    if (form.elements.namedItem('_gotcha').value) return;
    sending = true;
    submit.disabled = true;
    submit.textContent = 'Sending...';
    form.setAttribute('aria-busy', 'true');
    status.classList.remove('is-error');
    status.textContent = 'Sending your inquiry...';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: new FormData(form),
        headers: { Accept: 'application/json' }, signal: controller.signal
      });
      if (!response.ok) throw new Error('Submission was not accepted');
      form.hidden = true;
      const success = document.getElementById('fp-success');
      success.hidden = false;
      success.focus();
    } catch (error) {
      status.classList.add('is-error');
      status.textContent = 'We could not confirm your inquiry was sent. Your entries are still here. Please try again or email diedra@roundrockfirefoundation.org.';
      status.focus();
    } finally {
      clearTimeout(timeout);
      sending = false;
      submit.disabled = false;
      submit.textContent = 'Send my interest';
      form.removeAttribute('aria-busy');
    }
  });
})();
