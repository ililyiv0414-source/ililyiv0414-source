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
    const size = 7 + (i * 5) % 7;
    const duration = 32 - size * .75 + Math.random() * 5;
    const lane = (i % 6 + .5) / 6;
    const left = i < 6 ? lane * 13 : i < 12 ? 100 - lane * 13 : 14 + (i * 31) % 72;
    petal.style.setProperty('--left', left + '%');
    petal.style.setProperty('--duration', duration + 's');
    petal.style.setProperty('--delay', -duration * ((i * 11 + 1) % 24) / 24 + 's');
    petal.style.setProperty('--sway', (5 + Math.random() * 4) + 's');
    petal.style.setProperty('--turn', (3.8 + Math.random() * 5) + 's');
    petal.style.setProperty('--drift', (i % 2 ? 1 : -1) * (1.5 + Math.random() * 3) + 'cqw');
    petal.style.setProperty('--size', size + 'px');
    petals.append(petal);
  }
  journalContent.append(petals);
  const water = document.createElement('canvas');
  water.className = 'journal-water';
  water.setAttribute('aria-hidden', 'true');
  journalContent.prepend(water);

  // Cut holes in the animation layer, including over translucent panels.
  const panels = journalContent.querySelectorAll('.glass-panel, .home-search, .feed-heading');
  const updatePetalArea = () => {
    const width = document.documentElement.clientWidth;
    const origin = journalContent.getBoundingClientRect();
    const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h-${w}Z`;
    let path = rect(0, 0, width, origin.height);
    let waterPath = path;
    for (const panel of panels) {
      // Use layout positions so the entrance animation cannot shift the holes.
      let x = origin.left, y = 0;
      for (let node = panel; node && node !== journalContent; node = node.offsetParent) {
        x += node.offsetLeft;
        y += node.offsetTop;
      }
      path += rect(x - 3, y - 4, panel.offsetWidth + 6, panel.offsetHeight + 8);
      const w = panel.offsetWidth, h = panel.offsetHeight;
      const r = Math.min(24, w / 2, h / 2);
      waterPath += `M${x+r} ${y} H${x+w-r} q${r} 0 ${r} ${r} V${y+h-r} q0 ${r} -${r} ${r} H${x+r} q-${r} 0 -${r} -${r} V${y+r} q0 -${r} ${r} -${r}Z`;
    }
    petals.style.left = -origin.left + 'px';
    petals.style.width = width + 'px';
    water.style.left = petals.style.left;
    water.style.width = petals.style.width;
    water.style.clipPath = `path(evenodd, "${waterPath}")`;
    water.hidden = !water.style.clipPath;
    petals.style.clipPath = `path(evenodd, "${path}")`;
    petals.hidden = !petals.style.clipPath;
  };
  const observer = new ResizeObserver(updatePetalArea);
  observer.observe(document.documentElement);
  observer.observe(journalContent);
  panels.forEach(panel => observer.observe(panel));
  updatePetalArea();
}
