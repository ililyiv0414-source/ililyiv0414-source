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

const journalContent = document.getElementById('journal-content');
if (journalContent) {
  const petals = document.createElement('div');
  petals.className = 'petals';
  petals.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 24; i++) {
    const petal = document.createElement('i');
    const duration = 21 + (i * 7) % 13;
    petal.style.setProperty('--left', (3 + (i * 37) % 94) + '%');
    petal.style.setProperty('--duration', duration + 's');
    petal.style.setProperty('--delay', -duration * ((i * 11 + 1) % 24) / 24 + 's');
    petal.style.setProperty('--sway', (4 + i % 5 * .7) + 's');
    petal.style.setProperty('--size', (10 + i * 5 % 9) + 'px');
    petals.append(petal);
  }
  journalContent.append(petals);
}
