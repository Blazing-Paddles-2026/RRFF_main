/* Apply only to the homepage. The rest of the hash-routed site is untouched. */
(() => {
  'use strict';
  function isHome() {
    return ['', '#', '#/', '#/?'].includes(location.hash) &&
      !!document.querySelector('main > section.min-h-screen .rrff-intro');
  }
  function run() {
    const home = isHome();
    document.body.classList.toggle('rrff-home', home);
    if (!home) {
      document.querySelectorAll('.rrff-home-cta').forEach(el => el.classList.remove('rrff-home-cta'));
      return;
    }
    // Identify the existing homepage section without changing its contents or position.
    const chap = [...document.querySelectorAll('main > section')].find(section =>
      section.querySelector('h2')?.textContent.trim() === "Chap's Corner" &&
      section.querySelector('img[alt="Portrait of John Patterson"]') &&
      section.querySelector('a[href*="chap.roundrockfirefoundation.org/firechaplain"]')
    );
    if (chap) chap.setAttribute('data-rrff-home-chap', '');
    const intro = document.querySelector('.rrff-intro');
    if (intro && !intro.querySelector('.rrff-home-fp-registration')) {
      const notice = document.createElement('div');
      notice.className = 'rrff-home-fp-registration';
      notice.setAttribute('role', 'region');
      notice.setAttribute('aria-label', 'The Final Pour registration');
      notice.innerHTML = '<div><strong>The Final Pour <span>· Registration is open</span></strong><small>March 12, 2027 · Presented by First State Bank</small></div><a class="rrff-home-cta" href="/finalpour/">Register for The Final Pour</a>';
      intro.append(notice);
    }
    document.querySelectorAll('main > section a[href]').forEach(a => {
      if (a.closest('h1,h2,h3,h4,nav,footer') || a.querySelector('img') || !a.textContent.trim()) return;
      const p = a.closest('p');
      if (p && p.textContent.trim() !== a.textContent.trim()) return;
      a.classList.add('rrff-home-cta');
    });
    document.querySelectorAll('nav[data-rrff-horizontal] a.bg-gold, .rrff-newsletter-submit, #events .rrff-conference-actions button')
      .forEach(el => el.classList.add('rrff-home-cta'));
    const opening = [...document.querySelectorAll('.rrff-intro p')]
      .find(p => p.textContent.trim() === 'When one person joins the fire service, the whole family does.');
    if (opening) {
      opening.setAttribute('data-rrff-opening', '');
    }
    // Existing Learn Our Story is a bare #; point it at the existing story section.
    const story = [...document.querySelectorAll('.rrff-intro a')].find(a => a.textContent.trim() === 'Learn Our Story');
    if (story && story.getAttribute('href') === '#' && document.getElementById('mission')) {
      story.setAttribute('href', '#mission');
      story.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        document.getElementById('mission')?.scrollIntoView({behavior:'smooth'});
      });
    }
  }
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; run(); });
  }
  new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
  addEventListener('hashchange',schedule);
  addEventListener('load',schedule);
  run();
})();
