import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'
import { withSidebar } from 'vitepress-sidebar'

// ---- 侧边栏：自动扫描 docs/notes/ 生成，加文件不用改这里 ----
// 在 docs/notes/<分类>/ 下新建 .md 就会自动出现在侧边栏；
// 分类名取该文件夹 index.md 的标题（没有 index.md 时用文件夹名）。
const notesSidebarOptions = [
  {
    documentRootPath: 'docs',
    scanStartPath: 'notes',
    resolvePath: '/notes/',
    useTitleFromFileHeading: true,     // 标题取文件里的 # 标题
    useTitleFromFrontmatter: true,     // 或 frontmatter 的 title
    useFolderTitleFromIndexFile: true, // 分组名取该文件夹 index.md 的标题
    useFolderLinkFromIndexFile: true,  // 点击分组名跳转到 index.md
    hyphenToSpace: true,
    collapsed: false,
    sortFolderTo: 'top',               // 文件夹排前面，文件排后面
    sortMenusByFrontmatterOrder: true  // 按 frontmatter 的 order 排序（数字小的在前，缺省 0）
  }
]

const vitePressOptions = {
  lang: 'zh-CN',
  title: 'QAQSly 的学习记录',
  description: '图形学 / Unity / 服务端 / 工具',
  lastUpdated: true,

  // 代码块：Shiki 高亮 + 行号 + 亮/暗主题（VitePress 内置）
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    lineNumbers: true,
    // 数学公式：$...$ 行内、$$...$$ 块级（VitePress 1.6 内置，自动用 markdown-it-mathjax3）
    math: true
  },

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '笔记', link: '/notes/' },
      { text: '写作后台', link: 'https://app.pagescms.org' },
      { text: 'GitHub', link: 'https://github.com/QAQSly' }
    ],

    search: {
      provider: 'local'
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/QAQSly' }
    ],

    editLink: {
      pattern: 'https://github.com/QAQSly/QAQSly.github.io/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    }
  }
}

export default withMermaid(
  defineConfig(withSidebar(vitePressOptions, notesSidebarOptions))
)
