(function () {
  'use strict';
  function update() {
    if (window.location.hash && window.location.hash !== '#/' && window.location.hash !== '#') return;
    const events = document.getElementById('events');
    if (!events || events.getAttribute('data-rrff-events-archived') !== 'true' || events.querySelector('[data-final-pour-event]')) return;
    const heading = Array.from(events.querySelectorAll('h3')).find(h => h.textContent.trim() === '2027 RRFF National Spouse Conference');
    const nextEvent = heading?.closest('.rounded-xl')?.parentElement;
    if (!nextEvent) return;
    const entry = document.createElement('div');
    entry.setAttribute('data-final-pour-event', 'true');
    entry.innerHTML = '<article class="rrff-final-pour-event" aria-labelledby="home-final-pour-title"><img src="/images/the-final-pour-home-transparent.webp" width="1232" height="1277" loading="lazy" alt="The Final Pour Bourbon Championship, presented by First State Bank" /><div><p class="rrff-fp-eyebrow">Registration is open · March 12, 2027</p><h3 id="home-final-pour-title">The Final Pour</h3><p>The Final Pour, presented by First State Bank, is scheduled for Friday, March 12, 2027, at The Rabb House in Round Rock.</p><p>Enjoy a private evening of blind bourbon tasting and hors d\'oeuvres. Guests will participate in a blind tasting of 8 bourbons, voting throughout a championship bracket to determine the evening\'s winner.</p><div class="rrff-fp-links"><a class="rrff-fp-primary rrff-home-cta" href="https://ctxcf.fcsuite.com/erp/donate/list/event?event_date_id=1726">Register for The Final Pour</a><a class="rrff-home-cta" href="/finalpour/">Event details</a></div></div></article>';
    nextEvent.before(entry);
  }
  function init() {
    update();
    let scheduled = false;
    new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(function () { scheduled = false; update(); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
