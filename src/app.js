import { catalog, categories, findTools } from './catalog.js'

const $ = selector => document.querySelector(selector)
const list = $('#tools')
const query = $('#query')
const stage = $('#stage')
const sheet = $('#sheet')
const preview = $('#preview')
const compact = matchMedia('(max-width: 55rem)')
const rows = new Map([...list.children].map(row => [row.dataset.id, row]))
const defaultTitle = document.title
const linkedTool = () => catalog.find(tool => tool.id === location.hash.slice(1))
let category = categories[0]
let matches = catalog
let current
let copyTimer

function setAddress(tool) {
  const hash = tool ? '#' + tool.id : ''
  if (location.hash !== hash) {
    const address = new URL(location.href)
    address.hash = hash
    history.replaceState(null, '', address)
  }
  document.title = tool ? tool.name + ' · ' + defaultTitle : defaultTitle
}

function markCurrent() {
  for (const row of rows.values()) {
    const active = row.dataset.id === current?.id && !compact.matches
    if (!compact.matches) row.querySelector('.pick').setAttribute('aria-pressed', String(active))
    row.classList.toggle('active', active)
  }
}

function resetCopy() {
  clearTimeout(copyTimer)
  $('#share span').textContent = 'Copy link'
  $('#notice').textContent = ''
  $('#manual').hidden = true
}

function show(tool, open = false) {
  if (current !== tool) {
    current = tool
    resetCopy()
    preview.className = tool.tint
    $('#sample').src = rows.get(tool.id).dataset.preview || tool.id + '.webp'
    $('#name').textContent = tool.name
    $('#task').textContent = tool.task
    $('#example').textContent = tool.example
    $('#source').href = tool.source
    $('#source').setAttribute('aria-label', tool.name + ' source code')
    const cli = $('#cli')
    cli.hidden = !tool.cli
    if (tool.cli) {
      cli.href = tool.source + '#' + tool.cli
      cli.setAttribute('aria-label', tool.name + ' CLI guide')
    } else {
      cli.removeAttribute('href')
      cli.removeAttribute('aria-label')
    }
    $('#launch').href = $('#demo').href = tool.href
    $('#launch').setAttribute('aria-label', 'Open tool: ' + tool.name)
  }
  markCurrent()
  if (open) {
    setAddress(tool)
    if (compact.matches && !sheet.open) {
      sheet.showModal()
      sheet.scrollTop = 0
    }
  }
}

function render(preferred) {
  matches = findTools(query.value, category)
  list.replaceChildren(...matches.map(tool => rows.get(tool.id)))
  for (const button of $('.categories').children) {
    button.setAttribute('aria-pressed', String(button.textContent === category))
  }
  $('.clear').hidden = !query.value
  $('#count').textContent = matches.length + (matches.length === 1 ? ' tool' : ' tools')
  $('#empty').hidden = matches.length !== 0
  list.hidden = !matches.length
  stage.hidden = compact.matches || !matches.length
  if (preferred) show(preferred, true)
  else if (matches.length && !compact.matches) show(matches[0])
}

function filter(label = category) {
  category = label
  setAddress(null)
  render()
}

function reset() {
  query.value = ''
  filter(categories[0])
  query.focus()
}

function positionPreview() {
  // Use one preview and one set of controls in both layouts.
  const modal = compact.matches
  if (!modal && sheet.open) sheet.close()
  const container = modal ? sheet : stage
  container.append(preview)
  markCurrent()
  stage.hidden = modal || !matches.length
  for (const row of rows.values()) {
    const control = row.querySelector('.pick')
    if (modal) {
      control.removeAttribute('aria-pressed')
      control.setAttribute('aria-haspopup', 'dialog')
    } else {
      control.removeAttribute('aria-haspopup')
    }
  }
  const linked = linkedTool()
  if (linked) show(linked, true)
  else if (!modal && matches.length) show(matches[0])
}

for (const label of categories) {
  const button = document.createElement('button')
  button.textContent = label
  button.addEventListener('click', () => filter(label))
  $('.categories').append(button)
}
for (const tool of catalog) {
  const row = rows.get(tool.id)
  const link = row.querySelector('.pick')
  const button = document.createElement('button')
  button.className = 'pick'
  const action = document.createElement('span')
  action.className = 'sr'
  action.textContent = 'Preview '
  button.append(action, ...link.childNodes)
  link.replaceWith(button)
  button.addEventListener('click', event => {
    show(tool, true)
    if (!compact.matches && event.detail === 0) $('#launch').focus()
  })
  const jump = row.querySelector('.jump')
  jump.href = tool.href
  jump.title = 'Open ' + tool.name
  jump.setAttribute('aria-label', jump.title)
  jump.replaceChildren($('#launch svg').cloneNode(true))
}

function focusRow(index) {
  const tool = matches[index]
  if (!tool) return
  rows.get(tool.id).querySelector('.pick').focus()
  if (!compact.matches) show(tool, true)
}

list.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const row = event.target.closest('li')
  if (!row) return
  const index = matches.findIndex(t => t.id === row.dataset.id)
  const keys = {ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: matches.length - 1}
  if (!Object.hasOwn(keys, event.key)) return
  event.preventDefault()
  if (event.key === 'ArrowUp' && !index) query.focus()
  else focusRow(keys[event.key])
})
// Keep the active filters and preview URL when skipping past the search form.
$('.skip').addEventListener('click', event => {
  event.preventDefault()
  const target = matches.length ? list : $('#reset')
  target.focus()
})
query.addEventListener('input', () => filter())
query.addEventListener('keydown', event => {
  if (event.isComposing || !matches.length) return
  if (event.key === 'ArrowDown') {
    event.preventDefault()
    focusRow(0)
  } else if (event.key === 'Enter') {
    event.preventDefault()
    rows.get(matches[0].id).querySelector('.pick').focus()
    show(matches[0], true)
    if (!compact.matches) $('#launch').focus()
  }
})
$('.clear').addEventListener('click', () => {
  query.value = ''
  filter()
  query.focus()
})
$('#reset').addEventListener('click', reset)
$('#share').addEventListener('click', async () => {
  const tool = current
  // A standalone copy must never include a local path in a shared link.
  const base = location.protocol === 'file:' ? $('link[rel=canonical]').href : location.href
  const address = new URL(base)
  address.search = ''
  address.hash = tool.id
  const link = address.href
  resetCopy()
  try {
    await navigator.clipboard.writeText(link)
    if (tool !== current) return
    $('#share span').textContent = 'Copied'
    $('#notice').textContent = 'Preview link copied'
    copyTimer = setTimeout(resetCopy, 2500)
  } catch {
    if (tool !== current) return
    const field = $('#manual')
    field.hidden = false
    field.value = link
    field.select()
    $('#notice').textContent = 'Copy this selected link manually'
  }
})

sheet.addEventListener('close', () => {
  if (compact.matches && !sheet.open) setAddress(null)
})
sheet.addEventListener('click', event => {
  if (event.target === sheet) {
    const { left, top, right, bottom } = sheet.getBoundingClientRect()
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) sheet.close()
  }
})
compact.addEventListener('change', positionPreview)
window.addEventListener('hashchange', () => {
  const tool = linkedTool()
  if (!tool || !matches.includes(tool)) {
    query.value = ''
    category = categories[0]
  }
  if (!tool) {
    sheet.close()
    document.title = defaultTitle
  }
  render(tool)
})

$('.filters').hidden = false
query.value = ''
positionPreview()
render(linkedTool())
