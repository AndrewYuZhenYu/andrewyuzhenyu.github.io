const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const window = {};
const context = { window, document: { addEventListener() {} }, localStorage: { getItem: () => 'en' } };
vm.runInNewContext(fs.readFileSync(path.join(root, 'i18n.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'content.js'), 'utf8'), context);
const translate = window.portalI18n.translate;
const chinese = /[\u4e00-\u9fff]/;

test('all shipped page copy has an English translation', () => {
  const missing = [];
  for (const file of fs.readdirSync(root).filter(name => name.endsWith('.html'))) {
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    for (const [, raw] of html.matchAll(/>([^<>]+)</g)) {
      const value = raw.trim();
      if (value === '中文' || !chinese.test(value)) continue;
      if (chinese.test(translate(value))) missing.push(`${file}: ${value.slice(0, 55)}`);
    }
  }
  assert.deepEqual(missing, []);
});

test('all published project descriptions translate to English', () => {
  const missing = [];
  const fields = ['name', 'category', 'description'];
  for (const project of window.siteContent.projects) {
    const strings = [...fields.map(field => project[field]), ...project.features,
      ...['lead', 'overview', 'audience', 'note'].map(field => project.detail[field]),
      ...project.detail.highlights.flatMap(item => [item.title, item.text]), ...project.detail.steps];
    strings.filter(value => chinese.test(value) && chinese.test(translate(value)))
      .forEach(value => missing.push(`${project.slug}: ${value.slice(0, 55)}`));
  }
  assert.deepEqual(missing, []);
});

test('dynamic controls and page titles translate', () => {
  assert.equal(translate('知栈 · AndrewYU'), 'Knowledge Base · AndrewYU');
  assert.equal(translate('删除知栈'), 'Delete Knowledge Base');
  assert.equal(translate('访问 3 次'), 'Visited 3 times');
});
