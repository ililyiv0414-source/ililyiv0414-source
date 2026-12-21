(() => {
  const button = document.querySelector('.theme-toggle');
  if (!button) return;
  const update = () => {
    const dark = document.documentElement.classList.contains('dark');
    button.setAttribute('aria-pressed', String(dark));
    button.setAttribute('aria-label', dark ? '切换日间模式' : '切换夜间模式');
  };
  update();
  button.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('ilily-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light'); } catch {}
    update();
  });
})();

if (document.querySelector('.home-page') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const petals = document.createElement('div');
  petals.className = 'petals';
  petals.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 9; i++) {
    const petal = document.createElement('i');
    petal.style.setProperty('--left', ((i * 37 + 9) % 100) + '%');
    petal.style.setProperty('--duration', (15 + i % 5 * 3) + 's');
    petal.style.setProperty('--delay', (-i * 2.7) + 's');
    petals.append(petal);
  }
  document.body.append(petals);
}
