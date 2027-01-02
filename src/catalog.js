import Fuse from 'fuse.js'

export const profile='https://github.com/InsolenceDev'
export const categories=['All tools','Developer tools','Work','Media','Data & AI','Design']
export const catalog = [
  {
    id:'actshield',name:'actshield',category:'Developer tools',icon:'shield-alert',tint:'blue',
    task:'Audit and auto-fix GitHub Actions',
    example:'Inspect 18 findings across pr-triage.yml and release-pipeline.yml on the Attack-Path graph, then press Simulate All Safe Fixes or open Auto-Fix Unified Diff to watch posture jump from 24 (F) to 59 (D) with 11 YAML patches.',
    keywords:'github actions workflow workflows yaml ci cd security sast auditor audit supply chain pull_request_target pwn request script injection permissions pin sha self hosted runner auto fix diff patch sarif rust',
    cli:'quick-start',
  },
  {
    id:'miglock',name:'miglock',category:'Developer tools',icon:'database-zap',tint:'gold',
    task:'Catch SQL migration table locks',
    example:'Inspect PostgreSQL (Unsafe) to see 10 blocking statements and 14 hazards including ACCESS EXCLUSIVE table rewrites. Open Unsafe vs Safe Rewrite to review the three-phase zero-downtime SQL plan, or switch to MySQL and SQLite.',
    keywords:'sql database migration migrations postgres postgresql mysql sqlite ddl lock locks table rewrite access exclusive share concurrently zero downtime expand contract alter index squawk strong migrations sarif rust',
    cli:'quick-start',
  },
  {
    id:'rulesmith',name:'rulesmith',category:'Developer tools',icon:'file-sliders',tint:'lilac',
    task:'Sync AI rules and MCP configs',
    example:'Inspect the drifted Acme Monorepo topology across AGENTS.md, CLAUDE.md, Cursor .mdc, Copilot, Windsurf, Gemini and Codex TOML. Press Sync All Agents to resolve 12 errors and 3 warnings or switch to MCP JSON to TOML.',
    keywords:'ai llm agent agents coding rules agents md claude md cursor mdc copilot instructions windsurfrules gemini md codex toml mcp json config drift sync translator compiler hardcoded credentials sanitize env token o200k sarif typescript',
    cli:'quick-start',
  },
  {
    id:'binshield',name:'binshield',category:'Developer tools',icon:'binary',tint:'sky',
    task:'Audit binary hardening and entropy',
    example:'Compare PE32+ v2 (Grade F, 7.95 packed .upx0 entropy, RWX section and leaked PDB path) against ELF64, Mach-O 64 and WASM, open Release Diff (v1 to v2), or drop any local .exe, .elf, .dylib or .wasm file offline.',
    keywords:'binary binaries executable hardening security checksec pe pe32 elf elf64 macho mach o wasm webassembly entropy packed rwx pdb leak leaked path paths dwarf aslr dep cfg relro pie canary diff regression reverse engineering sarif rust',
    cli:'quick-start',
  },
  {
    id:'hookguard',name:'hookguard',category:'Developer tools',icon:'shield-check',tint:'mint',
    task:'Guard AI agent tool hooks',
    example:'Run git push --force origin main in the live playground to watch the Rust token parser block it in under a millisecond with remediation guidance. Inspect the 22-case policy suite and export SARIF 2.1.0.',
    keywords:'ai llm agent agents coding claude code codex cursor hook hooks pretooluse posttooluse safety security policy guard firewall shell parser toml block deny destructive git push force exfiltration rust sarif',
    cli:'quick-start',
  },
  {
    id:'envdrift',name:'envdrift',category:'Developer tools',icon:'key-round',tint:'peach',
    task:'Catch .env and config drift',
    example:'Filter acme-stack by Undocumented to see five variables missing from .env.example across TypeScript, Python, Rust, Go and GitHub Actions. Open Fix Diff to review the redacted secret leak and synced contract.',
    keywords:'env dotenv environment variables config drift schema validation secret leak leaks docker compose github actions pre-commit hook sync diff rust sarif',
    cli:'quick-start',
  },
  {
    id:'kinetic-hooks',name:'kinetic-hooks',category:'Developer tools',icon:'sparkles',tint:'lilac',
    task:'Animate UI with RK4 spring hooks',
    example:'Tune stiffness and damping on the RK4 Spring Physics Bench, hover the magnetic dock and 3D tilt cards, then open the Code Drawer to copy either the React hook or Vanilla TS controller.',
    keywords:'animation animations motion spring physics rk4 react hooks dom controller typescript magnetic pointer tilt 3d spotlight scramble text stagger parallax inertia drag reduced motion ui',
  },
  {
    id:'gitpulse',name:'gitpulse',category:'Developer tools',icon:'git-commit-horizontal',tint:'sky',
    task:'Run parallel Git hook guards',
    example:'Run the Failing PR Commit preset to watch parallel hook lanes catch secret leaks, merge conflicts, oversized files and malformed Conventional Commits. Apply the inline fixes and re-run green.',
    keywords:'git hook hooks pre-commit commit-msg pre-push staged files conventional commits secrets merge conflicts large files debug tokens runner pipeline github action sarif typescript',
    cli:'quick-start',
  },
  {
    id:'promptdiff',name:'promptdiff',category:'Developer tools',icon:'layers',tint:'gold',
    task:'Diff system prompts and cache breaks',
    example:'Inspect the break at line 20 where a volatile sprint block drops cache prefix retention to 23.4% and adds +$29.05/mo. Toggle Preview Bottom-Reorder Fix to restore 79.8% retention and review two conflicting directives.',
    keywords:'ai llm prompt prompts agents md claude md cursorrules skill system prompt diff semantic cache prefix break contradiction contradictions directives lint placeholder template cost simulator python pre-commit sarif',
    cli:'promptdiff-compare',
  },
  {
    id:'mcprobe',name:'mcprobe',category:'Developer tools',icon:'plug-zap',tint:'blue',
    task:'Catch breaking MCP server changes',
    example:'Select the red search_incidents bar. That one tool now adds 2,115 estimated tokens to every model turn. Then read the three log lines the candidate server leaked onto stdout, where they break JSON-RPC framing.',
    keywords:'ai llm agent agents mcp model context protocol tool tools schema schemas contract contracts test testing regression regressions breaking json rpc jsonrpc stdio stdout leak leaks prompt token tokens bloat budget sarif github action replay cassette',
    cli:'try-a-live-failing-check-in-1-command',
  },
  {
    id:'ctxpack',name:'ctxpack',category:'Developer tools',icon:'file-stack',tint:'gold',
    task:'Pack a codebase into LLM context',
    example:'Switch from Skeleton to Full to watch acme-payments grow from 2,512 to 6,009 tokens. Open Redaction Audit to review the five secrets and two local paths removed before packing.',
    keywords:'ai llm prompt context window repository repo source code pack packer packing token tokens budget skeleton compress compression secret secrets safe redact redaction gitignore git diff xml markdown rust claude',
    cli:'installation--quick-start',
  },
  {
    id:'traceflame',name:'Traceflame',category:'Developer tools',icon:'flame',tint:'peach',
    task:'Profile AI coding-agent sessions',
    example:'Select turn 10, where the prompt cache hit rate fell from 91.2% to 8.4%. Turns 11 to 13 show the same pytest command failing three times. Open Compare / Diff to see the rerun cost 63% less.',
    keywords:'ai llm agent agents coding codex claude code session sessions trace traces log logs jsonl profiler profile flamegraph prompt cache bust hit cost costs spend token tokens latency retry loop python',
    cli:'quick-start',
  },
  {
    id:'streamstub',name:'Streamstub',category:'Developer tools',icon:'activity',tint:'mint',
    task:'Replay OpenAI streams and retries',
    example:'Choose Retry 429 and press Replay. Watch the client wait 800 ms before the next request, then inspect each chunk of the reply. Save the fixture to test your own client locally.',
    keywords:'ai llm mock server local offline sdk api streaming sse disconnect rate limit limiting error retry 429 fixture open ai responses chat completions tool calls test testing clients',
    cli:'quick-start',
  },
  {
    id:'evaldelta',name:'Evaldelta',category:'Developer tools',icon:'chart-no-axes-column',tint:'lilac',
    task:'Compare two LLM evaluation runs',
    example:'Select refund-window to see a 14-day refund policy turn into a 30-day promise. Sort by Score drop to find other answers that got worse despite a cheaper run.',
    keywords:'ai eval evals evaluations regression regressions compare model promptfoo json jsonl scores pass fail latency cost quality budget coverage diff benchmark testing',
    cli:'try-a-failing-run',
  },
  {
    id:'schemashift',name:'Schemashift',category:'Developer tools',icon:'file-code-2',tint:'sky',
    task:'Find breaking OpenAPI changes',
    example:'Filter by Breaking and inspect the new “refunded” status. Jump to line 64 in the proposed spec to see why an existing client could reject this response.',
    keywords:'api contracts specs specifications open api swagger schema diff compare check review json yaml compatibility validation change endpoint response enum',
    cli:'try-it-locally',
  },
  {
    id:'bundletrail',name:'Bundletrail',category:'Developer tools',icon:'package-open',tint:'peach',
    task:'Trace JavaScript bundle growth',
    example:'Select highlight.js and follow the import trail to render.ts. A static import adds 53,693 bytes to the initial load even though the whole build shrank by 17 bytes.',
    keywords:'esbuild bundle analyzer metafile metafiles diff js chunks imports size compare track startup initial load bytes performance lazy loading dependency budget',
    cli:'reproduce-the-regression',
  },
  {
    id:'pixelhaul', name:'Pixelhaul', category:'Media', icon:'images', tint:'sky',
    task:'Resize and compress a batch of photos',
    example:'Zoom in on Zion Canyon and drag the divider to compare the original with the compressed photo. Add your own images to download a batch as a ZIP.',
    keywords:'picture images photos jpeg jpg webp png convert image optimizer reduce shrink size zip converter smaller scale dimensions',
  },
  {
    id:'veilshot',name:'Veilshot',category:'Design',icon:'scan-eye',tint:'lilac',
    task:'Redact a screenshot before sharing',
    example:'Drag a box over the booking code on the sample train ticket. Choose Review to check the edges, then Save PNG to flatten the boxes into the picture.',
    keywords:'privacy hide cover black out censor sensitive information personal details private image photos png jpeg jpg webp redaction screenshot screenshots block mask text name blackout',
  },
  {
    id:'inklift',name:'Inklift',category:'Work',icon:'scan-text',tint:'mint',
    task:'Extract text from an image',
    example:'Choose Crop and drag around the bottom of the sailing flyer. Select Read crop to find “Meet at the blue gate at 9 am.” Copy the text or save it as a .txt file.',
    keywords:'ocr scan screenshot scanned copy words english photo picture recognition png jpg jpeg convert converter read',
  },
  {
    id:'billfold',name:'Billfold',category:'Work',icon:'receipt-text',tint:'peach',
    task:'Create an invoice and save a PDF',
    example:'Change the Art direction quantity from 6.5 to 7. The total rises to $3,322.19 after discount and tax. Save the invoice as a PDF or an editable draft.',
    keywords:'freelance billing tax payment printable business client invoices line items generator maker make draft',
  },
  {
    id:'keepone',name:'Keepone',category:'Work',icon:'copy-check',tint:'mint',
    task:'Find exact duplicate files',
    example:'Open Review files and filter by Excluded. Five of the twelve sample files are extra copies. Save the report or download a ZIP with the seven files you kept.',
    keywords:'folder remove copies cleanup deduplicate duplicates dupe identical match zip disk space organize clean free delete deduplication photos images finder',
  },
  {
    id:'queryquay',name:'Queryquay',category:'Data & AI',icon:'database',tint:'blue',
    task:'Run SQL on CSV and SQLite files',
    example:'Singapore leads the port totals with 23,383 tonnes. Choose Cargo mix to group deliveries by cargo instead, then export the results as a CSV.',
    keywords:'query database table spreadsheet join editor viewer analyze data db',
  },
  {
    id:'promptloom',name:'Promptloom',category:'Data & AI',icon:'text-cursor-input',tint:'lilac',
    task:'Build a prompt and count tokens',
    example:'Include old-schedule.txt to add the archived timetable to the launch brief. Watch the token count change, then switch to JSON to inspect each source.',
    keywords:'ai llm context chatgpt gpt o200k base tokenizer budget window markdown sources token counter builder files',
  },
  {
    id:'spendline',name:'Spendline',category:'Work',icon:'chart-no-axes-combined',tint:'mint',
    task:'Explore spending from a bank CSV',
    example:'Select Groceries and search for Meadow. Four purchases add up to $288.44. Change a category and export just the matching rows.',
    keywords:'money finance expense expenses tracker transactions card statement budget income report analyze data track categorize categories',
  },
  {
    id:'draftpick',name:'Draftpick',category:'Work',icon:'file-diff',tint:'sky',
    task:'Compare two drafts and merge edits',
    example:'Switch Saturday back to Friday in the first edit. The merged text keeps the other five changes. Choose Save .txt to download your version.',
    keywords:'text diff differences compare document changes revisions accept reject word line plain editor review txt markdown side by side comparison checker strings notes',
  },
  {
    id:'cuecraft',name:'Cuecraft',category:'Media',icon:'captions',tint:'peach',
    task:'Edit and retime subtitles',
    example:'Select the second caption. Enter -250 under Shift all cues and choose Shift. The line now starts at 00:00:03.650. Export the track as SRT or WebVTT.',
    keywords:'video captions editor subtitle shift sync film movie srt vtt webvtt convert timestamps timing fix delay overlap',
  },
  {
    id:'branchview',name:'Branchview',category:'Data & AI',icon:'braces',tint:'blue',
    task:'Search JSON and export a subtree',
    example:'Search for temperature_c to find the first reading of 4.8. Press Enter to jump to 8.2, then copy the JSON Pointer for that reading.',
    keywords:'developer format formatter tree pretty print minify compact viewer object array validate inspect pointer find explore',
  },
  {
    id:'folioshift',name:'Folioshift',category:'Work',icon:'folder-pen',tint:'peach',
    task:'Rename files in bulk',
    example:'Choose No numbers to see six conflicting names. Set Numbering to Before name and Start at to 18. Save the name map or download the renamed prints as a ZIP.',
    keywords:'batch renamer rename multiple names naming prefix suffix photos images pictures find replace numbering zip mass organize filename filenames',
  },
  {
    id:'daybridge',name:'Daybridge',category:'Work',icon:'globe',tint:'gold',
    task:'Plan a meeting across time zones',
    example:'Set a four-hour meeting for 09:00 in New York on March 22, 2027. Move it to March 29. Berlin’s clocks have changed, so the meeting now ends at 19:00 there.',
    keywords:'schedule scheduler timezone world clock international daylight saving remote team calendar invite ics availability working hours convert converter planner overlap',
  },
  {
    id:'leafbind',name:'Leafbind',category:'Work',icon:'files',tint:'mint',
    task:'Merge, rotate and rearrange PDF pages',
    example:'Select pages 2 and 6 in the sample guides. In Export PDF, choose Selected pages to make a two-page booklet with selectable text.',
    keywords:'combine join split extract reorder document organize delete remove editor booklet',
  },
  {
    id:'wavecut',name:'Wavecut',category:'Media',icon:'audio-lines',tint:'lilac',
    task:'Trim audio and add fades',
    example:'Play the nine seconds of surf between the yellow handles. Turn on Loop selection to hear where the clip repeats, then adjust the fades and choose Export WAV.',
    keywords:'sound recording voice memo mp3 music cut volume podcast fade out gain edit waveform wav trimmer clip normalize',
  },
  {
    id:'chromatic-proof',name:'Chromatic Proof',category:'Design',icon:'contrast',tint:'gold',
    task:'Check color contrast against WCAG',
    example:'On white, #777777 falls just short of AA for normal text. Choose the suggested #767676 to raise the contrast ratio from 4.47 to 4.54, then copy the CSS.',
    keywords:'accessibility a11y aa aaa text colour colors checker palette hex design measure ratio css accessible',
    hash:'#777777-on-FFFFFF/article',
  },
  {
    id:'rowshift',name:'Rowshift',category:'Data & AI',icon:'git-compare-arrows',tint:'sky',
    task:'Compare two CSV files by ID',
    example:'Search for TR-1046 and select the arrow beside it. The foldaway stool went on backorder as stock fell from 60 to zero. Swap the files to reverse the comparison.',
    keywords:'diff spreadsheet data changed rows inventory tabular differences find changes',
  },
  {
    id:'pressmark',name:'Pressmark',category:'Design',icon:'qr-code',tint:'peach',
    task:'Print a sheet of QR labels',
    example:'Choose Batch, then Try example to lay out ten QR codes. Select Print sheet and choose Save as PDF in your browser’s print dialog.',
    keywords:'code qrcode generator create make batch stickers spreadsheet a4 letter tsv svg png maker',
  },
  {
    id:'byteplot',name:'Byteplot',category:'Data & AI',icon:'chart-pie',tint:'blue',
    task:'Find what grew in a folder',
    example:'Under Compare, choose Try a comparison. Select First cut.mp4 to see why a deleted 780 MB video still appears on the map of an archive that grew by 528 MB.',
    keywords:'disk storage space usage directory big files treemap scan size snapshot compare report cli large largest taking up drive',
    cli:'command-line',
  },
].map(tool=>({...tool, href:'https://insolencedev.github.io/'+tool.id+'/'+(tool.hash||''), source:profile+'/'+tool.id}))

