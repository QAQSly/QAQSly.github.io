import test from 'node:test'
import assert from 'node:assert/strict'
import { buildCatalog } from '../docs/.vitepress/data/catalog.mjs'

const page = (url, frontmatter = {}, src = '') => ({ url, frontmatter, src })

test('discovers new and nested notes without index pages, and preserves empty folders', () => {
  const catalog = buildCatalog([
    page('/notes/', { title: '全部' }),
    page('/notes/graphics/', { title: '图形学', order: 1, description: '图形笔记' }),
    page('/notes/graphics/nested/shader.html', {}, '# Shader'),
    page('/notes/c/test.html', { title: '测试标题', description: '111' }),
    page('/notes/demo.html', { title: '示例' })
  ], ['graphics', 'c', 'empty'], path => path === 'c/test.md' ? 200 : 100)
  assert.equal(catalog.total, 3)
  assert.equal(catalog.categories[0].title, '图形学')
  assert.equal(catalog.categories[0].articles[0].title, 'Shader')
  assert.equal(catalog.categories.find(c => c.name === 'empty').articles.length, 0)
  assert.equal(catalog.latest[0].title, '测试标题')
  assert.equal(catalog.latest[0].description, '111')
  assert.equal(catalog.categories.find(c => c.name === 'c').url, '/notes/#category-c')
  assert.ok(!catalog.latest.some(article => article.title === '全部'))
})

test('category anchors handle Unicode and latest ordering is stable without git dates', () => {
  const catalog = buildCatalog([
    page('/notes/%E4%B8%AD%E6%96%87/index.html', { title: '中文分类' }),
    page('/notes/%E4%B8%AD%E6%96%87/a.html', { title: '笔记' }),
    page('/notes/z.html', { title: 'Z' })
  ])
  const category = catalog.categories.find(c => c.name === '中文')
  assert.equal(decodeURIComponent(category.url.split('#')[1]), category.id)
  assert.equal(catalog.total, 2)
  assert.ok(catalog.latest.every(article => article.updated === 0))
})
