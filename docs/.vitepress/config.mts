import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(
  defineConfig({
    lang: 'zh-CN',
    title: 'QAQSly 的学习记录',
    description: '图形学 / Unity / 服务端 / 工具',
    lastUpdated: true,

    // 代码块：Shiki 高亮 + 行号 + 亮/暗主题（无需额外配置，VitePress 内置）
    markdown: {
      theme: { light: 'github-light', dark: 'github-dark' },
      lineNumbers: true,
      // 数学公式：$...$ 行内、$$...$$ 块级。VitePress 1.6 内置支持（自动使用 markdown-it-mathjax3）
      math: true
    },

    themeConfig: {
      nav: [
        { text: '首页', link: '/' },
        { text: '笔记', link: '/notes/' },
        { text: 'GitHub', link: 'https://github.com/QAQSly' }
      ],

      sidebar: {
        '/notes/': [
          {
            text: '示例',
            items: [
              { text: '格式示例（代码/公式/Mermaid）', link: '/notes/demo-syntax' }
            ]
          },
          {
            text: '图形学',
            items: [
              { text: '渲染管线', link: '/notes/graphics/rendering-pipeline' },
              { text: 'Shader 基础', link: '/notes/graphics/shader-basics' }
            ]
          },
          {
            text: 'Unity',
            items: [
              { text: 'RendererFeature', link: '/notes/unity/renderer-feature' }
            ]
          },
          {
            text: '服务端',
            items: [
              { text: 'Epoll 服务器', link: '/notes/server/epoll-server' }
            ]
          }
        ]
      },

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
  })
)
