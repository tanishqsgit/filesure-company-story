# Architecture

filings.json → data.js (offline copy) → analyze → rows, issues and yearly results → app.js → HTML and SVG

From docs/, regenerate the offline copy after replacing filings.json by running node -e "require('fs').writeFileSync('data.js','const sample = '+JSON.stringify(require('./filings.json')))"

model.js retains raw references. It validates dates, groups records by ID, converts supported units to paise precision and selects accounts before computing margins or consecutive growth. The app shares one selected year across views. Projected cuboids use a rotated x/z plane with compressed depth and parallel projection. SVG keeps text and interactions available without a GPU dependency. The scene shows up to nine years at a time. The table covers all periods.

The local importer expects the supplied company and filings structure. Unknown event forms remain inspectable. It does not validate every optional event attribute or infer legal compliance. There is no persistent upload storage.


## From a record to a screen

The pipeline validates the filing identity and calendar date before grouping by reporting year. For example, S1171 explicitly revises S1166 for FY 2021–22. Multiplying the reported 412.9 lakh by 100,000 yields 41,290,000 rupees. The active source reference is S1171. Both rows remain inspectable. A reader can see the rounded overview, exact Analyst value and raw source from the same in-memory annual record.

The model handles decimal rounding using integer arithmetic for paise. It rejects amounts that cannot safely round-trip. A JSON number may already have lost precision in JSON.parse, so unusually precise values should be supplied as decimal strings. Annual growth needs a positive previous revenue in the immediately preceding financial year.

One browser renderer handles the selected year, Story and Analyst modes, search, issue navigation and exports. Switching modes preserves the year. A missing result opens an explanation rather than presenting unrelated events as evidence. Test dependencies never ship to Pages. There is no backend or database.

## Limitations

Director checks compare normalized names. A loan chronology check matches lender and amount without a stable loan identifier. These heuristics flag questions for review. They cannot establish identity or a current outstanding balance. Large year groups show an initial 20 events in the journey, with search and pagination available for the rest.
