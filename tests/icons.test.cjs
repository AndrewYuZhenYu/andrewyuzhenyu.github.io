const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');

test('every public navigation item has a bundled 128px PNG', () => {
  const context = { window: {}, localStorage: { getItem: () => null, setItem() {} }, crypto: require('node:crypto').webcrypto, URL, CustomEvent: class {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'content.js'), 'utf8'), context);
  vm.runInNewContext(fs.readFileSync(path.join(root, 'store.js'), 'utf8'), context);
  const ids = context.window.portalStore.snapshot().items.map(item => item.id);
  assert.equal(ids.length, 75);
  for (const id of ['default', ...ids]) {
    const file = path.join(root, 'assets/nav-icons', `${id}.png`);
    assert.ok(fs.existsSync(file), `missing icon: ${id}`);
    const data = fs.readFileSync(file);
    assert.equal(data.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${id} is not PNG`);
    assert.equal(data.readUInt32BE(16), 128, `${id} width`);
    assert.equal(data.readUInt32BE(20), 128, `${id} height`);
  }
});

test('owner upload replaces the repository PNG using its current SHA', async () => {
  const calls = [];
  const context = {
    window: {},
    fetch: async (url, options) => {
      calls.push({ url, options });
      return options.method === 'PUT'
        ? { ok: true, status: 200, json: async () => ({ content: { path: 'assets/nav-icons/github.png' }, commit: { sha: 'new-sha' } }) }
        : { ok: true, status: 200, json: async () => ({ sha: 'old-sha' }) };
    }
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'github-icons.js'), 'utf8'), context);
  const sha = await context.window.portalGithubIcons.upload('github', 'GitHub', 'data:image/png;base64,YWJj', 'secret-token');
  assert.equal(sha, 'new-sha');
  assert.equal(calls.length, 2);
  assert.match(calls[0].url, /\/assets\/nav-icons\/github\.png\?ref=main$/);
  assert.equal(calls[1].options.method, 'PUT');
  const body = JSON.parse(calls[1].options.body);
  assert.equal(body.sha, 'old-sha');
  assert.equal(body.content, 'YWJj');
  assert.equal(body.branch, 'main');
  assert.equal(calls[1].options.headers.Authorization, 'Bearer secret-token');
  assert.doesNotMatch(calls[1].options.body, /secret-token/);
});
