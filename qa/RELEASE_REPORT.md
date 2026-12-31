# GitHub Pages release verification

[Open the public release](https://tanishqsgit.github.io/filesure-company-story/) · [Lighthouse results](pages/Lighthouse.json) · [Full HTML report](pages/Lighthouse.html) · [Model test log](unit-current.txt)

The deployed application comes from [the production directory](../docs) in commit 09e881d. Follow-up documentation commits leave the application unchanged. No login was used for the live tests.

## Mobile Lighthouse

Run at 2026-12-31T05:48:08.452Z with Lighthouse 12.8.2. Download the HTML report and open it locally for the complete breakdown.

|Performance|Accessibility|Best Practices|SEO|
|---:|---:|---:|---:|
|96|100|100|100|

The previous host's injected challenge script produced a deprecated API finding. The Pages audit recorded no scored Best Practices failures. The release includes the favicon, crawler file and keyboard-accessible chart tooltips. Total blocking time remains an opportunity for improvement. This is one mobile lab measurement, not a guarantee for every device or network.

## Live browser runs

|Engine and evidence|Uploads|Interaction checks|Widths|Financial periods|25k rows|
|---|---:|---:|---:|---:|---:|
|[chromium 159.0.8154.113](pages/chromium.json)|45/45|18/18|10/10|9/9|126 ms|
|[firefox 137.0](pages/firefox.json)|45/45|18/18|10/10|9/9|242 ms|
|[webkit 26.5](pages/webkit.json)|45/45|18/18|10/10|9/9|179 ms|

One run per browser exercised the same 45 scenarios, including five rejected root or syntax cases. File processing time for 25,000 rows is the time to input reset, not a sustained performance benchmark. No uncaught page errors or console errors were recorded. The original seven model tests passed separately. The financial audit checked rupee revenue, net result, margin, annual growth and source identifiers against independent expectations.

The viewport checks covered 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. They checked page and navigation overflow with dark mode enabled. Touch was emulated. WebKit is an engine test, not a physical Safari device. The [local axe scan](pages/axe.json) found no automated violations for the selected rules. Review incomplete checks, real devices and assistive technology separately.

## Interaction results

|Flow|Chrome|Firefox|WebKit|
|---|---|---|---|
|invalid then valid|Pass|Pass|Pass|
|3D order and gap|Pass|Pass|Pass|
|tap|Pass|Pass|Pass|
|arrows|Pass|Pass|Pass|
|keyboard focus|Pass|Pass|Pass|
|chart|Pass|Pass|Pass|
|measures|Pass|Pass|Pass|
|units|Pass|Pass|Pass|
|modal|Pass|Pass|Pass|
|filters|Pass|Pass|Pass|
|warning opens matching review first|Pass|Pass|Pass|
|scroll highlights journey then quality|Pass|Pass|Pass|
|missing accounts and focus return|Pass|Pass|Pass|
|mode preserves selected period|Pass|Pass|Pass|
|specific margin and account drilldown|Pass|Pass|Pass|
|milestone year sync|Pass|Pass|Pass|
|compact menu and touch|Pass|Pass|Pass|
|refresh|Pass|Pass|Pass|

## Fixture results

|Input|Expected behavior|Chrome|Firefox|WebKit|
|---|---|---|---|---|
|[01-empty-filings.json](fixtures/01-empty-filings.json)|Empty state|Pass|Pass|Pass|
|[02-empty-object.json](fixtures/02-empty-object.json)|Reject and preserve last valid view|Pass|Pass|Pass|
|[03-invalid-json.json](fixtures/03-invalid-json.json)|Reject and preserve last valid view|Pass|Pass|Pass|
|[04-null-filings.json](fixtures/04-null-filings.json)|Reject and preserve last valid view|Pass|Pass|Pass|
|[05-wrong-root-type.json](fixtures/05-wrong-root-type.json)|Reject and preserve last valid view|Pass|Pass|Pass|
|[06-missing-company.json](fixtures/06-missing-company.json)|Reject and preserve last valid view|Pass|Pass|Pass|
|[07-invalid-records.json](fixtures/07-invalid-records.json)|Exclude invalid rows|Pass|Pass|Pass|
|[08-mixed-valid-invalid.json](fixtures/08-mixed-valid-invalid.json)|Retain valid account|Pass|Pass|Pass|
|[09-zero-revenue.json](fixtures/09-zero-revenue.json)|No margin on zero|Pass|Pass|Pass|
|[10-negative-profit.json](fixtures/10-negative-profit.json)|Show loss|Pass|Pass|Pass|
|[11-negative-revenue.json](fixtures/11-negative-revenue.json)|Preserve negative revenue with review|Pass|Pass|Pass|
|[12-missing-profit.json](fixtures/12-missing-profit.json)|Missing value blank|Pass|Pass|Pass|
|[13-missing-revenue.json](fixtures/13-missing-revenue.json)|Missing value blank|Pass|Pass|Pass|
|[14-numeric-strings.json](fixtures/14-numeric-strings.json)|Parse decimal strings|Pass|Pass|Pass|
|[15-invalid-numbers.json](fixtures/15-invalid-numbers.json)|Reject text|Pass|Pass|Pass|
|[16-extremely-large-values.json](fixtures/16-extremely-large-values.json)|Withhold unsafe number|Pass|Pass|Pass|
|[17-decimal-precision.json](fixtures/17-decimal-precision.json)|Round half paise away from zero|Pass|Pass|Pass|
|[18-mixed-units.json](fixtures/18-mixed-units.json)|Equivalent units, zero growth|Pass|Pass|Pass|
|[19-unknown-unit.json](fixtures/19-unknown-unit.json)|Unsupported unit blank|Pass|Pass|Pass|
|[20-profit-to-loss.json](fixtures/20-profit-to-loss.json)|Describe ₹15 lakh change|Pass|Pass|Pass|
|[21-loss-to-profit.json](fixtures/21-loss-to-profit.json)|Describe ₹15 lakh change|Pass|Pass|Pass|
|[22-zero-profit.json](fixtures/22-zero-profit.json)|Break-even|Pass|Pass|Pass|
|[23-identical-financial-years.json](fixtures/23-identical-financial-years.json)|Unchanged revenue|Pass|Pass|Pass|
|[24-exact-duplicate.json](fixtures/24-exact-duplicate.json)|Count once|Pass|Pass|Pass|
|[25-duplicate-different-date-format.json](fixtures/25-duplicate-different-date-format.json)|Count once|Pass|Pass|Pass|
|[26-conflicting-filing-id.json](fixtures/26-conflicting-filing-id.json)|Exclude conflicting IDs|Pass|Pass|Pass|
|[27-revised-accounts.json](fixtures/27-revised-accounts.json)|Use explicit revision|Pass|Pass|Pass|
|[28-multiple-revisions.json](fixtures/28-multiple-revisions.json)|Select newest revision|Pass|Pass|Pass|
|[29-conflicting-accounts.json](fixtures/29-conflicting-accounts.json)|Withhold ambiguous amounts|Pass|Pass|Pass|
|[30-different-id-same-content.json](fixtures/30-different-id-same-content.json)|Preserve both IDs and flag ambiguity|Pass|Pass|Pass|
|[31-reversed-record-order.json](fixtures/31-reversed-record-order.json)|Same financial values as supplied file|Pass|Pass|Pass|
|[32-invalid-calendar-date.json](fixtures/32-invalid-calendar-date.json)|Exclude impossible date|Pass|Pass|Pass|
|[33-leap-year.json](fixtures/33-leap-year.json)|Keep valid leap day|Pass|Pass|Pass|
|[34-missing-financial-year.json](fixtures/34-missing-financial-year.json)|Gap with no growth|Pass|Pass|Pass|
|[35-incorrect-financial-year.json](fixtures/35-incorrect-financial-year.json)|Exclude invalid FY|Pass|Pass|Pass|
|[36-future-filings.json](fixtures/36-future-filings.json)|Flag future date|Pass|Pass|Pass|
|[37-loan-before-registration.json](fixtures/37-loan-before-registration.json)|Warn, do not infer balance|Pass|Pass|Pass|
|[38-director-conflicts.json](fixtures/38-director-conflicts.json)|Review duplicate board changes|Pass|Pass|Pass|
|[39-filing-year-mismatch.json](fixtures/39-filing-year-mismatch.json)|Use original FY and flag long reporting interval|Pass|Pass|Pass|
|[40-long-company-name.json](fixtures/40-long-company-name.json)|Render name literally and fit screen|Pass|Pass|Pass|
|[41-multilingual-company.json](fixtures/41-multilingual-company.json)|Render name literally and fit screen|Pass|Pass|Pass|
|[42-special-characters.json](fixtures/42-special-characters.json)|Render name literally and fit screen|Pass|Pass|Pass|
|[43-single-year.json](fixtures/43-single-year.json)|Render name literally and fit screen|Pass|Pass|Pass|
|[44-large-dataset.json](fixtures/44-large-dataset.json)|Preserve and paginate all records|Pass|Pass|Pass|
|[45-extreme-dataset.json](fixtures/45-extreme-dataset.json)|Preserve and paginate all records|Pass|Pass|Pass|
