import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import Giscus from '../components/Giscus.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    // 也可以在 Markdown 里手写 <Giscus /> 单独放评论区
    app.component('Giscus', Giscus)
  }
}
