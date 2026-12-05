const reasons = document.querySelector<HTMLElement>('[data-bootcamp-reasons]');

if (reasons) {
  const tabs = [...reasons.querySelectorAll<HTMLButtonElement>('[data-bootcamp-reason-tab]')];
  const panels = [...reasons.querySelectorAll<HTMLElement>('[data-bootcamp-reason-panel]')];
  const tablist = reasons.querySelector<HTMLElement>('[data-bootcamp-reason-tabs]');
  const controls = reasons.querySelector<HTMLElement>('[data-bootcamp-reason-controls]');
  const previous = reasons.querySelector<HTMLButtonElement>('[data-bootcamp-reason-previous]');
  const next = reasons.querySelector<HTMLButtonElement>('[data-bootcamp-reason-next]');
  const count = reasons.querySelector<HTMLElement>('[data-bootcamp-reason-count]');
  const status = reasons.querySelector<HTMLElement>('[data-bootcamp-reason-status]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wideLayout = window.matchMedia('(min-width: 1024px)');
  let activeIndex = 0;
  let animation: Animation | undefined;

  if (tablist && controls && previous && next && count && status && tabs.length === panels.length && tabs.length) {
    const select = (index: number, animate = true) => {
      animation?.cancel();
      activeIndex = index;
      tabs.forEach((tab, current) => {
        tab.setAttribute('aria-selected', String(current === index));
        tab.tabIndex = current === index ? 0 : -1;
        panels[current].hidden = current !== index;
      });
      previous.disabled = index === 0;
      next.disabled = index === tabs.length - 1;
      count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(tabs.length).padStart(2, '0')}`;
      if (animate) status.textContent = `Reason ${index + 1} of ${tabs.length}: ${tabs[index].getAttribute('aria-label')}`;
      reasons.style.setProperty('--reason-progress', String((index + 1) / tabs.length));

      if (!wideLayout.matches) {
        const tabBounds = tabs[index].getBoundingClientRect();
        const listBounds = tablist.getBoundingClientRect();
        if (tabBounds.left < listBounds.left || tabBounds.right > listBounds.right) {
          tablist.scrollBy({ left: tabBounds.left - listBounds.left, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
        }
      }

      if (animate && !reducedMotion.matches && typeof panels[index].animate === 'function') {
        animation = panels[index].animate(
          [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
      }
    };

    tabs.forEach((tab, index) => tab.addEventListener('click', () => {
      if (index !== activeIndex) select(index);
    }));
    previous.addEventListener('click', () => select(Math.max(0, activeIndex - 1)));
    next.addEventListener('click', () => select(Math.min(tabs.length - 1, activeIndex + 1)));

    tablist.addEventListener('keydown', (event) => {
      const forward = wideLayout.matches ? 'ArrowDown' : 'ArrowRight';
      const backward = wideLayout.matches ? 'ArrowUp' : 'ArrowLeft';
      let index: number;
      if (event.key === forward) index = (activeIndex + 1) % tabs.length;
      else if (event.key === backward) index = (activeIndex - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = tabs.length - 1;
      else return;
      event.preventDefault();
      tabs[index].focus({ preventScroll: true });
      select(index);
    });

    const panelRegion = reasons.querySelector<HTMLElement>('.bootcamp-reasons__panels');
    let touchStart: { x: number; y: number } | undefined;
    panelRegion?.addEventListener('touchstart', (event) => {
      touchStart = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : undefined;
    }, { passive: true });
    panelRegion?.addEventListener('touchend', (event) => {
      if (!touchStart || !event.changedTouches.length) return;
      const dx = event.changedTouches[0].clientX - touchStart.x;
      const dy = event.changedTouches[0].clientY - touchStart.y;
      touchStart = undefined;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      const index = Math.max(0, Math.min(tabs.length - 1, activeIndex + (dx < 0 ? 1 : -1)));
      if (index !== activeIndex) select(index);
    }, { passive: true });
    panelRegion?.addEventListener('touchcancel', () => { touchStart = undefined; });

    const syncOrientation = () => tablist.setAttribute('aria-orientation', wideLayout.matches ? 'vertical' : 'horizontal');
    wideLayout.addEventListener('change', syncOrientation);
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) animation?.cancel();
    });
    reasons.classList.add('is-enhanced');
    tablist.hidden = false;
    controls.hidden = false;
    select(0, false);
    syncOrientation();
  }
}
