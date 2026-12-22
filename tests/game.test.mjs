import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];

// 使用固定随机序列模拟一局。只验证游戏逻辑，画面和音效由人工试玩确认。
function simulate(script) {
  let seed = 42;
  const math = Object.create(Math);
  math.random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const pen = new Proxy({}, { get: () => () => pen });
  const controls = new Map();
  const document = { getElementById(id) {
    assert.ok(html.includes('id="' + id + '"'), '缺少控件 ' + id);
    if (!controls.has(id)) controls.set(id, {getContext: () => pen});
    return controls.get(id);
  }};
  runInNewContext(code + '\n' + script, {
    document, window: {}, performance: {now: () => 0},
    requestAnimationFrame() {}, Math: math, assert
  }, {timeout: 10000});
}

test('离线入口、开始、拾剑、攻击、暂停和重试', () => {
  assert.doesNotMatch(html, /<(script|link|img|audio)\b[^>]*(src|href)\s*=/i);
  simulate(`
    draw();
    const press = code => {
      const ev = {code, preventDefault() {}};
      window.onkeydown(ev); window.onkeyup(ev);
      if (mode === 'play') step(1/60);
    };
    press('Enter'); assert.equal(mode, 'play');
    press('KeyE'); assert.equal(hero.w, 1);
    press('KeyJ'); assert.equal(hero.ammo, 15);
    press('KeyP'); assert.equal(mode, 'pause');
    press('KeyP'); assert.equal(mode, 'play');
    for(let i=0;i<6000&&mode==='play';i++) step(1/60);
    assert.equal(mode,'lost');
    press('Enter'); assert.equal(hero.h,120); assert.equal(stage,0);
  `);
});

test('八种武器的双方必杀与耐久耗尽', () => simulate(`
  assert.equal(weapons.length,8);
  for(let w=0;w<8;w++){
    start(); hero.w=w; hero.ammo=weapons[w][4];
    const b=fighter(300,415,w,300); mobs=[b];
    cast(hero,area(hero)); magic(.01); draw();
    assert.ok(b.h<300,skills[w]);
    hero.inv=0; hero.x=225; b.dir=-1; casts=[];
    cast(b,area(b)); magic(.01); assert.ok(hero.h<120,skills[w]);
    if(w){hero.ammo=1;attack(hero);assert.equal(hero.w,0)}
  }
`));

test('模拟连续闯过八关并击倒全部 40 名敌人', () => simulate(`
  start();
  for(let i=0;i<26000 && mode!=='won';i++){
    if(mode==='lost') retry();
    const b=mobs.slice().sort((a,b)=>abs(a.x-hero.x)-abs(b.x-hero.x))[0];
    keys={};
    if(b){
      keys.J=abs(b.x-hero.x)<weapons[hero.w][2]&&abs(b.y-hero.y)<32;
      keys.W=b.y<hero.y-5; keys.S=b.y>hero.y+5;
      keys.D=b.x>hero.x+65; keys.A=b.x<hero.x-65;
      if(abs(b.x-hero.x)<120&&hero.energy>=100) pressed.L=true;
      if(mobs.some(x=>x.ult&&x.wind<.26)) pressed.K=true;
    }
    if(near()&&(!hero.w||hero.ammo<4)) pressed.E=true;
    step(1/60); if(i%60===0) draw();
  }
  assert.equal(mode,'won'); assert.equal(stage,7); assert.equal(kills,40);
`));
