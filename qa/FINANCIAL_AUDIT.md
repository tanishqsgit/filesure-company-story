# Financial audit

The table compares Python Decimal expectations with the Analyst table in Chrome after selecting ₹. Financial years are indexed by start year. Each four-value cell gives revenue in rupees, profit in rupees, margin in percent and annual revenue growth in percent. Differences use displayed precision. A dash is unavailable. A missing year is checked for blank cells.

|FY start|Account|Raw revenue / profit|Unit|Expected|Observed|Difference|Result|
|---|---|---|---|---|---|---|---|
|2016|S1014|1840000 / -310000|rupees|1840000 / -310000 / -16.85 / —|₹18,40,000 / −₹3,10,000 / -16.85% / —|0 for available figures|Pass|
|2017|S1042|96.4 / 4.1|lakhs|9640000 / 410000 / 4.25 / 423.91|₹96,40,000 / ₹4,10,000 / 4.25% / 423.91%|0 for available figures|Pass|
|2018|S1081|214.7 / 18.2|lakhs|21470000 / 1820000 / 8.48 / 122.72|₹2,14,70,000 / ₹18,20,000 / 8.48% / 122.72%|0 for available figures|Pass|
|2019|S1129|198.3 / -22.6|lakhs|19830000 / -2260000 / -11.4 / -7.64|₹1,98,30,000 / −₹22,60,000 / -11.40% / -7.64%|0 for available figures|Pass|
|2020|—|— / —|—|— / — / — / —|— / — / — / —|Gap preserved|Pass|
|2021|S1171|412.9 / 29.8|lakhs|41290000 / 2980000 / 7.22 / —|₹4,12,90,000 / ₹29,80,000 / 7.22% / —|0 for available figures|Pass|
|2022|S1204|6.38 / 0.54|crores|63800000 / 5400000 / 8.46 / 54.52|₹6,38,00,000 / ₹54,00,000 / 8.46% / 54.52%|0 for available figures|Pass|
|2023|S1239|8.91 / 0.77|lakhs|891000 / 77000 / 8.64 / -98.6|₹8,91,000 / ₹77,000 / 8.64% / -98.60%|0 for available figures|Pass|
|2024|S1266|1124.6 / 102.3|lakhs|112460000 / 10230000 / 9.1 / 12521.77|₹11,24,60,000 / ₹1,02,30,000 / 9.10% / 12521.77%|0 for available figures|Pass|

## Review decisions

- S1081 appears twice in equivalent date formats. Count one filing. S1166 was replaced by the explicitly revised S1171, reducing recorded profit by ₹1,70,000 and increasing revenue by ₹10,00,000.
- S1190 predates S1102. Amount and lender match, but a common loan ID is absent. Do not infer outstanding debt.
- S1129 reports a ₹22,60,000 loss for FY 2019–20. The 2021 filing date does not move that loss into the next year.
- S1130 and S1131 show Arvind Rao leaving and Farah Khan joining on 2 December 2020. These events cannot fill the FY 2020–21 accounting gap. FY 2021–22 annual growth is unavailable.
- S1204 reports ₹6.38 crore revenue. S1239 explicitly reports ₹8.91 lakh. The 98.60% decline and following 12,521.77% rebound are mathematically consistent but unreliable for judging business momentum. Confirm the unit at source before relying on either. No alternative figure was substituted.
- S1266 reports ₹11,24,60,000 revenue and ₹1,02,30,000 profit. Dividing profit by revenue yields a 9.10% margin. The reviewer found no mismatch on the supplied nine periods. Fixture 17 separately exposed half-paise rounding in the original code.
- Annual returns are sparse. The data cannot support a continuous shareholder count or a conclusion about missing legal filings.

The expected rows in audit.json use manually selected IDs, an independent unit map and Decimal ratios. The browser files retain unrounded CSV comparison outcomes and displayed tables. JSON numbers are already parsed before the website converts to paise. Use decimal strings to preserve unusually precise input.
