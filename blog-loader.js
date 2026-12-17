/* Loads the posts written in the admin page (blog-posts.json),
   then starts the blog section (blog-addon.js). */
(function () {
  function clean(md) {
    return String(md || '')
      .replace(/\r/g, '')
      .replace(/\\([\\`*_{}\[\]()#+\-.!>])/g, '$1')
      .replace(/__(.+?)__/g, '**$1**')
      .split('\n').map(function (l) {
        return l.replace(/\s*\\$/, '').replace(/\s+$/, '')
          .replace(/^(\s*)[*+]\s+/, '$1- ')
          .replace(/^#{1,6}\s+/, '## ');
      }).join('\n')
      .replace(/(!\[[^\]]*\]\([^)\s]+\))/g, '\n\n$1\n\n')
      .replace(/\n{3,}/g, '\n\n');
  }
  function norm(p) {
    if (!p || !p.title) return null;
    var d = String(p.date || '');
    return {
      id: p.id, title: p.title, date: /^\d{4}-\d{2}-\d{2}/.test(d) ? d.slice(0, 10) : d,
      category: p.category || '', cover: p.cover || '', icon: p.icon || '',
      tags: Array.isArray(p.tags) ? p.tags : (p.tags ? String(p.tags).split(',').map(function (s) { return s.trim(); }) : []),
      gallery: Array.isArray(p.gallery) ? p.gallery : [],
      summary: p.summary || '', content: clean(p.content || p.body || ''),
      pinned: !!p.pinned, published: p.published !== false
    };
  }
  function start() {
    var s = document.createElement('script');
    s.src = 'blog-addon.js?v=' + Date.now();
    document.body.appendChild(s);
  }
  fetch('blog-posts.json?v=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (data) {
      var list = Array.isArray(data) ? data : (data && data.posts) || [];
      window.BLOG_POSTS = list.map(norm).filter(Boolean).concat(window.BLOG_POSTS || []);
    })
    .catch(function () {})
    .then(start);
})();
