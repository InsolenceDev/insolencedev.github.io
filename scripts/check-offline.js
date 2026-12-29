import { chromium } from 'playwright-core'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { catalog } from '../src/catalog.js'

const url = pathToFileURL('Insolence-preview.html')
const channel = process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : 'chrome')
const browser = await chromium.launch({ channel })
try {
  const page = await browser.newPage({ offline: true })
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('request', request => {
    const asset = new URL(request.url())
    asset.hash = ''
    if (asset.protocol !== 'data:' && asset.href !== url.href) errors.push(asset.protocol)
  })
  await page.goto(url.href)
  await page.evaluate(() => document.fonts.ready)
  assert.equal(await page.locator('meta[property^="og:"], link[rel=preload]').count(), 0)
  assert.match(await page.locator('.intro').textContent(), new RegExp('^' + catalog.length + ' previews available offline'))
  assert.equal(await page.evaluate(() => [...document.fonts].filter(font => font.status === 'loaded').length), 2)
  assert.equal(await page.locator('#tools li').count(), catalog.length)
  for (const tool of catalog) {
    await page.locator('[data-id="' + tool.id + '"] .pick').click()
    assert.equal(await page.locator('#launch').getAttribute('href'), tool.href)
    assert.equal(await page.locator('#source').getAttribute('href'), tool.source)
    const preview = await page.locator('#sample').evaluate(async img => {
      await img.decode()
      return img.src
    })
    const webp = await readFile('dist/' + tool.id + '.webp')
    assert.ok(preview === 'data:image/webp;base64,' + webp.toString('base64'), tool.id)
  }
  const [download] = await Promise.all([
    page.waitForEvent('download'), page.locator('[download="credits.txt"]').click(),
  ])
  assert.deepEqual(await readFile(await download.path()), await readFile('dist/credits.txt'))
  await page.setViewportSize({ width: 320, height: 640 })
  await page.locator('#sheet[open]').waitFor()
  await page.keyboard.press('Escape')
  await page.waitForURL(url.href)
  await page.locator('#query').fill('batch rename')
  await page.locator('#query').press('Enter')
  assert.equal(await page.locator('#sheet #name').textContent(), 'Folioshift')
  assert.ok(await page.locator('#sheet').evaluate(el => el.scrollWidth <= el.clientWidth))
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
    value: { async writeText(text) { window.copied = text } },
  }))
  const link = 'https://insolencedev.github.io/#folioshift'
  await page.locator('#share').click()
  assert.equal(await page.evaluate(() => window.copied), link)
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => { throw new DOMException('Blocked') }
  })
  await page.locator('#share').click()
  await page.locator('#manual').waitFor()
  assert.equal(await page.locator('#manual').inputValue(), link)
  assert.deepEqual(errors, [])
  console.log('Offline previews, credits, mobile search and sharing passed')
} finally {
  await browser.close()
}
