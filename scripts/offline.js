import { readFile, writeFile } from 'node:fs/promises'
import { catalog } from '../src/catalog.js'

// Keep the single-file version out of the site's normal deployment.
const read = name => readFile('dist/' + name, 'utf8')
async function embed(file, type) {
  const bytes = await readFile('dist/' + file)
  return 'data:' + type + ';base64,' + bytes.toString('base64')
}

const images = new Map()
for (const { id } of catalog) images.set(id, await embed(id + '.webp', 'image/webp'))
const logo = await embed('icon.svg', 'image/svg+xml')
const credits = await embed('credits.txt', 'text/plain;charset=utf-8')
let styles = await read('style.css')
for (const font of ['bricolage-grotesque.woff2', 'figtree.woff2']) {
  styles = styles.replace('"' + font + '"', '"' + await embed(font, 'font/woff2') + '"')
}

const script = (await read('app.js')).replace(/<\/script/gi, '<\\/script')
const html = (await read('index.html'))
  .replace('</title>', ' · Offline preview</title>')
  .replace(/^  <(?:link rel="preload"|meta property="og:).*\r?\n/gm, '')
  .replaceAll('"icon.svg"', '"' + logo + '"')
  .replace('href="./"', 'href="#"')
  .replace('href="credits.txt"', 'download="credits.txt" href="' + credits + '"')
  .replace('<link rel="stylesheet" href="style.css">', () => '<style>' + styles + '</style>')
  .replace('<script type="module" src="app.js"></script>', () => '<script type="module">' + script + '</script>')
  .replace(/<li data-id="([^"]+)"/g, (row, id) => row + ' data-preview="' + images.get(id) + '"')
  .replace(' free, open-source tools. Your files stay on your device.', ' previews available offline. Open tools and source code online.')

await writeFile('Insolence-preview.html', html)
console.log('Created Insolence-preview.html')
