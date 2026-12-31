> Historical QA stage, before the GitHub Pages migration. See [current Pages results](RELEASE_REPORT.md).

# Defect register at baseline

Reproduce in Chrome or WebKit using Analyst, ₹ and the numbered fixture in [the matrix](QA_REPORT.md). Compare the expected result with the observation below. For F10 focus a column and press Enter. For F11 resize to 320 px and inspect the last navigation item. Evidence includes the per-engine results JSON and viewport captures. A screenshot alone cannot establish focus or arithmetic.

## F01 · P0 · 17

±1.005 rupees displayed and exported as ±1.00. Half-away rounding requires ±1.01. Binary arithmetic at the paise boundary changes money. Scale decimal digits with integer arithmetic. Round absolute half paise up, then restore sign.

## F02 · P1 · 11

Negative revenue has no warning and the lower face extends below the SVG. Fixed vertical origin leaves too little space below zero. Readers may miss a reversal. Keep the signed value, flag it and fit both signs to one linear axis.

## F03 · P2 · 09

Zero has no explicit column marker. The missing-year dash is easy to confuse with a flat base. The zero-height cube collapses. Label zero separately from the gap dash.

## F04 · P2 · 18,23

Equal rupee amounts are described as rising 0.00%. The default nonnegative branch always says rose. Use unchanged for equal amounts and avoid a directional zero after rounding.

## F05 · P2 · 20,21

Sign transitions omit the ₹15 lakh change. The loss heading implies a prior loss without evidence. Only a direction is described. Describe absolute changes across consecutive sign crossings.

## F06 · P2 · 22

The summary describes ₹0 as a net profit. The binary label treats zero as positive. Call zero break-even.

## F07 · P1 · 36

A 2099 filing appears without a future-date warning. Syntax validation alone cannot identify implausible dates. Keep its provenance and flag the date for review.

## F08 · P1 · 38

Repeated joins and unsupported exits appear as ordinary board changes. No check against previously recorded membership. Track known directors and flag inconsistent changes without asserting a legal status.

## F09 · P2 · 39

FY 2022–23 accounts filed in June 2026 have no timing note. No time interval check. Flag intervals over two years as a review heuristic. Preserve the stated FY.

## F10 · P2 · keyboard focus

Enter updates the chart but keyboard focus returns to the page. Re-render replaces the focused node. Restore focus to the equivalent year control.

## F11 · P2 · 320

The last navigation link requires horizontal scrolling at 320 px. The combined spacing exceeds available width. Wrap navigation at compact widths and adjust sticky offsets.

