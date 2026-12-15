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
.github/workflows/deploy.yml # 推送到 main 后自动构建并部署 Pages
```

## 加一篇新笔记（自动进侧边栏）

侧边栏由 `vitepress-sidebar` 自动扫描 `docs/notes/` 生成，**不用改 `config.mts`**：

1. 在 `docs/notes/<分类>/` 下新建 `xxx.md`（文件名用英文 + 短横线，如 `ray-tracing.md`）
2. 文件里第一行写 `# 标题`（或 frontmatter 写 `title: 标题`），侧边栏显示的就是这个标题
3. 分类分组名来自该分类的 `index.md` 的一级标题（如 `# 图形学`）；没有 `index.md` 就用文件夹名
4. 新建分类：建一个文件夹 + 一个 `index.md`（`# 分类名`）
5. `npm run docs:dev` 会实时刷新侧边栏；提交推送后 Actions 自动部署

排序：`sortMenusByFrontmatterOrder` 已开启。分类顺序由该分类 `index.md` 的 frontmatter `order` 决定（图形学 1 / Unity 2 / 服务端 3），同一分类下的文章也可在 frontmatter 写 `order` 控制先后（数字小的在前，缺省 0）。文件夹始终排在文件前面（`sortFolderTo: 'top'`）。

## 部署到 QAQSly.github.io（覆盖现有 Hexo 站点）

> 原来的仓库里只有 Hexo 生成的 HTML，没有源工程。覆盖前先留一手：

1. **备份**：在 GitHub 仓库页的 branch 下拉里新建 `legacy-hexo` 分支（从 `main` 建），旧站点内容永久保留在该分支。
2. **切 Pages 来源**：仓库 `Settings → Pages → Build and deployment → Source` 选 **GitHub Actions**。
3. 打开该仓库的 **Codespaces**，在终端里清掉旧产物、放进本项目文件：

   ```bash
   # 删除除 .git 以外的所有文件
   find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +

   # 把本项目文件放进来（例如上传 zip 后 unzip，或从本机拖入）
   unzip ../qa-learning-notes.zip -d .     # 注意解压后若多了一层目录，把里面的文件移上来

   git add -A
   git commit -m "feat: switch site to VitePress learning notes"
   git push origin main
   ```

4. 仓库 **Actions** 页看 `Deploy VitePress site to Pages` 跑完（约 1–2 分钟），刷新 `https://qaqsly.github.io/`。
5. 首次切到 GitHub Actions 时，Pages 会重新部署一次；如果访问出现 404，等 Actions 跑完再刷。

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

改完 commit + push，等 Actions 部署完即可看到评论区。

## 常见问题

- **本地 `npm install` 报 peer 冲突**：确认 `package.json` 里 `markdown-it-mathjax3` 是 `^4.3.2`。
- **评论区空白**：检查 Discussions 是否开启、giscus app 是否装到这个仓库、`categoryId` 是否填对。
- **Mermaid 不渲染**：确认代码块标记是 `mermaid`，且 `config.mts` 用 `withMermaid(defineConfig({...}))` 包裹。

