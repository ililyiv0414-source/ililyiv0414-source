(() => {
  const header = document.querySelector('.blog-header');
  const menu = document.querySelector('.menu-toggle');
  const articles = document.querySelector('.article-menu');
  if (!header || !menu) return;
  function updateScroll() { header.classList.toggle('is-scrolled', window.scrollY > 40); }
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });
  function closeMenu() {
    header.classList.remove('menu-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', '打开导航');
    if (articles) articles.open = false;
  }
  menu.addEventListener('click', () => {
    if (header.classList.contains('menu-open')) { closeMenu(); return; }
    header.classList.add('menu-open');
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', '关闭导航');
  });
  document.addEventListener('click', e => {
    if (!header.contains(e.target)) closeMenu();
    else if (articles && !articles.contains(e.target)) articles.open = false;
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);
})();
