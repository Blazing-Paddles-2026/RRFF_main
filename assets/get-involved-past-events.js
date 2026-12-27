/** Order Get Involved help cards and move completed events below upcoming events. */
(function () {
  'use strict';
  function reorderHelpCards() {
    if (!/^#\/get-involved\/?$/.test(window.location.hash)) return;
    var volunteerLink = document.querySelector('main a[href="/volunteer"]');
    var volunteer = volunteerLink && volunteerLink.closest('.reveal-on-scroll');
    var grid = volunteer && volunteer.parentElement;
    if (!grid) return;
    var sponsor = null;
    for (var i = 0; i < grid.children.length; i++) {
      var title = grid.children[i].querySelector('h3');
      if (title && title.textContent.trim() === 'Sponsor an Event') sponsor = grid.children[i];
    }
    if (!sponsor) return;
    if (grid.firstElementChild !== volunteer) grid.insertBefore(volunteer, grid.firstElementChild);
    if (grid.lastElementChild !== sponsor) grid.appendChild(sponsor);
    for (var j = 0; j < grid.children.length; j++) {
      grid.children[j].style.transitionDelay = (j * 100) + 'ms';
    }
  }
  function patch() {
    reorderHelpCards();
    var headings = document.querySelectorAll('h2');
    var heading = null;
    for (var i = 0; i < headings.length; i++) {
      if ((headings[i].textContent || '').trim() === 'Ways to Participate') { heading = headings[i]; break; }
    }
    if (!heading || !heading.parentElement || !heading.parentElement.parentElement) return;
    var reveal = heading.parentElement.parentElement;
    var list = reveal.nextElementSibling, section = reveal.parentElement;
    if (!list || !section || section.getAttribute('data-rrff-past-v2') === 'true') return;
    var blazing = null, foundation = null, spouse = null;
    for (var c = 0; c < list.children.length; c++) {
      var title = list.children[c].querySelector('h4');
      if (!title) continue;
      if (title.textContent === 'Blazing Paddles Pickleball Tournament') blazing = list.children[c];
      if (title.textContent === 'Fire Foundation Night at Dell Diamond') foundation = list.children[c];
      if (title.textContent === 'National Spouse Conference') spouse = list.children[c];
    }
    if (!blazing) return;
    section.setAttribute('data-rrff-past-v2', 'true');
    var header = document.createElement('div');
    header.style.cssText = 'text-align:center;margin-top:64px;margin-bottom:32px;';
    header.innerHTML = '<h2 style="font-size:clamp(28px,3.4vw,36px);font-weight:300;color:#fff;margin:0;">Past Events</h2>';
    var pastList = document.createElement('div');
    pastList.style.cssText = 'display:flex;flex-direction:column;gap:16px;max-width:48rem;margin:0 auto;';
    var spousePast = null;
    if (spouse) {
      spousePast = spouse.cloneNode(true);
      spousePast.querySelector('h4').textContent = '2026 National Spouse Conference';
      spousePast.querySelector('.text-gold.text-xs').textContent = 'November 6–8, 2026';
      spousePast.querySelector('p').textContent = 'Held November 6–8, 2026, bringing firefighter couples together for hands-on training, connection, and resilience.';
      var pastLink = spousePast.querySelector('a');
      pastLink.href = '/events/#spouse-conference-2026';
      pastLink.removeAttribute('target');
      pastLink.textContent = 'View past event';
      spouse.querySelector('h4').textContent = '2027 National Spouse Conference';
      spouse.querySelector('.text-gold.text-xs').textContent = 'November 5–7, 2027';
      var spouseDescription = spouse.querySelector('p');
      spouseDescription.textContent = 'A hands-on weekend for firefighter couples in Round Rock, Texas.';
      var actions = document.createElement('div');
      actions.className = 'rrff-conference-actions is-stacked';
      actions.innerHTML = '<button type="button" disabled>Registration opens April 1</button><a href="https://spouseconference.roundrockfirefoundation.org/" target="_blank" rel="noopener noreferrer">Conference details<span aria-hidden="true"> →</span></a>';
      spouse.querySelector('a').replaceWith(actions);
    }
    var finalPour = document.createElement('div');
    finalPour.innerHTML = '<div class="bg-[hsl(0,0%,10%)] border border-white/[0.06] rounded-xl p-6 flex flex-col md:flex-row md:items-center gap-4"><div class="flex-1"><span class="text-gold text-xs font-semibold uppercase tracking-wider">March 12, 2027</span><h4 class="text-white text-lg font-semibold">The Final Pour, presented by First State Bank</h4><p class="text-white/40 text-sm">A blind tasting of 16 bourbons at The Rabb House in Round Rock.</p></div><a href="/events/#the-final-pour" class="text-gold text-sm font-medium">Event details</a></div>';
    list.prepend(finalPour);
    var completed = [spousePast, blazing, foundation];
    for (var j = 0; j < completed.length; j++) {
      var wrapper = completed[j];
      if (!wrapper) continue;
      var card = wrapper.firstElementChild || wrapper;
      if (wrapper === blazing) {
        var spans = card.querySelectorAll('span');
        for (var s = 0; s < spans.length; s++) {
          if (/October\s+18,\s*2026/.test(spans[s].textContent || '')) spans[s].textContent = 'October 10, 2026';
        }
        var description = card.querySelector('p');
        if (description) description.textContent = 'Held at Tejas Pickleball Club in Georgetown, TX, to support Round Rock Fire Foundation programs.';
        var links = card.querySelectorAll('a');
        for (var a = 0; a < links.length; a++) {
          var href = links[a].getAttribute('href') || '';
          if (href.indexOf('fluidpb') !== -1) links[a].remove();
          else if (href.indexOf('pickleball.roundrockfirefoundation.org') !== -1) links[a].textContent = 'View event page';
        }
      }
      var badge = document.createElement('span');
      badge.textContent = 'Past Event';
      badge.style.cssText = 'display:block;margin:8px 0;font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:hsl(43,75%,55%);';
      var titleNode = card.querySelector('h4');
      if (titleNode) titleNode.parentElement.insertBefore(badge, titleNode);
      pastList.appendChild(wrapper);
    }
    section.appendChild(header);
    section.appendChild(pastList);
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
