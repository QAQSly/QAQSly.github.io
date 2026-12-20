# QAQSly 学习记录（VitePress）

一个基于 [VitePress](https://vitepress.dev/) 的 Markdown 学习笔记站，部署到 `https://qaqsly.github.io/`（仓库 `QAQSly/QAQSly.github.io`）。

## 本地 / Codespaces 里跑起来

```bash
npm install
npm run docs:dev      # 本地开发，默认 http://localhost:5173
npm run docs:build    # 构建到 docs/.vitepress/dist
npm run docs:preview  # 预览构建结果
```

## 目录结构

```
docs/
├─ .vitepress/config.mts     # 站点配置：标题、导航、侧边栏、搜索
├─ index.md                  # 首页
├─ notes/
│  ├─ index.md
│  ├─ graphics/              # 图形学
│  ├─ unity/                 # Unity
│  └─ server/                # 服务端
├─ public/                   # 静态资源（图片、favicon 等，原样复制到产物）
└─ ...
package.json
.github/workflows/deploy.yml # 点击发布后构建并部署 Pages
```

## 加一篇新笔记（自动进侧边栏）

侧边栏由 `vitepress-sidebar` 自动扫描 `docs/notes/` 生成，**不用改 `config.mts`**：

1. 在 `docs/notes/<分类>/` 下新建 `xxx.md`（文件名用英文 + 短横线，如 `ray-tracing.md`）
2. 文件里第一行写 `# 标题`（或 frontmatter 写 `title: 标题`），侧边栏显示的就是这个标题
3. 分类分组名来自该分类的 `index.md` 的一级标题（如 `# 图形学`）；没有 `index.md` 就用文件夹名
4. 新建分类：建一个文件夹 + 一个 `index.md`（`# 分类名`）
5. `npm run docs:dev` 会实时刷新侧边栏；提交推送只保存修改；在网页后台点击“发布网站”后部署

排序：`sortMenusByFrontmatterOrder` 已开启。分类顺序由该分类 `index.md` 的 frontmatter `order` 决定（图形学 1 / Unity 2 / 服务端 3），同一分类下的文章也可在 frontmatter 写 `order` 控制先后（数字小的在前，缺省 0）。文件夹始终排在文件前面（`sortFolderTo: 'top'`）。

## 网页写作后台

1. 打开 [Pages CMS](https://app.pagescms.org)，使用 GitHub 登录，并将它连接到 `QAQSly/QAQSly.github.io`。首次连接需要仓库所有者授权；只选择这个博客仓库即可。
2. 选择 `main` 分支，进入“文章与分类”。打开对应分类目录，新建或编辑文章。新建时可指定英文文件名，例如 `my-note.md`。
3. 编辑标题和 Markdown 正文。正文建议以 `# 标题` 开头。Markdown 编辑器保留 VitePress 提示块、代码组、公式和 Mermaid 原始语法。
4. 点击 Save 保存到 GitHub。此时可以换电脑登录继续编辑，线上博客不会更新。未点击 Save 的浏览器本地草稿不会跨设备同步。
5. 在“图片”中上传图片，正文使用 `![说明](/uploads/文件名.png)`。
6. 准备好后点击“发布网站”，确认发布全部已保存的修改，并查看运行状态。成功后刷新博客。

保存和发布分开：保存仍由后台自动产生 Git 提交，不需要手动操作 Git。发布是整站发布，会包含 main 上所有已保存的修改，不是只发布当前文章。当前没有单篇文章的独立草稿/发布开关。

仓库是公开的：未发布到博客的已保存内容，也能在 GitHub 源码和历史中看到；这里的“未发布”不代表私密。

文章和分类的链接由文件路径决定，重命名或删除后要同步修改引用它们的链接。首页和笔记总目录会自动扫描全部文章；分类 index.md 里额外手写的文章列表仍需手动更新。

如果后台暂时不可用，可在 GitHub 的 Actions 页面选择 `Deploy VitePress site to Pages`，点击 Run workflow，并选择 main。日常推送不再自动部署。

后台配置在 `.pages.yml`；内容仍保存在仓库中，博客仍由 GitHub Pages 托管。首页导航的“写作后台”链接指向外部编辑服务，访客不会因此取得编辑权限。

## 说明

- 项目部署在用户主页仓库（`用户名.github.io`），所以不需要设置 `base`；如果以后放到子仓库（`用户名.github.io/项目名`），要在 `config.mts` 里加 `base: '/项目名/'`。
- `lastUpdated` 依赖 git 历史，工作流里已用 `fetch-depth: 0` 拉取完整历史。
- 图片放 `docs/public/`，页面里写 `/img.png` 即可。

## 已开启的功能

| 功能 | 实现 | 用法 |
|---|---|---|
| 代码高亮 | VitePress 内置 Shiki（`github-light` / `github-dark`） | ` ```ts `、行高亮 ` ```ts{2,4} `、行号、`::: code-group` |
| 数学公式 | VitePress 内置 `markdown.math: true` + `markdown-it-mathjax3@^4` | `$E=mc^2$` 行内、`$$ ... $$` 块级 |
| Mermaid 图 | `vitepress-plugin-mermaid` + `mermaid@11` | ` ```mermaid ` 代码块 |
| 评论 | `@giscus/vue`，挂在 `theme/Layout.vue` 的 `doc-after` 插槽 | 所有文档页底部自动出现；单页关闭：frontmatter 写 `comments: false` |
| 侧边栏 | `vitepress-sidebar` | 自动扫描 `docs/notes/`，按文件夹分组，加文件即出现 |

> 注意：`markdown-it-mathjax3` 必须用 **^4.x**（VitePress 1.6 的 peer 依赖要求），装 5.x 会导致 `npm install` 报 ERESOLVE。

### Giscus 还需要做的三步

1. 仓库 **Settings → Features → 勾选 Discussions**
2. 打开 https://github.com/apps/giscus ，点 Install，选择 `QAQSly/QAQSly.github.io`
3. 打开 https://giscus.app ，填 `QAQSly/QAQSly.github.io`，mapping 选 `pathname`，选一个分类（例如 `Announcements`），复制生成的
   `categoryId`（形如 `DIC_kwDO…`）填到 `docs/.vitepress/components/Giscus.vue` 的 `categoryId`
   （`repoId` 已填好为 `R_kgDOOWXvLA`，`category` 填分类名）

改完并保存后，点击“发布网站”，等 Actions 部署完成即可看到评论区。

## 常见问题

- **本地 `npm install` 报 peer 冲突**：确认 `package.json` 里 `markdown-it-mathjax3` 是 `^4.3.2`。
- **评论区空白**：检查 Discussions 是否开启、giscus app 是否装到这个仓库、`categoryId` 是否填对。
- **Mermaid 不渲染**：确认代码块标记是 `mermaid`，且 `config.mts` 用 `withMermaid(defineConfig({...}))` 包裹。


## 首页自动目录

首页的分类卡片和最近更新列表由 `docs/notes/` 自动生成，保存后点击“发布网站”即可刷新，无需手动填写 features。

- 一级文件夹成为分类，子文件夹中的文章归入该一级分类；根目录的独立文章列入“其他笔记”。空分类显示 0 篇。
- 分类名称优先读取该目录 `index.md` 的 title 或一级标题，缺省使用文件夹名；description 显示为分类说明，order 控制顺序。
- 不要求新分类必须有 index.md。分类入口跳到自动生成的笔记总目录，避免不存在的分类首页造成 404。
- 文章使用 title（缺省读取一级标题或文件名），description 显示在首页文章卡片和总目录中。
- “最近更新”显示最近修改的 6 篇文章，按 Git 提交时间排序；index.md 不作为文章。未提交文件没有时间，不会使用检出时间冒充更新时间。
- 首页介绍仍在 docs/index.md 的 hero 中编辑。下方主题名称随目录自动更新。

目录逻辑测试：`node --test tests/catalog.test.mjs`；完整构建：`npm run docs:build`。