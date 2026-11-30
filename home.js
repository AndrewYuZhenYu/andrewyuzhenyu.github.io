(function () {
  const { itemIcon } = window.portalUI;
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
  renderApps();
  window.addEventListener('portal:datachange', renderApps);
})();
