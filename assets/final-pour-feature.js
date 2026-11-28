(function () {
  'use strict';
  function update() {
    if (window.location.hash && window.location.hash !== '#/' && window.location.hash !== '#') return;
    const hero = document.querySelector('h1')?.closest('section');
    if (hero && !hero.querySelector('[data-final-pour-hero]')) {
      const column = hero.querySelector('.hidden.lg\\:flex');
      if (column) {
        column.className = 'rrff-final-pour-hero-column';
        column.innerHTML = '<aside class="rrff-final-pour-hero" data-final-pour-hero aria-labelledby="hero-final-pour-title"><p class="rrff-fp-eyebrow">Upcoming fundraiser</p><h2 id="hero-final-pour-title">The Final Pour</h2><img src="/images/the-final-pour-logo.webp" width="1280" height="1280" alt="The Final Pour bourbon championship artwork" /><p class="rrff-fp-date">March 12, 2027</p><p class="rrff-fp-location">The Rabb House · Round Rock</p><div class="rrff-fp-links"><a class="rrff-fp-primary" href="/the-final-pour/">View event</a><a href="/the-final-pour/#interest">I\'m interested</a></div></aside>';
      }
    }

    const events = document.getElementById('events');
    if (!events || events.getAttribute('data-rrff-events-archived') !== 'true' || events.querySelector('[data-final-pour-event]')) return;
    const heading = Array.from(events.querySelectorAll('h3')).find(h => h.textContent.trim() === '2027 RRFF National Spouse Conference');
    const nextEvent = heading?.closest('.rounded-xl')?.parentElement;
    if (!nextEvent) return;
    const entry = document.createElement('div');
    entry.setAttribute('data-final-pour-event', 'true');
    entry.innerHTML = '<article class="rrff-final-pour-event" aria-labelledby="home-final-pour-title"><img src="/images/the-final-pour-logo.webp" width="1280" height="1280" loading="lazy" alt="The Final Pour Bourbon Championship" /><div><p class="rrff-fp-eyebrow">Upcoming fundraiser · March 12, 2027</p><h3 id="home-final-pour-title">The Final Pour</h3><p>A private evening of blind bourbon tasting and hors d\'oeuvres at The Rabb House in Round Rock. Guests vote as eight bourbons advance through a championship bracket.</p><div class="rrff-fp-links"><a class="rrff-fp-primary" href="/the-final-pour/">View event</a><a href="/the-final-pour/#interest">I\'m interested</a></div></div></article>';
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
