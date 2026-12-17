/* =====================================================================
   BLOG ADD-ON for Polad Khalilzade website
   Adds a "Blog" section (before Contact) and a "Blog" menu link.
   Articles come from blog-posts.js  ->  you edit ONLY that file.
   ===================================================================== */
(function () {
  if (window.__pkBlog) return; window.__pkBlog = true;
  var POSTS = (window.BLOG_POSTS || []).filter(function (p) { return p && p.title && p.published !== false; });
  POSTS.sort(function (a, b) {
    if (!!b.pinned !== !!a.pinned) return b.pinned ? 1 : -1;
    return String(b.date || '').localeCompare(String(a.date || ''));
  });
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- small helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function slug(p) { return p.id || String(p.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function img(src) { src = String(src || '').trim(); return /^(https?:|data:|\/)/.test(src) ? src : src.replace(/^\.\//, ''); }
  function mins(t) { return Math.max(1, Math.round(String(t || '').trim().split(/\s+/).length / 200)); }
  function lang() { var s = document.getElementById('langSel'); return (s && s.value) || document.documentElement.lang || 'en'; }
  var LOC = { en: 'en-GB', fr: 'fr-FR', de: 'de-DE', es: 'es-ES', tr: 'tr-TR', ru: 'ru-RU', az: 'az-Latn-AZ' };
  function fmt(d) { var x = new Date(d); if (!d || isNaN(x)) return esc(d || ''); try { return x.toLocaleDateString(LOC[lang()] || 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return x.toDateString(); } }
  function yt(u) { var m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; }
  function inline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>')
      .replace(/\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }
  function md(text) {
    var out = [];
    String(text || '').trim().split(/\n\s*\n/).forEach(function (b) {
      var L = b.split('\n').map(function (l) { return l.trim(); }).filter(Boolean); if (!L.length) return;
      var m;
      if (L[0].indexOf('## ') === 0) out.push('<h3>' + inline(L[0].slice(3)) + '</h3>' + (L.length > 1 ? '<p>' + inline(L.slice(1).join(' ')) + '</p>' : ''));
      else if (L.every(function (l) { return /^!\[.*\]\(.+\)$/.test(l); })) {
        var figs = L.map(function (l) { var m2 = l.match(/^!\[(.*)\]\((.+)\)$/); return '<figure><img src="' + esc(img(m2[2])) + '" alt="' + esc(m2[1]) + '" loading="lazy" data-zoom>' + (m2[1] ? '<figcaption>' + esc(m2[1]) + '</figcaption>' : '') + '</figure>'; });
        out.push(L.length > 1 ? '<div class="pkb-gal">' + figs.join('') + '</div>' : figs[0]);
      }
      else if ((m = L[0].match(/^(?:youtube|video):\s*(\S+)/i)) && yt(m[1])) out.push('<div class="pkb-vid"><iframe src="https://www.youtube-nocookie.com/embed/' + yt(m[1]) + '" title="Video" allowfullscreen loading="lazy"></iframe></div>');
      else if (L.every(function (l) { return l.indexOf('- ') === 0; })) out.push('<ul>' + L.map(function (l) { return '<li>' + inline(l.slice(2)) + '</li>'; }).join('') + '</ul>');
      else if (L.every(function (l) { return /^\d+[.)]\s/.test(l); })) out.push('<ol>' + L.map(function (l) { return '<li>' + inline(l.replace(/^\d+[.)]\s/, '')) + '</li>'; }).join('') + '</ol>');
      else if (L[0].indexOf('>') === 0) out.push('<blockquote>' + inline(L.map(function (l) { return l.replace(/^>\s?/, ''); }).join(' ')) + '</blockquote>');
      else out.push('<p>' + inline(L.join(' ')) + '</p>');
    });
    return out.join('');
  }

  /* ---------- texts in the 7 site languages ---------- */
  var T = {
    en: { nav: 'Blog', eb: 'Blog', h2: 'Notes, ideas & stories.', lead: 'Engineering, energy, projects, technology and life on site – topics I find worth sharing.', all: 'All', search: 'Search the blog…', more: 'Show more posts', none: 'No posts found.', read: 'Read →', min: 'min read', latest: 'Latest', share: 'Share on LinkedIn', copy: 'Copy link', copied: 'Link copied ✓', older: '← Older', newer: 'Newer →', back: 'Close' },
    fr: { nav: 'Blog', eb: 'Blog', h2: 'Notes, idées & récits.', lead: 'Ingénierie, énergie, projets, technologie et vie sur site – des sujets que j’ai envie de partager.', all: 'Tous', search: 'Rechercher…', more: 'Voir plus', none: 'Aucun article.', read: 'Lire →', min: 'min de lecture', latest: 'Dernier', share: 'Partager sur LinkedIn', copy: 'Copier le lien', copied: 'Lien copié ✓', older: '← Plus ancien', newer: 'Plus récent →', back: 'Fermer' },
    de: { nav: 'Blog', eb: 'Blog', h2: 'Notizen, Ideen & Geschichten.', lead: 'Engineering, Energie, Projekte, Technologie und Arbeit vor Ort – Themen, die ich teilen möchte.', all: 'Alle', search: 'Blog durchsuchen…', more: 'Mehr anzeigen', none: 'Keine Beiträge gefunden.', read: 'Lesen →', min: 'Min. Lesezeit', latest: 'Neu', share: 'Auf LinkedIn teilen', copy: 'Link kopieren', copied: 'Link kopiert ✓', older: '← Älter', newer: 'Neuer →', back: 'Schließen' },
    es: { nav: 'Blog', eb: 'Blog', h2: 'Notas, ideas e historias.', lead: 'Ingeniería, energía, proyectos, tecnología y trabajo en campo – temas que quiero compartir.', all: 'Todos', search: 'Buscar en el blog…', more: 'Ver más', none: 'No hay artículos.', read: 'Leer →', min: 'min de lectura', latest: 'Último', share: 'Compartir en LinkedIn', copy: 'Copiar enlace', copied: 'Enlace copiado ✓', older: '← Anterior', newer: 'Siguiente →', back: 'Cerrar' },
    tr: { nav: 'Blog', eb: 'Blog', h2: 'Notlar, fikirler ve hikâyeler.', lead: 'Mühendislik, enerji, projeler, teknoloji ve saha hayatı – paylaşmak istediğim konular.', all: 'Tümü', search: 'Blogda ara…', more: 'Daha fazla', none: 'Yazı bulunamadı.', read: 'Oku →', min: 'dk okuma', latest: 'En yeni', share: 'LinkedIn’de paylaş', copy: 'Bağlantıyı kopyala', copied: 'Kopyalandı ✓', older: '← Önceki', newer: 'Sonraki →', back: 'Kapat' },
    ru: { nav: 'Блог', eb: 'Блог', h2: 'Заметки, идеи и истории.', lead: 'Инжиниринг, энергетика, проекты, технологии и работа на объекте – темы, которыми хочу поделиться.', all: 'Все', search: 'Поиск по блогу…', more: 'Показать ещё', none: 'Записей не найдено.', read: 'Читать →', min: 'мин чтения', latest: 'Новое', share: 'Поделиться в LinkedIn', copy: 'Копировать ссылку', copied: 'Ссылка скопирована ✓', older: '← Раньше', newer: 'Позже →', back: 'Закрыть' },
    az: { nav: 'Bloq', eb: 'Bloq', h2: 'Qeydlər, fikirlər və hekayələr.', lead: 'Mühəndislik, enerji, layihələr, texnologiya və sahə həyatı – paylaşmaq istədiyim mövzular.', all: 'Hamısı', search: 'Bloqda axtar…', more: 'Daha çox', none: 'Yazı tapılmadı.', read: 'Oxu →', min: 'dəq oxu', latest: 'Ən yeni', share: 'LinkedIn-də paylaş', copy: 'Linki kopyala', copied: 'Kopyalandı ✓', older: '← Əvvəlki', newer: 'Növbəti →', back: 'Bağla' }
  };
  function t(k) { return (T[lang()] || T.en)[k] || T.en[k]; }

  /* ---------- styles (uses the site's own colours) ---------- */
  var css = `
#blogpk{--pk-acc:var(--acc,#3fe0c5);--pk-acc2:var(--acc2,#2aa9e0);--pk-line:var(--line,#1d3650);--pk-bg2:var(--bg2,#0a1a2c);--pk-mut:var(--mut,#93a9bf)}
#blogpk .pkb-top{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;margin-top:34px}
#blogpk .pkb-f{display:flex;flex-wrap:wrap;gap:8px}
#blogpk .pkb-f button{background:var(--pk-bg2);border:1px solid var(--pk-line);color:#b8cadb;padding:8px 16px;border-radius:999px;cursor:pointer;font-size:14px;transition:.2s}
#blogpk .pkb-f button:hover{border-color:var(--pk-acc);color:#fff}
#blogpk .pkb-f button[aria-pressed=true]{background:var(--pk-acc);border-color:var(--pk-acc);color:#04211d;font-weight:700}
#blogpk .pkb-s{background:var(--pk-bg2);border:1px solid var(--pk-line);border-radius:999px;padding:10px 18px;min-width:230px;color:inherit}
#blogpk .pkb-s:focus{outline:none;border-color:var(--pk-acc)}
#blogpk .pkb-feat{display:grid;grid-template-columns:1.15fr 1fr;margin-top:26px;border:1px solid var(--pk-line);border-radius:24px;overflow:hidden;background:linear-gradient(160deg,#0e2136,#081626);cursor:pointer;text-align:left;width:100%;padding:0;color:inherit;transition:.35s}
#blogpk .pkb-feat:hover{border-color:var(--pk-acc);transform:translateY(-4px);box-shadow:0 30px 60px -30px #3fe0c566}
#blogpk .pkb-feat .pkb-c{min-height:340px;height:100%}
#blogpk .pkb-feat .pkb-b{padding:40px}
#blogpk .pkb-feat h3{font-size:clamp(24px,2.6vw,34px);margin:12px 0 14px}
#blogpk .pkb-g{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:20px}
#blogpk .pkb-card{display:flex;flex-direction:column;border:1px solid var(--pk-line);border-radius:20px;overflow:hidden;background:var(--pk-bg2);cursor:pointer;text-align:left;padding:0;color:inherit;transition:transform .35s,border-color .35s,box-shadow .35s,opacity .6s;opacity:0;transform:translateY(24px)}
#blogpk .pkb-card.in{opacity:1;transform:none}
#blogpk .pkb-card:hover{border-color:var(--pk-acc);transform:translateY(-6px);box-shadow:0 24px 50px -26px #3fe0c588}
#blogpk .pkb-c{height:190px;position:relative;overflow:hidden;background:linear-gradient(135deg,#0f2b3a,#0a1a2c 60%,#123049)}
#blogpk .pkb-c img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .7s}
#blogpk .pkb-card:hover .pkb-c img,#blogpk .pkb-feat:hover .pkb-c img{transform:scale(1.07)}
#blogpk .pkb-c .pkb-ic{position:absolute;inset:0;display:grid;place-items:center;font-size:54px}
#blogpk .pkb-c .pkb-n{position:absolute;left:14px;top:14px;background:#06101dcc;backdrop-filter:blur(6px);border:1px solid #ffffff22;border-radius:999px;padding:4px 10px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:var(--pk-acc)}
#blogpk .pkb-b{padding:22px;display:flex;flex-direction:column;gap:8px;flex:1}
#blogpk .pkb-k{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--pk-acc);font-weight:700}
#blogpk .pkb-card h3{font-size:19px;line-height:1.25;margin:0}
#blogpk .pkb-b p{margin:0;font-size:14px;color:var(--pk-mut);flex:1}
#blogpk .pkb-m{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:var(--pk-mut);padding-top:12px;margin-top:6px;border-top:1px dashed var(--pk-line)}
#blogpk .pkb-m b{color:var(--pk-acc)}
#blogpk .pkb-tags{display:flex;flex-wrap:wrap;gap:6px}
#blogpk .pkb-tags span{font-size:11px;color:#b8cadb;border:1px solid var(--pk-line);border-radius:999px;padding:2px 9px}
#blogpk .pkb-more{text-align:center;margin-top:30px}
#blogpk .pkb-empty{color:var(--pk-mut);text-align:center;margin-top:30px}
#pkbR{position:fixed;inset:0;z-index:9000;background:#030911e0;backdrop-filter:blur(8px);overflow-y:auto;display:none;padding:28px 14px 60px}
#pkbR.open{display:block;animation:pkbF .3s}
@keyframes pkbF{from{opacity:0}}
#pkbR .pkb-bar{position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,var(--acc,#3fe0c5),var(--acc2,#2aa9e0));z-index:9002}
#pkbR .pkb-x{position:fixed;top:16px;right:18px;width:46px;height:46px;border-radius:50%;border:1px solid var(--line,#1d3650);background:#0a1a2c;color:#fff;font-size:20px;cursor:pointer;z-index:9001}
#pkbR article{max-width:800px;margin:0 auto;background:#0a1a2c;border:1px solid var(--line,#1d3650);border-radius:24px;overflow:hidden;animation:pkbU .45s cubic-bezier(.2,.7,.2,1);color:var(--ink,#eef5fb)}
@keyframes pkbU{from{transform:translateY(40px)}}
#pkbR .pkb-hero{height:min(46vh,420px);position:relative;background:linear-gradient(135deg,#0f2b3a,#123049)}
#pkbR .pkb-hero img{width:100%;height:100%;object-fit:cover;cursor:zoom-in}
#pkbR .pkb-hero .pkb-ic{position:absolute;inset:0;display:grid;place-items:center;font-size:80px}
#pkbR .pkb-in{padding:36px 44px 40px}
#pkbR h2{font-size:clamp(28px,4vw,42px);margin:10px 0 12px;line-height:1.12;letter-spacing:-.03em}
#pkbR .pkb-by{color:var(--mut,#93a9bf);font-size:14px;display:flex;flex-wrap:wrap;gap:16px;margin-bottom:24px}
#pkbR .pkb-body p,#pkbR .pkb-body li{color:#cfdcea;font-size:17px;line-height:1.75}
#pkbR .pkb-body p{margin:0 0 18px}
#pkbR .pkb-body h3{font-size:24px;margin:34px 0 12px;letter-spacing:-.02em}
#pkbR .pkb-body ul,#pkbR .pkb-body ol{padding-left:24px;margin:0 0 18px}
#pkbR .pkb-body a{color:var(--acc,#3fe0c5);text-decoration:underline}
#pkbR .pkb-body blockquote{margin:24px 0;padding:14px 22px;border-left:3px solid var(--acc,#3fe0c5);background:#3fe0c512;border-radius:0 14px 14px 0;font-size:19px;font-style:italic}
#pkbR figure{margin:24px 0}
#pkbR figure img{width:100%;max-height:560px;object-fit:cover;border-radius:14px;cursor:zoom-in;display:block}
#pkbR figcaption{font-size:13px;color:var(--mut,#93a9bf);margin-top:8px;text-align:center}
#pkbR .pkb-gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:24px 0}
#pkbR .pkb-gal figure{margin:0}#pkbR .pkb-gal img{aspect-ratio:4/3;object-fit:cover}
#pkbR .pkb-vid{position:relative;aspect-ratio:16/9;margin:24px 0;border-radius:14px;overflow:hidden;background:#000}
#pkbR .pkb-vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
#pkbR .pkb-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:30px;padding-top:22px;border-top:1px solid var(--line,#1d3650)}
#pkbR .pkb-tools button{padding:10px 18px;border-radius:999px;border:1px solid #3a5672;background:none;color:#fff;cursor:pointer;font-weight:700;font-size:14px}
#pkbR .pkb-tools button.p{background:var(--acc,#3fe0c5);border-color:var(--acc,#3fe0c5);color:#04211d}
#pkbR .pkb-tools span{font-size:13px;color:var(--acc,#3fe0c5)}
#pkbR .pkb-nav{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px}
#pkbR .pkb-nav button{background:#0e2136;border:1px solid var(--line,#1d3650);border-radius:14px;padding:14px;color:#fff;text-align:left;cursor:pointer;font-size:14px}
#pkbR .pkb-nav button:hover{border-color:var(--acc,#3fe0c5)}
#pkbR .pkb-nav small{display:block;color:var(--mut,#93a9bf);font-size:12px}
#pkbZ{position:fixed;inset:0;z-index:9100;background:#000e;display:none;place-items:center;padding:20px;cursor:zoom-out}
#pkbZ.open{display:grid}#pkbZ img{max-width:100%;max-height:92vh;border-radius:8px}
@media(max-width:960px){#blogpk .pkb-g{grid-template-columns:1fr 1fr}#blogpk .pkb-feat{grid-template-columns:1fr}#blogpk .pkb-feat .pkb-c{min-height:240px}}
@media(max-width:620px){#blogpk .pkb-g{grid-template-columns:1fr}#blogpk .pkb-s{width:100%}#pkbR .pkb-in{padding:26px 20px}#blogpk .pkb-feat .pkb-b{padding:24px}#pkbR .pkb-nav{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){#blogpk *,#pkbR *{animation:none!important;transition:none!important}#blogpk .pkb-card{opacity:1;transform:none}}
`;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- build section ---------- */
  var sec = document.createElement('section');
  sec.id = 'blogpk'; sec.className = 'sec';
  sec.innerHTML = '<div class="wrap"><div class="eyebrow" data-pk="eb"></div><h2 data-pk="h2"></h2><p class="lead" data-pk="lead"></p>' +
    '<div class="pkb-top"><div class="pkb-f" id="pkbF" role="group" aria-label="Filter"></div><input class="pkb-s" id="pkbS" type="search" aria-label="Search"></div>' +
    '<div id="pkbFeat"></div><div class="pkb-g" id="pkbG"></div><p class="pkb-empty" id="pkbE" hidden></p>' +
    '<div class="pkb-more"><button type="button" class="btn ghost" id="pkbM" hidden></button></div></div>';
  var contact = document.getElementById('contact');
  if (contact && contact.parentNode) contact.parentNode.insertBefore(sec, contact);
  else (document.querySelector('main') || document.body).appendChild(sec);

  var reader = document.createElement('div'); reader.id = 'pkbR'; reader.setAttribute('role', 'dialog'); reader.setAttribute('aria-modal', 'true');
  reader.innerHTML = '<div class="pkb-bar" id="pkbBar"></div><button type="button" class="pkb-x" id="pkbX" aria-label="Close">✕</button><article id="pkbA"></article>';
  document.body.appendChild(reader);
  var zoom = document.createElement('div'); zoom.id = 'pkbZ'; zoom.innerHTML = '<img alt="">'; document.body.appendChild(zoom);

  /* menu link (placed after "Insights", or before "Contact") */
  var navLink = document.createElement('a'); navLink.href = '#blogpk'; navLink.setAttribute('data-pk', 'nav');
  var links = document.querySelector('.links') || document.querySelector('nav');
  if (links) {
    var after = links.querySelector('a[href="#insights"]'), before = links.querySelector('a[href="#contact"]');
    if (after && after.nextSibling) links.insertBefore(navLink, after.nextSibling);
    else if (before) links.insertBefore(navLink, before); else links.appendChild(navLink);
  }

  var $ = function (id) { return document.getElementById(id); };
  var cat = '*', term = '', shown = 6;

  function cover(p, big) {
    var c = p.cover || p.image;
    return '<div class="pkb-c">' + (c ? '<img src="' + esc(img(c)) + '" alt="" loading="lazy">' : '<span class="pkb-ic">' + esc(p.icon || '📝') + '</span>') +
      (big ? '<span class="pkb-n">' + esc(t('latest')) + '</span>' : '') + '</div>';
  }
  function texts() {
    sec.querySelectorAll('[data-pk]').forEach(function (e) { e.textContent = t(e.getAttribute('data-pk')); });
    navLink.textContent = t('nav'); $('pkbS').placeholder = t('search'); $('pkbM').textContent = t('more'); $('pkbE').textContent = t('none');
  }
  function filters() {
    var cats = []; POSTS.forEach(function (p) { if (p.category && cats.indexOf(p.category) < 0) cats.push(p.category); });
    $('pkbF').innerHTML = cats.length > 1 ? ['*'].concat(cats).map(function (c) { return '<button type="button" data-c="' + esc(c) + '" aria-pressed="' + (c === cat) + '">' + esc(c === '*' ? t('all') : c) + '</button>'; }).join('') : '';
  }
  function meta(p) { return '<div class="pkb-m"><span>' + fmt(p.date) + ' · ' + mins(p.content) + ' ' + esc(t('min')) + '</span><b>' + esc(t('read')) + '</b></div>'; }
  function tags(p) { return p.tags && p.tags.length ? '<div class="pkb-tags">' + p.tags.map(function (x) { return '<span>#' + esc(x) + '</span>'; }).join('') + '</div>' : ''; }
  function render() {
    var list = POSTS.filter(function (p) {
      return (cat === '*' || p.category === cat) && (!term || (p.title + ' ' + (p.summary || '') + ' ' + (p.content || '') + ' ' + (p.tags || []).join(' ')).toLowerCase().indexOf(term) > -1);
    });
    $('pkbE').hidden = list.length > 0;
    if (cat === '*' && !term && list.length) {
      var f = list[0];
      $('pkbFeat').innerHTML = '<button type="button" class="pkb-feat" data-id="' + esc(slug(f)) + '">' + cover(f, true) + '<div class="pkb-b"><span class="pkb-k">' + esc(f.category || '') + '</span><h3>' + esc(f.title) + '</h3><p>' + esc(f.summary || '') + '</p>' + tags(f) + meta(f) + '</div></button>';
      list = list.slice(1);
    } else $('pkbFeat').innerHTML = '';
    $('pkbM').hidden = list.length <= shown;
    $('pkbG').innerHTML = list.slice(0, shown).map(function (p) {
      return '<button type="button" class="pkb-card" data-id="' + esc(slug(p)) + '">' + cover(p) + '<div class="pkb-b"><span class="pkb-k">' + esc(p.category || '') + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.summary || '') + '</p>' + tags(p) + meta(p) + '</div></button>';
    }).join('');
    var cards = $('pkbG').querySelectorAll('.pkb-card');
    if (RM || !('IntersectionObserver' in window)) cards.forEach(function (c) { c.classList.add('in'); });
    else { var io = new IntersectionObserver(function (es) { es.forEach(function (e, i) { if (e.isIntersecting) { setTimeout(function () { e.target.classList.add('in'); }, i * 80); io.unobserve(e.target); } }); }, { threshold: .1 }); cards.forEach(function (c) { io.observe(c); }); }
  }
  function open(id) {
    var i = -1; POSTS.forEach(function (x, k) { if (slug(x) === id) i = k; }); if (i < 0) return;
    var p = POSTS[i], older = POSTS[i + 1], newer = POSTS[i - 1], c = p.cover || p.image;
    var gal = (p.gallery || []).length ? '<div class="pkb-gal">' + p.gallery.map(function (g) { var src = typeof g === 'string' ? g : g.src, cap = typeof g === 'string' ? '' : (g.caption || ''); return '<figure><img src="' + esc(img(src)) + '" alt="' + esc(cap) + '" loading="lazy" data-zoom>' + (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') + '</figure>'; }).join('') + '</div>' : '';
    $('pkbA').innerHTML = '<div class="pkb-hero">' + (c ? '<img src="' + esc(img(c)) + '" alt="" data-zoom>' : '<span class="pkb-ic">' + esc(p.icon || '📝') + '</span>') + '</div>' +
      '<div class="pkb-in"><span class="pkb-k" style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--acc,#3fe0c5);font-weight:700">' + esc(p.category || '') + '</span><h2>' + esc(p.title) + '</h2>' +
      '<div class="pkb-by"><span>✍️ Polad Khalilzade</span><span>📅 ' + fmt(p.date) + '</span><span>⏱ ' + mins(p.content) + ' ' + esc(t('min')) + '</span></div>' +
      '<div class="pkb-body">' + md(p.content) + gal + '</div>' + tags(p) +
      '<div class="pkb-tools"><button type="button" class="p" id="pkbLi">' + esc(t('share')) + '</button><button type="button" id="pkbCp">' + esc(t('copy')) + '</button><span id="pkbMsg" aria-live="polite"></span></div>' +
      '<div class="pkb-nav">' + (older ? '<button type="button" data-go="' + esc(slug(older)) + '"><small>' + esc(t('older')) + '</small>' + esc(older.title) + '</button>' : '<span></span>') +
      (newer ? '<button type="button" data-go="' + esc(slug(newer)) + '" style="text-align:right"><small>' + esc(t('newer')) + '</small>' + esc(newer.title) + '</button>' : '') + '</div></div>';
    reader.classList.add('open'); reader.scrollTop = 0; document.body.style.overflow = 'hidden';
    history.replaceState(null, '', '#blog=' + encodeURIComponent(slug(p)));
    var url = location.href;
    $('pkbLi').onclick = function () { window.open('https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url), '_blank', 'noopener'); };
    $('pkbCp').onclick = function () { var ok = function () { $('pkbMsg').textContent = t('copied'); }; if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, function () { $('pkbMsg').textContent = url; }); else $('pkbMsg').textContent = url; };
    $('pkbX').focus();
  }
  function close() { reader.classList.remove('open'); document.body.style.overflow = ''; if (location.hash.indexOf('#blog=') === 0) history.replaceState(null, '', '#blogpk'); }

  $('pkbF').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; cat = b.getAttribute('data-c'); shown = 6; filters(); render(); });
  $('pkbS').addEventListener('input', function () { term = this.value.trim().toLowerCase(); render(); });
  $('pkbM').addEventListener('click', function () { shown += 6; render(); });
  sec.addEventListener('click', function (e) { var b = e.target.closest('.pkb-card,.pkb-feat'); if (b) open(b.getAttribute('data-id')); });
  $('pkbX').addEventListener('click', close);
  reader.addEventListener('click', function (e) {
    if (e.target === reader) return close();
    var g = e.target.closest('[data-go]'); if (g) return open(g.getAttribute('data-go'));
    var z = e.target.closest('[data-zoom]'); if (z) { zoom.querySelector('img').src = z.src; zoom.classList.add('open'); }
  });
  reader.addEventListener('scroll', function () { var h = reader.scrollHeight - reader.clientHeight; $('pkbBar').style.width = (h > 0 ? reader.scrollTop / h * 100 : 0) + '%'; });
  zoom.addEventListener('click', function () { zoom.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (zoom.classList.contains('open')) zoom.classList.remove('open'); else if (reader.classList.contains('open')) close(); });
  var ls = document.getElementById('langSel'); if (ls) ls.addEventListener('change', function () { setTimeout(function () { texts(); filters(); render(); }, 0); });

  window.pkBlogOpen = function (id) { open(id); };
  texts(); filters(); render();
  if (location.hash.indexOf('#blog=') === 0) setTimeout(function () { sec.scrollIntoView(); open(decodeURIComponent(location.hash.slice(6))); }, 400);
})();
