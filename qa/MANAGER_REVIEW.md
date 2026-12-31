> Historical QA stage, before the GitHub Pages migration. See [current Pages results](RELEASE_REPORT.md).

# Engineering review — changes required

I would hold the original release. Fix F01 first because the recorded export itself is wrong. Round fractional paise consistently and preserve supplied figures. Address F02 and F07–08 next because a clipped loss or unchecked dates and corporate events can mislead readers. The remaining seven findings affect clarity, discoverability and keyboard use. F03, F05, F06 and F09 are presentation or policy improvements rather than incorrect arithmetic.

I rejected the initial failure for fixture 31. The counter showed 18 after the incorporation date. The assertion assumed it came first. Matching the full count suffix and comparing all nine rows resolved the false alarm on the unmodified build. I also reject silently relabelling S1239 as crores. No source supports that edit. A delayed filing by itself establishes no compliance violation.

The separate model and DOM renderer make the figures testable. Rendering a whole section can destroy focus and very large event lists still cost layout time. Preserve the existing design and limit changes to verified risks. The release gate requires equal nine-year results, successful reruns of both available engines, recovery after malformed files and no outstanding critical issue. Remaining coverage gaps include Firefox, real phones, assistive technology, very large adversarial inputs and field performance. This is a second review pass in the same AI session, not an external audit.
## Decision after retesting

Approved for the demonstration. Firefox coverage was recovered. See [release evidence](RELEASE_REPORT.md).
