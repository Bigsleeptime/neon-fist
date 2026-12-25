![小鹏出击 II · Neon Break II，持剑主角与战锤首领在天台对峙](assets/images/cover.jpg)
![发发突围 II · Neon Break II，持剑主角与战锤首领在天台对峙](assets/images/cover.jpg)

<div align="center">

# 东明突围 II · Neon Break II

**[▶ 在线试玩](https://r414999895-source.github.io/neon-fist/)　 · 　[↓ 下载 ZIP](https://github.com/r414999895-source/neon-fist/archive/refs/heads/main.zip)　 · 　[武器与闯关指南](docs/guide.md)　 · 　[反馈问题](https://github.com/r414999895-source/neon-fist/issues/new?template=bug_report.md)**

单人横版格斗　 / 　电脑键盘　 / 　HTML5　 / 　支持离线

</div>

从落日天台打到极夜之巅，击败 40 名敌人。捡起对手掉落的武器，必杀技也会随之改变。用长枪突围，或等敌人围上来，再用战锤一击震开。

## 第一局怎么玩

1. 用电脑浏览器打开[在线版](https://r414999895-source.github.io/neon-fist/)，切到英文输入法，点击游戏画面或按回车。
2. 开局按 **E** 捡起长剑。用 **W / S** 和敌人站到同一排，靠近后按住 **J** 连击。
3. 留意左上角的能量条。等敌人排成一线，按 **L** 释放「裂光斩」。

**想离线玩？** [下载压缩包](https://github.com/r414999895-source/neon-fist/archive/refs/heads/main.zip)，全部解压后双击文件夹里的 `index.html`。无需安装软件，也可以只把这个文件发给朋友。

![月影花园战斗画面，主角使用双刃，翼弓手的箭雨即将落在红圈内](assets/images/battle.jpg)

*第五关 · 月影花园。红圈是翼弓手的箭雨落点，看到预警就往圈外走。*

## 键盘操作

| 按键 | 动作 | 按键 | 动作 |
| --- | --- | --- | --- |
| <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | 移动 | <kbd>J</kbd> | 攻击，按住连击 |
| <kbd>K</kbd> | 跳跃躲避 | <kbd>L</kbd> | 满能量释放必杀 |
| <kbd>E</kbd> | 拾取或交换武器 | <kbd>P</kbd> | 暂停或继续 |
| <kbd>Enter</kbd> | 开始或战败后重试本关 | <kbd>R</kbd> | 从第一关重开 |

> 进度只在当前页面保留。临时离开请按 **P**，刷新或关闭页面会清空进度。

## 想了解更多？

- [八种武器与首领打法](docs/guide.md) · 查看耐久、弹药和各关补给。
- [版本记录](CHANGELOG.md) · 查看第二版新增内容。
- [提出玩法建议](https://github.com/r414999895-source/neon-fist/issues/new?template=feature_request.md) · 说说你希望下一关加入什么。

## 开发与协作

游戏源码在 [src](src/)，根目录的 [index.html](index.html) 是可独立运行的成品。开发使用 Node.js 22 或 24，无需安装依赖。

```sh
node scripts/build.mjs
node scripts/build.mjs --check
node --test
```

[目录说明](docs/development.md) · [贡献指南](CONTRIBUTING.md) · [行为准则](CODE_OF_CONDUCT.md) · [安全报告](SECURITY.md) · [MIT 许可证](LICENSE)
分支测试ashdaoisdhnaosdo