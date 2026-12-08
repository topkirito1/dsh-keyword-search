# 发布到 dsh-market

这个仓库已经可以发布。dsh-market 的插件列表来自精选仓库
[awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)，
安装时优先使用 npm 包。所以完整发布 = GitHub 公开仓库 + npm 包 + 精选仓库 PR。

当前已完成：包名 `dsh-keyword-search`（npm 上未被占用）、MIT 协议、双语 README、
本地 git 初始化与首个提交（`785b53d`）。

剩下需要账号授权的三步，按顺序执行。

## 1. 创建 GitHub 仓库

打开 <https://github.com/new>：

- Repository name：`dsh-keyword-search`
- 可见性：**Public**
- 不要勾选 README / .gitignore / license（仓库里已经有了）

创建后在仓库目录执行（把 `<OWNER>` 换成你的 GitHub 用户名）：

```powershell
cd C:\Users\liuyan\Documents\deepseek-harness\default-workspace\dsh-keyword-search
git remote add origin https://github.com/<OWNER>/dsh-keyword-search.git
git push -u origin main
```

> 推送时 Git 会弹窗要求登录 GitHub（Git Credential Manager 的 OAuth 流程），
> 用你自己的账号授权即可。不要把密码发给任何人。

推送完成后，把仓库地址补进 `package.json`：

```json
"repository": { "type": "git", "url": "git+https://github.com/<OWNER>/dsh-keyword-search.git" },
"homepage": "https://github.com/<OWNER>/dsh-keyword-search#readme",
"bugs": { "url": "https://github.com/<OWNER>/dsh-keyword-search/issues" }
```

然后 `git add package.json && git commit -m "chore: add repository metadata" && git push`。

## 2. 发布 npm 包

本机 npm 默认 registry 是 npmmirror，**发布必须显式指向 npmjs**：

```powershell
cd C:\Users\liuyan\Documents\deepseek-harness\default-workspace\dsh-keyword-search
npm login --registry=https://registry.npmjs.org/
npm publish --registry=https://registry.npmjs.org/ --access public
```

发布前可用 `npm pack --dry-run --json` 检查包内容（应包含 client.js、index.js、
cordis.patch.yml、locale、icon.svg、README、LICENSE、CHANGELOG）。

发布成功后验证：

```powershell
npm view dsh-keyword-search --registry=https://registry.npmjs.org/ version
```

## 3. 提交到 awesome-dsh-plugin（dsh-market 的目录源）

1. Fork <https://github.com/awesome-dsh-plugin/awesome-dsh-plugin>。
2. 按仓库 `contributing.md` 的条目格式，在 **UI 增强 / UI Enhancements** 分类下新增一行，
   指向 `https://github.com/<OWNER>/dsh-keyword-search`。
   可用的中英文一句话描述：
   - 中文：在对话内按 `Ctrl+F` 搜索关键字，支持类型筛选、折叠内容自动展开并跳转。
   - English: Keyword search inside the current DSH conversation with `Ctrl+F`,
     type filters, and jump-to-match that expands folded content.
3. 提 PR，等维护者合并。dsh-market 的目录由 CI 每日从该仓库重建，
   合并后一般一天内出现在市场里。

## 4. 切换安装来源

发布后，用 npm 版本替换本地链接版本：

```powershell
dsh plugin --profile desktop add dsh-keyword-search
```

然后在 **插件** 里停用本地开发用的 `@local/conversation-search`，避免出现两个搜索按钮。

## 安全提醒

- 本次对话里曾出现 GitHub 密码明文，请立即修改密码并开启两步验证。
- npm 账号也建议开启 2FA；发布时使用 `npm login` 的交互式授权，不要把 token 发到对话里。
- 可选：在 npm 包设置里配置 GitHub Actions Trusted Publishing，之后打 tag 自动发布，
  仓库里不需要保存任何 token。
