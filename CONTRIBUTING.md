# 参与霓虹突围

玩家可直接[反馈游戏问题](https://github.com/r414999895-source/neon-fist/issues/new?template=bug_report.md)或[提出玩法建议](https://github.com/r414999895-source/neon-fist/issues/new?template=feature_request.md)。请先搜索已有讨论。安全问题请走[私下报告流程](SECURITY.md)。

## 第一次修改游戏

1. Fork 仓库，克隆自己的副本，创建一个分支，例如 `git switch -c fix/weapon-hud`。
2. 使用 Node.js 22 或 24。在[目录说明](docs/development.md)中找到对应源码，例如调整武器耐久应改 `src/config.js`。
3. 在仓库根目录执行以下命令，无需安装依赖。

```sh
node scripts/build.mjs
node scripts/build.mjs --check
node --test
```

4. 双击根目录的 `index.html`，确认离线能玩。进入第一关，按 E 拾剑、J 攻击、K 跳跃、L 释放必杀，再按 P 暂停和继续。
5. 检查 `git diff`，一起提交修改的源码和生成的 `index.html`。推送分支，向原仓库的 `main` 发起 Pull Request，说明改动与测试结果。

只改文档时无需重新生成游戏。请保持相对链接有效，不要提交账号信息、密钥、临时文件或未经授权的素材。参与讨论前请阅读[行为准则](CODE_OF_CONDUCT.md)。
