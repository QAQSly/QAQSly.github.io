<script setup lang="ts">
import { withBase } from 'vitepress'
import { data } from '../data/notes.data'

defineProps<{ home?: boolean }>()
const dateLabel = (timestamp: number) => new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Shanghai'
}).format(timestamp)
</script>

<template>
  <div class="note-catalog" :class="{ 'home-catalog': home }">
    <template v-if="home">
      <section aria-labelledby="categories-heading">
        <div class="section-heading">
          <h2 id="categories-heading">按分类阅读</h2>
          <span>{{ data.categories.length }} 个分类 · {{ data.total }} 篇笔记</span>
        </div>
        <div class="category-grid">
          <a v-for="category in data.categories" :key="category.id" class="category-card" :href="withBase(category.url)">
            <h3>{{ category.title }}</h3>
            <p v-if="category.description">{{ category.description }}</p>
            <span>{{ category.articles.length }} 篇笔记 <span aria-hidden="true">→</span></span>
          </a>
        </div>
      </section>
      <section aria-labelledby="latest-heading">
        <div class="section-heading">
          <h2 id="latest-heading">最近更新</h2>
          <a :href="withBase('/notes/')">全部笔记 →</a>
        </div>
        <div class="article-grid">
          <a v-for="article in data.latest" :key="article.url" class="article-card" :href="withBase(article.url)">
            <div class="article-meta">
              <span>{{ article.category }}</span>
              <time v-if="article.updated" :datetime="new Date(article.updated).toISOString()">{{ dateLabel(article.updated) }}</time>
            </div>
            <h3>{{ article.title }}</h3>
            <p v-if="article.description">{{ article.description }}</p>
            <span class="read-link">阅读全文 →</span>
          </a>
        </div>
        <p v-if="!data.latest.length" class="empty-message">还没有文章。</p>
      </section>
    </template>
    <template v-else>
      <section v-for="category in data.categories" :key="category.id" class="catalog-group">
        <h2 :id="category.id">{{ category.title }} <span class="count">{{ category.articles.length }} 篇</span></h2>
        <p v-if="category.description">{{ category.description }}</p>
        <ul v-if="category.articles.length" class="article-list">
          <li v-for="article in category.articles" :key="article.url">
            <a :href="withBase(article.url)">{{ article.title }}</a>
            <p v-if="article.description">{{ article.description }}</p>
          </li>
        </ul>
        <p v-else class="empty-message">这个分类还没有文章。</p>
      </section>
    </template>
  </div>
</template>

<style scoped>
.home-catalog { max-width: 1152px; margin: 0 auto; padding: 0 24px; }
.home-catalog section + section { margin-top: 48px; }
.section-heading { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }
.section-heading h2 { font-size: 24px; font-weight: 600; letter-spacing: -.4px; }
.section-heading > span, .article-meta, .count { color: var(--vp-c-text-2); font-size: 13px; }
.section-heading > a, .read-link { color: var(--vp-c-brand-1); font-size: 14px; }
.category-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.category-card, .article-card { display: block; border: 1px solid var(--vp-c-divider); border-radius: 12px; padding: 24px; transition: border-color .2s; overflow-wrap: anywhere; }
.category-card { background: var(--vp-c-bg-soft); }
.category-card:hover, .article-card:hover { border-color: var(--vp-c-brand-1); }
.category-card:focus-visible, .article-card:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.category-card h3, .article-card h3 { font-size: 18px; line-height: 1.5; font-weight: 600; }
.category-card > span { display: block; margin-top: 12px; color: var(--vp-c-text-2); font-size: 13px; }
.category-card p, .article-card p { color: var(--vp-c-text-2); font-size: 14px; line-height: 1.7; margin-top: 8px; }
.article-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.article-meta { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.read-link { display: block; margin-top: 16px; }
.catalog-group h2 { scroll-margin-top: 96px; }
.count { margin-left: 8px; font-weight: 400; }
.article-list li + li { margin-top: 16px; }
.article-list p { margin: 4px 0 0; color: var(--vp-c-text-2); }
.empty-message { color: var(--vp-c-text-2); }
@media (min-width: 960px) { .home-catalog { padding: 0 32px; } }
@media (max-width: 639px) { .article-grid { grid-template-columns: 1fr; } .category-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .category-card, .article-card { padding: 18px; } }
@media (prefers-reduced-motion: reduce) { .category-card, .article-card { transition: none; } }
</style>
