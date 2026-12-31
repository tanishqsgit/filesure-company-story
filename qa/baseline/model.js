const fy = (y) => y + "–" + String(y + 1).slice(-2);
const number = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const money = (v, u = "Auto") => {
  if (number(v) == null) return "—";
  if (u === "Auto")
    u = Math.abs(v) >= 1e7 ? "Cr" : Math.abs(v) >= 1e5 ? "L" : "₹";
  return (
    (v < 0 ? "−" : "") +
    "₹" +
    (Math.abs(v) / ({ Cr: 1e7, L: 1e5 }[u] || 1)).toLocaleString("en-IN", {
      maximumFractionDigits: u === "₹" ? 2 : 4,
    }) +
    (u === "₹" ? "" : " " + u)
  );
};
function analyze(input) {
  if (
    !input ||
    !Array.isArray(input.filings) ||
    typeof input.company !== "string" ||
    !input.company.trim()
  )
    throw Error("Expected a company name and a filings array.");
  const issues = [],
    seen = new Map(),
    groups = new Map();
  function flag(title, detail, refs = [], level = "Review") {
    issues.push({ title, detail, refs, level });
    refs.forEach(
      (r) =>
        (r.status =
          level === "Review" || r.status === "Review" ? "Review" : level),
    );
  }
  const rows = input.filings.map((raw, i) => {
    const r = { raw, i, status: "Clear" };
    if (
      !raw ||
      typeof raw.id !== "string" ||
      !raw.id.trim() ||
      typeof raw.form !== "string" ||
      !raw.form.trim() ||
      typeof raw.filed !== "string"
    ) {
      flag("Incomplete row", "Missing ID, form or date. Excluded.", [r]);
      return r;
    }
    const { filed, financial_year: f, form } = raw;
    const date = filed.replace(/^(\d\d)\/(\d\d)\/(\d{4})$/, "$3-$2-$1");
    if (
      !/^\d{4}-\d\d-\d\d$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date
    ) {
      flag("Invalid date", "Excluded from chronology.", [r]);
      return r;
    }
    if (date !== filed)
      flag(
        "Mixed date formats",
        filed + " → " + date + " using day/month/year.",
        [r],
        "Resolved",
      );
    const y =
      f == null && !["Accounts", "Annual return"].includes(form)
        ? +date.slice(0, 4) - (+date.slice(5, 7) < 4)
        : Number(String(f).slice(0, 4));
    if (
      !(y >= 1800 && y <= 2200) ||
      (f != null && fy(y).replace("–", "-") !== f)
    ) {
      flag("Invalid reporting period", "Excluded from yearly results.", [r]);
      return r;
    }
    Object.assign(r, { date, y });
    const key = JSON.stringify(
      { ...raw, filed: date },
      Object.keys(raw).sort(),
    );
    if (seen.has(raw.id)) {
      const old = seen.get(raw.id);
      if (old.key === key)
        flag(
          "Duplicate filing",
          raw.id + " appears twice after date normalization. Counted once.",
          [old, r],
          "Resolved",
        );
      else {
        old.use = false;
        flag("Conflicting ID", "Both versions excluded.", [old, r]);
      }
      return r;
    }
    seen.set(raw.id, r);
    r.key = key;
    r.use = true;
    if (form === "Accounts") {
      const scale = new Map([
        ["rupees", 1],
        ["lakhs", 1e5],
        ["crores", 1e7],
      ]).get(raw.unit);
      for (const k of ["revenue", "profit"]) {
        const v = raw[k],
          n =
            typeof v === "string" && /^-?\d+(\.\d+)?$/.test(v)
              ? Number(v)
              : number(v);
        r[k] =
          scale &&
          n != null &&
          Number.isSafeInteger(Math.round(n * scale * 100))
            ? Math.round(n * scale * 100) / 100
            : null;
        if (r[k] == null)
          flag("Unknown " + k, "Invalid amount or unit. Left blank.", [r]);
      }
    }
    return r;
  });
  const valid = rows
    .filter((r) => r.use)
    .sort((a, b) => a.date.localeCompare(b.date));
  for (const r of valid) {
    if (!groups.has(r.y)) groups.set(r.y, []);
    groups.get(r.y).push(r);
  }
  const accounts = valid.filter((r) => r.raw.form === "Accounts");
  if (new Set(accounts.map((r) => r.raw.unit)).size > 1)
    flag(
      "Mixed reporting units",
      "Converted to rupees before comparison. One lakh = ₹1,00,000 and one crore = ₹1,00,00,000.",
      accounts,
      "Resolved",
    );
  for (const r of valid.filter((r) => r.raw.form === "Loan repaid")) {
    const match = valid.find(
      (a) =>
        a.raw.form === "Loan registered" &&
        a.raw.lender === r.raw.lender &&
        a.raw.amount_inr === r.raw.amount_inr,
    );
    if (match && match.date > r.date)
      flag(
        "Repayment precedes registration",
        r.date +
          " comes before " +
          match.date +
          ". Same lender and amount, but no loan ID. Both dates retained. Outstanding debt is unknown.",
        [r, match],
      );
  }
  const years = [];
  for (
    let y = Math.min(...groups.keys());
    y <= Math.max(...groups.keys());
    y++
  ) {
    const events = groups.get(y) || [],
      a = events.filter((r) => r.raw.form === "Accounts");
    let src = a.at(-1);
    if (!src)
      flag(
        "FY " + fy(y) + " · Missing accounts",
        "No usable accounts supplied. Left a gap and skipped annual comparisons across it.",
        events,
      );
    if (a.length > 1) {
      if (src.raw.note === "Revised" && src.date > a.at(-2).date)
        flag(
          "FY " + fy(y) + " · Revised accounts",
          a
            .map(
              (r) =>
                r.raw.id +
                " revenue " +
                money(r.revenue) +
                ", profit " +
                money(r.profit),
            )
            .join(" → ") + ". Used the explicit revision.",
          a,
          "Resolved",
        );
      else {
        src = null;
        flag("Conflicting accounts", "No clear revision. Figures withheld.", a);
      }
    }
    const rev = src?.revenue ?? null,
      p = src?.profit ?? null,
      prev = years.at(-1);
    years.push({
      y,
      events,
      src,
      rev,
      p,
      margin: rev > 0 && p != null ? (p / rev) * 100 : null,
      growth: prev?.rev > 0 && rev != null ? (rev / prev.rev - 1) * 100 : null,
    });
  }
  years.forEach((d, i) => {
    if (d.growth <= -90 && years[i + 1]?.rev > 10 * d.rev) {
      d.suspect = true;
      years[i + 1].baseWarning = true;
      flag(
        "FY " + fy(d.y) + " · Check the unit",
        d.src.raw.revenue +
          " " +
          d.src.raw.unit +
          " in revenue between " +
          money(years[i - 1].rev) +
          " and " +
          money(years[i + 1].rev) +
          ". A possible unit error affects both annual comparisons. Kept revenue and profit as filed.",
        [years[i - 1].src, d.src, years[i + 1].src],
      );
    }
  });
  return { company: input.company, years, issues, rows, valid };
}
if (typeof module !== "undefined") module.exports = { analyze, money };
