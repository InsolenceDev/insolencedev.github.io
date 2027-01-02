# Open-source tools by Insolence

[Search 35 tools](https://insolencedev.github.io/) by task, file type or name. Select a result for a screenshot, a short exercise using sample data and links to the source and any CLI guide. The arrow beside each result opens the app directly. [See the mobile layout](docs/mobile.png).

[![The tool directory showing actshield’s Attack-Surface and Auto-Fix Studio and links to its source and CLI guide](docs/preview.png)](https://insolencedev.github.io/#actshield)

## Developer tools

Choose **Developer tools** to try these examples in the browser. Each guide shows how to run the same tool or library from a local checkout.

| Browser demo | What to look for | CLI / usage guide |
| --- | --- | --- |
| [actshield](https://insolencedev.github.io/actshield/) | Audit 18 security findings across 12 GitHub Actions rules (`ACT001`–`ACT012`) on an attack-path graph and preview 11 safe YAML auto-fix patches. | [Audit GitHub Actions workflows](https://github.com/InsolenceDev/actshield#quick-start) |
| [miglock](https://insolencedev.github.io/miglock/) | Spot 10 blocking statements and `ACCESS EXCLUSIVE` table rewrites across PostgreSQL, MySQL and SQLite, then inspect the three-phase zero-downtime SQL rewrite. | [Analyze SQL migration locks](https://github.com/InsolenceDev/miglock#quick-start) |
| [rulesmith](https://insolencedev.github.io/rulesmith/) | Catch rule drift, Cursor `.mdc` glob loss, Codex TOML MCP drift and hardcoded env tokens across 6 AI agent harnesses, and translate JSON to TOML. | [Sync AI rules & MCP configs](https://github.com/InsolenceDev/rulesmith#quick-start) |
| [binshield](https://insolencedev.github.io/binshield/) | Inspect PE32+, ELF64, Mach-O 64 and WebAssembly hardening, 7.95-entropy packed RWX sections, leaked PDB paths and release regressions offline. | [Audit binary hardening & diffs](https://github.com/InsolenceDev/binshield#quick-start) |
| [hookguard](https://insolencedev.github.io/hookguard/) | A sub-millisecond Rust policy engine blocks `git push --force origin main` and secret reads across Claude Code, Codex CLI and Cursor hooks. | [Guard AI agent hooks](https://github.com/InsolenceDev/hookguard#quick-start) |
| [envdrift](https://insolencedev.github.io/envdrift/) | Catch five undocumented variables, three schema errors, two dead keys and a redacted secret leak across a polyglot repo, Docker Compose and GitHub Actions. | [Catch .env and CI drift](https://github.com/InsolenceDev/envdrift#quick-start) |
| [kinetic-hooks](https://insolencedev.github.io/kinetic-hooks/) | Tune a substepped RK4 spring physics bench, magnetic dock, 3D tilt and inertia drag, then copy React hook or Vanilla TS snippets. | [Use the React & DOM hooks](https://github.com/InsolenceDev/kinetic-hooks#quick-start) |
| [gitpulse](https://insolencedev.github.io/gitpulse/) | Parallel Git hook lanes catch secret leaks, merge conflicts, oversized files and bad Conventional Commits before a commit lands. | [Run parallel Git hooks](https://github.com/InsolenceDev/gitpulse#quick-start) |
| [promptdiff](https://insolencedev.github.io/promptdiff/) | A volatile sprint block at line 20 cuts prompt-cache retention to 23.4% and adds +$29.05/mo; preview the bottom-reorder fix to recover 79.8%. | [Diff prompts & cache breaks](https://github.com/InsolenceDev/promptdiff#promptdiff-compare) |
| [mcprobe](https://insolencedev.github.io/mcprobe/) | A release candidate of an MCP server makes eight breaking changes and leaks three log lines onto stdout. | [Catch MCP regressions in CI](https://github.com/InsolenceDev/mcprobe#try-a-live-failing-check-in-1-command) |
| [ctxpack](https://insolencedev.github.io/ctxpack/) | Skeleton mode packs a sample repository in 2,512 tokens instead of 6,009 and redacts five secrets. | [Pack a repository for an LLM](https://github.com/InsolenceDev/ctxpack#installation--quick-start) |
| [Traceflame](https://insolencedev.github.io/traceflame/) | Find the turn where the prompt cache hit rate fell from 91.2% to 8.4%, then the retry loop that followed. | [Profile a Codex CLI session](https://github.com/InsolenceDev/traceflame#quick-start) |
| [Streamstub](https://insolencedev.github.io/streamstub/) | Replay a rate limit followed by a successful retry. Save the fixture to test your own client. | [Test an OpenAI client](https://github.com/InsolenceDev/streamstub#quick-start) |
| [Evaldelta](https://insolencedev.github.io/evaldelta/) | The cheaper run has the same case count. Find the missing case and three regressions. | [Compare LLM evaluations](https://github.com/InsolenceDev/evaldelta#try-a-failing-run) |
| [Schemashift](https://insolencedev.github.io/schemashift/) | Find the new `refunded` status that an existing API client might reject. | [Check OpenAPI changes](https://github.com/InsolenceDev/schemashift#try-it-locally) |
| [Bundletrail](https://insolencedev.github.io/bundletrail/) | Trace a 53,693-byte increase in the initial load back to a changed import. | [Compare esbuild metafiles](https://github.com/InsolenceDev/bundletrail#reproduce-the-regression) |

## Try a task

- Open [Veilshot](https://insolencedev.github.io/#veilshot) and draw a box over the booking code on a train ticket. Save a flattened PNG and check the result.
- Find five extra copies in a set of twelve files with [Keepone](https://insolencedev.github.io/#keepone). Rename a batch and save a name map with [Folioshift](https://insolencedev.github.io/#folioshift).
- Use [Draftpick](https://insolencedev.github.io/#draftpick) to keep Friday in the invitation while accepting the other five edits.
- Search for `csv` and choose **Data & AI**. Open [Rowshift](https://insolencedev.github.io/#rowshift) to compare inventory by SKU or [Queryquay](https://insolencedev.github.io/#queryquay) to run SQL on a table. Switch to **Work** for [Spendline](https://insolencedev.github.io/#spendline) and its sample bank statement.
- Search for `merge PDF` and open [Leafbind](https://insolencedev.github.io/#leafbind). Select a page from each sample guide and choose **Export PDF → Selected pages** to make a two-page booklet.

Use **Copy link** to share a preview. The link includes the tool ID, so someone else can open the same example without your search or filters.

| Key | Action |
| --- | --- |
| ↓ in search | Focus the first result |
| Enter in search | Preview the first result |
| ↑ / ↓ in the list | Move between results. Press ↑ on the first to return to search |
| Home / End in the list | Jump to the first or last result |
| Esc | Close the preview dialog on small screens |

## How search works

Search runs in the browser. [The catalog](src/catalog.js) ranks matches in names, task descriptions and keywords, in that order. Whole words outrank prefixes. If a word of at least four characters has no match, [Fuse.js](https://www.fusejs.io/) checks for a typo. Every meaningful word must match, so `invoce` finds Billfold and `compress PDF` returns no results.

The [build script](scripts/build.js) generates HTML links to every app and repository. They work even with JavaScript disabled. The directory serves its own fonts, icons and screenshots, and each app lives in a separate repository.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci --ignore-scripts
npm run dev
```

Open [127.0.0.1:4193](http://127.0.0.1:4193/). Restart the command after edits to rebuild `dist/`.

## Take the directory offline

After installing dependencies, run `npm run preview:offline`. Open the generated `Insolence-preview.html` in your browser. Search, screenshots, sample instructions and credits work without a connection. The apps and repositories still open online. **Copy link** uses the public directory address so your local file path stays private.

Run `npm run test:offline` to rebuild the file and check every embedded screenshot, both sharing methods, mobile search and the credits download with networking disabled.

## Test and update

```sh
npm test
npm run build
npm run test:browser
```

The browser checks use Playwright and axe with an installed copy of Edge on Windows or Chrome elsewhere. Set `BROWSER_CHANNEL` to `chrome` or `msedge` to override the default. Run `npm run test:browser -- --preview` to refresh the desktop and mobile screenshots in `docs/`.

To add a tool, use its repository name as the ID in [the catalog](src/catalog.js). For a command-line tool, set `cli` to the README heading anchor without the leading `#`. Add a screenshot at `previews/<id>.webp`, record its [credits](licenses/previews.txt) and update the count and search cases in [the tests](test/catalog.test.js). The [Pages workflow](.github/workflows/pages.yml) publishes the tested build from `main`.

## License

The directory code uses the [MIT license](LICENSE). See [third-party notices](licenses/) for Fuse.js, Lucide, Bricolage Grotesque, Figtree and the project previews. The deployed site includes [all credits](https://insolencedev.github.io/credits.txt).

The Pixelhaul preview includes [*Morning Fog on the Towers of the Virgin*](https://www.flickr.com/photos/zionnps/16196427359/) by Sierra Coon, Zion National Park / NPS, resized and re-encoded under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
