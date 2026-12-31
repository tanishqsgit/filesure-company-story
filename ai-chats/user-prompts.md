# FileSure company story · Prompt history

The 12 user messages and seven assistant-written prompts below come from the original conversation. Each assistant prompt follows the request that produced it. The four suggested follow-ups are included for reference. The attachment for prompt 2 is [filings.json](../docs/filings.json). Editor metadata and layout diagrams are excluded.

[Build and follow-ups](#prompt-1) · [QA and testing](#prompt-3) · [Redesign](#prompt-5) · [Full conversation export](full-conversation.md)

## Prompt 1

**User**

````text
# A company’s story

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by **Thursday, 31 December at 11:59 pm India time**.

## The task: tell a company’s story

Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:

- Show what happened to the company, year by year
- Show how revenue and profit changed
- Find the problems hidden in the data, and tell the reader how you handled them
- Make it work as well on a phone as on a laptop

[**Download the filings (JSON)**](https://careers.filesure.in/public/data/filings.json)



Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We know every problem we put in the data. We’ll check which ones you found.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply? for this now i want to create a dynamic website i want you to think as recruiter senior manager use color psycology and make more perspectives and create a 3d dynamic website for that now give me a prompt
````

### Assistant · Master prompt · Company story build

````text
Act as a Principal Full-Stack Engineer, Senior FinTech Product Designer,
Data Analyst, UX Researcher, and a Senior Hiring Manager evaluating
a high-quality engineering take-home assignment.

I want you to build a complete, production-quality, dynamic, responsive,
interactive financial storytelling website for a FileSure engineering
take-home assignment.

Think deeply before implementation. Approach this as a real product
that could be integrated into filesure.in tomorrow.

PROJECT NAME
FileSure | Company Story

TAGLINE
Every filing tells a story.

PRIMARY OBJECTIVE

Transform raw Indian corporate filing records into an intuitive,
visually compelling, trustworthy company story that a business owner
can understand within 60 seconds.

The application should also provide enough depth for Chartered
Accountants, lawyers, investors and financial analysts.

DATA SOURCE

https://careers.filesure.in/public/data/filings.json

Download and inspect the actual JSON before designing the data model
or implementing the application.

Do not invent company details, financial figures, events, directors,
dates, anomalies or business conclusions.

Every displayed fact must be traceable to the supplied dataset.

ASSESSMENT PRIORITIES

The actual evaluation criteria are:

- AI steering: 35 points
- System architecture: 20 points
- Functionality: 20 points
- Presentation: 15 points
- Design: 10 points

Optimise for all five categories.

Do not sacrifice data correctness or maintainability for visual effects.

==================================================
PHASE 1 — UNDERSTAND THE DATA
==================================================

Before writing the frontend:

1. Download and inspect the complete JSON dataset.
2. Identify its actual schema and all filing types.
3. Determine how financial years and filing dates are represented.
4. Identify every potential data-quality issue.
5. Document your findings with actual record references.
6. Propose a deterministic strategy for handling each issue.
7. Identify any ambiguity that cannot be resolved from the data.
8. Explain the proposed architecture and its trade-offs.
9. Continue implementation using reasonable documented assumptions
   unless an essential decision requires my input.

Explicitly investigate potential issues such as:

- Duplicate filings
- Revised or amended filings
- Conflicting financial figures
- Missing financial years
- Missing revenue or profit
- Null and undefined values
- Invalid dates
- Inconsistent date formats
- Incorrect chronological ordering
- Inconsistent financial units
- Numeric values stored as strings
- Negative financial values
- Zero revenue
- Unexpected filing types
- Inconsistent company names
- Director appointment and resignation conflicts
- Financial year versus filing date discrepancies
- Outliers and suspicious values
- Empty and malformed records

These are investigation targets, not assumed findings.

Do not claim an issue exists unless it is present in the dataset.

Never silently discard suspicious data.

Keep the original source records immutable.

==================================================
PHASE 2 — PRODUCT EXPERIENCE
==================================================

Design the website as a guided financial story with progressive
disclosure.

A first-time visitor should immediately understand:

- What the company does, if the dataset provides this information
- When its recorded journey began
- How it has changed over time
- Whether revenue has grown or declined
- Whether it is profitable
- What significant corporate events occurred
- Which data requires caution

Create two viewing modes:

1. Story View
   A simple, human-readable experience for business owners.

2. Analyst View
   A detailed experience with financial tables, source records,
   calculations and data-quality explanations.

Both views must use the same underlying data-processing pipeline.

==================================================
PHASE 3 — VISUAL DESIGN AND COLOUR PSYCHOLOGY
==================================================

Create a premium enterprise FinTech design.

Visual references:

- Stripe for financial product sophistication
- Linear for clean spacing and interactions
- Apple for scroll-based storytelling
- Bloomberg for financial information hierarchy
- Vercel for developer-quality polish

Create an original design with a distinctive visual identity.

Use the following colour system:

Midnight Navy: #0B1F3A
Primary Blue: #2563EB
Emerald Green: #059669
Warning Amber: #D97706
Critical Red: #DC2626
Cloud White: #F8FAFC
Slate Text: #475569
Border: #E2E8F0

Use navy to establish trust.
Use blue for interaction and exploration.
Use green for positive financial performance.
Use amber for uncertainty and warnings.
Use red for losses and serious discrepancies.

Ensure sufficient contrast for every text and background combination.
Do not communicate information through colour alone.

Typography:

- Use Inter, Geist or Manrope.
- Use tabular numbers for financial figures.
- Use clear typography hierarchy.
- Use large, confident headings.
- Use comfortable line heights and generous whitespace.

Apply:

- An 8px spacing system
- Subtle layered shadows
- Rounded corners of 12–20px
- Restrained gradients
- Fine borders
- Premium hover states
- Clear keyboard focus states
- Smooth microinteractions

Avoid:

- Excessive glassmorphism
- Neon gaming aesthetics
- Random decorative gradients
- Generic AI-generated dashboard layouts
- Excessive floating cards
- Unnecessary icons
- Emojis in the interface
- Cluttered visualisations
- Distracting animations
- Fake testimonials or marketing content
- Unnecessary landing-page sections

==================================================
PHASE 4 — WEBSITE STRUCTURE
==================================================

SECTION 1 — STICKY NAVIGATION

Create a minimal, elegant navigation bar containing:

- FileSure-inspired original wordmark
- Company Story
- Overview
- Financials
- Timeline
- Data Quality
- Story / Analyst view switch
- Light / Dark theme toggle

Include subtle active-section indicators.

On mobile, provide an accessible compact navigation experience.

SECTION 2 — CINEMATIC COMPANY HERO

Create a striking but professional hero section.

Left side:

- Actual company name from JSON
- CIN or LLP identification number, if available
- Company status, if available
- Incorporation date, if available
- Recorded filing period
- A concise, automatically generated company story
- Explore Journey button
- View Financials button

Right side:

Build a sophisticated interactive 3D financial sculpture using
React Three Fiber or a lightweight equivalent.

The 3D visual should represent the company's financial journey.

Possible concept:

A sequence of elegant translucent architectural columns, representing
financial years, arranged like a miniature evolving city skyline.

- Column heights represent actual revenue values.
- Secondary elements represent profit or loss.
- Years appear on interaction.
- Hovering or tapping reveals the associated financial figures.
- Selecting a year highlights that year throughout the application.
- Subtle pointer-based perspective movement.
- Soft lighting and realistic shadows.
- Slow, restrained entrance animation.
- No constant aggressive rotation.
- Missing values must be visually distinguishable from zero.
- Negative values must be represented accurately.

Make the visual meaningful and data-driven.

Provide a lightweight 2D fallback for low-performance devices,
unsupported WebGL environments and reduced-motion preferences.

The hero should communicate useful information even if the 3D
component fails to load.

SECTION 3 — COMPANY AT A GLANCE

Display a responsive set of financial indicators.

Potential metrics:

- Latest available revenue
- Latest available net profit or loss
- Profit margin
- Revenue growth
- Number of years covered
- Total filings
- Director count, if reliably derivable

Only display metrics supported by the dataset.

Each financial card should contain:

- Clear label
- Formatted Indian currency
- Relevant financial year
- Year-over-year change where appropriate
- Small data-driven sparkline where useful
- Tooltip explaining the calculation
- A source reference or drill-down option

Use subtle count-up animations that respect reduced-motion settings.

Never show misleading growth percentages.

Distinguish unavailable values from zero.

SECTION 4 — THE COMPANY'S STORY

Create an interactive vertical timeline that tells the company's
journey year by year.

Use scroll-based storytelling with a sticky financial visualisation
on desktop and a natural stacked layout on mobile.

Each year should contain:

- Financial year
- Key corporate events
- Revenue and profit for that year, where available
- Filing activity
- Significant changes
- Director changes, if present
- An automatically generated plain-English explanation
- Relevant data-quality warnings
- Expandable original filing details

Possible event categories:

- Incorporation
- Financial performance
- Annual returns
- Leadership changes
- Capital changes
- Corporate restructuring
- Revised filings
- Other regulatory events

Generate event categories from the actual dataset.

Add:

- Interactive year selector
- Previous and next year navigation
- Jump to latest year
- Scroll progress indicator
- Expand and collapse controls
- Event category filters
- Search across filings

Use natural storytelling language.

Example structure only:

"Revenue increased by X% compared with the previous financial year,
while profit changed by Y. The company also recorded Z corporate
events during this period."

Replace all placeholders with verified computed values.

Avoid unsupported explanations for why financial performance changed.

SECTION 5 — INTERACTIVE FINANCIAL PERFORMANCE

Build a premium, accessible financial chart experience.

Include:

- Revenue and profit comparison
- Revenue trend
- Profit or loss trend
- Profit margin trend, where valid
- Year-over-year growth, where valid
- Interactive tooltips
- Year selection
- Chart and table toggle
- Currency-unit selector
- Accessible data table
- Download financial data as CSV

Use Recharts, Visx or another appropriate chart library.

Use Indian number formatting:

₹1,25,000
₹12.5 L
₹1.25 Cr

Always provide access to exact unrounded amounts.

Clearly label financial years and units.

Ensure:

- Negative profits display below the zero baseline.
- Missing financial years appear as gaps.
- Unknown values are never converted to zero.
- Revenue and profit scales are clearly understandable.
- Revised figures are identified.
- Tooltips work on touchscreens.
- Charts remain readable on narrow mobile screens.

Add a dynamic financial insight summary.

Examples of insights to calculate where supported:

- Highest revenue year
- Highest profit year
- Largest annual decline
- First profitable year in the available records
- Strongest revenue growth
- Revenue and profit moving in opposite directions

Use deterministic calculations, not an external AI API.

SECTION 6 — DATA QUALITY AND TRANSPARENCY

This is one of the most important sections of the entire product.

Create a dedicated section called:

"Behind the numbers"

Explain the problems found in the original filings and how the
application handled them.

Display actual counts for:

- Records received
- Records successfully parsed
- Duplicate records identified
- Revised filings identified
- Conflicting records
- Missing values
- Unresolved issues

Only include applicable categories.

Create a structured issue explorer containing:

- Issue title
- Severity
- Affected financial year
- Original source record reference
- Original value
- Selected or processed value, where applicable
- Explanation of what happened
- Resolution applied
- Remaining uncertainty

Provide expandable before-and-after comparisons.

Allow users to inspect original JSON records safely.

Differentiate between:

- Automatically resolved
- Retained with warning
- Excluded from a particular calculation
- Requires human review

Do not create arbitrary company health scores, compliance scores,
trust percentages or unsupported risk assessments.

Never imply that missing records prove regulatory non-compliance.

SECTION 7 — ORIGINAL FILINGS EXPLORER

Create an advanced searchable table for analysts.

Features:

- Search
- Sort
- Filter by year
- Filter by filing type
- Filter by quality status
- Pagination or virtualisation
- Expandable record details
- View original JSON
- Copy record data
- Download filtered CSV
- Reset filters

Use a mobile-friendly record layout on smaller screens.

SECTION 8 — FOOTER

Include:

- Data provenance
- Calculation methodology
- Last available filing date, if known
- Link to original dataset
- A clear statement that this is a fictional company dataset
  used for a take-home demonstration
- A link to the code repository once available

==================================================
PHASE 5 — DYNAMIC INTERACTIONS AND 3D
==================================================

Use Framer Motion or Motion for React for purposeful animations.

Include:

- Smooth section transitions
- Scroll-triggered timeline reveals
- Subtle card elevation
- Animated chart transitions
- Financial number transitions
- Interactive year highlighting
- Synchronised chart and timeline selection
- Gentle 3D perspective movement
- Smooth theme switching
- Loading skeletons

Animation guidelines:

- Microinteractions: 150–250ms
- Section transitions: 300–500ms
- Avoid blocking initial content
- Avoid scroll hijacking
- Respect prefers-reduced-motion
- Pause WebGL rendering when offscreen
- Lazy-load expensive visual components
- Cap device pixel ratio where necessary

The experience must feel premium without compromising readability,
battery life, accessibility or performance.

==================================================
PHASE 6 — TECHNICAL ARCHITECTURE
==================================================

Use a maintainable modern stack.

Preferred stack:

- React
- TypeScript with strict mode
- Vite
- Tailwind CSS
- Motion for React
- Recharts
- React Three Fiber and Drei where beneficial
- Zod for runtime validation
- Lucide React
- Vitest
- React Testing Library
- Playwright

Evaluate whether each dependency is necessary before adding it.

Use a static, frontend-first architecture suitable for free hosting.

Store the supplied JSON locally so the website remains functional
if the original URL becomes unavailable.

Separate data processing from UI components.

Suggested structure:

src/
  components/
    layout/
    overview/
    timeline/
    financials/
    quality/
    filings/
    three/
    shared/
  data/
    filings.json
  domain/
    types.ts
    schemas.ts
    validate.ts
    normalize.ts
    deduplicate.ts
    reconcile.ts
    financials.ts
    timeline.ts
    insights.ts
    quality.ts
    pipeline.ts
  hooks/
  utils/
  styles/
  tests/

Adapt this structure if a simpler design is justified.

Build a transparent data pipeline:

Raw JSON
    ↓
Runtime validation
    ↓
Normalization
    ↓
Duplicate and revision detection
    ↓
Conflict reconciliation
    ↓
Financial-year aggregation
    ↓
Financial calculations
    ↓
Timeline and narrative generation
    ↓
Presentation

Use pure, independently testable functions wherever practical.

Maintain source references throughout the pipeline.

Avoid:

- Hardcoded company-specific conclusions
- Hardcoded financial values
- Business logic inside React components
- Unnecessary backend services
- Unnecessary global state
- External AI API dependencies
- Mutating the original dataset
- Overengineering

Document important architectural decisions and rejected alternatives.

==================================================
PHASE 7 — FINANCIAL CORRECTNESS
==================================================

Implement accurate and documented financial calculations.

Revenue growth:

(Current Revenue - Previous Revenue) / Previous Revenue × 100

Use this only when the denominator and comparison period make
the calculation meaningful.

Profit margin:

Net Profit / Revenue × 100

Handle explicitly:

- Zero denominators
- Negative values
- Missing financial data
- Non-consecutive financial years
- Loss-to-profit transitions
- Profit-to-loss transitions
- Conflicting financial statements
- Multiple filings for the same period
- Partial financial periods
- Currency-unit conversions

For negative or zero profit baselines, prefer clear absolute changes
and plain-English descriptions over misleading percentages.

Never confuse filing date with financial reporting period.

Never assume the most recently submitted record is authoritative
unless the dataset supports that interpretation.

Preserve numerical precision and avoid premature rounding.

==================================================
PHASE 8 — RESPONSIVE DESIGN AND ACCESSIBILITY
==================================================

Design mobile-first.

Test at:

- 320px
- 375px
- 390px
- 430px
- 768px
- 1024px
- 1440px
- 1920px

Requirements:

- No unintended horizontal overflow.
- No clipped text or overlapping elements.
- Comfortable mobile touch targets.
- Readable charts and financial numbers.
- Responsive timeline.
- Accessible navigation.
- Keyboard operability.
- Screen-reader-friendly labels.
- Semantic HTML.
- Visible focus indicators.
- WCAG 2.2 AA contrast targets.
- Reduced-motion support.
- Accessible alternatives for charts and 3D content.

Use a lightweight mobile experience when rendering full 3D would
reduce usability.

==================================================
PHASE 9 — EDGE CASES AND TESTING
==================================================

The application must gracefully handle:

- Empty JSON arrays
- Invalid JSON
- Unexpected root structures
- Missing fields
- Malformed individual records
- Duplicate records
- Conflicting values
- Very long company names
- Very large financial numbers
- Negative values
- Missing financial years
- Unrecognised filing types
- Thousands of records
- No matching search results
- WebGL failure
- Data-loading failure

Create an optional local JSON upload feature under Analyst View
so that the processing pipeline can be demonstrated using other
datasets with the supported schema.

Process uploaded files locally in the browser.

Do not transmit them to an external service.

Allow users to restore the original dataset.

Write automated tests covering:

- Validation
- Normalization
- Duplicate detection
- Revision handling
- Financial calculations
- Missing values
- Currency formatting
- Timeline sorting
- Narrative generation
- Data-quality reporting
- Actual anomalies found in the supplied dataset

Include integration and browser tests for important user journeys.

Manually verify selected financial calculations against the raw JSON
using an independent calculation method.

Do not test calculations only against outputs produced by the same
implementation.

Run:

- Type checking
- Linting
- Unit tests
- Production build
- Browser tests
- Responsive visual checks

Fix discovered issues before declaring completion.

Aim for high Lighthouse performance, accessibility, best practices
and SEO scores.

Report measured results honestly.

==================================================
PHASE 10 — SENIOR HIRING MANAGER REVIEW
==================================================

After implementation, critically evaluate the application from
these perspectives:

1. Business owner
   Can I understand the company within 60 seconds?

2. Chartered Accountant
   Can I trace every important figure to its source?

3. Lawyer
   Can I understand the actual sequence of corporate events
   without unsupported legal conclusions?

4. Investor
   Can I identify meaningful financial trends and uncertainty?

5. Senior Software Engineer
   Is the code maintainable, modular and testable?

6. Product Designer
   Is the interface visually consistent, trustworthy and intuitive?

7. Mobile user
   Can I comfortably use all essential features with one hand?

8. Recruiter
   Does the project demonstrate independent judgment, clear
   decisions, thoughtful AI collaboration and attention to detail?

Identify weaknesses, prioritise them and fix the most important ones.

Do not give yourself an automatic perfect score.

==================================================
PHASE 11 — DOCUMENTATION AND DEPLOYMENT
==================================================

Create a professional README.md containing:

- Project overview
- Live demo placeholder
- Screenshots of the actual application
- Technology choices and justification
- Architecture diagram
- Data-processing pipeline
- Actual dataset findings
- Data-quality decisions
- Financial calculation methodology
- Assumptions and limitations
- Installation instructions
- Testing instructions
- Deployment instructions
- Important trade-offs
- Future improvements

Create:

- DATA_QUALITY.md
- ARCHITECTURE.md
- TESTING.md
- ai-chats/ directory
- .gitignore
- Appropriate free-host deployment configuration

Do not fabricate, rewrite or summarise AI chat transcripts.
The ai-chats folder is reserved for my actual exported conversations.

Prepare the application for deployment on Vercel, Netlify,
Cloudflare Pages or GitHub Pages.

Ensure the production application can open publicly without login.

Do not publish private information, credentials or secrets.

==================================================
EXECUTION RULES
==================================================

1. Inspect the actual dataset first.
2. Explain your findings before committing to a data model.
3. Prioritise correct data processing.
4. Build a complete working application.
5. Add premium visual design and purposeful 3D interactions.
6. Verify the implementation using automated and manual checks.
7. Report real errors and how they were resolved.
8. Be transparent about anything you could not verify.
9. Keep the code understandable enough for me to modify during
   a live technical interview.
10. Do not generate a video script or fabricated AI history.

Work within an approximately three-hour project budget.

If time becomes limited, prioritise:

P0 — Correct data processing, timeline, financial trends,
     anomaly explanations and responsive design.

P1 — Analyst mode, source traceability, tests and documentation.

P2 — Interactive 3D, advanced filters, themes and additional polish.

Do not leave core functionality incomplete because of decorative
features.

The final result should feel like a premium financial intelligence
product built by an experienced engineering and design team.

Start by downloading and analysing the dataset.
````

### Assistant · Suggested follow-up · Financial data audit

````text
Act as a skeptical financial data auditor.

Independently re-examine the original JSON without relying on your
previous conclusions.

Identify any anomalies you missed, assumptions that might be wrong,
and records that could produce misleading financial results.

Show the exact source records supporting each finding.

Compare your findings against the current implementation and explain
any discrepancies before correcting them.
````

### Assistant · Suggested follow-up · Design review

````text
Review the actual rendered website as a senior product designer
at a financial technology company.

Inspect the desktop and mobile layouts.

Identify excessive decoration, weak visual hierarchy, confusing
financial information, poor spacing, accessibility issues and
unnecessary interactions.

Make the design feel more trustworthy, distinctive and premium.

Preserve useful 3D interactions while ensuring that financial
information remains the primary focus.
````

### Assistant · Suggested follow-up · QA and edge cases

````text
Act as an independent QA engineer.

Try to break this application using empty data, malformed records,
duplicate filings, missing financial years, extremely long text,
negative profits, zero revenue and large datasets.

Create regression tests for every real bug discovered.

Show the failing behaviour, explain its root cause, implement the
fix and demonstrate that the test now passes.

Do not invent failures.
````

### Assistant · Suggested follow-up · Recruiter evaluation

````text
Act as a strict FileSure hiring manager reviewing my completed
take-home assignment.

Evaluate the actual implementation using the following rubric:

AI steering — 35
System architecture — 20
Functionality — 20
Presentation — 15
Design — 10

Score only what you can verify.

Mark unavailable evidence as unassessed.

Identify the five most significant reasons this submission might
be rejected.

Recommend improvements in order of impact, implement the relevant
technical improvements, and rerun the verification checks.
````

## Prompt 2

**User**

````text
Now use this prompt and build the complete dynamic 3D website for me i have also attached a json file use it to check 
````

## Prompt 3

**User**

````text
now give me a prompt of you as a tester then manager who checks report then consider multiple scenarios and create files where data is wrong write see what it give if any wrong then correct it
````

### Assistant · Master prompt · QA, management review and regression testing

````text
I want you to perform a comprehensive quality assurance audit of
my existing FileSure Company Story website.

Live website:
https://tarangini-story-fs72.wildspoon128.chatgpt.site/

Use the existing source code and original filings.json available
in my workspace.

Do not rebuild the website from scratch.

Preserve the existing visual identity, interactive 3D financial
skyline and working functionality unless testing identifies a
specific reason to change them.

You will work through five independent professional roles:

1. Senior QA Automation Engineer
2. Financial Data Auditor
3. Senior Engineering Manager
4. Senior Software Engineer responsible for fixing defects
5. Independent Release Manager

The objective is to discover genuine problems, reproduce them,
document them, correct them and independently verify the fixes.

Do not assume that the existing implementation is correct simply
because an AI created it.

==================================================
PHASE 1 — SENIOR QA ENGINEER
==================================================

First, inspect the complete existing application.

Understand:

- Application architecture
- Data-processing pipeline
- Financial calculations
- Original JSON schema
- Validation logic
- Duplicate detection
- Revision handling
- Timeline generation
- Chart rendering
- 3D visualisation
- Search and filtering
- File upload
- CSV export
- Responsive behaviour
- Error handling

Run the existing tests before changing anything.

Record the baseline results.

Create a separate testing directory.

Suggested structure:

qa/
  fixtures/
    valid/
    invalid/
    financial/
    edge-cases/
    performance/
  expected-results/
  automated-tests/
  screenshots/
    before/
    after/
  reports/
    QA_REPORT.md
    FINANCIAL_AUDIT.md
    MANAGER_REVIEW.md
    BUG_TRACKER.md
    FIX_REPORT.md
    REGRESSION_REPORT.md
    RELEASE_REPORT.md

Preserve the original filings.json without modification.

Generate actual downloadable JSON test files using the original
schema as a reference.

Each test file must have a clearly documented purpose and
independently defined expected result.

==================================================
PHASE 2 — GENERATE INCORRECT AND EXTREME DATA
==================================================

Create at least the following 45 test fixtures.

CATEGORY A — EMPTY AND INVALID INPUT

01-empty-filings.json
Company exists but filings is an empty array.

02-empty-object.json
An empty JSON object.

03-invalid-json.json
Intentionally malformed JSON syntax.

04-null-filings.json
The filings property is null.

05-wrong-root-type.json
The root is an unexpected array or primitive.

06-missing-company.json
Company name is missing.

07-invalid-records.json
Records contain null, strings and incomplete objects.

08-mixed-valid-invalid.json
Some records are valid and others are malformed.

EXPECTED BEHAVIOUR

- Website must remain operational.
- Show meaningful error messages.
- Preserve valid records where appropriate.
- Do not display invented or misleading financial values.
- Allow recovery and restoration of the original dataset.

CATEGORY B — FINANCIAL CALCULATIONS

09-zero-revenue.json
Revenue is zero and profit is positive.

10-negative-profit.json
Company reports a genuine financial loss.

11-negative-revenue.json
Revenue is negative and requires review.

12-missing-profit.json
Profit is missing from an otherwise valid account.

13-missing-revenue.json
Revenue is missing.

14-numeric-strings.json
Financial values are provided as numeric strings.

15-invalid-numbers.json
Financial values contain invalid text.

16-extremely-large-values.json
Values approach or exceed safe numeric precision.

17-decimal-precision.json
Values contain significant decimal places.

18-mixed-units.json
Combine rupees, lakhs and crores.

19-unknown-unit.json
An unsupported financial unit is supplied.

20-profit-to-loss.json
Profit changes from positive to negative.

21-loss-to-profit.json
A loss becomes a profit.

22-zero-profit.json
Profit is exactly zero.

23-identical-financial-years.json
Consecutive years have identical financial results.

EXPECTED BEHAVIOUR

- No NaN, Infinity or undefined values in the interface.
- No division by zero.
- Accurate unit conversion.
- Correct negative-value representation.
- Correct Indian currency formatting.
- Missing values remain distinguishable from zero.
- Suspicious values are flagged without unsupported correction.
- Loss-to-profit transitions use meaningful descriptions.
- All charts match their underlying financial tables.

CATEGORY C — DUPLICATES AND REVISIONS

24-exact-duplicate.json
Identical records with the same filing ID.

25-duplicate-different-date-format.json
Equivalent records with different date formats.

26-conflicting-filing-id.json
Same filing ID but conflicting values.

27-revised-accounts.json
Original accounts followed by explicitly revised accounts.

28-multiple-revisions.json
Multiple explicitly revised accounts.

29-conflicting-accounts.json
Multiple accounts without a clear authoritative revision.

30-different-id-same-content.json
Different filing IDs with identical financial content.

31-reversed-record-order.json
Original records in reverse order.

EXPECTED BEHAVIOUR

- Prevent double counting.
- Retain original records for inspection.
- Never arbitrarily choose an authoritative record.
- Explain the resolution strategy.
- Ensure equivalent input order produces equivalent results.

CATEGORY D — DATES AND TIMELINE

32-invalid-calendar-date.json
Use impossible dates such as 2024-02-30.

33-leap-year.json
Include valid and invalid leap-year dates.

34-missing-financial-year.json
Remove accounts for a middle financial year.

35-incorrect-financial-year.json
Use invalid financial-year combinations.

36-future-filings.json
Include future-dated records requiring review.

37-loan-before-registration.json
Loan repayment appears before registration.

38-director-conflicts.json
Duplicate appointments and inconsistent resignations.

39-filing-year-mismatch.json
Accounts are submitted significantly later than their reporting
period.

EXPECTED BEHAVIOUR

- Display a correctly ordered timeline.
- Separate filing dates from reporting years.
- Preserve missing periods as gaps.
- Do not calculate misleading annual growth across gaps.
- Flag ambiguous corporate events.
- Avoid unsupported regulatory conclusions.

CATEGORY E — USER EXPERIENCE AND PERFORMANCE

40-long-company-name.json
Company name contains more than 500 characters.

41-multilingual-company.json
Include Hindi, Telugu and English company information.

42-special-characters.json
Include punctuation, quotes, angle brackets and harmless
HTML-like text to verify safe text rendering.

43-single-year.json
Only one year of financial information.

44-large-dataset.json
Generate 5,000 realistic synthetic filing records.

45-extreme-dataset.json
Generate up to 25,000 records while respecting documented
file-size limits and measuring actual behaviour.

EXPECTED BEHAVIOUR

- No broken layouts.
- No overlapping content.
- No unintended horizontal page scrolling.
- No unsafe rendering of uploaded text.
- Charts remain understandable.
- The application remains responsive.
- Oversized files receive helpful feedback.
- Synthetic data is clearly separated from real source records.

==================================================
PHASE 3 — INDEPENDENT FINANCIAL AUDIT
==================================================

Now act as a Chartered Accountant and financial data auditor.

Independently calculate the expected financial results from the
original filings.json.

Do not reuse the application's financial calculation functions
to generate expected results.

Use an independent method such as Python Decimal or manually
verified arithmetic.

Verify every financial year.

Create a comparison table containing:

- Financial year
- Original filing ID
- Original unit
- Original revenue
- Expected revenue in rupees
- Website revenue
- Expected profit in rupees
- Website profit
- Expected profit margin
- Website profit margin
- Expected revenue growth
- Website revenue growth
- Difference
- Pass or fail

Specifically investigate the following original records:

S1081
Check duplicate handling and date normalization.

S1166 and S1171
Verify that the explicitly revised financial accounts are handled
correctly.

S1190 and S1102
Investigate the loan repayment and registration chronology.

S1239
Investigate the unusually low FY 2023–24 values and possible
financial-unit discrepancy.

FY 2020–21
Verify that missing accounts are not converted into zero.

S1129
Verify that the financial loss is represented correctly.

S1130 and S1131
Verify director changes and chronology.

S1204
Verify crore-to-rupee conversion.

S1266
Verify the latest financial figures and profit margin.

Independently search for additional issues that are not included
in this list.

Do not assume that this list is exhaustive.

Do not automatically change FY 2023–24 from lakhs to crores.

Preserve the reported figures unless reliable evidence supports
a correction.

Explain the effect of this uncertainty on subsequent annual
growth calculations.

==================================================
PHASE 4 — REAL BROWSER TESTING
==================================================

Use Playwright or equivalent browser automation.

Do not limit testing to JavaScript functions.

Open the actual application and upload every generated fixture
through the existing JSON upload interface in a local test build.

For each fixture:

1. Open the application.
2. Switch to Analyst View.
3. Upload the JSON file.
4. Observe what the website displays.
5. Compare actual results against expected results.
6. Inspect browser console errors.
7. Inspect financial cards.
8. Inspect chart values.
9. Inspect the timeline.
10. Inspect data-quality warnings.
11. Test CSV export where applicable.
12. Restore the original dataset.
13. Confirm the application recovers correctly.

Capture screenshots of genuine failures before making corrections.

Test the following user journeys:

- Open the website for the first time.
- Switch between Story and Analyst views.
- Select different 3D columns.
- Use previous and next year controls.
- Select different chart points.
- Switch between revenue, profit, margin and growth.
- Change financial units.
- Toggle light and dark modes.
- Open and close source records.
- Search for a filing.
- Filter by year.
- Filter by filing type.
- Filter by issue status.
- Export financial data.
- Upload incorrect JSON.
- Restore original JSON.
- Upload a valid file after an invalid file.
- Refresh the application.
- Navigate using keyboard only.

Test the following screen widths:

320px
375px
390px
430px
768px
1024px
1280px
1440px
1920px

Check:

- Content overflow
- Text clipping
- Button accessibility
- Touch interactions
- Chart readability
- 3D interaction accuracy
- Navigation usability
- Dark-mode contrast
- Modal behaviour
- Long-text wrapping
- Loading and error states
- Reduced-motion preferences

Test Chrome, Firefox and WebKit where available.

Clearly document browsers or devices that could not be tested.

==================================================
PHASE 5 — 3D VISUALISATION TESTING
==================================================

Independently verify the 3D financial visualisation.

Check whether:

- Column heights accurately represent financial values.
- Selecting a year updates all related components.
- Missing financial years appear as gaps.
- Negative financial values remain understandable.
- Zero values are distinguishable from missing values.
- The largest financial year is visually represented correctly.
- Tooltips provide accurate values.
- Pointer movement does not interfere with clicking.
- Touch interactions work without hover.
- Keyboard users can select years.
- Large datasets do not create unusable visualisations.
- Reduced-motion preferences are respected.

Compare the 3D visualisation with the financial table.

A visually attractive but mathematically misleading visualisation
must be classified as a functional defect.

==================================================
PHASE 6 — CREATE THE QA REPORT
==================================================

Before fixing any defects, generate QA_REPORT.md and BUG_TRACKER.md.

Every confirmed defect must include:

- Bug ID
- Title
- Severity
- Associated test fixture
- Environment
- Steps to reproduce
- Expected result
- Actual result
- Screenshot or reproducible evidence
- Suspected root cause
- Business impact
- Recommended correction

Use the following severity classification:

P0 — Critical
Incorrect financial results, data corruption or application crash.

P1 — High
Misleading calculations, broken core workflows or significant
data-integrity failures.

P2 — Medium
Responsive issues, confusing financial explanations or
accessibility problems.

P3 — Low
Minor styling, spacing and cosmetic issues.

Do not fabricate bug reports.

If no problem exists, mark the test as passed.

If a test cannot be completed, mark it as blocked or unverified.

Never mark an unexecuted test as passed.

==================================================
PHASE 7 — SENIOR ENGINEERING MANAGER REVIEW
==================================================

Now stop acting as the QA engineer.

Act as a strict Senior Engineering Manager responsible for
approving this product for production.

Independently review the QA engineer's report.

Challenge every important finding.

Ask:

- Is the reported issue reproducible?
- Is the expected result financially correct?
- Is the severity justified?
- Did the tester miss any important edge cases?
- Could a proposed correction introduce another defect?
- Is the application unnecessarily complex?
- Would a business owner understand the information?
- Would a CA trust these calculations?
- Would a lawyer understand the timeline?
- Can a junior engineer explain and maintain this implementation?
- Can the candidate modify this project during a live interview?

Reject unsupported findings.

Reclassify incorrectly prioritised issues.

Create MANAGER_REVIEW.md containing:

1. Executive summary
2. Confirmed defects
3. Rejected or disputed defects
4. Missing test coverage
5. Financial accuracy assessment
6. Architecture assessment
7. User-experience assessment
8. Performance assessment
9. Prioritised correction plan
10. Production readiness decision

Use one of the following decisions:

- APPROVED
- APPROVED WITH MINOR CHANGES
- CHANGES REQUIRED
- REJECTED

Do not automatically approve the application.

==================================================
PHASE 8 — FIX THE CONFIRMED DEFECTS
==================================================

Now act as a Senior Software Engineer.

Implement corrections for all confirmed and actionable defects.

Follow test-driven development wherever practical.

For each genuine bug:

1. Write a regression test reproducing the issue.
2. Run the test and record the failure.
3. Identify the root cause.
4. Implement the smallest maintainable correction.
5. Run the test again.
6. Confirm that it passes.
7. Run the complete existing test suite.
8. Capture updated screenshots where applicable.

Do not modify the original dataset to make tests pass.

Do not weaken assertions to hide implementation failures.

Do not remove validation simply to accept malformed inputs.

Do not hardcode results for specific test files.

Do not introduce unnecessary dependencies.

Keep financial calculations separate from presentation logic.

Preserve the existing visual design unless a genuine improvement
is required.

Create FIX_REPORT.md containing:

- Bug ID
- Original behaviour
- Root cause
- Files modified
- Correction implemented
- Regression test added
- Before and after evidence
- Remaining limitations

==================================================
PHASE 9 — INDEPENDENT REGRESSION TESTING
==================================================

Now act as an independent Release Manager.

Rerun all original and newly generated tests.

Repeat the complete browser-testing process.

Compare the original application against the corrected version.

Check that:

- Previously passing tests still pass.
- Confirmed defects have been resolved.
- Financial figures remain accurate.
- Original filings remain unchanged.
- All applicable uploaded fixtures produce appropriate results.
- Mobile layouts remain usable.
- The 3D visualisation remains functional.
- CSV exports match displayed data.
- No new browser errors have appeared.

Measure performance where tools are available.

Generate a comparison table:

Metric                  Before       After
Total tests
Passed tests
Failed tests
Blocked tests
Critical defects
High-severity defects
Medium-severity defects
Low-severity defects
Financial discrepancies
Browser console errors
Mobile layout failures
Accessibility findings
Page load measurements

Only report measured values.

==================================================
PHASE 10 — RECRUITER EVALUATION
==================================================

Finally, act as the FileSure hiring manager.

Evaluate the completed project using the actual assessment rubric:

AI steering             35 points
System architecture     20 points
Functionality           20 points
Presentation            15 points
Design                  10 points

Provide evidence for every score.

Do not award points for unavailable information.

Do not assume my interview performance, video quality or complete
AI conversation history.

Mark those areas as unassessed until authentic evidence is provided.

Explain:

- What makes this project impressive?
- What could cause rejection?
- Which engineering decisions are defensible?
- Which decisions might be challenged in a live interview?
- What should I understand before presenting this project?
- Which real bugs demonstrate effective AI supervision?

Provide short technical discussion points only.

Do not generate a presentation script.
Do not fabricate or rewrite my AI conversations.

==================================================
PHASE 11 — FINAL DELIVERABLES
==================================================

Deliver the following actual files:

1. Corrected website source code
2. All 45 JSON test fixtures
3. Automated test suite
4. Independent financial audit
5. QA report
6. Bug tracker
7. Senior manager review
8. Fix report
9. Regression testing report
10. Before-and-after screenshots
11. Final release report
12. Updated README
13. Updated website ZIP
14. Separate QA evidence ZIP

Add a simple TEST_CASES.md explaining how I can manually reproduce
the most important scenarios during my interview.

Keep intentionally invalid test fixtures inside the testing folder.
Do not include them in the public website's production assets.

After the corrected version has passed release checks, update the
existing live website while preserving its current URL.

Verify the deployed version.

==================================================
FINAL EXECUTION INSTRUCTIONS
==================================================

Do not simply give me a testing strategy.

Actually create the files.
Actually run the tests.
Actually upload incorrect JSON through the interface.
Actually observe the results.
Actually identify and reproduce defects.
Actually correct confirmed problems.
Actually retest the application.
Actually generate the reports.

Work through all phases autonomously.

If a tool or environment prevents a particular test, document
the exact limitation and continue with independent tests.

The most important rule is honesty.

I would rather receive an accurate report containing failed tests
than a fabricated report claiming everything works perfectly.

Begin with the baseline audit of my existing application.
````

## Prompt 4

**User**

````text
Now use this prompt and actually test my website with all 45 JSON files, review the report as a senior manager, fix the bugs, retest everything and update the live website. Give me all the reports and test files.
````

## Prompt 5

**User**

````text
now act as a customer then manager then recuriter & multiple people and check ui is it interactive make it look professional and classy according to the current industry standards and our project requirement, to fix it what might lead to confusion if any how to engage more simplify and all that and give a prompt to fix these
````

### Assistant · Master prompt · UI and UX redesign

````text
I want you to perform a complete professional UI/UX transformation
of my existing FileSure Company Story website.

Existing live website:
https://tarangini-story-fs72.wildspoon128.chatgpt.site/

Use my existing source code, original filings.json, previous
45 JSON test fixtures, financial audit and QA reports.

This is an engineering recruitment assignment for FileSure.

The application is already functional, tested and deployed.

Your responsibility is to elevate its user experience, visual
design, accessibility, financial storytelling and product quality
to a premium professional standard.

Preserve all verified financial calculations, validation logic,
source traceability and existing working functionality.

Do not start from scratch unless there is a documented technical
reason.

==================================================
PHASE 1 — MULTIPLE USER PERSPECTIVES
==================================================

Before writing any code, inspect the actual rendered application
on desktop and mobile.

Evaluate the website independently through the following roles.

ROLE 1 — FIRST-TIME BUSINESS OWNER

I am a business owner with limited financial knowledge.

I have approximately 60 seconds.

Can I immediately understand:

- What company am I looking at?
- When was it incorporated?
- How has it grown?
- Is it profitable?
- What important events occurred?
- What information should I question?
- Where should I click next?

Identify anything requiring unnecessary financial expertise.

ROLE 2 — CHARTERED ACCOUNTANT

I need reliable, traceable financial information.

Evaluate:

- Financial-year accuracy
- Currency formatting
- Financial source references
- Revised accounts
- Calculation methodology
- Missing values
- Data-quality explanations
- Ability to verify original figures

ROLE 3 — LAWYER

I need to understand corporate events.

Evaluate:

- Incorporation details
- Director appointments
- Director resignations
- Share allotments
- Loan registrations
- Repayment chronology
- Original filing dates
- Potentially conflicting records

Avoid unsupported legal conclusions.

ROLE 4 — INVESTOR

I want to understand financial performance quickly.

Evaluate:

- Revenue growth
- Profitability
- Profit margins
- Financial turning points
- Significant declines
- Unusual financial results
- Reliability of comparative figures

Do not generate investment advice or arbitrary company ratings.

ROLE 5 — MOBILE CUSTOMER

I am using a phone with one hand.

Evaluate:

- Text readability
- Navigation
- Touch targets
- Chart readability
- 3D interactions
- Vertical scrolling
- Modal windows
- Tables
- Filters
- Ease of returning to the latest financial year

ROLE 6 — CUSTOMER WITH ACCESSIBILITY NEEDS

Evaluate:

- Keyboard navigation
- Screen-reader compatibility
- Colour contrast
- Text scaling
- Focus visibility
- Reduced motion
- Non-colour indicators
- Accessible chart alternatives

ROLE 7 — SENIOR PRODUCT MANAGER

Evaluate the entire customer journey.

Identify:

- Unnecessary clicks
- Confusing terminology
- Repeated information
- Features without clear purpose
- Unclear interaction patterns
- Information overload
- Missing visual hierarchy
- Opportunities for progressive disclosure

ROLE 8 — PRINCIPAL UI/UX DESIGNER

Evaluate:

- Visual hierarchy
- Typography
- Spacing
- Composition
- Colour psychology
- Alignment
- Interaction design
- White space
- Consistency
- Professional credibility

ROLE 9 — SENIOR ENGINEERING MANAGER

Evaluate:

- Maintainability
- Performance
- Responsive architecture
- Component structure
- Data and presentation separation
- Regression risks

ROLE 10 — FILESURE TECHNICAL RECRUITER

Evaluate this project against the original assignment.

Would this candidate demonstrate:

- Product thinking?
- Strong AI supervision?
- Independent verification?
- Financial-data understanding?
- Professional design judgment?
- Ability to explain and modify their solution?

Document these as simulated expert perspectives.

Do not claim that actual customers participated in the review.

Create UX_AUDIT.md before implementing changes.

==================================================
PHASE 2 — ESTABLISH THE DESIGN SYSTEM
==================================================

Create an original, premium financial intelligence interface.

Design inspiration:

- Stripe
- Linear
- Apple
- Zerodha
- Notion
- Vercel

Do not reproduce their exact designs or assets.

Develop a consistent design system.

Colour palette:

Primary text: #101828
Midnight navy: #14213D
Brand indigo: #5B5BD6
Revenue blue: #2563EB
Profit emerald: #00866A
Warning amber: #B45309
Loss crimson: #C43236
Background: #F7F8FA
Surface: #FFFFFF
Border: #E4E7EC

Use colour intentionally.

Maintain the recognisable indigo identity of the existing website
while making it more restrained and professional.

Typography:

Use Inter, Geist or an appropriate professional system font.

Desktop guidelines:

Hero heading: 48–60px
Section headings: 26–32px
Financial metrics: 28–36px
Body text: 16–18px
Supporting information: 14–16px
Metadata: 13–14px where appropriate

Mobile guidelines:

Hero heading: 32–40px
Section headings: 22–26px
Body text: 16px
Financial values: large enough to read without zooming

Use:

- Tabular financial numbers
- Consistent line heights
- An 8px spacing system
- A coherent radius system
- Fine borders
- Subtle shadows
- Comfortable content widths
- Generous spacing between major sections
- Restrained gradients
- Consistent professional SVG icons

Avoid:

- Excessive glassmorphism
- Neon effects
- Random decorative gradients
- Excessive purple backgrounds
- Unnecessary animation
- Too many floating cards
- Unnecessary marketing sections
- Fake statistics
- Fake testimonials
- Emojis throughout the interface
- Generic AI-generated dashboard styling

==================================================
PHASE 3 — REDESIGN THE FIRST IMPRESSION
==================================================

The first screen should answer the most important business
questions within 10 seconds.

Create a premium company overview.

LEFT SIDE

Display:

- Company story label
- Actual company name
- Incorporation date
- Available financial period
- Unique filing count
- A concise two or three sentence business summary

Use the actual financial data to generate the summary dynamically.

For example, where supported:

"Tarangini Packaging grew from ₹18.4 lakh in annual revenue
to ₹11.25 crore. The company reported a net profit of
₹1.02 crore in FY 2024–25. One earlier reporting period
contains an unusual unit discrepancy."

Do not hardcode this text.

Generate it from the validated data model.

Include two clear actions:

Primary: Explore company story
Secondary: View financials

RIGHT SIDE

Preserve and refine the interactive 3D financial skyline.

Make the 3D visualisation a signature feature.

Improve:

- Architectural geometry
- Lighting
- Subtle depth
- Column edges
- Perspective
- Selected-column emphasis
- Subtle shadows
- Responsive sizing
- Visible financial-year labels
- Tooltip positioning
- Interaction feedback

Add a small instructional hint:

"Select a year to explore its financial story."

Make it clear that the columns represent revenue.

Ensure missing financial years remain visibly distinct from zero.

Represent negative financial values accurately.

Maintain proportional column heights.

Implement a subtle, professional entrance animation.

Avoid continuous distracting movement.

Do not introduce a heavy 3D dependency unless there is a
measurable benefit.

==================================================
PHASE 4 — CREATE A 60-SECOND COMPANY STORY
==================================================

Introduce a concise executive-summary experience.

The business owner should understand the company without needing
to analyse the entire dashboard.

Create a section titled:

"The story in 60 seconds"

Generate between three and five meaningful insights using the
actual data.

Possible insights:

- How the company started
- When it first reported a profit
- Its most significant financial turning point
- Its latest financial position
- Important data-quality uncertainty

Organise these into a short, connected narrative.

Avoid repeating the same information already displayed in the hero.

Use neutral, plain-English financial language.

Distinguish recorded facts from interpretation.

Do not speculate about business causes.

Do not create artificial financial health scores.

Do not use an external AI API.

==================================================
PHASE 5 — IMPROVE FINANCIAL METRIC CARDS
==================================================

Keep the most important financial metrics immediately visible.

Recommended metrics:

- Revenue
- Net profit or loss
- Profit margin
- Filing activity

Each metric should include:

- Meaningful icon
- Clear title
- Large formatted amount
- Explicit financial year
- Meaningful comparison where reliable
- Small trend visualisation
- Clear interactive affordance
- Source information

Display comparisons only when there is a valid comparison period.

If the previous year contains a suspicious reporting unit,
show a caution message instead of an oversized misleading
growth percentage.

Keep exact financial values accessible.

Avoid excessive decimal precision in the executive view.

For example:

₹11.25 Cr in the overview.

₹11,24,60,000 in the detailed view.

Make the difference between selected-year filings and total
company filings unmistakable.

IMPORTANT EXISTING UX ISSUE

Currently, selecting FY 2020–21 and clicking the Revenue card
can display unrelated director records.

Correct this interaction.

Revenue cards should open revenue-specific information.
Profit cards should open profit-specific information.
Margin cards should explain the calculation.
Filing cards should open relevant filing records.

When financial information is missing, display a contextual
empty state.

Example:

"Revenue unavailable

Financial accounts for FY 2020–21 are missing from the
supplied records. Revenue cannot be determined."

Include an option to inspect other events for that year.

Never present unrelated records as evidence for a financial metric.

==================================================
PHASE 6 — REDESIGN THE FINANCIAL CHARTS
==================================================

The existing combined revenue and profit chart makes profit
difficult to interpret because revenue is significantly larger.

Evaluate and implement a clearer solution.

Preferred approach:

Two vertically aligned charts sharing the same financial-year
axis, with separately labelled vertical scales.

Chart 1: Revenue performance
Chart 2: Net profit and loss

Alternatively, provide a clear metric selector when space
is limited.

Requirements:

- Clearly labelled axes
- Consistent financial-year formatting
- Appropriate rupee units
- Explicit zero baseline
- Visible negative profit values
- Missing-year gaps
- Clearly marked suspicious values
- Revised-account indicators
- Accessible chart and table toggle
- Hover and touch support
- Shared selected-year state
- Keyboard navigation
- Exact values available on inspection

Add a short interpretation below the chart.

For example:

"Revenue increased across most reported periods. FY 2023–24
requires verification because its reported unit differs
significantly from adjacent financial results."

Generate insights deterministically.

Do not automatically correct reported data.

Ensure that visual comparisons are mathematically honest.

==================================================
PHASE 7 — CREATE AN ENGAGING COMPANY JOURNEY
==================================================

Redesign the company timeline into a connected financial story.

The current timeline contains a separate scrolling area.

Evaluate removing unnecessary nested scrolling, particularly
on mobile.

Create a natural, easy-to-follow chronological experience.

Each year should show:

- Financial year
- A meaningful headline
- Major business events
- Revenue and profit where available
- A short financial interpretation
- Source references
- Relevant data-quality warnings

Provide:

- Year navigation
- Previous and next year
- Jump to latest year
- Expandable details
- Event category filters where useful
- Selected-year highlighting

Possible visual categories:

Incorporation
Financial performance
Share allotment
Leadership changes
Borrowing
Repayment
Revised accounts
Data-quality concern

Use consistent icons and a subtle timeline connector.

Make the timeline feel like a journey through company history.

Avoid presenting a repetitive list of technical filing names.

Synchronise the selected year across:

- 3D visualisation
- Financial cards
- Charts
- Timeline
- Relevant source records

Avoid unexpected page jumps when a year changes.

==================================================
PHASE 8 — MAKE DATA QUALITY A TRUST FEATURE
==================================================

Redesign "Behind the numbers" into a professional transparency
centre.

Prioritise items requiring human review above resolved issues.

The original dataset contains three important review concerns:

- Loan repayment chronology
- Missing FY 2020–21 accounts
- Suspicious FY 2023–24 financial units

Calculate all counts dynamically.

Present:

"3 items need review"
"4 issues handled automatically"

Only display these numbers when the dataset supports them.

Provide clear categories:

- Needs review
- Resolved automatically
- Information unavailable
- Retained as reported

Every issue should answer:

1. What did we find?
2. Why does it matter?
3. What did we do?
4. What remains uncertain?
5. Which original records support this finding?

Use plain-English explanations.

Show before-and-after values where appropriate.

Ensure a warning about FY 2023–24 links directly to the
corresponding issue and automatically expands it.

Do not force the user to search through all warnings.

Do not use red to imply legal wrongdoing when the available
records only establish uncertainty.

==================================================
PHASE 9 — DIFFERENTIATE STORY AND ANALYST MODES
==================================================

Currently, the two modes primarily change the financial table
and file-upload visibility.

Create a more meaningful difference.

STORY MODE

Designed for business owners.

Prioritise:

- Company overview
- Executive summary
- Financial highlights
- Interactive financial trends
- Company milestones
- Important uncertainties

Keep advanced details accessible through progressive disclosure.

ANALYST MODE

Designed for CAs, lawyers and financial analysts.

Prioritise:

- Detailed financial statements
- Exact amounts
- Comparison calculations
- Data-quality investigation
- Original filing explorer
- Advanced filtering
- CSV export
- Local JSON upload
- Calculation methodology

Provide short descriptions of what each mode offers.

Preserve the selected financial year when switching modes.

Maintain the same underlying financial model.

Do not create separate calculation pipelines.

==================================================
PHASE 10 — IMPROVE ORIGINAL FILING DETAILS
==================================================

Currently, inspecting a source can immediately expose raw JSON.

Introduce a professional filing-detail panel.

Desktop:
Accessible side drawer or dialog.

Mobile:
Responsive bottom sheet or full-screen dialog.

Display human-readable information first:

- Filing type
- Filing ID
- Filing date
- Financial year
- Relevant financial values
- Original reported unit
- Converted rupee value
- Revision status
- Data-quality information
- Explanation of how it was processed

Include an expandable section:

"View original JSON"

Provide:

- Copy original record
- Close control
- Keyboard Escape support
- Focus restoration
- Clear source references

Keep source records immutable.

Never render uploaded data as executable HTML.

==================================================
PHASE 11 — IMPROVE NAVIGATION AND INTERACTION
==================================================

Create a professional sticky navigation bar.

Recommended navigation:

Overview
Financials
Journey
Data quality
Filings

Include:

- Scroll-aware active section
- Clear hover and focus states
- Visible current mode
- Theme selection
- Mobile-friendly navigation
- Smooth anchor scrolling
- Correct browser history behaviour

IMPORTANT EXISTING UX ISSUE

The current active navigation indicator is based on the URL
hash and may remain highlighted on a previous section when the
user manually scrolls.

Implement reliable scroll-aware navigation using an appropriate
approach such as IntersectionObserver.

Consider that Financials and Journey may appear side by side
on desktop.

Avoid active-section flickering.

Use purposeful microinteractions:

- Button feedback
- Selected-year transitions
- Chart highlighting
- Expandable issue panels
- Metric-card interaction feedback
- Copy confirmation
- Successful file-upload feedback
- Clear error recovery

Use approximately:

150–250ms for small interactions
250–400ms for larger transitions

Respect reduced-motion preferences.

==================================================
PHASE 12 — MOBILE-FIRST EXPERIENCE
==================================================

Treat mobile as an independent design experience.

Do not simply shrink the desktop layout.

Test:

320px
360px
375px
390px
430px
768px
1024px
1280px
1440px
1920px

Requirements:

- No unexpected horizontal page scrolling
- No hidden essential navigation links
- No tiny financial values
- No overlapping labels
- No clipped tooltips
- Comfortable touch targets
- Readable financial charts
- Clear financial-year selection
- Expandable timeline
- Mobile-friendly filing details
- Easy-to-dismiss dialogs
- No unnecessary nested scrolling
- No unexpected viewport jumps

Target approximately 44px touch controls for primary mobile
interactions where practical.

If navigation becomes too crowded, use a compact accessible menu.

Do not solve mobile overflow by making text excessively small.

==================================================
PHASE 13 — ACCESSIBILITY AND PERFORMANCE
==================================================

Use WCAG 2.2 AA as the accessibility target.

Verify:

- Normal text contrast
- Large text contrast
- Interactive element visibility
- Keyboard navigation
- Logical focus order
- Accessible names
- Screen-reader labels
- Semantic headings
- Live announcements for relevant updates
- Accessible dialogs
- Chart alternatives
- Reduced-motion behaviour
- Text zoom up to 200%
- Colour-independent warnings

Measure performance with available tools.

Target:

Lighthouse Performance: 90+
Accessibility: 95+
Best Practices: 95+
SEO: 90+

Treat these as goals.

Report actual measured results.

Do not invent passing scores.

Do not add unnecessary frameworks, external APIs, analytics
or expensive animation libraries.

Preserve offline functionality where practical.

==================================================
PHASE 14 — REGRESSION TESTING
==================================================

After implementing the redesign, rerun the complete existing
45 JSON fixture test suite.

All previously verified financial results must remain correct.

Run the original seven automated tests.

Add new UX regression tests for:

- Missing revenue card interaction
- Metric-specific source details
- Missing financial-year explanations
- Scroll-aware navigation
- Selected-year synchronisation
- Year selection through 3D columns
- Chart selection
- Story and Analyst mode switching
- Warning deep links
- Data-quality issue prioritisation
- Responsive navigation
- Accessible dialogs
- Keyboard focus restoration
- Dark-mode readability
- Long company names
- Empty data
- Mobile touch interactions

Update UI selectors in the tests where the interface changes.

Do not remove or weaken existing financial assertions.

Capture before-and-after screenshots of:

- Desktop overview
- Mobile overview
- Financial charts
- Company timeline
- Data quality
- Filing details
- Analyst mode
- Dark mode
- Empty state
- Missing financial year
- Error state

Run available browser tests in Chrome, Firefox and WebKit.

Verify visual appearance through actual screenshot inspection.

Do not rely only on passing automated tests.

==================================================
PHASE 15 — FINAL PRODUCT AND RECRUITER REVIEW
==================================================

After implementation, revisit all ten professional perspectives.

Evaluate whether the redesign has improved:

- First impression
- Ease of use
- Visual hierarchy
- Financial understanding
- Trust
- Source traceability
- Interactivity
- Accessibility
- Mobile usability
- Error recovery
- Professional appearance
- Engineering maintainability

Create a before-and-after evaluation.

Differentiate measured outcomes from subjective assessments.

Do not automatically award perfect scores.

Evaluate the project against FileSure's actual assessment:

AI steering: 35 points
System architecture: 20 points
Functionality: 20 points
Presentation: 15 points
Design: 10 points

Mark unavailable evidence as unassessed.

Do not fabricate AI conversations or interview performance.

==================================================
PHASE 16 — DELIVERABLES
==================================================

Provide:

1. Updated professional website
2. Complete updated source code ZIP
3. UX_AUDIT.md
4. PERSONA_REVIEW.md
5. DESIGN_SYSTEM.md
6. UX_DECISIONS.md
7. ACCESSIBILITY_REPORT.md
8. BEFORE_AFTER_COMPARISON.md
9. UI_REGRESSION_REPORT.md
10. FINAL_PRODUCT_REVIEW.md
11. Before-and-after screenshots
12. Updated automated tests
13. Updated README

After successful verification, deploy the corrected website
to the existing public URL.

Preserve all existing financial data, original source records
and previous QA evidence separately.

Verify the deployed application through a fresh browser session.

==================================================
NON-NEGOTIABLE EXECUTION RULES
==================================================

Do not simply provide recommendations.

Inspect the current application.
Document actual problems.
Implement the design improvements.
Test the interactions.
Review actual screenshots.
Fix discovered problems.
Rerun all financial regression tests.
Deploy the improved application.

Preserve financial honesty.

Do not sacrifice accuracy for beautiful charts.

Do not hide important warnings to make the company appear
more successful.

Do not introduce unsupported financial conclusions.

Do not add unnecessary features simply to demonstrate complexity.

The website should feel:

- Professional
- Premium
- Calm
- Trustworthy
- Interactive
- Financially intelligent
- Accessible
- Easy to understand
- Ready for a real business customer

Start by inspecting the existing website and preparing the
multi-persona UX audit.
````

## Prompt 6

**User**

````text
Now use this prompt and actually redesign my website, make it professional, classy and interactive, fix all the UX issues, rerun all 45 JSON tests and update the live website. Give me the updated code, reports and before and after screenshots.
````

## Prompt 7

**User**

````text
start
````

## Prompt 8

**User**

````text
Now fix the deployment issue, publish the remaining improvements to my live website and improve the Lighthouse best practices score to 95+ without breaking any existing functionality.
````

## Prompt 9

**User**

````text
Now deploy the updated website to GitHub Pages using my connected GitHub account, create a public repository with all the code, verify the live Lighthouse score is 95+ and give me both links. and in github create proper document of what we have done all the test and everything also make a seperate documents where paste my entire prompts which i have used in this conversation from start 
````

## Prompt 10

**User**

````text
Now export this entire conversation from the start including all my prompts and your responses unedited as a Markdown file and upload it to the ai-chats folder in my GitHub repository.
````

## Prompt 11

**User**

````text
deploy on vercel
````

## Prompt 12

**User**

````text
also add the prompts which i told you to use and you gave me in that promptfile in github
````
