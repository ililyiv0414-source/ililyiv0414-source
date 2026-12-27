(() => {
  const page = document.getElementById('search-page');
  if (!page) return;
  const input = document.getElementById('search-input');
  const status = document.getElementById('search-status');
  const results = document.getElementById('search-results');
  let revision = 0;
  let loading;
  async function render() {
    const current = ++revision;
    const query = input.value.trim().toLowerCase();
    results.replaceChildren();
    if (!query) { status.textContent = '输入关键词开始搜索。'; return; }
    try {
      if (!loading) loading = fetch(page.dataset.index).then(r => {
        if (!r.ok) throw new Error('index unavailable');
        return r.json();
      });
      const posts = await loading;
      if (current !== revision) return;
      const words = query.split(/\s+/);
      const matches = posts.filter(p => {
        const text = [p.title, p.description, ...p.tags].join(' ').toLowerCase();
        return words.every(w => text.includes(w));
      });
      results.replaceChildren();
      status.textContent = matches.length ? '找到 ' + matches.length + ' 篇文章。' : '没有找到匹配的文章。';
      matches.forEach(p => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = p.url;
        a.textContent = p.title;
        li.append(a);
        results.append(li);
      });
    } catch {
      loading = undefined;
      if (current !== revision) return;
      status.textContent = '搜索索引加载失败，请稍后重试。';
    }
  }
  input.addEventListener('input', render);
  const initial = new URLSearchParams(location.search).get('q');
  if (initial) { input.value = initial; render(); }
})();
