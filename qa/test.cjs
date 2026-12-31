const { test } = require("node:test");
const assert = require("node:assert/strict");
const { analyze, money } = require("../docs/model");
const data = require("../docs/filings.json");
const db = analyze(data);
const run = (...filings) => analyze({ company: "Example", filings });
const account = data.filings[1];
test("counts, normalized dates and duplicate", () => {
  assert.equal(db.valid.length, 18);
  assert.equal(db.rows[6].date, "2019-10-29");
  assert.equal(db.years[2].events.length, 2);
});
test("independent rupee expectations including loss, gap, revision and unusual units", () => {
  assert.deepEqual(
    db.years.map((d) => [d.rev, d.p]),
    [
      [1840000, -310000],
      [9640000, 410000],
      [21470000, 1820000],
      [19830000, -2260000],
      [null, null],
      [41290000, 2980000],
      [63800000, 5400000],
      [891000, 77000],
      [112460000, 10230000],
    ],
  );
  assert.equal(db.years[5].growth, null);
  assert.equal(db.years[5].src.raw.id, "S1171");
  assert.ok(db.years[7].suspect);
  assert.equal(db.years[8].margin.toFixed(2), "9.10");
  assert.equal(money(db.years[8].rev, "₹"), "₹11,24,60,000");
});
test("chronology warning", () =>
  assert.ok(db.issues.some((q) => q.title.includes("Repayment"))));
test("malformed and empty", () => {
  assert.throws(() => analyze({}));
  assert.equal(run().years.length, 0);
  assert.equal(
    run(null, {}, { ...account, filed: "2020-02-30" }).valid.length,
    0,
  );
});
test("zero, unknown unit, conflicting records", () => {
  assert.equal(run({ ...account, revenue: 0 }).years[0].margin, null);
  assert.equal(run({ ...account, unit: "other" }).years[0].rev, null);
  assert.equal(
    run(account, { ...account, id: "other", revenue: 99 }).years[0].src,
    null,
  );
});
test("ordering and immutability", () => {
  const before = JSON.stringify(data);
  assert.deepEqual(
    run(...data.filings.slice().reverse()).years.map((d) => d.rev),
    db.years.map((d) => d.rev),
  );
  assert.equal(JSON.stringify(data), before);
});
test("long input", () =>
  assert.equal(
    run(
      ...Array.from({ length: 5000 }, (_, i) => ({
        ...account,
        id: String(i),
        form: "Event",
      })),
    ).valid.length,
    5000,
  ));
