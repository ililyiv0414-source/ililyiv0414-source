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
    const size = 15 + (i * 7) % 12;
    const duration = 35 - size * .7 + Math.random() * 4;
    petal.style.setProperty('--left', (3 + (i * 37) % 94) + '%');
    petal.style.setProperty('--duration', duration + 's');
    petal.style.setProperty('--delay', -duration * ((i * 11 + 1) % 24) / 24 + 's');
    petal.style.setProperty('--sway', (5 + Math.random() * 4) + 's');
    petal.style.setProperty('--turn', (3.8 + Math.random() * 5) + 's');
    petal.style.setProperty('--drift', (i % 2 ? 1 : -1) * (3 + Math.random() * 5) + 'cqw');
    petal.style.setProperty('--size', size + 'px');
    petals.append(petal);
  }
  journalContent.append(petals);
}
