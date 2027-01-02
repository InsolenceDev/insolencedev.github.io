import assert from 'node:assert/strict'
import { catalog } from '../src/catalog.js'
import { run } from './check.js'

await run(async ({ page, context, fit, scan }) => {
  const base = new URL(page.url())
  base.hash = ''
  const query = page.getByRole('searchbox', { name: 'Search tools' })
  const row = id => page.locator(`#tools [data-id="${id}"]`)
  const pick = id => row(id).locator('.pick')
  const category = name => page.getByRole('button', { name, exact: true })
  const results = () => page.locator('#tools li').evaluateAll(rows => rows.map(r => r.dataset.id))
  const focused = locator => locator.evaluate(node => node === document.activeElement)
  const sheet = page.getByRole('dialog')
  async function checkFrame(id) {
    const contained = await page.locator('#sample').evaluate(async image => {
      await image.decode()
      const box = image.getBoundingClientRect()
      const frame = image.parentElement.getBoundingClientRect()
      return box.width > 0 && box.height > 0 &&
        box.left >= frame.left && box.right <= frame.right &&
        box.top >= frame.top && box.bottom <= frame.bottom
    })
    assert.ok(contained, id + ' must fit its preview frame at ' + JSON.stringify(page.viewportSize()))
  }

  // Check the generated markup independently of the JS-enhanced controls.
  const plain = await context.browser().newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 700 } })
  try {
    await plain.goto(base.href)
    assert.equal(await plain.locator('.filters').isVisible(), false)
    assert.equal(await plain.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    const links = await plain.locator('#tools li').evaluateAll(rows =>
      rows.map(row => [...row.querySelectorAll('a')].map(a => a.href)))
    assert.deepEqual(links, catalog.map(tool => [tool.href, tool.source]))
    assert.equal(await plain.locator('#tools a:visible').count(), catalog.length * 2)
  } finally {
    await plain.close()
  }

  assert.deepEqual(await results(), catalog.map(t => t.id))
  for (const tool of catalog) {
    await pick(tool.id).click()
    assert.equal(await pick(tool.id).getAttribute('aria-pressed'), 'true')
    assert.equal(new URL(page.url()).hash, '#' + tool.id)
    assert.equal(await page.locator('#name').textContent(), tool.name)
    assert.equal(await page.locator('#example').textContent(), tool.example)
    assert.equal(await page.locator('#source').getAttribute('href'), tool.source)
    assert.equal(await page.locator('#cli').isVisible(), Boolean(tool.cli))
    assert.equal(await page.locator('#cli').getAttribute('href'), tool.cli ? tool.source + '#' + tool.cli : null)
    for (const link of [row(tool.id).locator('.jump'), page.locator('#launch'), page.locator('#demo')]) {
      assert.equal(await link.getAttribute('href'), tool.href)
    }
    const image = page.locator('#sample')
    assert.equal(await image.getAttribute('src'), tool.id + '.webp')
    await checkFrame(tool.id)
  }

  await page.setViewportSize({ width: 1280, height: 720 })
  for (const tool of catalog) {
    await pick(tool.id).click()
    await checkFrame(tool.id)
  }
  await fit(1360)

  await category('Developer tools').click()
  assert.deepEqual(await results(), [
    'actshield', 'miglock', 'rulesmith', 'binshield',
    'hookguard', 'envdrift', 'kinetic-hooks', 'gitpulse', 'promptdiff',
    'mcprobe', 'ctxpack', 'traceflame', 'streamstub', 'evaldelta', 'schemashift', 'bundletrail',
  ])
  await query.fill('openapi')
  assert.deepEqual(await results(), ['schemashift'])
  assert.equal(await page.locator('#cli').getAttribute('href'), 'https://github.com/InsolenceDev/schemashift#try-it-locally')
  await category('All tools').click()
  await query.fill('AI testing')
  assert.deepEqual(await results(), ['mcprobe', 'streamstub', 'evaldelta'])
  await query.fill('CLI')
  assert.deepEqual(await results(), catalog.filter(t => t.cli).map(t => t.id))
  await query.fill('CSV')
  assert.deepEqual(await results(), ['queryquay', 'spendline', 'rowshift'])
  assert.equal(page.url(), base.href)
  await category('Work').click()
  assert.deepEqual(await results(), ['spendline'])
  assert.equal(await page.locator('#name').textContent(), 'Spendline')
  await pick('spendline').click()
  const skip = page.getByRole('link', { name: 'Skip to tools' })
  await skip.press('Enter')
  assert.equal(await focused(page.locator('#tools')), true)
  assert.equal(new URL(page.url()).hash, '#spendline')
  assert.equal(await query.inputValue(), 'CSV')
  assert.deepEqual(await results(), ['spendline'])
  await category('Media').click()
  assert.equal(await page.locator('#empty').isVisible(), true)
  assert.equal(await page.locator('#stage').isVisible(), false)
  await skip.press('Enter')
  assert.equal(await focused(page.locator('#reset')), true)
  assert.equal(await query.inputValue(), 'CSV')
  assert.deepEqual(await results(), [])
  await scan()
  await page.locator('#reset').click()
  assert.equal(await focused(query), true)
  assert.equal(await query.inputValue(), '')
  assert.deepEqual(await results(), catalog.map(t => t.id))

  await query.fill('csv')
  await query.press('ArrowDown')
  assert.equal(await focused(pick('queryquay')), true)
  await page.keyboard.press('End')
  assert.equal(await focused(pick('rowshift')), true)
  assert.equal(await page.locator('#name').textContent(), 'Rowshift')
  await page.keyboard.press('Home')
  await page.keyboard.press('ArrowUp')
  assert.equal(await focused(query), true)
  await query.fill('invoce')
  await query.press('Enter')
  assert.equal(await focused(page.locator('#launch')), true)
  assert.equal(new URL(page.url()).hash, '#billfold')

  // A shared link must exclude incoming URL parameters in both copy paths.
  const publicLink = new URL('#billfold', base)
  publicLink.search = ''
  await page.evaluate(() => {
    history.replaceState(null, '', '?ref=example#billfold')
    Object.defineProperty(navigator, 'clipboard', {
      value: { async writeText(text) { window.copiedLink = text } },
    })
  })
  await page.locator('#share').click()
  assert.equal(await page.evaluate(() => window.copiedLink), publicLink.href)
  assert.equal(await page.locator('#share span').textContent(), 'Copied')
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => { throw new DOMException('Blocked', 'NotAllowedError') }
  })
  await page.locator('#share').click()
  const manual = page.locator('#manual')
  await manual.waitFor()
  assert.equal(await manual.inputValue(), publicLink.href)
  assert.equal(await manual.evaluate(el => el.value.slice(el.selectionStart, el.selectionEnd)), publicLink.href)
  await page.evaluate(url => history.replaceState(null, '', url), base.href)
  await page.locator('.clear').click()
  assert.equal(await manual.isVisible(), false)
  assert.equal(await focused(query), true)

  await fit(390)
  for (const tool of catalog) {
    await pick(tool.id).click()
    await sheet.waitFor()
    assert.equal(await sheet.getAttribute('aria-labelledby'), 'name')
    assert.equal(await sheet.locator('#name').textContent(), tool.name)
    assert.equal(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth), true)
    await checkFrame(tool.id)
    await page.keyboard.press('Escape')
    await page.waitForURL(base.href)
    assert.equal(await focused(pick(tool.id)), true)
  }

  // A shared URL must open a preview on a fresh load and survive rotation.
  await fit(320)
  await page.goto(new URL('#chromatic-proof', base).href)
  await page.reload()
  await sheet.waitFor()
  assert.equal(await sheet.locator('#name').textContent(), 'Chromatic Proof')
  assert.equal(await sheet.evaluate(el => el.scrollWidth <= el.clientWidth), true)
  await checkFrame('chromatic-proof')
  await scan()
  await fit(1024)
  assert.equal(await sheet.isVisible(), false)
  assert.equal(await page.locator('#stage #name').textContent(), 'Chromatic Proof')
  await fit(390)
  await sheet.getByRole('button', { name: 'Close preview' }).click()
  await page.waitForURL(base.href)
  assert.equal(await sheet.isVisible(), false)
  await scan()
})
