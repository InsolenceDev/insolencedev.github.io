import { build } from 'esbuild'
import { copyFile, mkdir, readFile, writeFile, readdir } from 'node:fs/promises'
import { icons } from 'lucide'
import { catalog } from '../src/catalog.js'

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

function svg(key) {
  const name = key.replace(/(^|-)(\w)/g, (_, dash, char) => char.toUpperCase())
  if (!icons[name]) throw new Error('Unknown icon ' + name)
  const shapes = icons[name].map(([tag, attrs]) => {
    const props = Object.entries(attrs).map(([k,v]) => `${k}="${escape(v)}"`).join(' ')
    return `<${tag} ${props}/>`
  })
  return `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${shapes.join('')}</svg>`
}

// The static version is a complete directory. JS adds previews without
// duplicating the list or making any app a dependency of this site.
function row(tool) {
  return `<li data-id="${tool.id}" class="${tool.tint}">
    <a class="pick" href="${escape(tool.href)}">
      <span class="symbol">${svg(tool.icon)}</span>
      <span class="description"><strong>${escape(tool.name)}</strong><span>${escape(tool.task)}</span></span>
    </a>
    <a class="jump" href="${escape(tool.source)}" aria-label="${escape(tool.name)} source code">${svg('code')}</a>
  </li>`
}

await mkdir('dist', { recursive: true })
const html = (await readFile('src/index.html', 'utf8'))
  .replace('<!-- listing -->', () => catalog.map(row).join('\n'))
  .replace('<!-- total -->', String(catalog.length))
  .replace(/<i data-icon="([\w-]+)"><\/i>/g, (_, icon) => svg(icon))
await writeFile('dist/index.html', html)
await build({
  entryPoints: ['src/app.js'], bundle: true, format: 'esm', target: 'es2022',
  minify: true, outdir: 'dist', legalComments: 'inline',
})
for (const name of ['style.css','icon.svg']) await copyFile('src/' + name, 'dist/' + name)
for (const font of ['bricolage-grotesque', 'figtree']) {
  const file = `node_modules/@fontsource-variable/${font}/files/${font}-latin-wght-normal.woff2`
  await copyFile(file, 'dist/' + font + '.woff2')
}
const credits = ['LICENSE', ...(await readdir('licenses')).sort().map(f => 'licenses/' + f)]
const notices = await Promise.all(credits.map(async f => f + '\n\n' + await readFile(f, 'utf8')))
await writeFile('dist/credits.txt', notices.join('\n\n'))
for (const { id } of catalog) await copyFile(`previews/${id}.webp`, `dist/${id}.webp`)
if ((await readdir('docs')).includes('preview.png')) await copyFile('docs/preview.png', 'dist/cover.png')
