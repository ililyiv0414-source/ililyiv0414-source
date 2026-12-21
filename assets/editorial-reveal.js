(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -24px 0px', threshold: 0.05 });
  document.querySelectorAll('.glass-panel, .project-card, .reading').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight + 24) return;
    el.classList.add('will-reveal');
    observer.observe(el);
  });
})();
