# QAQSly 的学习记录

个人技术笔记，记录图形学、Unity、服务端开发中的学习与实践。

[在线阅读](https://qaqsly.github.io/) · [笔记目录](https://qaqsly.github.io/notes/) · [写作后台](https://app.pagescms.org/)

文章以 Markdown 保存在仓库中，使用 VitePress 构建，通过 GitHub Pages 提供访问。Pages CMS 用于在线编辑内容，GitHub Actions 负责发布。

首页分类、笔记目录和侧边栏随内容自动生成；最近更新按文章的 Git 提交时间排序，展示最新修改的 6 篇笔记。站点支持全文搜索、代码高亮、数学公式、Mermaid 图表和 Giscus 评论。

## 本地运行

使用 Node.js 22，与部署环境保持一致。

```bash
git clone https://github.com/QAQSly/QAQSly.github.io.git
cd QAQSly.github.io
npm ci
npm run docs:dev
```

| 命令 | 用途 |
| --- | --- |
| `npm run docs:dev` | 启动开发服务器 |
| `npm run docs:build` | 构建静态站点 |
| `npm run docs:preview` | 预览构建结果 |
| `node --test tests/catalog.test.mjs` | 检查目录生成逻辑 |

构建产物位于 `docs/.vitepress/dist/`。文章更新时间依赖 Git 历史，部署工作流会拉取完整提交记录。

## 写作与发布

### 网页编辑

在 [Pages CMS](https://app.pagescms.org/) 中打开本仓库的 `main` 分支，通过“文章与分类”新建或修改文章，通过“图片”上传素材。新文章的文件名需要包含 `.md` 扩展名，例如 `rendering-notes.md`。

正文支持可视化编辑，可直接查看图片、标题、列表和表格，也可切换到 Markdown 源码。这里展示的是编辑器排版，不是博客主题的完整预览。包含公式、Mermaid、代码组或 Vue 组件的页面请从“源码编辑”入口修改；分类介绍页和格式示例也在该入口中。

“创建条目”或“保存”会将内容提交到 GitHub；准备上线时，点击“发布网站”。也可以在 [GitHub Actions](https://github.com/QAQSly/QAQSly.github.io/actions/workflows/deploy.yml) 中手动运行部署工作流。

发布会包含 `main` 上全部已保存的修改，普通提交不会触发部署。仓库为公开仓库，尚未发布到网站的内容也可在源码中查看。

### 内容约定

文章放在 `docs/notes/` 下，按目录分类。例如：

```markdown
---
title: 渲染管线笔记
description: 从顶点处理到片元输出，梳理一次绘制的主要阶段。
order: 1
---

# 渲染管线笔记

正文……
```

- `title` 用于目录和文章卡片；正文标题单独写在 Markdown 中。
- `description` 显示在首页文章卡片和笔记总目录中。
- `order` 控制分类内的文章顺序，数字小的在前。

首页按一级目录组织分类，子目录中的文章归入所属一级分类。分类的 `index.md` 可设置名称、说明和排序；没有该文件时使用目录名。根目录下的独立文章归入“其他笔记”。

图片保存在 `docs/public/uploads/`，正文使用 `![说明](/uploads/example.png)` 引用。文章地址由文件路径决定，重命名后需要更新已有引用。分类介绍页中手写的链接仍需自行维护。

## 项目结构

```text
.
├── .github/workflows/deploy.yml   # 手动发布流程
├── .pages.yml                    # 在线编辑后台配置
├── docs/
│   ├── index.md                  # 首页介绍
│   ├── notes/                    # 文章与分类
│   ├── public/uploads/           # 图片素材
│   └── .vitepress/
│       ├── config.mts            # 导航、搜索与侧边栏配置
│       ├── components/           # 目录、评论组件
│       ├── data/                 # 分类与最近更新的数据生成
│       └── theme/                # 页面布局与样式
└── tests/catalog.test.mjs        # 目录逻辑测试
```

首页介绍在 [`docs/index.md`](docs/index.md) 中修改，文章管理字段在 [`.pages.yml`](.pages.yml) 中配置。首页的分类卡片和最近更新列表由构建过程生成，无需逐条维护。
