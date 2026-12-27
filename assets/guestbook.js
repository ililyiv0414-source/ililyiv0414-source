(() => {
  const get = id => document.getElementById('gb-' + id);
  const list = get('list');
  if (!list) return;
  const thread = get('write').href.split('#')[0];
  const endpoint = 'https://api.github.com/repos' + new URL(thread).pathname + '/comments';
  const text = get('text'), feedback = get('feedback');
  const draftKey = 'ilily.guestbook.draft';
  const cacheKey = 'ilily.guestbook.v2';
  const status = get('status'), refresh = get('refresh'), order = get('order');
  const more = get('more');
  const owner = 'ililyiv0414-source';
  let waiting = false, busy = false, newest = true, limit = 8;
  let snapshot = {
    saved: 0,
    items: [{ id: 7915885598, login: owner, avatar: 322167501,
      date: '2026-12-21T14:43:14Z', body: '新家落成！' }]
  };
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey));
    if (cached && Array.isArray(cached.items) && Date.now() - cached.saved < 86400000) snapshot = cached;
    text.value = sessionStorage.getItem(draftKey) || '';
  } catch { /* Storage is optional. */ }

  function edit() {
    const empty = !text.value.trim();
    get('length').textContent = text.value.length + ' / 1000';
    get('clear').disabled = !text.value;
    get('copy').disabled = empty;
    get('write').hidden = !empty;
    document.querySelector('.gb-actions small').textContent = empty
      ? '使用 GitHub 账号公开留言。也可以先在这里写好草稿。'
      : '先复制草稿，再前往 GitHub 粘贴并发表。';
    feedback.textContent = '';
    try { sessionStorage.setItem(draftKey, text.value); } catch {}
  }
  async function copy() {
    const draft = text.value.trim();
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      if (text.value.trim() !== draft) return;
      feedback.textContent = '已复制。请点击下方按钮，在 GitHub 粘贴并点击 Comment 发表。';
    } catch {
      if (text.value.trim() !== draft) return;
      text.focus();
      text.select();
      feedback.textContent = '已选中草稿。请手动复制后再点击下方按钮。';
    }
    get('write').hidden = false;
  }
  document.querySelector('.gb-compose').hidden = false;
  text.addEventListener('input', edit);
  get('clear').onclick = () => { text.value = ''; edit(); text.focus(); };
  get('copy').onclick = copy;
  get('write').onclick = () => {
    waiting = true;
  };
  edit();

  function node(tag, value) {
    const el = document.createElement(tag);
    if (value !== undefined) el.textContent = value;
    return el;
  }
  function entry(item) {
    const card = node('article'), meta = node('header');
    const avatar = node('img');
    avatar.alt = '';
    avatar.loading = 'lazy';
    avatar.src = 'https://avatars.githubusercontent.com/u/' + Number(item.avatar) + '?s=96';
    avatar.onerror = () => avatar.hidden = true;
    const author = node('a', item.login === owner ? 'Jiali Li' : item.login);
    author.href = 'https://github.com/' + encodeURIComponent(item.login);
    const date = node('time', new Date(item.date).toLocaleDateString('zh-CN'));
    date.dateTime = item.date;
    meta.append(avatar, author);
    if (item.login === owner) meta.append(node('span', '博主'));
    meta.append(date);
    const message = node('p', item.body);
    const link = node('a', '查看原文与回复 ↗');
    link.href = thread + '#issuecomment-' + Number(item.id);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    card.append(meta, message, link);
    return card;
  }
  function render() {
    const items = snapshot.items.slice().sort((a,b) => (newest ? b.id-a.id : a.id-b.id));
    list.replaceChildren(...items.slice(0,limit).map(entry));
    get('count').textContent = items.length + ' 条';
    order.hidden = items.length < 2;
    more.hidden = limit >= items.length;
    if (!items.length) list.append(node('p', '这里还没有留言，欢迎写下第一句问候。'));
  }
  function fallback(reason) {
    const source = snapshot.saved ? '上次同步于 ' + new Date(snapshot.saved).toLocaleString('zh-CN') : '当前显示博主的开站留言';
    status.textContent = reason + '，' + source + '。最新留言可在 GitHub 查看。';
  }
  async function load() {
    if (busy) return;
    busy = refresh.disabled = true;
    status.textContent = '正在同步留言…';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const items = new Map();
      for (let page = 1; ; page++) {
        const response = await fetch(endpoint + '?per_page=100&page=' + page,
          { signal: controller.signal, cache: 'no-cache' });
        if (response.status === 429 || (response.status === 403 && response.headers.get('x-ratelimit-remaining') === '0')) {
          fallback('GitHub 暂时限制了访问频率');
          return;
        }
        if (!response.ok) throw new Error();
        const rows = await response.json();
        if (!Array.isArray(rows)) throw new Error();
        for (const row of rows) {
          items.set(row.id, { id: row.id, body: row.body, date: row.created_at,
            login: row.user?.login || 'GitHub 用户', avatar: row.user?.id });
        }
        if (rows.length < 100) break;
      }
      snapshot = { saved: Date.now(), items: [...items.values()] };
      render();
      status.textContent = '已同步 · ' + new Date().toLocaleTimeString('zh-CN', {hour:'2-digit',minute:'2-digit'});
      try { localStorage.setItem(cacheKey, JSON.stringify(snapshot)); } catch {}
    } catch {
      fallback('暂时无法同步');
    } finally {
      clearTimeout(timer);
      busy = refresh.disabled = false;
      if (waiting && document.hasFocus()) { waiting = false; load(); }
    }
  }
  order.onclick = () => {
    newest = !newest;
    order.textContent = newest ? '最新在前 ⇅' : '最早在前 ⇅';
    render();
  };
  more.onclick = () => { limit += 8; render(); };
  refresh.hidden = false;
  refresh.onclick = load;
  window.addEventListener('focus', () => {
    if (waiting && !busy) { waiting = false; load(); }
  });
  render();
  load();
})();
