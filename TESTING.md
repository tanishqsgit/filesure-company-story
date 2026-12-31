# Reproducing the tests

The site itself has no npm runtime dependencies. The pinned development tools are for verification. Use Node 22, npm, Python 3 and an installed Google Chrome. Run these commands at the repository root.

```sh
npm ci
node node_modules/playwright/cli.js install webkit
node node_modules/playwright-firefox-legacy/cli.js install firefox
npm test
npm run test:live
npm run audit
node qa/access.cjs
```

The separate Firefox package pins the engine that worked in the Windows environment. Use it only for testing this project. Local runs use the same assertions with `node qa/ux.cjs local chromium`, `node qa/ux.cjs local firefox` and `node qa/ux.cjs local webkit`. Results are written to the ignored runs/ folder. Committed release evidence remains in [qa/pages](qa/pages).

## What is checked

- [Model tests](qa/test.cjs) verify normalized rupee values, duplicate handling, missing periods, explicit revisions, invalid input, chronology, order independence and a long list.
- [Browser runner](qa/ux.cjs) loads each file through Analyst, reads the page, checks rejected uploads or accepted results, exercises CSV downloads and restores the original after each case. It also checks 18 interaction flows, the original nine reporting periods and ten viewport widths. It records error-level console messages and uncaught exceptions.
- [Fixture generator](qa/generate.py) recreates the 45 files and expected results. Run `python -X utf8 qa/generate.py` in a clean working copy. It intentionally creates invalid syntax in file 03. The original financial reference uses manually selected records and Python Decimal, independent of model.js.
- [Accessibility scan](qa/access.cjs) runs selected axe rules on local Story, dark mode, Analyst and dialog states. Review incomplete rules manually.
- [Lighthouse runner](qa/lighthouse.mjs) uses the actual HTTPS Pages address. Inspect runs/Lighthouse.html. Scores are lab observations. Browser versions and system load can affect them.
- [Screenshot helper](qa/capture.cjs) accepts before or after and compares the previous design with docs/. The original model baseline is in qa/baseline. The version after defect correction but before visual redesign is in qa/previous.

## Manual checks worth repeating

|Fixture|What to inspect|
|---|---|
|03 then 43|The invalid input reports an error. A valid file restores normal operation.|
|11|The entire negative column is visible and flagged for review.|
|17|Positive and negative 1.005 round to 1.01 and −1.01.|
|18|One crore, one hundred lakh and ten million rupees compare as equal.|
|21|The net result improves by ₹15 lakh across a loss-to-profit transition.|
|34|A missing period breaks the line and the next annual comparison.|
|38|Repeated appointments and unmatched departures trigger review.|
|45|Inspect pagination and recovery after 25,000 records.|

## Interpreting historical evidence

[Initial findings](qa/BUG_TRACKER.md) precede the visual redesign. The [earlier regression report](qa/REGRESSION_REPORT.md) covers the previous host and its smaller interaction suite. Use the [Pages report](qa/RELEASE_REPORT.md) for the current release. Check focus visibility, colour contrast, screen readers and real mobile devices separately. No automated scan guarantees complete accessibility.
