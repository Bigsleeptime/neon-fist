# 目录和发布流程

[回到首页](../README.md) · [参与开发](../CONTRIBUTING.md) · [玩法指南](guide.md)

网页和离线版共用仓库根目录的 `index.html`。它由源码生成，内含样式、画面、音效和全部游戏逻辑。只想玩游戏时，无需下载开发工具。

| 要改什么 | 从哪里开始 |
| --- | --- |
| 页面按钮、提示、画布 | [src/page.html](../src/page.html) 和 [src/style.css](../src/style.css) |
| 武器数据、关卡配置和配色 | [src/config.js](../src/config.js) |
| 键盘操作、音效、物品与重试 | [src/game.js](../src/game.js) |
| 攻击判定、敌人行为、过关 | [src/combat.js](../src/combat.js) |
| 人物造型、场景和状态栏 | [src/render.js](../src/render.js) |
| 动画主循环 | [src/main.js](../src/main.js) |
| 首页封面和战斗预览 | [assets/images](../assets/images/) |
| 打包单文件 | [scripts/build.mjs](../scripts/build.mjs) |
| 自动检查 | [tests](../tests/) |
| 协作模板和工作流 | [.github](../.github/) |

## 修改示例

要试试耐久更高的长剑，打开 `src/config.js`，找到长剑一行，把第五项从 16 改成 20。运行 `node scripts/build.mjs`，打开根目录的游戏并按 E，核对右上角的耐久值。若决定保留改动，请同步更新攻略和测试中的预期值。

## 构建和发布

构建脚本按 config、game、combat、render、main 的顺序拼接脚本，再把脚本和 CSS 嵌入模板。各文件共享同一作用域。不要把新代码只写进生成文件，下次构建会覆盖它。

运行 `node scripts/build.mjs --check` 检查成品与源码是否同步，再用 `node --test` 检查游戏逻辑和文档。测试使用模拟画布和固定随机数，音效与画面仍需人工试玩。

GitHub Pages 从 `main` 根目录发布。合并前确认提交包含生成文件，发布后打开[在线版](https://r414999895-source.github.io/neon-fist/)复查。自动测试和 Pages 部署分别运行。项目不需要环境变量、密钥或外部运行时素材。
