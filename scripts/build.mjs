import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8').replace(/\r\n/g, '\n');
const modules = ['config', 'game', 'combat', 'render', 'main'];
const js = modules.map(name => read('src/' + name + '.js').trimEnd()).join('\n');
const css = read('src/style.css').trimEnd();
const template = read('src/page.html');
for (const tag of ['{{STYLE}}', '{{GAME}}']) {
  if (template.split(tag).length !== 2) throw new Error('模板占位符有误 ' + tag);
}
const html = template.replace('{{STYLE}}', () => css).replace('{{GAME}}', () => js);
const dest = new URL('index.html', root);
if (process.argv.includes('--check')) {
  if (read('index.html') !== html) {
    console.error('源码与发布文件不同步。请运行 node scripts/build.mjs 并提交 index.html。');
    process.exitCode = 1;
  } else console.log('单文件与源码一致');
} else {
  writeFileSync(dest, html);
  console.log('已生成', fileURLToPath(dest));
}
