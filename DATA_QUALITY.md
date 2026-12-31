# Source review

19 input rows, 18 distinct filings, 9 financial years and 8 selected accounts.

- S1081 appears twice. Parsing 29/10/2019 as 2019-10-29 makes the records identical.
- S1014 reports rupees, S1204 crores and other accounts lakhs. Multiply lakhs by 100,000 and crores by 10,000,000.
- S1190 records repayment before S1102 registers an equal loan with Sample Bank. Preserve dates and avoid inferring a debt balance.
- S1130 and S1131 document director changes. FY 2020–21 accounts are absent. The gap does not establish non-compliance. S1129 belongs to FY 2019–20 despite its January 2021 filing date.
- S1171 explicitly revises S1166. Revenue changes from 402.9 to 412.9 lakh and profit from 31.5 to 29.8 lakh.
- S1239 states 8.91 and 0.77 lakh. These become ₹8,91,000 and ₹77,000. The adjacent revenue figures suggest a possible unit problem. No evidence establishes a correction. Treat both annual comparisons with caution.
- Negative results stay negative. Annual returns are sparse and shareholder counts are never interpolated.
