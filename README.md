# Local Data Workbench

**Compare JSON, inspect CSV and build Markdown tables in one offline HTML file.**

[Download the project](https://github.com/limitwebdesign/local-data-workbench/archive/refs/heads/main.zip) · [Inspect the source](index.html) · [Report a problem](https://github.com/limitwebdesign/local-data-workbench/issues)

## Start in three steps

1. Download the ZIP, extract it and open **index.html** in a modern browser. No server, extension or package installation is required.
2. Select a tool and choose **Load example**. Each example uses synthetic data. You can also paste text or choose a UTF-8 file.
3. Check the report, then copy the result or save it as JSON or Markdown.

| Tool | What it tells you | Example use |
| --- | --- | --- |
| JSON comparison | Added, removed and changed values with JSON Pointer paths | Check two API responses before updating a client. |
| CSV inspection | Missing and duplicate column names, uneven records and blank cells | Diagnose a failed import without sending a spreadsheet to a remote service. |
| CSV to Markdown | A copyable table with escaped characters and line breaks | Include a small dataset in a README or pull request. |

## Example

Compare these two responses. The order of object keys does not matter.

```json
{"city":"Oradea","stops":[1,2],"open":true}
```

```json
{"city":"Oradea","stops":[1,3],"route":"A"}
```

The second stop changed at `/stops/1`, `/open` was removed and `/route` was added. These are comparison records, not an executable JSON Patch.

## Privacy and limits

The page uses local file input, native browser APIs and no external scripts. It has no upload endpoint, analytics or persistent application storage. A content security policy blocks network requests. Your browser, clipboard manager and saved files may retain information. Reports can include input values. Review them before sharing and avoid credentials or confidential records.

- Maximum input size is 1 MiB per side. CSV accepts up to 50,000 records and 200,000 cells, including the header.
- JSON numbers follow JavaScript precision. Quote long identifiers. Duplicate object keys keep their last value. Arrays compare by position.
- CSV uses commas, double quotes and a header row. Blank counts cover present cells. Missing columns appear in the irregular record report.
- Keyboard users can move between controls with Tab. When clipboard access is unavailable, Copy selects the result for manual copying.

## Contributing

Include a minimal synthetic example, the expected result and the browser version. Useful cases include Unicode text, nested arrays, quoted line breaks and unusual header names. Keep the application self-contained and network-free.

Built by [Viorel Ciprian Brisc](https://www.limit.ro/viorel-brisc.html), founder and CEO of [LiMiT](https://www.limit.ro/).
