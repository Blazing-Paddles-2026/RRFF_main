/* Main React-app nav rewrite
   ==========================
   The compiled React bundle renders a flat nav (Home · 1884 Fund · Events ·
   History · Press Room · Get Involved · Donate).

   This shim rewrites it in place to:
     Home · [Who We Are ▾] · [Our Programs ▾] · Events · Press Room ·
     Get Involved · Donate

   It runs on first paint and on every SPA mutation (the React tree can
   re-render). Idempotent via a data attribute marker. */
(function () {
  const DONATE_HREF = 'https://ctxcf.fcsuite.com/erp/donate/create/fund?funit_id=1111';

  const NAV = [
    { type: 'link',  label: 'Home', href: '#/' },
    { type: 'group', label: 'Who We Are', items: [
        { label: 'About Us',              href: '/about/' },
        { label: 'Board Members',         href: '/board/' },
        { label: 'Letter From the Chief', href: '/chief-letter/' },
        { label: 'History of the RRFD',   href: '#/history' },
        { label: 'Contact Us',            href: '/contact/' },
    ] },
    { type: 'group', label: 'Our Programs', items: [
        { label: 'The 1884 Fund', href: '#/the-1884-fund' },
    ] },
    { type: 'group', label: 'Our Events', items: [
        { label: 'All Events', href: '/events/' },
        { label: 'National Spouse Conference · November 5–7, 2027', href: 'https://spouseconference.roundrockfirefoundation.org/', note: 'Registration opens April 1' },
        { label: 'Past Events', heading: true },
        { label: 'National Spouse Conference · November 6–8, 2026', href: '/events/#spouse-conference-2026' },
        { label: 'Blazing Paddles Pickleball Tournament', href: 'https://pickleball.roundrockfirefoundation.org/' },
        { label: 'Foundation Night at Dell Diamond', href: '/foundation-night/' },
    ] },
    { type: 'link',  label: 'Press Room',  href: '#/press-room' },
    { type: 'link',  label: 'Get Involved',href: '#/get-involved' },
    { type: 'link',  label: "Chap's Corner", href: 'https://chap.roundrockfirefoundation.org/firechaplain' },
  ];

  function registrationNote(item, mobile) {
    return item.note ? `<p class="rrff-registration-note" style="margin:0;padding:0 12px ${mobile ? '8px' : '10px'};font-size:12px;line-height:1.45;color:#c9c3b5;">${item.note}</p>` : '';
  }

  function makeDesktopGroup(label, items) {
    const wrap = document.createElement('div');
    wrap.className = 'rrff-main-dd';
    wrap.innerHTML = `
      <button type="button" class="text-sm transition-colors text-white/80 hover:text-gold rrff-main-dd-btn" aria-haspopup="true" aria-expanded="false">${label}</button>
      <div class="rrff-main-dd-menu" role="menu">
        ${items.map(i => i.heading ? `<div role="presentation" style="display:block;margin:8px 0 4px;padding:10px 14px 4px;border-top:1px solid rgba(255,255,255,.12);font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9D8346;">${i.label}</div>` : `<a href="${i.href}" role="menuitem"${/^https?:/.test(i.href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${i.label}</a>${registrationNote(i)}`).join('')}
      </div>
    `;
    const btn = wrap.querySelector('button');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = wrap.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      // Close other dropdowns
      document.querySelectorAll('.rrff-main-dd.is-open').forEach(d => {
        if (d !== wrap) { d.classList.remove('is-open'); d.querySelector('button')?.setAttribute('aria-expanded','false'); }
      });
    });
    return wrap;
  }

  function makeDesktopLink(label, href) {
    const a = document.createElement('a');
    a.className = 'text-sm transition-colors text-white/80 hover:text-gold';
    a.href = href;
    a.textContent = label;
    return a;
  }

  function makeDonate() {
    const a = document.createElement('a');
    a.href = DONATE_HREF;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'bg-gold text-[hsl(220,15%,8%)] px-5 py-2 rounded-full text-sm font-semibold hover:bg-[hsl(43,75%,65%)] transition-colors';
    a.textContent = 'Donate';
    return a;
  }

  function addBrandIcon() {
    // Add the RRFF Maltese-cross icon to the left of the brand text in the
    // React app's header. Idempotent via a data attribute.
    const brand = document.querySelector('nav a[href="#/"], nav a[href="/"]');
    if (!brand || brand.dataset.rrffIconAdded === '1') return;
    // The brand is a column flex; we want to convert it into a row layout
    // with an icon on the left. Insert an <img> as the first child.
    const img = document.createElement('img');
    img.src = '/images/rrff-header-emblem-transparent.png';
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    img.style.cssText = 'width:40px;height:40px;object-fit:contain;flex-shrink:0;';
    brand.style.display = 'flex';
    brand.style.alignItems = 'center';
    brand.style.gap = '12px';
    brand.style.flexDirection = 'row';
    brand.insertBefore(img, brand.firstChild);
    brand.dataset.rrffIconAdded = '1';
  }

  function rewriteDesktop() {
    const desktop = document.querySelector('nav .hidden.lg\\:flex.items-center.gap-6');
    if (!desktop || desktop.dataset.rrffNavRewritten === '1') return;
    desktop.classList.add('rrff-main-links');
    desktop.closest('nav').dataset.rrffHorizontal = '1';
    desktop.dataset.rrffNavRewritten = '1';
    desktop.innerHTML = '';
    NAV.forEach(item => {
      if (item.type === 'link') desktop.appendChild(makeDesktopLink(item.label, item.href));
      else desktop.appendChild(makeDesktopGroup(item.label, item.items));
    });
    desktop.appendChild(makeDonate());
  }

  function rewriteMobile() {
    // Find the mobile menu container: a div with class "px-4 py-4 space-y-3"
    const mobile = document.querySelector('nav .px-4.py-4.space-y-3');
    if (!mobile || mobile.dataset.rrffNavRewritten === '1') return;
    mobile.dataset.rrffNavRewritten = '1';
    const html = [];
    NAV.forEach(item => {
      if (item.type === 'link') {
        html.push(`<a href="${item.href}" class="block py-2 transition-colors text-white/80 hover:text-gold">${item.label}</a>`);
      } else {
        html.push(`<div class="pt-2 pb-1 text-[11px] tracking-[0.2em] uppercase text-gold font-semibold">${item.label}</div>`);
        item.items.forEach(sub => {
          if (sub.heading) {
            html.push(`<div style="display:block;margin:8px 0 4px;padding:10px 14px 4px;border-top:1px solid rgba(255,255,255,.12);font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9D8346;">${sub.label}</div>`);
            return;
          }
          html.push(`<a href="${sub.href}" class="block pl-3 py-1.5 text-sm transition-colors text-white/70 hover:text-gold"${/^https?:/.test(sub.href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${sub.label}</a>${registrationNote(sub, true)}`);
        });
      }
    });
    html.push(`<a href="${DONATE_HREF}" target="_blank" rel="noopener noreferrer" class="block bg-gold text-[hsl(220,15%,8%)] px-5 py-3 rounded-full text-sm font-semibold text-center mt-2">Donate</a>`);
    mobile.innerHTML = html.join('');
  }

  function addMobileDonate() {
    // On narrow screens the entire desktop nav (including the Donate pill)
    // is hidden by 'hidden lg:flex'. Inject a separate Donate button that
    // stays visible next to the hamburger so the primary CTA is never
    // hidden behind a menu tap.
    //
    // The nav row uses 'justify-between' across 3 children, so a 4th item
    // gets spread out and ends up centered. To keep Donate next to the
    // hamburger we wrap them together in one right-aligned container.
    const navRow = document.querySelector('nav .flex.items-center.justify-between');
    if (!navRow || navRow.dataset.rrffMobileDonate === '1') return;
    const burger = navRow.querySelector('button.lg\\:hidden, button[class*="lg:hidden"]');
    if (!burger) return;

    const mobileDonate = document.createElement('a');
    mobileDonate.href = DONATE_HREF;
    mobileDonate.target = '_blank';
    mobileDonate.rel = 'noopener noreferrer';
    mobileDonate.textContent = 'Donate';
    mobileDonate.className = 'bg-gold text-[hsl(220,15%,8%)] px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-[hsl(43,75%,65%)] transition-colors';

    // Build a wrapper that holds Donate + hamburger together, replacing
    // the hamburger's current spot in the row.
    const rightCluster = document.createElement('div');
    rightCluster.className = 'flex items-center gap-3 lg:hidden';
    burger.parentNode.insertBefore(rightCluster, burger);
    rightCluster.appendChild(mobileDonate);
    rightCluster.appendChild(burger);

    navRow.dataset.rrffMobileDonate = '1';
  }

  function run() {
    addBrandIcon();
    rewriteDesktop();
    rewriteMobile();
    addMobileDonate();
  }

  // Close dropdowns on outside click
  document.addEventListener('click', () => {
    document.querySelectorAll('.rrff-main-dd.is-open').forEach(d => {
      d.classList.remove('is-open');
      d.querySelector('button')?.setAttribute('aria-expanded','false');
    });
  });

  // Initial + react to SPA mutations
  function init() {
    run();
    const obs = new MutationObserver(() => {
      clearTimeout(window.__rrffMainNavScan);
      window.__rrffMainNavScan = setTimeout(run, 100);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
