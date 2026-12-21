/* The CRACKYL quotation is the homepage's Our Story section. */
(function () {
  'use strict';

  var ARTICLE_URL =
    'https://www.crackyl.com/standing-with-fire-families-the-story-of-the-round-rock-fire-foundation/';

  function buildStrip() {
    var section = document.createElement('section');
    section.setAttribute('data-rrff-featured-in', '1');
    section.id = 'mission';
    section.setAttribute('aria-labelledby', 'rrff-story-title');
    section.className = 'bg-[hsl(0,0%,4%)] border-t border-b border-white/5 py-14 lg:py-16';
    section.innerHTML = [
      '<div class="max-w-5xl mx-auto px-6">',
        '<h2 id="rrff-story-title" class="text-center mb-7 text-gold text-xs font-semibold tracking-[0.25em] uppercase">Our Story</h2>',
        '<figure class="text-center">',
          '<blockquote class="font-serif text-2xl md:text-3xl leading-snug text-white/90 max-w-3xl mx-auto">',
            '\u201CThe Round Rock Fire Foundation exists because one family experienced the strength of a community and chose to carry that gift forward.\u201D',
          '</blockquote>',
          '<figcaption class="mt-6 flex flex-col items-center gap-3">',
            '<span class="text-white text-lg font-semibold tracking-[0.18em]">CRACKYL <span class="text-white/50 text-sm tracking-[0.2em]">MAGAZINE</span></span>',
            '<a href="' + ARTICLE_URL + '" target="_blank" rel="noopener noreferrer" ',
               'class="text-gold text-sm inline-flex items-center gap-1.5 hover:underline font-medium">',
              'Read the full story',
              '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" ',
                   'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ',
                   'class="w-4 h-4" aria-hidden="true"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path>',
                   '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>',
            '</a>',
          '</figcaption>',
        '</figure>',
      '</div>'
    ].join('');
    return section;
  }

  function inject() {
    var main = document.querySelector('main');
    if (!main) return;
    var hero = main.querySelector(':scope > section.min-h-screen');
    if (!hero) return; // not the homepage
    if (document.querySelector('[data-rrff-featured-in]')) return; // already added
    var programs = main.querySelector(':scope > section#fund');
    main.insertBefore(buildStrip(), (programs || hero).nextSibling);
  }

  function init() {
    inject();
    var obs = new MutationObserver(function () { inject(); });
    obs.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('hashchange', function () {
      setTimeout(inject, 300);
      setTimeout(inject, 800);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
