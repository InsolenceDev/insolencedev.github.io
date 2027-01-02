import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog, categories, findTools, profile} from '../src/catalog.js'

const ids = (query, category) => findTools(query, category).map(tool => tool.id)

test('each directory entry has a distinct app, working example and source destination', () => {
  assert.equal(catalog.length, 35)
  assert.equal(new Set(catalog.map(tool => tool.id)).size, catalog.length)
  assert.equal(profile, 'https://github.com/InsolenceDev')
  for (const tool of catalog) {
    assert.match(tool.id, /^[a-z]+(-[a-z]+)*$/)
    assert.ok(categories.slice(1).includes(tool.category))
    for (const key of ['name', 'task', 'example', 'icon', 'tint', 'keywords']) {
      assert.ok(tool[key]?.trim(), `${tool.id} has no ${key}`)
    }
    assert.equal(tool.source, `${profile}/${tool.id}`)
    if (tool.cli) assert.match(tool.cli, /^[a-z0-9]+(-+[a-z0-9]+)*$/)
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
    ['audit GitHub Actions', 'actshield'],
    ['pwn request script injection', 'actshield'],
    ['GitHub Actions auto fix', 'actshield'],
    ['SQL migration locks', 'miglock'],
    ['PostgreSQL ACCESS EXCLUSIVE lock', 'miglock'],
    ['zero downtime migration rewrite', 'miglock'],
    ['sync AI agent rules', 'rulesmith'],
    ['Cursor mdc Codex TOML sync', 'rulesmith'],
    ['MCP JSON to TOML', 'rulesmith'],
    ['binary hardening checksec', 'binshield'],
    ['PE ELF Mach-O WASM entropy', 'binshield'],
    ['leaked PDB path binary diff', 'binshield'],
    ['guard AI agent hooks', 'hookguard'],
    ['Claude Code PreToolUse firewall', 'hookguard'],
    ['block git push force', 'hookguard'],
    ['env drift', 'envdrift'],
    ['dotenv schema validation', 'envdrift'],
    ['Docker Compose env leak', 'envdrift'],
    ['RK4 spring physics', 'kinetic-hooks'],
    ['React magnetic tilt hooks', 'kinetic-hooks'],
    ['parallel Git hooks', 'gitpulse'],
    ['Conventional Commits guard', 'gitpulse'],
    ['merge conflict pre-commit', 'gitpulse'],
    ['prompt cache prefix break', 'promptdiff'],
    ['contradictory directives', 'promptdiff'],
    ['AGENTS.md diff', 'promptdiff'],
    ['MCP schema regressions', 'mcprobe'],
    ['token bloat', 'mcprobe'],
    ['stdout leak', 'mcprobe'],
    ['pack repo for LLM', 'ctxpack'],
    ['codebase to prompt', 'ctxpack'],
    ['redact secrets', 'ctxpack'],
    ['prompt cache busts', 'traceflame'],
    ['agent session cost', 'traceflame'],
    ['Claude Code logs', 'traceflame'],
    ['mock OpenAI server', 'streamstub'],
    ['test AI clients', 'streamstub'],
    ['rate limiting', 'streamstub'],
    ['mock streaming responses', 'streamstub'],
    ['compare LLM scores', 'evaldelta'],
    ['replay SSE', 'streamstub'],
    ['LLM evals', 'evaldelta'],
    ['promptfoo regressions', 'evaldelta'],
    ['OpenAPI diff', 'schemashift'],
    ['breaking API changes', 'schemashift'],
    ['bundle size', 'bundletrail'],
    ['esbuild metafiles', 'bundletrail'],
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

test('developer project descriptions and CLI links also work as searches', () => {
  for (const [query, id] of [
    ['Audit and auto-fix GitHub Actions', 'actshield'],
    ['Catch SQL migration table locks', 'miglock'],
    ['Sync AI rules and MCP configs', 'rulesmith'],
    ['Audit binary hardening and entropy', 'binshield'],
    ['Guard AI agent tool hooks', 'hookguard'],
    ['PreToolUse safety policy', 'hookguard'],
    ['Catch .env and config drift', 'envdrift'],
    ['Animate UI with RK4 spring hooks', 'kinetic-hooks'],
    ['Run parallel Git hook guards', 'gitpulse'],
    ['Diff system prompts and cache breaks', 'promptdiff'],
    ['Catch MCP regressions in CI', 'mcprobe'],
    ['MCP token budget', 'mcprobe'],
    ['Pack a repository for an LLM', 'ctxpack'],
    ['secret-safe context packer', 'ctxpack'],
    ['Profile Codex CLI logs', 'traceflame'],
    ['prompt cache busts', 'traceflame'],
    ['Test an AI client offline', 'streamstub'],
    ['Test an OpenAI client', 'streamstub'],
    ['Compare LLM evaluations', 'evaldelta'],
    ['Check OpenAPI changes', 'schemashift'],
    ['Review OpenAPI changes', 'schemashift'],
    ['Track JavaScript bundle size', 'bundletrail'],
    ['Compare esbuild metafiles', 'bundletrail'],
  ]) assert.equal(ids(query)[0], id, query)
})

test('developer tools are featured in order and link to local CLI instructions', () => {
  const dev = [
    'actshield', 'miglock', 'rulesmith', 'binshield',
    'hookguard', 'envdrift', 'kinetic-hooks', 'gitpulse', 'promptdiff',
    'mcprobe', 'ctxpack', 'traceflame', 'streamstub', 'evaldelta', 'schemashift', 'bundletrail',
  ]
  const devCli = dev.filter(id => id !== 'kinetic-hooks')
  assert.deepEqual(ids().slice(0, dev.length), dev)
  assert.deepEqual(ids('', 'Developer tools'), dev)
  assert.deepEqual(ids('cli', 'Developer tools'), devCli)
  assert.deepEqual(ids('CLI'), [...devCli, 'byteplot'])
  for (const query of ['AI testing', 'LLM testing']) {
    assert.deepEqual(ids(query).sort(), ['evaldelta', 'mcprobe', 'streamstub'], query)
  }
  assert.deepEqual(ids('ci'), dev)
  assert.deepEqual(ids('command line'), [...devCli, 'byteplot'])
  // rulesmith, hookguard and Traceflame say AI in their tasks, so they outrank keyword matches.
  assert.deepEqual(ids('ai', 'Developer tools'), [
    'rulesmith', 'hookguard', 'traceflame', 'promptdiff', 'mcprobe', 'ctxpack', 'streamstub', 'evaldelta',
  ])
})

test('prefixes and misspellings still require a match for every meaningful word', () => {
  assert.deepEqual(ids('inkli'), ['inklift'])
  assert.deepEqual(ids('compres photos'), ['pixelhaul'])
  assert.deepEqual(ids('invoce'), ['billfold'])
  assert.deepEqual(ids('comrpess photos'), ['pixelhaul'])
  assert.deepEqual(ids('compression'), ['ctxpack'])
  assert.deepEqual(ids('WebP'), ['pixelhaul', 'veilshot'])
  assert.deepEqual(ids('WebVTT'), ['cuecraft'])
  assert.deepEqual(ids('compress PDF'), [])
  assert.deepEqual(ids('CSV PDF'), [])
  assert.deepEqual(ids('x'.repeat(160)), [])
})
