(() => {
  const list = document.getElementById('guestbook-list');
  if (!list) return;
  const status = document.getElementById('guestbook-status');
  const count = document.getElementById('guestbook-count');
  const more = document.getElementById('guestbook-more');
  const refresh = document.querySelector('.guestbook-refresh');
  const endpoint = 'https://api.github.com/repos/ililyiv0414-source/ililyiv0414-source/issues/1/comments';
  let page = 1, total = 0, busy = false;
  function entry(comment) {
    const card = document.createElement('article');
    card.className = 'guestbook-entry';
    const meta = document.createElement('div');
    meta.className = 'guestbook-meta';
    const author = document.createElement('a');
    const login = comment.user && comment.user.login;
    author.textContent = login || 'GitHub 用户';
    author.href = login ? 'https://github.com/' + encodeURIComponent(login) : 'https://github.com';
    author.target = '_blank';
    author.rel = 'noopener noreferrer';
    const time = document.createElement('time');
    time.dateTime = comment.created_at;
    time.textContent = new Date(comment.created_at).toLocaleDateString('zh-CN');
    meta.append(author, time);
    const message = document.createElement('p');
    message.className = 'guestbook-message';
    message.textContent = comment.body || '';
    card.append(meta, message);
    return card;
  }
  async function load(reset) {
    if (busy) return;
    busy = true;
    refresh.disabled = more.disabled = true;
    if (reset) {
      page = 1; total = 0; list.replaceChildren(); count.textContent = ''; more.hidden = true;
    }
    status.hidden = false;
    status.textContent = '正在加载留言……';
    try {
      const response = await fetch(endpoint + '?per_page=50&page=' + page);
      if (!response.ok) throw new Error('GitHub API ' + response.status);
      const comments = await response.json();
      if (!Array.isArray(comments)) throw new Error('Invalid response');
      comments.forEach(comment => list.append(entry(comment)));
      total += comments.length;
      count.textContent = total ? '已显示 ' + total + ' 条' : '';
      status.textContent = total ? '' : '这里还没有留言，来写下第一句问候吧。';
      status.hidden = total > 0;
      more.hidden = comments.length < 50;
      page++;
    } catch (error) {
      status.textContent = '暂时无法加载留言，请刷新重试，或通过「写留言」前往 GitHub 查看。';
    } finally {
      busy = false;
      refresh.disabled = more.disabled = false;
    }
  }
  refresh.addEventListener('click', () => load(true));
  more.addEventListener('click', () => load(false));
  load(true);
})();
