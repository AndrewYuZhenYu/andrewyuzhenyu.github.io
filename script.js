const content = window.siteContent || { projects: [], links: [], files: [] };

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(label, url, className) {
  const node = element('a', className, label);
  node.href = url;
  if (/^https?:\/\//i.test(url)) {
    node.target = '_blank';
    node.rel = 'noopener noreferrer';
  } else {
    node.download = '';
  }
  return node;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  content.projects.forEach((project, index) => {
    const card = element('article', 'project-card');
    const top = element('div', 'project-top');
    top.append(element('span', 'project-symbol', project.symbol), element('span', 'project-category', project.category));
    const name = element('h3', '', project.name);
    const english = element('p', 'project-english', project.english);
    const description = element('p', 'project-description', project.description);
    const tags = element('div', 'project-tags');
    project.features.forEach(feature => tags.append(element('span', '', feature)));
    const actions = element('div', 'project-actions');
    actions.append(link('访问网站', project.url, 'project-primary'));
    if (project.alternate) actions.append(link('备用入口', project.alternate, 'project-secondary'));
    actions.append(link('源代码', project.source, 'project-secondary'));
    card.append(top, name, english, description, tags, actions);
    card.style.setProperty('--card-index', index);
    grid.append(card);
  });
}

function renderResources(items, id, file = false) {
  const target = document.getElementById(id);
  items.forEach(item => {
    const row = link('', item.url, 'resource-row');
    const text = element('span', 'resource-text');
    text.append(element('strong', '', item.title), element('small', '', item.detail));
    row.append(text, element('span', 'resource-icon', file ? 'FILE' : 'WEB'));
    target.append(row);
  });
  if (!items.length) target.append(element('p', 'empty-resource', '内容即将添加'));
}

renderProjects();
renderResources(content.links, 'extra-links');
renderResources(content.files, 'file-links', true);
document.getElementById('year').textContent = new Date().getFullYear();
