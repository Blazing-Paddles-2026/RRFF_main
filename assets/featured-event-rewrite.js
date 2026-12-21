/** Place completed homepage events under Past Events, most recent first. */
(function () {
  'use strict';
  function patch() {
    var section = document.getElementById('events');
    if (!section || section.getAttribute('data-rrff-events-archived') === 'true') return;
    var titles = section.querySelectorAll('h3');
    var blazing = null, foundation = null, spouse = null;
    for (var i = 0; i < titles.length; i++) {
      var text = (titles[i].textContent || '').trim();
      var card = titles[i].closest('.rounded-xl');
      if (!card) continue;
      if (text === 'Blazing Paddles Pickleball Tournament') blazing = card;
      if (text === 'Round Rock Fire Foundation Night at Dell Diamond') foundation = card;
      if (text === 'RRFF National Spouse Conference') spouse = card;
    }
    if (!blazing) return;
    var wrapper = blazing.parentElement;
    var list = wrapper.parentElement;
    section.setAttribute('data-rrff-events-archived', 'true');
    var spousePast = null;
    if (spouse) {
      spousePast = spouse.parentElement.cloneNode(true);
      var archivedCard = spousePast.querySelector('.rounded-xl');
      archivedCard.querySelector('h3').textContent = '2026 RRFF National Spouse Conference';
      archivedCard.querySelector('.text-xs.font-semibold').textContent = 'Past Event';
      archivedCard.querySelector('p.text-xs').textContent = 'November 6–8, 2026';
      archivedCard.querySelector('p.text-sm').textContent = 'Firefighters and their partners trained side by side in Round Rock and practiced ways to communicate under pressure.';
      archivedCard.querySelector('.flex.flex-wrap').innerHTML = '<a href="/events/#spouse-conference-2026" class="text-sm inline-flex items-center gap-1 text-gold hover:underline">View past event</a>';
      spouse.querySelector('h3').textContent = '2027 RRFF National Spouse Conference';
      spouse.querySelector('.text-xs.font-semibold').textContent = 'Upcoming Event';
      spouse.querySelector('p.text-xs').textContent = 'November 5–7, 2027';
      var spouseDescription = spouse.querySelector('p.text-sm');
      spouseDescription.textContent = 'Firefighters and their partners spend a weekend in Round Rock practicing communication skills during hands-on training and talking about life at home between shifts.';
      var actions = spouse.querySelector('.flex.flex-wrap');
      actions.className = 'rrff-conference-actions';
      actions.innerHTML = '<button type="button" disabled>Registration opens April 1</button><a href="https://spouseconference.roundrockfirefoundation.org/" target="_blank" rel="noopener noreferrer">Conference details<span aria-hidden="true"> →</span></a>';
    }
    var label = blazing.querySelector('.text-xs.font-semibold');
    if (label) label.textContent = 'Past Event';
    var past = document.createElement('section');
    past.setAttribute('aria-labelledby', 'home-past-events-heading');
    past.style.marginTop = '48px';
    var heading = document.createElement('h3');
    heading.id = 'home-past-events-heading';
    heading.textContent = 'Past Events';
    heading.style.cssText = 'font-size:28px;font-weight:300;color:hsl(220,15%,15%);margin:0 0 24px;';
    var pastList = document.createElement('div');
    pastList.className = 'space-y-6';
    if (spousePast) pastList.appendChild(spousePast);
    pastList.appendChild(wrapper);
    if (foundation) pastList.appendChild(foundation.parentElement);
    past.appendChild(heading);
    past.appendChild(pastList);
    list.parentElement.appendChild(past);
  }
  function init() {
    patch();
    window.addEventListener('hashchange', function () { setTimeout(patch, 250); });
    var observer = new MutationObserver(patch);
    observer.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
