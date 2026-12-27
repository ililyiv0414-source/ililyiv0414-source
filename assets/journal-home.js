(() => {
  const search = document.querySelector('.home-search');
  const calendar = document.querySelector('.calendar-panel');
  if (!search || !calendar) return;
  let promise;
  function getPosts() {
    if (!promise) promise = fetch(search.dataset.index).then(r => {
      if (!r.ok) throw new Error('index unavailable');
      return r.json();
    }).catch(e => { promise = undefined; throw e; });
    return promise;
  }
  const input = search.querySelector('input');
  const results = search.querySelector('.home-results');
  let revision = 0;
  input.addEventListener('input', async () => {
    const current = ++revision;
    const query = input.value.trim().toLowerCase();
    results.replaceChildren();
    results.hidden = true;
    if (!query) return;
    try {
      const posts = await getPosts();
      if (revision !== current) return;
      const words = query.split(/\s+/);
      const matches = posts.filter(p => {
        const haystack = [p.title, p.description, ...p.tags].join(' ').toLowerCase();
        return words.every(w => haystack.includes(w));
      }).slice(0, 6);
      if (!matches.length) {
        const li = document.createElement('li');
        li.textContent = '没有匹配的文章';
        results.append(li);
      }
      matches.forEach(p => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = p.url;
        a.textContent = p.title;
        li.append(a);
        results.append(li);
      });
      results.hidden = false;
    } catch {
      if (revision === current) {
        const li = document.createElement('li');
        li.textContent = '搜索暂不可用，请进入搜索页重试。';
        results.append(li);
        results.hidden = false;
      }
    }
  });
  function dismissResults() {
    // Ignore pending index requests after the visitor closes the dropdown.
    revision++;
    results.hidden = true;
  }
  document.addEventListener('click', e => {
    if (!search.contains(e.target)) dismissResults();
  });
  search.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    dismissResults();
    input.focus();
  });
  const grid = calendar.querySelector('.calendar-grid');
  const label = calendar.querySelector('.calendar-month');
  const selection = calendar.querySelector('.calendar-selection');
  let month = new Date();
  month = new Date(month.getFullYear(), month.getMonth(), 1);
  let posts = [];
  function draw() {
    grid.replaceChildren();
    selection.replaceChildren();
    label.textContent = month.getFullYear() + '年 ' + (month.getMonth() + 1) + '月';
    ['日','一','二','三','四','五','六'].forEach(d => {
      const el = document.createElement('span');
      el.className = 'weekday';
      el.textContent = d;
      grid.append(el);
    });
    for (let i = 0; i < month.getDay(); i++) grid.append(document.createElement('span'));
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    for (let d = 1; d <= count; d++) {
      const key = month.getFullYear() + '-' + String(month.getMonth()+1).padStart(2,'0') + '-' + String(d).padStart(2,'0');
      const entries = posts.filter(p => p.date === key);
      const el = document.createElement(entries.length ? 'button' : 'span');
      el.textContent = d;
      if (entries.length) {
        el.type = 'button';
        el.className = 'has-post';
        el.setAttribute('aria-label', key + '，' + entries.length + '篇文章');
        el.addEventListener('click', () => {
          selection.replaceChildren();
          entries.forEach(p => {
            const a = document.createElement('a');
            a.href = p.url;
            a.textContent = p.title;
            selection.append(a);
          });
        });
      }
      grid.append(el);
    }
  }
  calendar.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
    month = new Date(month.getFullYear(), month.getMonth() + Number(b.dataset.step), 1);
    draw();
  }));
  draw();
  getPosts().then(p => { posts = p; draw(); }).catch(() => {
    selection.textContent = '日历文章数据暂不可用。';
  });
})();
