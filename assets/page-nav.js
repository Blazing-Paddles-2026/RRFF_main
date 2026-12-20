/* Shared page nav — used by standalone pages (About, Board, Chief Letter,
   Contact, Volunteer, Sponsor, Legacy Circle). Builds the nav HTML so
   we only need to update it in one place. */
(function () {
  const NAV_GROUPS = {
    home: { label: 'Home', href: '/' },
    whoWeAre: {
      label: 'Who We Are',
      items: [
        { label: 'About Us',              href: '/about/' },
        { label: 'Board Members',         href: '/board/' },
        { label: 'Letter From the Chief', href: '/chief-letter/' },
        { label: 'History of the RRFD',   href: '/#/history' },
        { label: 'Contact Us',            href: '/contact/' },
      ],
    },
    programs: {
      label: 'Our Programs',
      items: [
        { label: 'The 1884 Fund',  href: '/#/the-1884-fund' },
      ],
    },
    events: {
      label: 'Our Events',
      items: [
        { label: 'All Events', href: '/events/' },
        { label: 'National Spouse Conference · November 5–7, 2027', href: 'https://spouseconference.roundrockfirefoundation.org/', note: 'Registration opens April 1' },
        { label: 'Past Events', heading: true },
        { label: 'National Spouse Conference · November 6–8, 2026', href: '/events/#spouse-conference-2026' },
        { label: 'Blazing Paddles Pickleball Tournament', href: 'https://pickleball.roundrockfirefoundation.org/' },
        { label: 'Foundation Night at Dell Diamond', href: '/foundation-night/' },
      ],
    },
    pressRoom:  { label: 'Press Room',  href: '/#/press-room' },
    getInvolved:{ label: 'Get Involved',href: '/#/get-involved' },
  };
  const DONATE_HREF = 'https://ctxcf.fcsuite.com/erp/donate/create/fund?funit_id=1111';

  function registrationNote(item, mobile) {
    return item.note ? `<p class="rrff-registration-note" style="margin:0;padding:0 ${mobile ? '16px' : '12px'} 10px;font-size:12px;line-height:1.45;color:#c9c3b5;">${item.note}</p>` : '';
  }

  function buildDesktop() {
    return `
      <a href="${NAV_GROUPS.home.href}">${NAV_GROUPS.home.label}</a>
      <div class="rrff-dropdown">
        <button type="button" aria-haspopup="true" aria-expanded="false">${NAV_GROUPS.whoWeAre.label}</button>
        <div class="rrff-dropdown-menu" role="menu">
          ${NAV_GROUPS.whoWeAre.items.map(i => `<a href="${i.href}" role="menuitem">${i.label}</a>`).join('')}
        </div>
      </div>
      <div class="rrff-dropdown">
        <button type="button" aria-haspopup="true" aria-expanded="false">${NAV_GROUPS.programs.label}</button>
        <div class="rrff-dropdown-menu" role="menu">
          ${NAV_GROUPS.programs.items.map(i => `<a href="${i.href}" role="menuitem">${i.label}</a>`).join('')}
        </div>
      </div>
      <div class="rrff-dropdown">
        <button type="button" aria-haspopup="true" aria-expanded="false">${NAV_GROUPS.events.label}</button>
        <div class="rrff-dropdown-menu" role="menu">
          ${NAV_GROUPS.events.items.map(i => i.heading ? `<div role="presentation" style="display:block;margin:8px 0 4px;padding:10px 14px 4px;border-top:1px solid rgba(255,255,255,.12);font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#9D8346;">${i.label}</div>` : `<a href="${i.href}" role="menuitem"${/^https?:/.test(i.href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${i.label}</a>${registrationNote(i)}`).join('')}
        </div>
      </div>
      <a href="${NAV_GROUPS.pressRoom.href}">${NAV_GROUPS.pressRoom.label}</a>
      <a href="${NAV_GROUPS.getInvolved.href}">${NAV_GROUPS.getInvolved.label}</a>
      <a class="rrff-donate" href="${DONATE_HREF}" target="_blank" rel="noopener noreferrer">Donate</a>
    `;
  }

  function buildMobile() {
    return `
      <a href="${NAV_GROUPS.home.href}">${NAV_GROUPS.home.label}</a>
      <div class="group-label">${NAV_GROUPS.whoWeAre.label}</div>
      ${NAV_GROUPS.whoWeAre.items.map(i => `<a class="sub" href="${i.href}">${i.label}</a>`).join('')}
      <div class="group-label">${NAV_GROUPS.programs.label}</div>
      ${NAV_GROUPS.programs.items.map(i => `<a class="sub" href="${i.href}">${i.label}</a>`).join('')}
      <div class="group-label">${NAV_GROUPS.events.label}</div>
      ${NAV_GROUPS.events.items.map(i => i.heading ? `<div class="group-label" style="margin-top:8px;border-top:1px solid rgba(255,255,255,.12);padding-top:10px;">${i.label}</div>` : `<a class="sub" href="${i.href}"${/^https?:/.test(i.href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${i.label}</a>${registrationNote(i, true)}`).join('')}
      <a href="${NAV_GROUPS.pressRoom.href}">${NAV_GROUPS.pressRoom.label}</a>
      <a href="${NAV_GROUPS.getInvolved.href}">${NAV_GROUPS.getInvolved.label}</a>
      <a class="rrff-donate" href="${DONATE_HREF}" target="_blank" rel="noopener noreferrer">Donate</a>
    `;
  }

  function mount() {
    const desktop = document.querySelector('.rrff-nav-links');
    const mobile  = document.querySelector('.rrff-mobile-menu');
    if (desktop) desktop.innerHTML = buildDesktop();
    if (mobile)  mobile.innerHTML  = buildMobile();

    // Inject a mobile-visible Donate pill next to the hamburger, wrapped
    // together in a right-aligned cluster so they sit as a unit (the nav
    // row uses space-between, otherwise Donate would end up centered).
    const burger = document.querySelector('.rrff-menu-btn');
    if (burger && !document.querySelector('.rrff-donate-mobile')) {
      const m = document.createElement('a');
      m.href = DONATE_HREF;
      m.target = '_blank';
      m.rel = 'noopener noreferrer';
      m.textContent = 'Donate';
      m.className = 'rrff-donate-mobile';

      const cluster = document.createElement('div');
      cluster.className = 'rrff-mobile-right';
      burger.parentNode.insertBefore(cluster, burger);
      cluster.appendChild(m);
      cluster.appendChild(burger);
    }
    // Tap-to-toggle for touch devices on dropdowns
    document.querySelectorAll('.rrff-dropdown > button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const dd = btn.parentElement;
        const isOpen = dd.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        document.querySelectorAll('.rrff-dropdown.is-open').forEach(other => {
          if (other !== dd) {
            other.classList.remove('is-open');
            other.querySelector('button')?.setAttribute('aria-expanded', 'false');
          }
        });
        e.stopPropagation();
      });
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.rrff-dropdown.is-open').forEach(d => {
        d.classList.remove('is-open');
        const b = d.querySelector('button'); if (b) b.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
