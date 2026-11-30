(function () {
  const icon = window.portalUI.icon;
  const topics = document.getElementById('knowledge-topics');
  if (topics) {
    [
      ['code','计算机科学','编程语言、数据结构、算法、系统、软件工程与人工智能。'],
      ['grid','数学与自然科学','高等数学、线性代数、离散数学、概率统计与大学物理。'],
      ['book','人文社科','经济、金融、会计、管理、心理、法学与政治学。'],
      ['languages','语言学习','英语、词汇体系和语言表达的长期积累。'],
      ['compass','专题研究','金融科技、金融计算、人工智能与全球金融体系。']
    ].forEach(([glyph,title,description]) => {
      const card = document.createElement('article'); card.className='topic-card';
      card.innerHTML = icon(glyph);
      const heading=document.createElement('h3'); heading.textContent=title;
      const text=document.createElement('p'); text.textContent=description;
      card.append(heading,text); topics.append(card);
    });
  }
  document.querySelectorAll('[data-icon]').forEach(node => { node.innerHTML = icon(node.dataset.icon); });
  const list = document.getElementById('resume-projects');
  if (list) window.siteContent.projects.forEach(project => {
    const item=document.createElement('li');
    const link=document.createElement('a'); link.href=`project.html?project=${encodeURIComponent(project.slug)}`; link.textContent=project.name;
    item.append(link, document.createTextNode(` — ${project.description}`)); list.append(item);
  });
  document.getElementById('print-resume')?.addEventListener('click', () => window.print());
})();
