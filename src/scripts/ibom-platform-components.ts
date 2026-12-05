import { exampleInvoiceRows } from '../lib/ibomPlatform';

document.querySelectorAll<HTMLElement>('[data-platform-components]').forEach((root) => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-platform-tab]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-platform-panel]')];
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-platform-node]')];
  const pulse = root.querySelector<HTMLElement>('[data-platform-pulse]');
  const shell = root.querySelector<HTMLElement>('[data-platform-panel-shell]');
  const playButton = root.querySelector<HTMLButtonElement>('[data-platform-play]');
  const playLabel = root.querySelector<HTMLElement>('[data-platform-play-label]');
  const playIcon = root.querySelector<SVGElement>('[data-platform-play-icon]');
  const pauseIcon = root.querySelector<SVGElement>('[data-platform-pause-icon]');
  const mode = root.querySelector<HTMLElement>('[data-platform-mode]');
  if (!tabs.length || tabs.length !== panels.length || !playButton || !playLabel || !mode || !shell) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cycleDuration = 3200;
  let activeIndex = 0;
  let pinned = reducedMotion.matches;
  let hoveredCard: number | undefined;
  let panelHovered = false;
  let inView = !('IntersectionObserver' in window);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let remaining = cycleDuration;
  let startedAt = 0;

  const stopTimer = (reset = false) => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
      remaining = Math.max(0, remaining - (performance.now() - startedAt));
    }
    if (reset) remaining = cycleDuration;
  };

  const positionPulse = () => {
    if (!pulse || !pulse.getBoundingClientRect().width) return;
    const origin = pulse.getBoundingClientRect().left;
    const centres = tabs.map((tab) => {
      const bounds = tab.getBoundingClientRect();
      return bounds.left + bounds.width / 2 - origin;
    });
    pulse.style.setProperty('--pulse-start', `${centres[0]}px`);
    pulse.style.setProperty('--pulse-length', `${centres.at(-1)! - centres[0]}px`);
    pulse.style.setProperty('--pulse-offset', `${centres[activeIndex] - centres[0]}px`);
  };

  const syncPlayback = () => {
    const hovering = hoveredCard !== undefined || panelHovered;
    const canPlay = !pinned && !hovering && inView && !document.hidden;
    if (!canPlay) stopTimer();
    else if (timer === undefined) {
      startedAt = performance.now();
      timer = setTimeout(() => {
        timer = undefined;
        remaining = cycleDuration;
        select((activeIndex + 1) % tabs.length);
      }, remaining);
    }
    root.dataset.platformPinned = String(pinned);
    root.dataset.platformPlaying = String(canPlay);
    playLabel.textContent = pinned ? 'Play' : 'Pause';
    playButton.setAttribute('aria-label', pinned ? 'Play automatic component changes' : 'Pause automatic component changes');
    playIcon?.toggleAttribute('hidden', !pinned);
    pauseIcon?.toggleAttribute('hidden', pinned);
    mode.textContent = pinned ? 'Selection pinned' : hovering ? 'Hover preview' : canPlay ? 'Playing' : 'Autoplay ready';
  };

  const select = (index: number) => {
    if (activeIndex !== index) stopTimer(true);
    activeIndex = index;
    root.dataset.platformActive = String(index);
    tabs.forEach((tab, current) => {
      const selected = current === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[current].setAttribute('aria-hidden', String(!selected));
      panels[current].inert = !selected;
      panels[current].tabIndex = selected ? 0 : -1;
      nodes[current]?.setAttribute('data-filled', String(current <= index));
    });
    positionPulse();
    syncPlayback();
  };

  const pin = (index = activeIndex) => {
    pinned = true;
    select(index);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      hoveredCard = index;
      if (!pinned) select(index);
      else syncPlayback();
    });
    tab.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      if (hoveredCard === index) hoveredCard = undefined;
      syncPlayback();
    });
    tab.addEventListener('click', () => pin(index));
    tab.addEventListener('focus', () => pin(index));
    tab.addEventListener('keydown', (event) => {
      let next: number;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      tabs[next].focus({ preventScroll: true });
    });
  });

  shell.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    panelHovered = true;
    syncPlayback();
  });
  shell.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    panelHovered = false;
    syncPlayback();
  });
  shell.addEventListener('focusin', (event) => {
    if (event.target instanceof Element && event.target.closest('[data-platform-panel]')) pin();
  });
  playButton.addEventListener('click', () => {
    pinned = !pinned;
    stopTimer(true);
    syncPlayback();
  });

  const people = [...root.querySelectorAll<HTMLButtonElement>('[data-platform-person]')];
  const table = root.querySelector<HTMLTableElement>('[data-platform-invoice-table]');
  const rows = root.querySelector<HTMLTableSectionElement>('[data-platform-invoice-rows]');
  const format = new Intl.NumberFormat('en-GB');
  people.forEach((button) => button.addEventListener('click', () => {
    const person = button.dataset.platformPerson;
    if ((person !== 'Paul Smith' && person !== 'David Jones') || !table || !rows) return;
    pin();
    people.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    const fragment = document.createDocumentFragment();
    exampleInvoiceRows[person].forEach((invoice) => {
      const row = document.createElement('tr');
      const supplier = document.createElement('td');
      const amount = document.createElement('td');
      supplier.textContent = invoice.supplier;
      amount.textContent = format.format(invoice.amount);
      row.append(supplier, amount);
      fragment.append(row);
    });
    rows.replaceChildren(fragment);
    table.setAttribute('aria-label', `Open supplier invoices for ${person}`);
  }));

  if (typeof ResizeObserver === 'function') new ResizeObserver(positionPulse).observe(root);
  else window.addEventListener('resize', positionPulse, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.01 }).observe(root);
  }
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) pinned = true;
    syncPlayback();
  });
  document.fonts.ready.then(positionPulse);
  playButton.hidden = false;
  select(0);
});
