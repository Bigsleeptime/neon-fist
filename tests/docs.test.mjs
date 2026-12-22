import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
test('仓库文档的相对链接和图片路径有效', () => {
  for (const folder of ['.', 'docs', '.github', '.github/ISSUE_TEMPLATE']) {
    for (const name of readdirSync(resolve(root, folder)).filter(n => n.endsWith('.md'))) {
      const file = resolve(root, folder, name);
      const md = readFileSync(file, 'utf8');
      for (const [, href] of md.matchAll(/\]\(([^)\s]+)\)/g)) {
        if (/^(https?:|mailto:|#)/.test(href)) continue;
        const path = resolve(dirname(file), decodeURIComponent(href.split('#')[0]));
        assert.ok(existsSync(path), name + ' 链接失效 ' + href);
      }
    }
  }
});
