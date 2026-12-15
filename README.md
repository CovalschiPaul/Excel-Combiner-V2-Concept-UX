# Excel Combiner V2 — Browser Companion

A browser-based companion to the [Python Excel Combiner](https://github.com/CovalschiPaul/Excel-Combiner). It follows the real application's template-driven workflow: select source workbooks, choose a template, validate the headers, then download a combined `.xlsx` file.

## Run locally

Download or clone this repository, then open `index.html` in a modern browser. The [browser app source](./index.html) is a static page; it does not need a build step. The SheetJS Community Edition 0.20.3 XLSX parser is loaded from the official SheetJS CDN, so an internet connection is required when opening the app. See the [standalone browser installation docs](https://docs.sheetjs.com/docs/getting-started/installation/standalone/) for the dependency details.

## How to use it

1. Select one or more source `.xlsx` workbooks, or drag them into the source area.
2. Select the template `.xlsx` workbook. Its first worksheet's first row defines the output headers and order.
3. Set the output filename.
4. Choose **Validate and download**. If any source workbook has missing, extra or duplicate headers, the batch is rejected and no file is downloaded.

Files are read and processed locally in the browser. Workbook contents are not uploaded to a server. Unlike the desktop application, the browser cannot scan an arbitrary local folder, so source files must be selected manually.

## Matching behavior

- Reads the first worksheet from each source workbook.
- Warns before processing batches larger than 25 MiB because parsed workbook rows are held in browser memory.
- Ignores repeated selections of the same source file.
- Matches headers ignoring case, leading/trailing whitespace and repeated whitespace.
- Reorders columns to match the template.
- Skips fully empty rows and retains duplicate data rows.
- Rejects missing/extra/duplicate headers and data beyond the header row.
- Writes formula expressions as text rather than recalculating them.
- Exports values only; Excel formatting, charts, merged cells and additional worksheets are not copied.

## Important limitations

This is a browser implementation of the same workflow, not a web wrapper around the Python code. It uses the pinned SheetJS Community Edition 0.20.3 browser build from the official CDN (Apache-2.0) and currently keeps parsed rows in browser memory. For very large workbooks, use the Python desktop/CLI application, which streams rows to a temporary output workbook. The browser version should be treated as a convenient local companion rather than a replacement for the desktop tool for large batches.

## Browser QA checklist

Use the following checks after changing the browser application:

1. Select multiple valid `.xlsx` sources and a template with a different header order; confirm the downloaded workbook follows template order.
2. Select a non-XLSX source; confirm it is rejected with a warning.
3. Try missing, extra, duplicate, blank, and differently-cased headers.
4. Include fully empty rows, duplicate data rows, and formula-looking text.
5. Put a value beyond the declared header columns and confirm the entire batch is rejected.
6. Select the template as a source and confirm processing is blocked.
7. Select the same source twice and confirm it appears only once.
8. Reset the form and confirm sources, template, output name, and status are cleared.
9. Test a batch above 25 MiB and confirm the user can cancel or explicitly continue.
10. Block the SheetJS CDN and confirm the app reports that the parser could not be loaded.

## Hosted preview

A GitHub Pages deployment workflow is configured. Before running it, open **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**, then run **Deploy browser companion to GitHub Pages** from the Actions tab. The public URL becomes shareable after the first successful deployment.

## Preview

![Excel Combiner V2 browser app preview](./assets/excel-combiner-preview.svg)

## Project structure

- `index.html` — responsive browser application
- `assets/excel-combiner-preview.svg` — README preview

## Related project

[Python Excel Combiner repository](https://github.com/CovalschiPaul/Excel-Combiner)
