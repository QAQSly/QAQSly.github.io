import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'QAQSly 的学习记录',
  description: '图形学 / Unity / 服务端 / 工具',
  lastUpdated: true,

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '笔记', link: '/notes/' },
      { text: 'GitHub', link: 'https://github.com/QAQSly' }
    ],

    sidebar: {
      '/notes/': [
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
