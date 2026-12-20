import { createContentLoader } from 'vitepress'
import { execFileSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { buildCatalog } from './catalog.mjs'

const repository = fileURLToPath(new URL('../../../', import.meta.url))
const notes = fileURLToPath(new URL('../../notes/', import.meta.url))

export default createContentLoader('notes/**/*.md', {
  includeSrc: true,
  transform(pages) {
    const folders = readdirSync(notes, { withFileTypes: true })
      .filter(entry => entry.isDirectory() && !entry.name.startsWith('.')).map(entry => entry.name)
    return buildCatalog(pages, folders, path => {
      try {
        const timestamp = execFileSync('git', ['log', '-1', '--format=%ct', '--', `docs/notes/${path}`], {
          cwd: repository, encoding: 'utf8', windowsHide: true
        }).trim()
        return Number(timestamp) * 1000 || 0
      } catch {
        return 0
      }
    })
  }
})
