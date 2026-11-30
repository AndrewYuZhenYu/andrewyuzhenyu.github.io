(function () {
  const content = window.siteContent;
  const grid = document.getElementById('project-grid');
  const filters = document.getElementById('project-filters');
  const categories = ['全部', ...new Set(content.projects.map(p => p.category.split(' · ')[0]))];
  let active = '全部';
  const make = (tag, className, text) => { const node=document.createElement(tag); node.className=className; if(text!==undefined) node.textContent=text; return node; };
  function external(label,url,secondary=false) { const a=make('a',secondary?'secondary':'',label); a.href=url; a.target='_blank'; a.rel='noopener noreferrer'; return a; }
  function card(project) {
    const node=make('article','project-card');
    const head=make('div','project-head'); head.append(make('span','project-icon',project.symbol),make('span','status','已上线'));
    const main=make('div','project-main'); main.append(make('h3','',project.name),make('p','project-english',project.english),make('p','',project.description));
    const tags=make('div','tag-row'); project.features.forEach(x=>tags.append(make('span','chip',x)));
    const links=make('div','project-links'); const detail=make('a','','查看介绍'); detail.href=`project.html?project=${encodeURIComponent(project.slug)}`;
    links.append(detail,external('访问网站',project.url,true));
    if(project.alternate) links.append(external('备用入口',project.alternate,true));
    links.append(external('GitHub',project.source,true));
    node.append(head,main,tags,links); return node;
  }
  categories.forEach(category=>{
    const button=make('button',category===active?'active':'',category); button.type='button';
    button.addEventListener('click',()=>{active=category; render();}); filters.append(button);
  });
  function render(){
    const query=document.getElementById('project-search').value.trim().toLowerCase();
    const shown=content.projects.filter(p=>(active==='全部'||p.category.startsWith(active))&&`${p.name} ${p.english} ${p.description} ${p.features.join(' ')}`.toLowerCase().includes(query));
    grid.replaceChildren(...shown.map(card)); document.getElementById('project-empty').hidden=shown.length>0;
    [...filters.children].forEach(button=>button.classList.toggle('active',button.textContent===active));
  }
  document.getElementById('project-search').addEventListener('input',render);
  render();
  const upcoming=document.getElementById('upcoming-grid');
  content.upcomingProjects.forEach(p=>{
    const card=make('article','project-card'); const head=make('div','project-head'); head.append(make('span','project-icon',p.name.slice(0,1)),make('span','status status-muted','资料待补充'));
    const main=make('div','project-main'); main.append(make('h3','',p.name),make('p','project-english',p.category),make('p','',p.description)); card.append(head,main); upcoming.append(card);
  });
})();
