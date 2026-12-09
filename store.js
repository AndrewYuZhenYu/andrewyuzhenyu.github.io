/* Browser-local portal data. Nothing here is an authentication boundary. */
(function () {
  const KEY = 'andrewyu.portal.v1';
  const projects = window.siteContent?.projects || [];
  const links = window.siteContent?.links || [];
  const seedCategories = [
    ['self', '自研应用'], ['ai', 'AI 工具'], ['development', '软件开发'],
    ['research', '科研资源'], ['press-cn', '国内报刊'], ['press-global', '海外报刊'],
    ['finance', '金融经济'], ['learning', '教育学习'],
    ['news', '新闻资讯'], ['cloud', '云端服务'], ['tools', '实用工具'], ['other', '其他']
  ];
  const clone = value => JSON.parse(JSON.stringify(value));
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  const validUrl = url => {
    try { const parsed = new URL(url); return ['http:', 'https:'].includes(parsed.protocol); }
    catch { return false; }
  };
  const seedItem = (project, index) => ({
    id: `project-${project.slug}`, title: project.name, url: project.url,
    description: project.description, categoryId: 'self', kind: 'app',
    projectSlug: project.slug, pinned: index < 2, favorite: false,
    showHome: true, order: index, visits: 0, lastVisited: null
  });
  const seedLinks = links.map((link, index) => ({
    id: index === 0 ? 'github' : index < 4 ? `link-${index}` : `site-${new URL(link.url).host}${new URL(link.url).pathname}`.replace(/[^a-z0-9]+/gi, '-').replace(/-$/, ''),
    title: link.title, url: link.url, description: link.detail || '',
    categoryId: link.categoryId || 'development', kind: 'site', projectSlug: '',
    pinned: false, favorite: index === 0, showHome: false,
    order: index, visits: 0, lastVisited: null
  }));
  const publicSeedItems = [...projects.map(seedItem), ...seedLinks];
  function initial() {
    return {
      version: 1,
      hiddenSeedIds: [],
      hiddenSeedCategoryIds: [],
      categories: seedCategories.map(([id, name], order) => ({ id, name, order })),
      items: publicSeedItems.map(clone),
      prefs: { theme: 'system', view: 'grid', collapsed: {}, appView: 'grid' }
    };
  }
  let persistent = true;
  let state = initial();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.version === 1 && Array.isArray(parsed.categories) && Array.isArray(parsed.items)) {
        state = parsed;
        state.items.forEach(item => { delete item.iconUrl; });
        state.hiddenSeedIds ||= [];
        state.hiddenSeedCategoryIds ||= [];
        state.prefs ||= { theme: 'system', view: 'grid', collapsed: {}, appView: 'grid' };
        state.prefs.collapsed ||= {};
        const oldNames = { ai: '人工智能', research: '学术研究' };
        state.categories.forEach(category => {
          if (category.name === oldNames[category.id]) category.name = seedCategories.find(([id]) => id === category.id)[1];
        });
        for (const [id, name] of seedCategories) {
          if (!state.hiddenSeedCategoryIds.includes(id) && !state.categories.some(c => c.id === id)) state.categories.push({ id, name, order: state.categories.length });
        }
        publicSeedItems.forEach(item => {
          if (state.hiddenSeedIds.includes(item.id) || state.items.some(existing => existing.id === item.id)) return;
          const added = clone(item);
          if (added.id === 'project-personal-digital-library') {
            const pdfline = state.items.find(existing => existing.id === 'project-pdfline' && existing.categoryId === added.categoryId);
            if (pdfline) added.order = pdfline.order - 0.5;
          }
          state.items.push(added);
        });
      }
    }
  } catch { persistent = false; }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); persistent = true; }
    catch { persistent = false; }
    window.dispatchEvent(new CustomEvent('portal:datachange'));
    return persistent;
  }
  function fail(message) { throw new Error(message); }
  function cleanText(value, max = 160) { return String(value ?? '').trim().slice(0, max); }
  function normalizeItem(input, prior) {
    const title = cleanText(input.title, 80);
    const url = cleanText(input.url, 2000);
    if (!title) fail('请输入名称。');
    if (!validUrl(url)) fail('网址必须以 https:// 或 http:// 开头。');
    const categoryId = state.categories.some(c => c.id === input.categoryId) ? input.categoryId : 'other';
    return {
      id: prior?.id || (/^custom-[a-f0-9-]{36}$/i.test(input.id || '') && !state.items.some(item => item.id === input.id) ? input.id : uid()), title, url, description: cleanText(input.description, 240),
      categoryId, kind: input.kind === 'app' ? 'app' : 'site',
      projectSlug: cleanText(prior?.projectSlug || input.projectSlug, 80),
      pinned: !!input.pinned, favorite: !!input.favorite, showHome: !!input.showHome,
      order: prior?.order ?? state.items.filter(i => i.categoryId === categoryId).length,
      visits: prior?.visits || 0, lastVisited: prior?.lastVisited || null
    };
  }
  function upsertItem(input) {
    const index = state.items.findIndex(i => i.id === input.id);
    const normalized = normalizeItem(input, index >= 0 ? state.items[index] : null);
    if (index >= 0) state.items[index] = normalized; else state.items.push(normalized);
    save();
    return normalized.id;
  }
  function deleteItem(id) {
    if (publicSeedItems.some(item => item.id === id) && !state.hiddenSeedIds.includes(id)) state.hiddenSeedIds.push(id);
    state.items = state.items.filter(i => i.id !== id); save();
  }
  function upsertCategory(input) {
    const name = cleanText(input.name, 40);
    if (!name) fail('请输入分类名称。');
    if (state.categories.some(c => c.name === name && c.id !== input.id)) fail('分类名称已存在。');
    const existing = state.categories.find(c => c.id === input.id);
    if (existing) existing.name = name;
    else state.categories.push({ id: uid(), name, order: state.categories.length });
    save();
  }
  function deleteCategory(id) {
    if (id === 'other') fail('“其他”分类不能删除。');
    if (seedCategories.some(([seedId]) => seedId === id) && !state.hiddenSeedCategoryIds.includes(id)) state.hiddenSeedCategoryIds.push(id);
    state.items.forEach(item => { if (item.categoryId === id) item.categoryId = 'other'; });
    state.categories = state.categories.filter(c => c.id !== id);
    delete state.prefs.collapsed[id];
    save();
  }
  function moveCategory(id, direction) {
    const sorted = [...state.categories].sort((a, b) => a.order - b.order);
    const index = sorted.findIndex(c => c.id === id), next = index + direction;
    if (next < 0 || next >= sorted.length) return;
    [sorted[index], sorted[next]] = [sorted[next], sorted[index]];
    sorted.forEach((c, order) => { c.order = order; });
    save();
  }
  function moveCategoryTo(id, targetId) {
    if (id === targetId) return;
    const sorted = [...state.categories].sort((a, b) => a.order - b.order);
    const sourceIndex = sorted.findIndex(c => c.id === id);
    const targetIndex = sorted.findIndex(c => c.id === targetId);
    if (sourceIndex < 0 || targetIndex < 0) return;
    const [entry] = sorted.splice(sourceIndex, 1);
    sorted.splice(sorted.findIndex(c => c.id === targetId), 0, entry);
    sorted.forEach((c, order) => { c.order = order; });
    save();
  }
  function moveItem(id, targetId) {
    if (id === targetId) return;
    const item = state.items.find(i => i.id === id);
    const target = state.items.find(i => i.id === targetId);
    if (!item || !target) return;
    item.categoryId = target.categoryId;
    const list = state.items.filter(i => i.categoryId === target.categoryId && i.id !== id).sort((a, b) => a.order - b.order);
    list.splice(list.findIndex(i => i.id === targetId), 0, item);
    list.forEach((entry, order) => { entry.order = order; });
    save();
  }
  function moveItemToCategory(id, categoryId) {
    const item = state.items.find(i => i.id === id);
    if (!item || !state.categories.some(c => c.id === categoryId)) return;
    item.categoryId = categoryId;
    item.order = state.items.filter(i => i.categoryId === categoryId).length;
    save();
  }
  function recordVisit(id) {
    const item = state.items.find(i => i.id === id);
    if (!item) return;
    item.visits = (item.visits || 0) + 1;
    item.lastVisited = new Date().toISOString();
    save();
  }
  function setPref(key, value) { state.prefs[key] = value; save(); }
  function setCollapsed(id, value) { state.prefs.collapsed[id] = !!value; save(); }
  function restore(data) {
    if (!data || data.version !== 1 || !Array.isArray(data.categories) || !Array.isArray(data.items)) fail('备份格式不正确。');
    const categories = data.categories.map((c, order) => ({ id: cleanText(c.id, 80) || uid(), name: cleanText(c.name, 40), order }));
    if (!categories.some(c => c.id === 'other')) categories.push({ id: 'other', name: '其他', order: categories.length });
    const old = state;
    state = { version: 1, categories, items: [], hiddenSeedIds: Array.isArray(data.hiddenSeedIds) ? data.hiddenSeedIds : [], hiddenSeedCategoryIds: Array.isArray(data.hiddenSeedCategoryIds) ? data.hiddenSeedCategoryIds : [], prefs: data.prefs && typeof data.prefs === 'object' ? data.prefs : old.prefs };
    state.prefs.collapsed ||= {};
    try { state.items = data.items.map(input => normalizeItem(input, { ...input, id: cleanText(input.id, 100) || uid() })); }
    catch (error) { state = old; throw error; }
    save();
  }
  function importBookmarks(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const anchors = [...doc.querySelectorAll('a[href]')];
    const existing = new Set(state.items.map(item => item.url));
    let count = 0;
    for (const anchor of anchors) {
      const url = anchor.getAttribute('href');
      if (!validUrl(url) || existing.has(url)) continue;
      state.items.push(normalizeItem({ title: anchor.textContent.trim() || new URL(url).hostname,
        url, description: '从浏览器书签导入', categoryId: 'other', kind: 'site' }));
      existing.add(url); count++;
    }
    save();
    return count;
  }
  window.portalStore = {
    snapshot: () => clone(state), persistent: () => persistent, validUrl,
    upsertItem, deleteItem, upsertCategory, deleteCategory, moveCategory, moveCategoryTo,
    moveItem, moveItemToCategory, recordVisit, setPref, setCollapsed, restore,
    importBookmarks, exportJson: () => JSON.stringify(state, null, 2)
  };
})();
