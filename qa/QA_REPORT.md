> Historical QA stage, before the GitHub Pages migration. See [current Pages results](RELEASE_REPORT.md).

# Initial QA decision — changes required

Chrome and WebKit each failed 11 of 45 fixtures. Both lost keyboard focus after SVG activation. At 320 CSS pixels the navigation required sideways scrolling. The supplied company's nine annual rows agreed with independent expectations. A separate synthetic decimal case exposed a financial error.

The test opened a local copy of the deployed static assets in Playwright, selected Analyst and ₹, uploaded each file through the file input, checked the outcome and restored the original. For accepted inputs it inspected the displayed table, card count, chart years, 3D geometry and financial CSV. For rejected inputs it checked the error and preservation of the company. The tests supplement seven passing Node checks. See before-chromium/results.json and before-webkit/results.json for measurements and text. Firefox exited during startup twice with a Windows registry error and exit code 3221225477. Its results are unverified.

|File|Expected|Chrome|WebKit|
|---|---|---|---|
|[01-empty-filings.json](fixtures/01-empty-filings.json)|Empty state|Pass|Pass|
|[02-empty-object.json](fixtures/02-empty-object.json)|Reject and preserve last valid view|Pass|Pass|
|[03-invalid-json.json](fixtures/03-invalid-json.json)|Reject and preserve last valid view|Pass|Pass|
|[04-null-filings.json](fixtures/04-null-filings.json)|Reject and preserve last valid view|Pass|Pass|
|[05-wrong-root-type.json](fixtures/05-wrong-root-type.json)|Reject and preserve last valid view|Pass|Pass|
|[06-missing-company.json](fixtures/06-missing-company.json)|Reject and preserve last valid view|Pass|Pass|
|[07-invalid-records.json](fixtures/07-invalid-records.json)|Exclude invalid rows|Pass|Pass|
|[08-mixed-valid-invalid.json](fixtures/08-mixed-valid-invalid.json)|Retain valid account|Pass|Pass|
|[09-zero-revenue.json](fixtures/09-zero-revenue.json)|No margin on zero|zero label|zero label|
|[10-negative-profit.json](fixtures/10-negative-profit.json)|Show loss|Pass|Pass|
|[11-negative-revenue.json](fixtures/11-negative-revenue.json)|Preserve negative revenue with review|warning, 3D clipping|warning, 3D clipping|
|[12-missing-profit.json](fixtures/12-missing-profit.json)|Missing value blank|Pass|Pass|
|[13-missing-revenue.json](fixtures/13-missing-revenue.json)|Missing value blank|Pass|Pass|
|[14-numeric-strings.json](fixtures/14-numeric-strings.json)|Parse decimal strings|Pass|Pass|
|[15-invalid-numbers.json](fixtures/15-invalid-numbers.json)|Reject text|Pass|Pass|
|[16-extremely-large-values.json](fixtures/16-extremely-large-values.json)|Withhold unsafe number|Pass|Pass|
|[17-decimal-precision.json](fixtures/17-decimal-precision.json)|Round half paise away from zero|amounts|amounts|
|[18-mixed-units.json](fixtures/18-mixed-units.json)|Equivalent units, zero growth|unchanged narrative|unchanged narrative|
|[19-unknown-unit.json](fixtures/19-unknown-unit.json)|Unsupported unit blank|Pass|Pass|
|[20-profit-to-loss.json](fixtures/20-profit-to-loss.json)|Describe ₹15 lakh change|narrative|narrative|
|[21-loss-to-profit.json](fixtures/21-loss-to-profit.json)|Describe ₹15 lakh change|narrative|narrative|
|[22-zero-profit.json](fixtures/22-zero-profit.json)|Break-even|narrative|narrative|
|[23-identical-financial-years.json](fixtures/23-identical-financial-years.json)|Unchanged revenue|unchanged narrative|unchanged narrative|
|[24-exact-duplicate.json](fixtures/24-exact-duplicate.json)|Count once|Pass|Pass|
|[25-duplicate-different-date-format.json](fixtures/25-duplicate-different-date-format.json)|Count once|Pass|Pass|
|[26-conflicting-filing-id.json](fixtures/26-conflicting-filing-id.json)|Exclude conflicting IDs|Pass|Pass|
|[27-revised-accounts.json](fixtures/27-revised-accounts.json)|Use explicit revision|Pass|Pass|
|[28-multiple-revisions.json](fixtures/28-multiple-revisions.json)|Select newest revision|Pass|Pass|
|[29-conflicting-accounts.json](fixtures/29-conflicting-accounts.json)|Withhold ambiguous amounts|Pass|Pass|
|[30-different-id-same-content.json](fixtures/30-different-id-same-content.json)|Preserve both IDs and flag ambiguity|Pass|Pass|
|[31-reversed-record-order.json](fixtures/31-reversed-record-order.json)|Same financial values as supplied file|Pass|Pass|
|[32-invalid-calendar-date.json](fixtures/32-invalid-calendar-date.json)|Exclude impossible date|Pass|Pass|
|[33-leap-year.json](fixtures/33-leap-year.json)|Keep valid leap day|Pass|Pass|
|[34-missing-financial-year.json](fixtures/34-missing-financial-year.json)|Gap with no growth|Pass|Pass|
|[35-incorrect-financial-year.json](fixtures/35-incorrect-financial-year.json)|Exclude invalid FY|Pass|Pass|
|[36-future-filings.json](fixtures/36-future-filings.json)|Flag future date|warning|warning|
|[37-loan-before-registration.json](fixtures/37-loan-before-registration.json)|Warn, do not infer balance|Pass|Pass|
|[38-director-conflicts.json](fixtures/38-director-conflicts.json)|Review duplicate board changes|warning|warning|
|[39-filing-year-mismatch.json](fixtures/39-filing-year-mismatch.json)|Use original FY and flag long reporting interval|warning|warning|
|[40-long-company-name.json](fixtures/40-long-company-name.json)|Render name literally and fit screen|Pass|Pass|
|[41-multilingual-company.json](fixtures/41-multilingual-company.json)|Render name literally and fit screen|Pass|Pass|
|[42-special-characters.json](fixtures/42-special-characters.json)|Render name literally and fit screen|Pass|Pass|
|[43-single-year.json](fixtures/43-single-year.json)|Render name literally and fit screen|Pass|Pass|
|[44-large-dataset.json](fixtures/44-large-dataset.json)|Preserve and paginate all records|Pass|Pass|
|[45-extreme-dataset.json](fixtures/45-extreme-dataset.json)|Preserve and paginate all records|Pass|Pass|

## Release follow-up

A separate Firefox 137 installation subsequently reproduced the baseline findings. All three live engines passed. See [release evidence](RELEASE_REPORT.md).
