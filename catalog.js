(function () {
  const store = window.portalStore;
  const { icon, itemIcon } = window.portalUI;
  const mode = document.body.dataset.page;
  const isApps = mode === 'apps';
  const $ = id => document.getElementById(id);
  const make = (tag, className = '', text) => { const node = document.createElement(tag); node.className = className; if (text !== undefined) node.textContent = text; return node; };
  const prefs = store.snapshot().prefs;
  const viewKey = isApps ? 'appView' : 'view';
  const sortKey = isApps ? 'appSort' : 'navSort';
  $('catalog-sort').value = prefs[sortKey] || 'custom';
  if (!isApps) $('favorite-only').checked = !!prefs.favoriteOnly;
  const itemDialog = make('dialog', 'editor-dialog');
  itemDialog.innerHTML = `<div class="editor-head"><h2 id="item-form-title">添加条目</h2><button class="icon-button" type="button" data-close aria-label="关闭">${icon('close')}</button></div><form class="editor-form" id="item-form"><label>名称<input class="control-input" name="title" maxlength="80" required></label><label>网址<input class="control-input" name="url" type="url" placeholder="https://" required></label><label class="full">简介<textarea name="description" maxlength="240" placeholder="这个入口可以做什么"></textarea></label><label>分类<select class="control-select" name="categoryId"></select></label><label>条目类型<select class="control-select" name="kind"><option value="app">应用</option><option value="site">网站</option></select></label><label class="full">自定义图标地址（可选）<input class="control-input" name="iconUrl" type="url" placeholder="https://example.com/icon.png"></label><div class="check-row"><label><input type="checkbox" name="favorite"> 收藏</label><label><input type="checkbox" name="pinned"> 置顶</label><label><input type="checkbox" name="showHome"> 显示在首页</label></div><p class="form-feedback" id="item-form-error" role="alert"></p><div class="form-actions"><button class="button button-outline" type="button" data-close>取消</button><button class="button button-primary" type="submit">保存</button></div></form>`;
  const categoryDialog = make('dialog', 'editor-dialog');
  categoryDialog.innerHTML = `<div class="editor-head"><h2 id="category-form-title">新建分类</h2><button class="icon-button" type="button" data-close aria-label="关闭">${icon('close')}</button></div><form class="editor-form" id="category-form"><label class="full">分类名称<input class="control-input" name="name" maxlength="40" required></label><p class="form-feedback" id="category-form-error" role="alert"></p><div class="form-actions"><button class="button button-outline" type="button" data-close>取消</button><button class="button button-primary" type="submit">保存</button></div></form>`;
  const confirmDialog = make('dialog', 'editor-dialog');
  confirmDialog.innerHTML = `<div class="editor-head"><h2>请确认操作</h2><button class="icon-button" type="button" data-close aria-label="关闭">${icon('close')}</button></div><div style="padding:20px 22px"><p id="confirm-message" style="margin:0"></p><div class="form-actions" style="margin-top:22px"><button class="button button-outline" type="button" data-close>取消</button><button class="button button-primary" type="button" id="confirm-yes">确认</button></div></div>`;
  document.body.append(itemDialog, categoryDialog, confirmDialog);
  for (const dialog of [itemDialog, categoryDialog, confirmDialog]) {
    dialog.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }
  function feedback(message, error = false) { const node=$('catalog-feedback'); node.textContent=message; node.classList.toggle('error',error); }
  function confirmAction(message, action) {
    $('confirm-message').textContent = message;
    $('confirm-yes').onclick = () => { confirmDialog.close(); action(); };
    confirmDialog.showModal();
  }
  function iconFor(item) {
    const box = make('span', `entry-icon tone-${item.projectSlug || item.categoryId || 'other'}`);
    const image = make('img');
    image.alt = '';
    if (item.iconUrl) { image.src = item.iconUrl; image.onerror = () => { box.innerHTML = itemIcon(item); }; box.append(image); }
    else box.innerHTML = itemIcon(item);
    return box;
  }
  function tiny(name, glyph, action, active = false) {
    const button = make('button', `tiny-button${active?' active':''}`); button.type='button'; button.title=name; button.setAttribute('aria-label',name); button.innerHTML=icon(glyph); button.addEventListener('click', action); return button;
  }
  function makeEntry(item, sortable) {
    const card=make('article','entry-card'); card.draggable=sortable;
    if (isApps) card.classList.add('app-entry');
    const head=make('div','entry-head'); const lines=make('div');
    const title=make('strong','entry-title',item.title); const url=make('span','entry-url',(()=>{try{return new URL(item.url).hostname;}catch{return item.url;}})());
    lines.append(title,url); head.append(iconFor(item),lines);
    const description=make('p','',item.description || '暂无简介');
    const tags=make('div','entry-tags');
    if(item.projectSlug) tags.append(make('span','entry-tag','自研项目'));
    if(item.pinned) tags.append(make('span','entry-tag','置顶'));
    if(item.visits) tags.append(make('span','entry-tag',`访问 ${item.visits} 次`));
    const actions=make('div','entry-actions');
    if (!isApps) {
      const visit=make('a','button button-outline button-small','打开'); visit.href=item.url; visit.target='_blank'; visit.rel='noopener noreferrer';
      visit.addEventListener('click',()=>setTimeout(()=>store.recordVisit(item.id),0)); actions.append(visit);
    }
    if(item.projectSlug){const detail=make('a','tiny-button');detail.href=`project.html?project=${encodeURIComponent(item.projectSlug)}`;detail.title='项目介绍';detail.setAttribute('aria-label',`${item.title}项目介绍`);detail.innerHTML=icon('book');actions.append(detail);}
    actions.append(tiny(`${item.title}：${item.favorite?'取消收藏':'收藏'}`,'star',()=>store.upsertItem({...item,favorite:!item.favorite}),item.favorite));
    actions.append(tiny(`${item.title}：${item.pinned?'取消置顶':'置顶'}`,'pin',()=>store.upsertItem({...item,pinned:!item.pinned}),item.pinned));
    actions.append(tiny(`编辑${item.title}`,'edit',()=>openItemDialog(item)));
    actions.append(tiny(`删除${item.title}`,'trash',()=>confirmAction(`删除“${item.title}”？此操作只影响当前浏览器，可通过备份恢复。`,()=>{store.deleteItem(item.id);feedback('条目已删除。');})));
    card.append(head,description,tags,actions);
    if (isApps) {
      const launch=make('a','entry-card-hit'); launch.href=item.url; launch.target='_blank'; launch.rel='noopener noreferrer'; launch.draggable=false;
      launch.setAttribute('aria-label',`打开${item.title}`);
      launch.addEventListener('click',()=>setTimeout(()=>store.recordVisit(item.id),0));
      card.prepend(launch);
    }
    card.addEventListener('dragstart',event=>{event.stopPropagation();event.dataTransfer.setData('text/portal-item',item.id);card.classList.add('dragging');});
    card.addEventListener('dragend',()=>card.classList.remove('dragging'));
    card.addEventListener('dragover',event=>{if(event.dataTransfer.types.includes('text/portal-item')){event.preventDefault();card.classList.add('drag-over');}});
    card.addEventListener('dragleave',()=>card.classList.remove('drag-over'));
    card.addEventListener('drop',event=>{const id=event.dataTransfer.getData('text/portal-item');if(id){event.preventDefault();event.stopPropagation();store.moveItem(id,item.id);feedback('条目顺序已更新。');}});
    return card;
  }
  function sorted(items) {
    const kind=$('catalog-sort').value;
    return [...items].sort((a,b)=>Number(b.pinned)-Number(a.pinned) ||
      (kind==='name' ? a.title.localeCompare(b.title,'zh-CN') :
       kind==='visits' ? (b.visits||0)-(a.visits||0) :
       kind==='recent' ? (Date.parse(b.lastVisited)||0)-(Date.parse(a.lastVisited)||0) :
       (a.order||0)-(b.order||0)));
  }
  function currentView(){return store.snapshot().prefs[viewKey]||'grid';}
  function makeGrid(items) {
    const grid=make('div',`catalog-grid ${currentView()}`);
    sorted(items).forEach(item=>grid.append(makeEntry(item,$('catalog-sort').value==='custom')));
    return grid;
  }
  function renderViewSwitch(){
    const target=$('view-switch'); target.replaceChildren();
    [['grid','grid','网格'],['compact','columns','紧凑'],['list','list','列表']].forEach(([value,glyph,label])=>{
      const button=make('button',currentView()===value?'active':'');button.type='button';button.title=label;button.setAttribute('aria-label',`${label}模式`);button.innerHTML=icon(glyph);
      button.addEventListener('click',()=>store.setPref(viewKey,value));target.append(button);
    });
  }
  function filtered(items) {
    const query=$('catalog-search').value.trim().toLocaleLowerCase();
    return items.filter(item=>[item.title,item.url,item.description].flatMap(value=>[value,window.portalI18n.translate(value)]).join(' ').toLocaleLowerCase().includes(query));
  }
  function renderApps(data) {
    const select=$('catalog-category'), previous=select.value;
    select.replaceChildren(new Option('全部分类',''));
    data.categories.sort((a,b)=>a.order-b.order).forEach(c=>select.add(new Option(c.name,c.id)));
    select.value=previous;
    const items=filtered(data.items.filter(i=>i.kind==='app' && (!select.value || i.categoryId===select.value)));
    $('catalog-items').replaceChildren(...sorted(items).map(item=>makeEntry(item,$('catalog-sort').value==='custom')));
    $('catalog-items').className=`catalog-grid ${currentView()}`;
    $('catalog-empty').hidden=items.length>0;
  }
  function renderRecent(data) {
    const target=$('recent-links'); target.replaceChildren();
    const recent=[...data.items].filter(i=>i.lastVisited).sort((a,b)=>Date.parse(b.lastVisited)-Date.parse(a.lastVisited)).slice(0,4);
    if(!recent.length)return;
    const section=make('section'); const heading=make('div','catalog-subhead'); heading.append(make('h2','','最近访问'),make('small','','记录仅保存在此浏览器'));
    const grid=make('div','catalog-grid compact'); recent.forEach(item=>grid.append(makeEntry(item,false)));
    section.append(heading,grid); target.append(section);
  }
  function renderNavigator(data) {
    renderRecent(data);
    const target=$('category-list'); target.replaceChildren();
    const favoriteOnly=$('favorite-only').checked;
    data.categories.sort((a,b)=>a.order-b.order).forEach(category=>{
      const all=data.items.filter(item=>item.categoryId===category.id);
      const items=filtered(all.filter(item=>!favoriteOnly||item.favorite));
      if($('catalog-search').value.trim()&&!items.length)return;
      const collapsed=data.prefs.collapsed[category.id] ?? (all.length===0);
      const panel=make('section',`category-panel${collapsed?' collapsed':''}`);
      const header=make('div','category-header');
      const toggle=make('button','category-toggle');toggle.type='button';toggle.setAttribute('aria-expanded',String(!collapsed));toggle.innerHTML=icon('chevron');toggle.append(make('span','',category.name));
      toggle.addEventListener('click',()=>store.setCollapsed(category.id,!collapsed));
      const count=make('span','category-count',String(items.length));
      const tools=make('div','category-tools');
      tools.append(tiny(`上移${category.name}`,'upload',()=>store.moveCategory(category.id,-1)),tiny(`下移${category.name}`,'download',()=>store.moveCategory(category.id,1)),tiny(`编辑${category.name}`,'edit',()=>openCategoryDialog(category)));
      if(category.id!=='other')tools.append(tiny(`删除${category.name}`,'trash',()=>confirmAction(`删除分类“${category.name}”？其中的 ${all.length} 个条目会移至“其他”。`,()=>store.deleteCategory(category.id))));
      header.append(toggle,count,tools);
      const body=make('div','category-body');
      if(items.length)body.append(makeGrid(items));
      else body.append(make('p','empty-state',favoriteOnly?'此分类没有收藏条目。':'此分类暂无网站。'));
      panel.append(header,body);
      panel.draggable=true;
      panel.addEventListener('dragstart',event=>{if(event.target!==panel)return;event.dataTransfer.setData('text/portal-category',category.id);});
      panel.addEventListener('dragover',event=>{if(event.dataTransfer.types.includes('text/portal-category')||event.dataTransfer.types.includes('text/portal-item')){event.preventDefault();panel.classList.add('drag-over');}});
      panel.addEventListener('dragleave',()=>panel.classList.remove('drag-over'));
      panel.addEventListener('drop',event=>{
        const itemId=event.dataTransfer.getData('text/portal-item');
        const categoryId=event.dataTransfer.getData('text/portal-category');
        if(itemId){event.preventDefault();store.moveItemToCategory(itemId,category.id);feedback('条目已移动到新分类。');}
        else if(categoryId){event.preventDefault();store.moveCategoryTo(categoryId,category.id);feedback('分类顺序已更新。');}
      });
      target.append(panel);
    });
    const fileTarget=$('file-list');fileTarget.replaceChildren();
    (window.siteContent.files||[]).forEach(file=>{
      const link=make('a','module-card');link.href=file.url;link.download='';link.innerHTML=icon('file');
      link.append(make('h3','',file.title),make('p','',file.detail));fileTarget.append(link);
    });
    $('files-section').hidden=fileTarget.children.length===0;
  }
  function render() {
    const data=store.snapshot();
    renderViewSwitch();
    if(isApps)renderApps(data);else renderNavigator(data);
    if(!store.persistent())feedback('浏览器阻止了本地保存；当前修改可能在关闭页面后丢失。',true);
  }
  function openItemDialog(item=null) {
    const form=$('item-form');form.reset();form.dataset.id=item?.id||'';
    $('item-form-title').textContent=item?'编辑条目':isApps?'添加应用':'添加网站';
    $('item-form-error').textContent='';
    const select=form.elements.categoryId;select.replaceChildren();
    store.snapshot().categories.sort((a,b)=>a.order-b.order).forEach(c=>select.add(new Option(c.name,c.id)));
    form.elements.title.value=item?.title||'';
    form.elements.url.value=item?.url||'';
    form.elements.description.value=item?.description||'';
    form.elements.categoryId.value=item?.categoryId||(isApps?'self':'other');
    form.elements.kind.value=item?.kind||(isApps?'app':'site');
    form.elements.iconUrl.value=item?.iconUrl||'';
    form.elements.favorite.checked=!!item?.favorite;
    form.elements.pinned.checked=!!item?.pinned;
    form.elements.showHome.checked=!!item?.showHome;
    itemDialog.showModal();form.elements.title.focus();
  }
  $('item-form').addEventListener('submit',event=>{
    event.preventDefault();const form=event.currentTarget;
    try{store.upsertItem({id:form.dataset.id||undefined,title:form.elements.title.value,url:form.elements.url.value,description:form.elements.description.value,categoryId:form.elements.categoryId.value,kind:form.elements.kind.value,iconUrl:form.elements.iconUrl.value,favorite:form.elements.favorite.checked,pinned:form.elements.pinned.checked,showHome:form.elements.showHome.checked});itemDialog.close();feedback('条目已保存到当前浏览器。');}
    catch(error){$('item-form-error').textContent=error.message;}
  });
  function openCategoryDialog(category=null){
    const form=$('category-form');form.reset();form.dataset.id=category?.id||'';$('category-form-title').textContent=category?'编辑分类':'新建分类';$('category-form-error').textContent='';form.elements.name.value=category?.name||'';categoryDialog.showModal();form.elements.name.focus();
  }
  $('category-form').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;try{store.upsertCategory({id:form.dataset.id||undefined,name:form.elements.name.value});categoryDialog.close();feedback('分类已保存。');}catch(error){$('category-form-error').textContent=error.message;}});
  $('catalog-add').addEventListener('click',()=>openItemDialog());
  $('category-add')?.addEventListener('click',()=>openCategoryDialog());
  $('catalog-search').addEventListener('input',render);
  $('catalog-category')?.addEventListener('change',render);
  $('catalog-sort').addEventListener('change',()=>store.setPref(sortKey,$('catalog-sort').value));
  $('favorite-only')?.addEventListener('change',()=>store.setPref('favoriteOnly',$('favorite-only').checked));
  $('catalog-export').addEventListener('click',()=>{
    const blob=new Blob([store.exportJson()],{type:'application/json'});const url=URL.createObjectURL(blob);
    const link=make('a');link.href=url;link.download=`andrewyu-portal-backup-${new Date().toISOString().slice(0,10)}.json`;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);feedback('JSON 备份已下载。');
  });
  $('catalog-import')?.addEventListener('click',()=>$('catalog-file').click());
  $('catalog-file')?.addEventListener('change',async event=>{
    const file=event.target.files?.[0];event.target.value='';if(!file)return;
    if(file.size>5*1024*1024){feedback('文件超过 5 MB，请先拆分后再导入。',true);return;}
    try{
      const text=await file.text();
      if(/\.json$/i.test(file.name)){
        const data=JSON.parse(text);
        confirmAction('恢复 JSON 备份会替换当前浏览器中的分类、条目和设置。建议先导出当前数据。',()=>{try{store.restore(data);feedback('备份已恢复。');}catch(error){feedback(error.message,true);}});
      }else if(/\.html?$/i.test(file.name)){
        const count=store.importBookmarks(text);feedback(`已从书签文件导入 ${count} 个新网站。`);
      }else feedback('仅支持 JSON 备份或浏览器 HTML 书签文件。',true);
    }catch(error){feedback(`导入失败：${error.message}`,true);}
  });
  window.addEventListener('portal:datachange',render);
  render();
})();
