(function () {
  const { icon, itemIcon } = window.portalUI;
  const projects = window.siteContent.projects;
  const appTarget = document.getElementById('home-apps');
  function makeApp(item) {
    const anchor = document.createElement('a');
    anchor.className = 'app-tile'; anchor.href = item.url; anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';
    const symbol = document.createElement('span'); symbol.className = `tile-icon tone-${item.projectSlug || item.categoryId || 'other'}`;
    if (item.iconUrl) { const image = document.createElement('img'); image.src = item.iconUrl; image.alt = ''; image.onerror = () => { symbol.innerHTML = itemIcon(item); }; symbol.append(image); }
    else symbol.innerHTML = itemIcon(item);
    const title = document.createElement('strong'); title.textContent = item.title;
    const description = document.createElement('p'); description.textContent = item.description;
    const meta = document.createElement('span'); meta.className = 'tile-meta'; meta.textContent = '打开应用';
    anchor.append(symbol, title, description, meta);
    anchor.addEventListener('click', () => setTimeout(() => window.portalStore.recordVisit(item.id), 0));
    return anchor;
  }
  function renderApps() {
    const items = window.portalStore.snapshot().items.filter(item => item.kind === 'app' && item.showHome).sort((a,b) => Number(b.pinned) - Number(a.pinned) || a.order - b.order).slice(0, 8);
    appTarget.replaceChildren(...items.map(makeApp));
    document.getElementById('home-apps-empty').hidden = items.length > 0;
  }
  function renderProjects() {
    const target = document.getElementById('home-projects');
    target.replaceChildren();
    projects.slice(0, 2).forEach(project => {
      const card = document.createElement('article'); card.className = 'project-card';
      const head = document.createElement('div'); head.className = 'project-head';
      const symbol = document.createElement('span'); symbol.className = `project-icon tone-${project.slug}`; symbol.innerHTML = itemIcon(project);
      const status = document.createElement('span'); status.className = 'status'; status.textContent = '已上线'; head.append(symbol,status);
      const main = document.createElement('div'); main.className = 'project-main';
      const name = document.createElement('h3'); name.textContent = project.name;
      const english = document.createElement('p'); english.className = 'project-english'; english.textContent = project.english;
      const desc = document.createElement('p'); desc.textContent = project.description;
      main.append(name,english,desc);
      const tags = document.createElement('div'); tags.className = 'tag-row'; project.features.forEach(feature => { const tag = document.createElement('span'); tag.className = 'chip'; tag.textContent = feature; tags.append(tag); });
      const links = document.createElement('div'); links.className = 'project-links';
      const detail = document.createElement('a'); detail.href = `project.html?project=${encodeURIComponent(project.slug)}`; detail.textContent = '查看项目';
      const visit = document.createElement('a'); visit.href = project.url; visit.textContent = '访问网站'; visit.className = 'secondary'; visit.target = '_blank'; visit.rel = 'noopener noreferrer';
      links.append(detail,visit); card.append(head,main,tags,links); target.append(card);
    });
  }
  document.querySelectorAll('[data-icon]').forEach(node => { node.innerHTML = icon(node.dataset.icon); });
  renderApps(); renderProjects();
  window.addEventListener('portal:datachange', renderApps);
})();
