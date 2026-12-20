/* Shared disclosure behavior. The homepage can replace its header on navigation. */
(function () {
  'use strict';
  const groups = '.rrff-dropdown, .rrff-main-dd';
  const triggers = '.rrff-dropdown > button, .rrff-main-dd > button';
  const hover = window.matchMedia('(hover: hover) and (min-width: 768px)');
  let active = null;
  let openedByHover = false;

  function close() {
    if (!active) return;
    active.classList.remove('is-open');
    active.querySelector('button').setAttribute('aria-expanded', 'false');
    active = null;
    openedByHover = false;
  }

  function show(group, byHover) {
    if (active !== group) close();
    active = group;
    openedByHover = byHover;
    group.classList.add('is-open');
    group.querySelector('button').setAttribute('aria-expanded', 'true');
  }

  document.addEventListener('click', function (event) {
    const trigger = event.target.closest(triggers);
    if (!trigger) {
      close();
      return;
    }
    const group = trigger.parentElement;
    if (group === active && !openedByHover) close();
    else show(group, false);
  });
  document.addEventListener('pointerover', function (event) {
    if (!hover.matches || event.pointerType !== 'mouse') return;
    const group = event.target.closest(groups);
    if (group && group !== active) show(group, true);
  });
  document.addEventListener('pointerout', function (event) {
    if (active && openedByHover && !active.contains(event.relatedTarget)) close();
  });
  document.addEventListener('focusin', function (event) {
    if (active && !active.contains(event.target)) close();
  });
  document.addEventListener('keydown', function (event) {
    const trigger = event.target.closest(triggers);
    if (trigger && event.key === 'ArrowDown') {
      event.preventDefault();
      show(trigger.parentElement, false);
      trigger.parentElement.querySelector('a')?.focus();
    } else if (active && event.key === 'Escape') {
      const button = active.querySelector('button');
      close();
      button.focus();
    }
  });
  window.addEventListener('hashchange', close);
  hover.addEventListener('change', close);
})();
