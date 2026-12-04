/* Use the supplied Foundation emblem in the homepage hero only. */
(function () {
  function updateHero() {
    const hero = document.querySelector('main > section.min-h-screen');
    if (!hero || hero.querySelector('[data-rrff-hero-emblem]')) return;
    const numeral = Array.from(hero.querySelectorAll('span')).find(el => el.classList.contains('text-[18rem]'));
    if (!numeral) return;
    const column = numeral.closest('.hidden.lg\\:flex');
    if (column) column.classList.add('rrff-hero-emblem-column');
    const image = document.createElement('img');
    image.src = '/images/rrff-emblem-20261204.jpg';
    image.alt = 'Round Rock Fire Foundation Maltese cross and flame emblem';
    image.width = 1536;
    image.height = 1536;
    image.setAttribute('data-rrff-hero-emblem', '');
    image.style.cssText = 'width:min(100%,420px);height:auto;display:block;border-radius:12px';
    numeral.replaceWith(image);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', updateHero);
  else updateHero();
  new MutationObserver(updateHero).observe(document.documentElement, {childList:true, subtree:true});
})();
