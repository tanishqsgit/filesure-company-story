# FileSure · A company’s story

[Explore the live website](https://filesure-company-story-alpha-two.vercel.app/) | [GitHub Pages backup](https://tanishqsgit.github.io/filesure-company-story/) · [Test results](qa/RELEASE_REPORT.md) · [Financial audit](qa/FINANCIAL_AUDIT.md) · [User prompts](ai-chats/user-prompts.md)

Tarangini Packaging Private Limited is fictional. The supplied 19 filing rows describe nine financial years, eight sets of usable accounts and a change from an initial loss to a reported ₹1.023 crore profit in FY 2024–25. The site tells that story while keeping every original row available for inspection.

![Company overview with interactive revenue skyline](review/after/overview.png)

**Verified on GitHub Pages** · Mobile Lighthouse 96 performance, 100 accessibility, 100 best practices and 100 SEO. All 45 inputs passed in Chrome, Firefox and WebKit. [View the release matrix](qa/RELEASE_REPORT.md).

## Three ways to explore

1. **Follow the company.** Choose a financial year in the revenue skyline or select a milestone. The timeline, chart markers and cards follow the same period. Revenue and profit have separate labelled scales.
2. **Investigate a gap.** Select FY 2020–21 and open Revenue. Two director changes are on file, but neither supplies accounts. The site explains the missing result and leaves a break in the chart.
3. **Verify a number.** Choose Analyst, select FY 2021–22 and open S1171. The revised filing replaces S1166. You can compare the reported amounts with their rupee conversions and expand the original JSON.

The amber FY 2023–24 warning is intentional. Revenue is recorded as 8.91 lakh between two much larger years. The app preserves the stated unit. Check the source before interpreting the subsequent rebound.

## Run the app

Open [docs/index.html](docs/index.html) from a local checkout. Alternatively, serve the production directory with `python -m http.server 8000 --directory docs` and visit `http://localhost:8000`. The site uses browser JavaScript, SVG, CSS and a bundled Inter font. No application build, database, API keys or remote AI calls are required.

GitHub Pages publishes **main → /docs**. The tests and review documents live outside that directory. In Analyst, JSON imports up to 5,000,000 bytes are processed in the browser. Restore original reloads the bundled example. The export buttons download either financial results or the filtered source records.

## Project guide

|Question|Where to look|
|---|---|
|How do raw records become financial years?|[Architecture and data flow](ARCHITECTURE.md) · [Processing code](docs/model.js)|
|How were contradictions handled?|[Data quality decisions](DATA_QUALITY.md) · [Original dataset](docs/filings.json)|
|Which figures were independently checked?|[Year-by-year comparison](qa/FINANCIAL_AUDIT.md) · [Expected results](qa/audit.json)|
|What failed in the original version?|[Initial QA matrix](qa/QA_REPORT.md) · [Bug tracker](qa/BUG_TRACKER.md) · [Corrections](qa/FIX_REPORT.md)|
|What changed in the design?|[UX decisions](review/UX_DECISIONS.md) · [Design system](review/DESIGN_SYSTEM.md) · [11 screenshot pairs](review/BEFORE_AFTER_COMPARISON.md)|
|How was the final release checked?|[GitHub Pages verification](qa/RELEASE_REPORT.md) · [Test instructions](TESTING.md) · [45 fixtures](qa/fixtures)|
|What did the applicant ask the AI to do?|[Original user prompts](ai-chats/user-prompts.md)|

## Boundaries

The figures describe the supplied records only. Missing accounts do not establish non-compliance. A name match does not prove director identity, and a lender and amount do not identify a loan. The review documents describe simulated perspectives and automated checks. The prompt collection is not a full conversation export.
