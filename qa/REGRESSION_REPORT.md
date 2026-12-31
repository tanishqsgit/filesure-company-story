> Historical QA stage, before the GitHub Pages migration. See [current Pages results](RELEASE_REPORT.md).

# Regression evidence

Per-engine counts. Upload checks, interaction flows, viewport checks and original financial rows are different measurements. Do not add them as unique defects. Load and file-processing times are milliseconds. The viewport check includes the dark theme and horizontal overflow of the page and navigation.

|Stage|Engine|Uploads|Pass|Fail|Flows /11|Widths /9|FY /9|Errors|Load|5k|25k|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|before|chromium 159.0.8154.113|45|34|11|10|8|9|0|150|73|280|
|before|webkit 26.5|45|34|11|10|8|9|0|68|124|496|
|before|firefox 137.0|45|34|11|10|8|9|0|361|114|465|
|after|chromium 159.0.8154.113|45|45|0|11|9|9|0|186|74|282|
|after|webkit 26.5|45|45|0|11|9|9|0|122|148|708|
|after|firefox 137.0|45|45|0|11|9|9|0|207|136|501|
|live|chromium 159.0.8154.113|45|45|0|11|9|9|0|890|67|285|
|live|webkit 26.5|45|45|0|11|9|9|0|1469|161|563|
|live|firefox 137.0|45|45|0|11|9|9|0|786|112|468|

The original seven Node tests passed before and after. Baseline review grouped 11 findings into 1 P0, 3 P1 and 7 P2. There were no P3 findings. F10 was a keyboard failure and F11 was navigation clipping at 320 px. The three engines used simulated touch and reduced-motion preferences. The Firefox 1538 build failed at startup and was replaced with build 1482 for every reported Firefox run. All widths are CSS pixels, not physical devices.

|Fixture|Before Chrome|After Chrome|Live Chrome|Live WebKit|Live Firefox|
|---|---|---|---|---|---|
|01-empty-filings.json|Pass|Pass|Pass|Pass|Pass|
|02-empty-object.json|Pass|Pass|Pass|Pass|Pass|
|03-invalid-json.json|Pass|Pass|Pass|Pass|Pass|
|04-null-filings.json|Pass|Pass|Pass|Pass|Pass|
|05-wrong-root-type.json|Pass|Pass|Pass|Pass|Pass|
|06-missing-company.json|Pass|Pass|Pass|Pass|Pass|
|07-invalid-records.json|Pass|Pass|Pass|Pass|Pass|
|08-mixed-valid-invalid.json|Pass|Pass|Pass|Pass|Pass|
|09-zero-revenue.json|zero label|Pass|Pass|Pass|Pass|
|10-negative-profit.json|Pass|Pass|Pass|Pass|Pass|
|11-negative-revenue.json|warning, 3D clipping|Pass|Pass|Pass|Pass|
|12-missing-profit.json|Pass|Pass|Pass|Pass|Pass|
|13-missing-revenue.json|Pass|Pass|Pass|Pass|Pass|
|14-numeric-strings.json|Pass|Pass|Pass|Pass|Pass|
|15-invalid-numbers.json|Pass|Pass|Pass|Pass|Pass|
|16-extremely-large-values.json|Pass|Pass|Pass|Pass|Pass|
|17-decimal-precision.json|amounts|Pass|Pass|Pass|Pass|
|18-mixed-units.json|unchanged narrative|Pass|Pass|Pass|Pass|
|19-unknown-unit.json|Pass|Pass|Pass|Pass|Pass|
|20-profit-to-loss.json|narrative|Pass|Pass|Pass|Pass|
|21-loss-to-profit.json|narrative|Pass|Pass|Pass|Pass|
|22-zero-profit.json|narrative|Pass|Pass|Pass|Pass|
|23-identical-financial-years.json|unchanged narrative|Pass|Pass|Pass|Pass|
|24-exact-duplicate.json|Pass|Pass|Pass|Pass|Pass|
|25-duplicate-different-date-format.json|Pass|Pass|Pass|Pass|Pass|
|26-conflicting-filing-id.json|Pass|Pass|Pass|Pass|Pass|
|27-revised-accounts.json|Pass|Pass|Pass|Pass|Pass|
|28-multiple-revisions.json|Pass|Pass|Pass|Pass|Pass|
|29-conflicting-accounts.json|Pass|Pass|Pass|Pass|Pass|
|30-different-id-same-content.json|Pass|Pass|Pass|Pass|Pass|
|31-reversed-record-order.json|Pass|Pass|Pass|Pass|Pass|
|32-invalid-calendar-date.json|Pass|Pass|Pass|Pass|Pass|
|33-leap-year.json|Pass|Pass|Pass|Pass|Pass|
|34-missing-financial-year.json|Pass|Pass|Pass|Pass|Pass|
|35-incorrect-financial-year.json|Pass|Pass|Pass|Pass|Pass|
|36-future-filings.json|warning|Pass|Pass|Pass|Pass|
|37-loan-before-registration.json|Pass|Pass|Pass|Pass|Pass|
|38-director-conflicts.json|warning|Pass|Pass|Pass|Pass|
|39-filing-year-mismatch.json|warning|Pass|Pass|Pass|Pass|
|40-long-company-name.json|Pass|Pass|Pass|Pass|Pass|
|41-multilingual-company.json|Pass|Pass|Pass|Pass|Pass|
|42-special-characters.json|Pass|Pass|Pass|Pass|Pass|
|43-single-year.json|Pass|Pass|Pass|Pass|Pass|
|44-large-dataset.json|Pass|Pass|Pass|Pass|Pass|
|45-extreme-dataset.json|Pass|Pass|Pass|Pass|Pass|