const words = text => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []
const connectors = new Set(words(
  'the my your in a an or and of to into by from on for with how do i can two 2 between is s file files tool tools'
))

// Rank a name above a task, a task above an alias, and a whole word above a prefix.
const terms = catalog.map(tool => [
  tool.name, tool.task,
  [tool.keywords, tool.cli && 'cli command line terminal node', tool.category === 'Developer tools' && 'developer developers ci'].filter(Boolean).join(' '),
].map(words))
const dictionary = new Fuse([...new Set(terms.flat(2))], {threshold: 0.27, distance: 10})

function rank(word, fields) {
  const exact = fields.findIndex(field => field.includes(word))
  if (exact >= 0) return exact
  // CLI is a capability. Matching prefixes like "client" and "clip" adds unrelated apps.
  if (word.length < 3 || word === 'cli') return Infinity
  const prefix = fields.findIndex(field => field.some(w => w.startsWith(word)))
  return prefix < 0 ? Infinity : prefix + 3
}

export function findTools(query = '', category = categories[0]) {
  const all = [...new Set(words(query))]
  const important = all.filter(w => !connectors.has(w))
  const scores = catalog.map(tool => category === categories[0] || tool.category === category ? 0 : Infinity)

  for (const word of important.length ? important : all) {
    let ranks = terms.map(fields => rank(word, fields))
    // A known word stays exact even if its app is outside the selected category.
    if (word.length >= 4 && !ranks.some(Number.isFinite)) {
      const hit = dictionary.search(word, {limit: 1})[0]
      if (hit) ranks = terms.map(fields => rank(hit.item, fields))
    }
    for (let i = 0; i < scores.length; i++) scores[i] += ranks[i]
    if (!scores.some(Number.isFinite)) return []
  }
  return catalog.map((tool, i) => ({tool, score: scores[i]}))
    .filter(r => Number.isFinite(r.score))
    .sort((a, b) => a.score - b.score)
    .map(r => r.tool)
}
