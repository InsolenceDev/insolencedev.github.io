# Browser tools by Insolence

[Search 15 open-source tools](https://insolencedev.github.io/) by task, file type or name. Select a result for a screenshot, a short exercise using sample data and a link to the source. The arrow beside each result opens the app directly. [See the mobile layout](docs/mobile.png).

[![The tool directory with Pixelhaul’s photo comparison open beside the results](docs/preview.png)](https://insolencedev.github.io/#pixelhaul)

The Pixelhaul preview includes [*Morning Fog on the Towers of the Virgin*](https://www.flickr.com/photos/zionnps/16196427359/) by Sierra Coon, Zion National Park / NPS, resized and re-encoded under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).

## Try a task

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

## Test and update

```sh
npm test
npm run build
npm run test:browser
```

The browser checks use Playwright and axe with an installed copy of Edge on Windows or Chrome elsewhere. Set `BROWSER_CHANNEL` to `chrome` or `msedge` to override the default. Run `npm run test:browser -- --preview` to refresh the desktop and mobile screenshots in `docs/`.

To add a tool, use its repository name as the ID in [the catalog](src/catalog.js). Add a screenshot at `previews/<id>.webp`, record its [credits](licenses/previews.txt) and update the count and search cases in [the tests](test/catalog.test.js). The [Pages workflow](.github/workflows/pages.yml) publishes the tested build from `main`.

## License

The directory code uses the [MIT license](LICENSE). See [third-party notices](licenses/) for Fuse.js, Lucide, Bricolage Grotesque, Figtree and the project previews. The deployed site includes [all credits](https://insolencedev.github.io/credits.txt).
