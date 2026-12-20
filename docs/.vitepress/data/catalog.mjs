const compare = (a, b) => a.localeCompare(b, 'zh-CN')

export function buildCatalog(pages, folders = [], updatedAt = () => 0) {
  const entries = pages.map(page => {
    const path = decodeURIComponent(page.url).replace(/^\/notes\//, '').replace(/\.html$/, '.md')
    const normalized = !path || path.endsWith('/') ? `${path}index.md` : path
    const heading = page.src?.match(/^#\s+(.+)$/m)?.[1]?.trim()
    return {
      path: normalized,
      url: page.url,
      title: String(page.frontmatter.title || heading || normalized.split('/').pop().replace(/\.md$/, '')),
      description: String(page.frontmatter.description || ''),
      order: Number.isFinite(Number(page.frontmatter.order)) ? Number(page.frontmatter.order) : 1000,
      updated: updatedAt(normalized),
      isIndex: normalized === 'index.md' || normalized.endsWith('/index.md')
    }
  })
  const articles = entries.filter(entry => !entry.isIndex)
  const names = new Set(folders)
  for (const entry of entries) if (entry.path.includes('/')) names.add(entry.path.split('/')[0])
  if (articles.some(entry => !entry.path.includes('/'))) names.add('')
  const categories = [...names].map(name => {
    const index = entries.find(entry => entry.path === `${name}/index.md`)
    const items = articles.filter(entry => name ? entry.path.startsWith(`${name}/`) : !entry.path.includes('/'))
      .sort((a, b) => a.order - b.order || compare(a.title, b.title))
    // Encoded IDs remain unique for Unicode and punctuation in folder names.
    const id = name ? `category-${encodeURIComponent(name)}` : 'category-root'
    return {
      name, id,
      title: index?.title || name || '其他笔记',
      description: index?.description || '',
      order: index?.order ?? 1000,
      url: `/notes/#${encodeURIComponent(id)}`,
      articles: items
    }
  }).sort((a, b) => a.order - b.order || compare(a.title, b.title))
  const categoryNames = new Map(categories.map(category => [category.name, category.title]))
  const latest = [...articles].sort((a, b) => b.updated - a.updated || compare(a.path, b.path)).slice(0, 6)
    .map(article => ({ ...article, category: categoryNames.get(article.path.includes('/') ? article.path.split('/')[0] : '') }))
  return { categories, latest, total: articles.length }
}
