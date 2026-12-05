const page = document.querySelector<HTMLElement>('[data-bootcamp-page]');

if (page) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const elements = [...page.querySelectorAll<HTMLElement>('[data-bootcamp-reveal]')];
  const animations = new Set<Animation>();
  let revealObserver: IntersectionObserver | undefined;

  if (!reducedMotion.matches && 'IntersectionObserver' in window) {
    page.classList.add('is-motion-enabled');
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) return;
        const element = entry.target;
        observer.unobserve(element);
        element.classList.add('is-revealed');
        if (reducedMotion.matches || element.dataset.bootcampReveal === 'line' || typeof element.animate !== 'function') return;

        const animation = element.animate(
          [
            { opacity: 0, transform: 'translateY(22px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          {
            duration: 700,
            delay: Math.min(200, Math.max(0, Number(element.dataset.bootcampDelay) || 0)),
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'backwards',
          },
        );
        animations.add(animation);
        animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    elements.forEach((element) => revealObserver?.observe(element));
  }

  const video = page.querySelector<HTMLVideoElement>('[data-bootcamp-video]');
  let videoVisible = false;
  const syncVideo = () => {
    if (!video) return;
    if (reducedMotion.matches || !videoVisible || document.hidden) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  };

  if (video) {
    video.muted = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        videoVisible = entry.isIntersecting;
        syncVideo();
      }, { rootMargin: '160px 0px', threshold: 0.01 }).observe(video);
    } else {
      videoVisible = true;
    }
    video.addEventListener('loadeddata', syncVideo);
    document.addEventListener('visibilitychange', syncVideo);
    syncVideo();
  }

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      revealObserver?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
      page.classList.remove('is-motion-enabled');
      elements.forEach((element) => element.classList.add('is-revealed'));
    }
    syncVideo();
  });
}
