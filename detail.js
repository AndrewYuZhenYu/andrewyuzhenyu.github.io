const projectId = new URLSearchParams(location.search).get('project');
const project = (window.siteContent?.projects || []).find(item => item.slug === projectId);

function detailElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function detailLink(label, url, className) {
  const node = detailElement('a', className, label);
  node.href = url;
  node.target = '_blank';
  node.rel = 'noopener noreferrer';
  return node;
}

document.getElementById('year').textContent = new Date().getFullYear();

if (!project) {
  document.title = '未找到项目 · AndrewYU';
  document.getElementById('project-name').textContent = '未找到这个项目';
  document.getElementById('project-lead').textContent = '这个链接可能已经改变。请返回主页查看现有作品。';
  document.querySelector('.detail-overview').hidden = true;
  document.querySelector('.detail-features').hidden = true;
  document.querySelector('.detail-steps').hidden = true;
  document.querySelector('.detail-art').hidden = true;
} else {
  const detail = project.detail;
  document.title = `${project.name} · AndrewYU`;
  document.querySelector('meta[name="description"]').content = detail.lead;
  document.getElementById('project-category').textContent = project.category;
  document.getElementById('project-name').textContent = project.name;
  document.getElementById('project-english').textContent = project.english;
  document.getElementById('project-lead').textContent = detail.lead;
  document.getElementById('project-symbol').textContent = project.symbol;
  document.getElementById('project-overview').textContent = detail.overview;
  document.getElementById('project-audience').textContent = detail.audience;
  document.getElementById('project-note').textContent = detail.note;

  const actions = document.getElementById('project-actions');
  actions.append(detailLink('访问网站', project.url, 'button button-light'));
  if (project.alternate) actions.append(detailLink('备用入口', project.alternate, 'detail-action-secondary'));
  actions.append(detailLink('GitHub 源码', project.source, 'detail-action-secondary'));
  if (project.readme) actions.append(detailLink('阅读 README', project.readme, 'detail-action-secondary'));

  const highlights = document.getElementById('project-highlights');
  detail.highlights.forEach((item, index) => {
    const card = detailElement('article', 'detail-feature');
    card.append(detailElement('span', 'feature-mark', String(index + 1).padStart(2, '0')),
      detailElement('h3', '', item.title), detailElement('p', '', item.text));
    highlights.append(card);
  });

  const steps = document.getElementById('project-steps');
  detail.steps.forEach(item => steps.append(detailElement('li', '', item)));
}
