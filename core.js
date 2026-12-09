(function () {
  const icons = {
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20.5 14.4A8.8 8.8 0 0 1 9.6 3.5 8.8 8.8 0 1 0 20.5 14.4Z"/>',
    monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M5 5l14 14M19 5 5 19"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 9V5a2 2 0 0 1 2-2h13M16 13h5"/><circle cx="16" cy="13" r="1"/>',
    languages: '<path d="M3 5h12M9 3v2m4 0c-.8 5-3.6 9-8 12M5 9c1.5 3 4 5.4 7 7M13 21l4.5-10L22 21m-7.5-3h6"/>',
    file: '<path d="M6 2h8l4 4v16H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path d="M14 2v5h5M8 12h8M8 16h6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
    book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22V4.5ZM4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
    library: '<path d="M2 20h20M4 6h4v12H4zM9 3h4v15H9zM15 5l4-.7 2.2 13.7-4 .7L15 5ZM4 9h4M9 7h4M15.7 9l4-.7"/>',
    code: '<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4 4-2Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    star: '<path d="m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8L2.2 9.2l6.8-1L12 2Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    plus: '<path d="M12 4v16M4 12h16"/>',
    dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4M4 18v3h16v-3"/>',
    upload: '<path d="M12 17V5m-4 4 4-4 4 4M4 18v3h16v-3"/>',
    edit: '<path d="m4 20 4.5-1 11-11-3.5-3.5-11 11L4 20ZM14 6l3.5 3.5"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3m-9 0 1 14h10l1-14M10 11v6m4-6v6"/>',
    pin: '<path d="m16 3 5 5-3 1-3 5-5 1-1 3-3-3 3-1 1-5 5-3 1-3ZM6 18l-3 3"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12M3 6h.01M3 12h.01M3 18h.01"/>',
    columns: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    external: '<path d="M13 4h7v7M20 4l-9 9M20 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6"/>'
  };
  function icon(name, className = '') {
    return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.grid}</svg>`;
  }
  function itemIcon(item) {
    const glyph = ({ 'knowledge-base': 'book', 'lexicon-studio': 'languages', 'asset-ledger': 'wallet', 'personal-digital-library': 'library', pdfline: 'file' })[item.projectSlug || item.slug]
      || ({ self: 'grid', ai: 'compass', development: 'code', research: 'book', finance: 'wallet', learning: 'calendar', news: 'file', cloud: 'globe', tools: 'grid' })[item.categoryId]
      || (item.id === 'github' ? 'code' : 'globe');
    return icon(glyph);
  }
  const iconVersion = Date.now();
  const iconPreviews = new Map();
  function itemImage(item) {
    const image = document.createElement('img');
    const id = item.id || (item.slug ? `project-${item.slug}` : '');
    const safeId = /^[a-z0-9-]+$/i.test(id) ? id : '';
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.src = iconPreviews.get(safeId) || `assets/nav-icons/${safeId || 'default'}.png?v=${iconVersion}`;
    image.onerror = () => {
      image.onerror = null;
      image.src = `assets/nav-icons/default.png?v=${iconVersion}`;
    };
    return image;
  }
  function setIconPreview(id, dataUrl) { iconPreviews.set(id, dataUrl); }
  const nav = [
    ['home', '首页', 'index.html'], ['about', '关于我', 'about.html'],
    ['apps', '应用中心', 'apps.html'], ['navigator', '网站导航', 'navigator.html']
  ];
  const page = document.body.dataset.page || 'home';
  const header = document.getElementById('site-header');
  if (header) header.innerHTML = `<div class="topbar shell">
    <a class="wordmark" href="index.html" aria-label="AndrewYU 首页"><img class="brand-logo" src="assets/brand-logo-96.webp" alt="" width="32" height="32" decoding="async"><span>AndrewYU<span class="wordmark-dot">.</span></span></a>
    <nav class="desktop-nav" aria-label="主导航">${nav.map(([id, name, href]) => `<a class="${page === id ? 'active' : ''}" href="${href}" ${page === id ? 'aria-current="page"' : ''}>${name}</a>`).join('')}</nav>
    <div class="header-actions"><select class="language-select" id="language-select" aria-label="语言 / Language"><option value="zh">中文</option><option value="en">EN</option></select><button class="icon-button" id="search-open" type="button" aria-label="搜索" title="搜索 (⌘/Ctrl K)">${icon('search')}</button><button class="icon-button" id="theme-toggle" type="button" aria-label="切换主题" title="切换主题">${icon('monitor')}</button><button class="icon-button mobile-menu-button" id="menu-toggle" type="button" aria-label="打开导航" aria-expanded="false">${icon('menu')}</button></div>
  </div><nav class="mobile-nav shell" id="mobile-nav" aria-label="移动导航" hidden>${nav.map(([id, name, href]) => `<a class="${page === id ? 'active' : ''}" href="${href}" ${page === id ? 'aria-current="page"' : ''}>${name}</a>`).join('')}</nav>`;
  const footer = document.getElementById('site-footer');
  if (footer) footer.innerHTML = `<div class="shell footer-vision"><div><p class="section-label">LONG TERM / 长期方向</p><h2><span>在技术与现实问题之间，</span><span>持续建立连接。</span></h2></div><div class="footer-interests"><span>Computer Science</span><span>Software Engineering</span><span>Artificial Intelligence</span><span>Financial Technology</span></div></div><div class="shell footer-grid"><div><a class="wordmark" href="index.html"><img class="brand-logo" src="assets/brand-logo-96.webp" alt="" width="32" height="32" loading="lazy" decoding="async"><span>AndrewYU<span class="wordmark-dot">.</span></span></a><p>探索技术，理解世界。</p></div><div><strong>探索</strong><a href="apps.html">应用中心</a><a href="navigator.html">网站导航</a></div><div><strong>关于</strong><a href="about.html">关于我</a></div><div><strong>链接</strong><a href="https://github.com/AndrewYuZhenYu" target="_blank" rel="noopener noreferrer">GitHub</a><a href="mailto:zhenyu_yu@outlook.com">zhenyu_yu@outlook.com</a><a href="mailto:andrewyuhq@gmail.com">andrewyuhq@gmail.com</a><a href="mailto:25531089@bjtu.edu.cn">25531089@bjtu.edu.cn</a></div></div><div class="shell footer-base"><span>© ${new Date().getFullYear()} AndrewYU</span><span>用好奇心持续建设。</span></div>`;
  const languageSelect = document.getElementById('language-select');
  try { languageSelect.value = localStorage.getItem('andrewyu.language') === 'en' ? 'en' : 'zh'; } catch { languageSelect.value = 'zh'; }
  languageSelect.addEventListener('change', () => { try { localStorage.setItem('andrewyu.language', languageSelect.value); } catch {} location.reload(); });
  const menuButton = document.getElementById('menu-toggle');
  menuButton?.addEventListener('click', () => {
    const panel = document.getElementById('mobile-nav');
    panel.hidden = !panel.hidden;
    menuButton.setAttribute('aria-expanded', String(!panel.hidden));
    menuButton.setAttribute('aria-label', panel.hidden ? '打开导航' : '关闭导航');
    menuButton.innerHTML = icon(panel.hidden ? 'menu' : 'close');
  });
  const themeButton = document.getElementById('theme-toggle');
  const themeChoices = ['system', 'light', 'dark'];
  function applyTheme() {
    const pref = window.portalStore?.snapshot().prefs.theme || 'system';
    const dark = pref === 'dark' || (pref === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeButton.innerHTML = icon(pref === 'system' ? 'monitor' : pref === 'light' ? 'sun' : 'moon');
    themeButton.title = `主题：${pref === 'system' ? '跟随系统' : pref === 'light' ? '浅色' : '深色'}；点击切换`;
  }
  themeButton?.addEventListener('click', () => {
    const current = window.portalStore.snapshot().prefs.theme || 'system';
    window.portalStore.setPref('theme', themeChoices[(themeChoices.indexOf(current) + 1) % themeChoices.length]);
    applyTheme();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
  applyTheme();
  const dialog = document.createElement('dialog');
  dialog.className = 'search-dialog';
  dialog.innerHTML = `<div class="search-field">${icon('search')}<input id="global-search" type="search" placeholder="搜索项目、应用、网站或页面" aria-label="全局搜索" autocomplete="off"><button type="button" class="icon-button" id="search-close" aria-label="关闭搜索">${icon('close')}</button></div><div class="search-results" id="search-results"></div><div class="search-hint">按 Esc 关闭 · 仅搜索公开内容与此浏览器保存的条目</div>`;
  document.body.append(dialog);
  const searchInput = dialog.querySelector('#global-search');
  const results = dialog.querySelector('#search-results');
  function addResult(label, detail, href, local = false) {
    const link = document.createElement('a');
    link.href = href;
    link.className = 'search-result';
    if (/^https?:\/\//.test(href)) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    const title = document.createElement('strong'); title.textContent = label;
    const subtitle = document.createElement('span'); subtitle.textContent = detail;
    link.append(title, subtitle);
    if (local) link.addEventListener('click', () => setTimeout(() => window.portalStore.recordVisit(local), 0));
    results.append(link);
  }
  function search(query) {
    const q = query.trim().toLocaleLowerCase();
    results.replaceChildren();
    if (!q) { const empty = document.createElement('p'); empty.className = 'search-empty'; empty.textContent = '输入关键词，快速找到项目、应用和页面。'; results.append(empty); return; }
    const matches = (text) => String(text || '').toLocaleLowerCase().includes(q);
    let count = 0;
    const bilingual = parts => parts.flatMap(part => [part, window.portalI18n.translate(part)]).join(' ');
    (window.siteContent?.projects || []).filter(p => matches(bilingual([p.name,p.english,p.description,p.category]))).forEach(p => { addResult(p.name, '项目介绍', `project.html?project=${encodeURIComponent(p.slug)}`); count++; });
    window.portalStore.snapshot().items.filter(i => matches(bilingual([i.title,i.description,i.url]))).slice(0, 15).forEach(i => { addResult(i.title, i.kind === 'app' ? '应用 · 本机条目' : '网站 · 本机条目', i.url, i.id); count++; });
    nav.filter(([, label]) => matches(bilingual([label]))).forEach(([, label, href]) => { addResult(label, '网站页面', href); count++; });
    if (!count) { const empty = document.createElement('p'); empty.className = 'search-empty'; empty.textContent = '没有找到匹配的内容。'; results.append(empty); }
  }
  function openSearch() { if (!dialog.open) dialog.showModal(); searchInput.value = ''; search(''); searchInput.focus(); }
  document.getElementById('search-open')?.addEventListener('click', openSearch);
  dialog.querySelector('#search-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  searchInput.addEventListener('input', () => search(searchInput.value));
  document.addEventListener('keydown', event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch(); } });
  window.portalUI = { icon, itemIcon, itemImage, setIconPreview, nav, openSearch };
})();
