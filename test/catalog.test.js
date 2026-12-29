import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog, categories, findTools, profile} from '../src/catalog.js'

const ids = (query, category) => findTools(query, category).map(tool => tool.id)

test('each directory entry has a distinct app, working example and source destination', () => {
  assert.equal(catalog.length, 19)
  assert.equal(new Set(catalog.map(tool => tool.id)).size, catalog.length)
  assert.equal(profile, 'https://github.com/InsolenceDev')
  for (const tool of catalog) {
    assert.match(tool.id, /^[a-z]+(-[a-z]+)*$/)
    assert.ok(categories.slice(1).includes(tool.category))
    for (const key of ['name', 'task', 'example', 'icon', 'tint', 'keywords']) {
      assert.ok(tool[key]?.trim(), `${tool.id} has no ${key}`)
    }
    assert.equal(tool.source, `${profile}/${tool.id}`)
    const demo = new URL(tool.href)
    assert.equal(demo.origin, 'https://insolencedev.github.io')
    assert.equal(demo.pathname, `/${tool.id}/`)
    if (tool.id === 'chromatic-proof') assert.equal(demo.hash, '#777777-on-FFFFFF/article')
  }
})

test('each name and the full task on its row find the same tool first', () => {
  for (const tool of catalog) {
    assert.equal(findTools(tool.name.toUpperCase())[0], tool)
    assert.equal(findTools(tool.task)[0], tool)
  }
})

test('empty searches and category filters keep the curated order', () => {
  assert.deepEqual(findTools(), catalog)
  assert.deepEqual(findTools('  . '), catalog)
  for (const category of categories.slice(1)) {
    assert.deepEqual(findTools('', category), catalog.filter(tool => tool.category === category))
  }
  assert.deepEqual(ids('csv'), ['queryquay', 'spendline', 'rowshift'])
  assert.deepEqual(ids('csv', 'Work'), ['spendline'])
  assert.deepEqual(ids('csv', 'Data & AI'), ['queryquay', 'rowshift'])
  assert.deepEqual(ids('ocr', 'Media'), [])
})

test('plain-language queries find tools without knowing their names', () => {
  for (const [query, id] of [
    ['redact screenshots', 'veilshot'],
    ['redact text in a screenshot', 'veilshot'],
    ['hide text', 'veilshot'],
    ['hide personal details', 'veilshot'],
    ['remove duplicate files', 'keepone'],
    ['duplicate photo finder', 'keepone'],
    ['folder cleanup', 'keepone'],
    ['text diff', 'draftpick'],
    ['text comparison', 'draftpick'],
    ['diff checker', 'draftpick'],
    ['compare two drafts', 'draftpick'],
    ['batch rename', 'folioshift'],
    ['rename pictures', 'folioshift'],
    ['rename photos in bulk', 'folioshift'],
    ['compress photos', 'pixelhaul'],
    ['How do I convert an image to text?', 'inklift'],
    ['invoice generator', 'billfold'],
    ['run SQL on a .csv file', 'queryquay'],
    ['AI prompt builder', 'promptloom'],
    ['expense tracker', 'spendline'],
    ['fix subtitle timing', 'cuecraft'],
    ['JSON viewer', 'branchview'],
    ['time-zone converter', 'daybridge'],
    ['merge two PDF files', 'leafbind'],
    ['trim a voice memo', 'wavecut'],
    ['colour contrast checker', 'chromatic-proof'],
    ['find differences between CSV files', 'rowshift'],
    ['QR code generator', 'pressmark'],
    ['what’s taking up space?', 'byteplot'],
  ]) assert.equal(ids(query)[0], id, query)
})

test('prefixes and misspellings still require a match for every meaningful word', () => {
  assert.deepEqual(ids('inkli'), ['inklift'])
  assert.deepEqual(ids('compres photos'), ['pixelhaul'])
  assert.deepEqual(ids('invoce'), ['billfold'])
  assert.deepEqual(ids('comrpess photos'), ['pixelhaul'])
  assert.deepEqual(ids('WebP'), ['pixelhaul', 'veilshot'])
  assert.deepEqual(ids('WebVTT'), ['cuecraft'])
  assert.deepEqual(ids('compress PDF'), [])
  assert.deepEqual(ids('CSV PDF'), [])
  assert.deepEqual(ids('x'.repeat(160)), [])
})
