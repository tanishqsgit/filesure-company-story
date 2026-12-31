> Historical QA stage, before the GitHub Pages migration. See [current Pages results](RELEASE_REPORT.md).

# Changes and evidence

The same six static files were used for local and hosted builds. Three changed. app.js handles narrative, signed 3D positioning and focus. model.js handles amounts and review rules. style.css fits narrow navigation. No supplied filing changed. Each finding was reproduced on the archived baseline and checked on the revised build. The per-case JSON includes exact observations. Screenshots show representative viewports, not every assertion.

## F01 · P0

±1.005 rupees displayed and exported as ±1.00. Half-away rounding requires ±1.01. Binary arithmetic at the paise boundary changes money. Scale decimal digits with integer arithmetic. Round absolute half paise up, then restore sign.

[Before 17](before-chromium/17.png) · [After 17](after-chromium/17.png)

## F02 · P1

Negative revenue has no warning and the lower face extends below the SVG. Fixed vertical origin leaves too little space below zero. Readers may miss a reversal. Keep the signed value, flag it and fit both signs to one linear axis.

[Before 11](before-chromium/11.png) · [After 11](after-chromium/11.png)

## F03 · P2

Zero has no explicit column marker. The missing-year dash is easy to confuse with a flat base. The zero-height cube collapses. Label zero separately from the gap dash.

[Before 09](before-chromium/09.png) · [After 09](after-chromium/09.png)

## F04 · P2

Equal rupee amounts are described as rising 0.00%. The default nonnegative branch always says rose. Use unchanged for equal amounts and avoid a directional zero after rounding.

[Before 18](before-chromium/18.png) · [After 18](after-chromium/18.png) [Before 23](before-chromium/23.png) · [After 23](after-chromium/23.png)

## F05 · P2

Sign transitions omit the ₹15 lakh change. The loss heading implies a prior loss without evidence. Only a direction is described. Describe absolute changes across consecutive sign crossings.

[Before 20](before-chromium/20.png) · [After 20](after-chromium/20.png) [Before 21](before-chromium/21.png) · [After 21](after-chromium/21.png)

## F06 · P2

The summary describes ₹0 as a net profit. The binary label treats zero as positive. Call zero break-even.

[Before 22](before-chromium/22.png) · [After 22](after-chromium/22.png)

## F07 · P1

A 2099 filing appears without a future-date warning. Syntax validation alone cannot identify implausible dates. Keep its provenance and flag the date for review.

[Before 36](before-chromium/36.png) · [After 36](after-chromium/36.png)

## F08 · P1

Repeated joins and unsupported exits appear as ordinary board changes. No check against previously recorded membership. Track known directors and flag inconsistent changes without asserting a legal status.

[Before 38](before-chromium/38.png) · [After 38](after-chromium/38.png)

## F09 · P2

FY 2022–23 accounts filed in June 2026 have no timing note. No time interval check. Flag intervals over two years as a review heuristic. Preserve the stated FY.

[Before 39](before-chromium/39.png) · [After 39](after-chromium/39.png)

## F10 · P2

Enter updates the chart but keyboard focus returns to the page. Re-render replaces the focused node. Restore focus to the equivalent year control.

Keyboard activation results appear under flows in each results.json.

## F11 · P2

The last navigation link requires horizontal scrolling at 320 px. The combined spacing exceeds available width. Wrap navigation at compact widths and adjust sticky offsets.

[Before dark320](before-chromium/dark320.png) · [After dark320](after-chromium/dark320.png)

