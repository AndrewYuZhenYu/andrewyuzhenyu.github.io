const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const contentSource = fs.readFileSync(path.join(root, 'content.js'), 'utf8');
const storeSource = fs.readFileSync(path.join(root, 'store.js'), 'utf8');

function loadPortal(saved = new Map()) {
  const window = { dispatchEvent() {} };
  const localStorage = {
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value)
  };
  const context = { window, localStorage, crypto: require('node:crypto').webcrypto, URL, Date, CustomEvent: class {}, DOMParser: class {} };
  vm.runInNewContext(contentSource, context);
  vm.runInNewContext(storeSource, context);
  return { store: window.portalStore, saved };
}

test('public projects and links appear as default entries', () => {
  const { store } = loadPortal();
  const state = store.snapshot();
  assert.equal(state.items.filter(item => item.kind === 'app').length, 5);
  assert.ok(state.items.find(item => item.id === 'project-personal-digital-library').order < state.items.find(item => item.id === 'project-pdfline').order);
  assert.equal(state.items.find(item => item.id === 'github').url, 'https://github.com/AndrewYuZhenYu');
  assert.equal(state.categories.length, 10);
});

test('new library appears before PDFLine in a saved four-project portal', () => {
  const saved = new Map();
  const oldState = loadPortal().store.snapshot();
  oldState.items = oldState.items.filter(item => item.id !== 'project-personal-digital-library');
  oldState.items.find(item => item.id === 'project-pdfline').order = 3;
  saved.set('andrewyu.portal.v1', JSON.stringify(oldState));
  const items = loadPortal(saved).store.snapshot().items.filter(item => item.kind === 'app').sort((a, b) => a.order - b.order);
  assert.ok(items.findIndex(item => item.id === 'project-personal-digital-library') < items.findIndex(item => item.id === 'project-pdfline'));
});

test('browser edits, category collapse and ordering persist independently', () => {
  const saved = new Map();
  const { store } = loadPortal(saved);
  const id = store.upsertItem({ title: '测试资源', url: 'https://example.com/', categoryId: 'ai', kind: 'site', favorite: true });
  store.setCollapsed('ai', true);
  store.moveItemToCategory(id, 'research');
  const reloaded = loadPortal(saved).store.snapshot();
  assert.equal(reloaded.items.find(item => item.id === id).categoryId, 'research');
  assert.equal(reloaded.items.find(item => item.id === id).favorite, true);
  assert.equal(reloaded.prefs.collapsed.ai, true);
  assert.equal(reloaded.prefs.collapsed.research, undefined);
});

test('deleted seeded entries and categories stay deleted after reload', () => {
  const saved = new Map();
  const { store } = loadPortal(saved);
  store.deleteItem('github');
  store.deleteCategory('finance');
  const reloaded = loadPortal(saved).store.snapshot();
  assert.equal(reloaded.items.some(item => item.id === 'github'), false);
  assert.equal(reloaded.categories.some(category => category.id === 'finance'), false);
});

test('rejects unsafe URL and invalid backup without losing current data', () => {
  const { store } = loadPortal();
  assert.throws(() => store.upsertItem({ title: 'bad', url: 'javascript:alert(1)', categoryId: 'other' }), /http/);
  const count = store.snapshot().items.length;
  assert.throws(() => store.restore({ version: 1, categories: [{ id: 'other', name: '其他' }], items: [{ title: 'bad', url: 'file:///private' }] }), /http/);
  assert.equal(store.snapshot().items.length, count);
});
