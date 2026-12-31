/* Progressive enhancement: all content remains visible if scripts cannot load. */
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const hero = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } });
    hero.from('.hero-copy > *', { y: 16, opacity: 0.82, stagger: 0.055, clearProps: 'transform,opacity' })
      .from('.hero-visual', { y: 18, opacity: 0.88, duration: 1, clearProps: 'transform,opacity' }, 0.05)
      .from('.nav', { y: -8, opacity: 0.9, duration: 0.65, clearProps: 'transform,opacity' }, 0);

    // Existing reveal elements stay visible until they enter the viewport.
    const reveals = gsap.utils.toArray('.reveal');
    reveals.forEach(element => {
      ScrollTrigger.create({
        trigger: element,
        start: 'top 93%',
        once: true,
        onEnter: () => gsap.fromTo(element, { y: 18, opacity: 0.78 }, {
          y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity'
        })
      });
    });

    // Grids are populated and replaced by app.js, so observe their current children.
    const grids = document.querySelectorAll('.project-grid, .tech-grid, #website-list');
    const seen = new WeakSet();
    const cardObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).map(entry => entry.target);
      if (!visible.length) return;
      visible.forEach(element => cardObserver.unobserve(element));
      gsap.fromTo(visible, { y: 12, opacity: 0.8 }, {
        y: 0, opacity: 1, duration: 0.55, stagger: 0.045, ease: 'power2.out', clearProps: 'transform,opacity'
      });
    }, { threshold: 0.08 });
    const watchCards = grid => [...grid.children].forEach(element => {
      if (seen.has(element) || element.hidden) return;
      seen.add(element);
      cardObserver.observe(element);
    });
    grids.forEach(watchCards);
    const mutations = new MutationObserver(records => records.forEach(record => watchCards(record.target)));
    grids.forEach(grid => mutations.observe(grid, { childList: true }));

    const desktop = gsap.matchMedia();
    desktop.add('(min-width: 761px) and (pointer: fine)', () => {
      gsap.to('.hero .red-light', {
        y: 32, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to('.brand-image img', {
        yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: '.brand-section', start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });

    return () => { cardObserver.disconnect(); mutations.disconnect(); desktop.revert(); };
  });
})();
