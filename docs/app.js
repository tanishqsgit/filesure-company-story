const $ = (s) => document.querySelector(s);
const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const pct = (v) => (v == null ? "—" : v.toFixed(2) + "%");
const date = (s) =>
  new Date(s + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
let db,
  index,
  mode = false,
  table = false,
  unit = "Auto",
  metric = "both",
  page = 0,
  filtered = [];
const icons = [
  "M3 19V5M3 19H21M6 14L11 9L15 12L21 5M16 5H21V10",
  "M3 7V18Q3 20 5 20H21V7H5Q3 7 3 5T5 3H17V7M21 12H15V16H21",
  "M5 19L19 5M9 7A2 2 0 1 1 5 7A2 2 0 1 1 9 7M19 17A2 2 0 1 1 15 17A2 2 0 1 1 19 17",
  "M5 3H14L20 9V21H5ZM14 3V9H20M9 13H16M9 17H14",
];
const icon = (i) =>
  '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="' +
  icons[i] +
  '"/></svg>';
function show(html) {
  $("article").innerHTML = html;
  if (!$("dialog").open) $("dialog").showModal();
  $("dialog").scrollTop = 0;
  $("#close").focus();
}
const exact = (v) => money(v, "₹");
function short(v) {
  if (v == null || Math.abs(v) < 1e5) return money(v);
  const divisor = Math.abs(v) >= 1e7 ? 1e7 : 1e5;
  return (
    (v < 0 ? "−₹" : "₹") +
    (Math.abs(v) / divisor).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    }) +
    (divisor === 1e7 ? " Cr" : " L")
  );
}
function sources(rows, heading = "Source filings") {
  show(
    "<h2>" +
      heading +
      "</h2>" +
      (!rows.length ? "<p>No filings for this period.</p>" : "") +
      rows
        .slice(0, 40)
        .map((r) => {
          const a = r.raw,
            period = db.years.find((y) => y.y === r.y),
            issues = db.issues.filter((q) => q.refs.includes(r));
          return `<section class="record"><small>ROW ${r.i + 1} · ${esc(a?.id)}</small><h3>${esc(a?.form || "Unclassified filing")}</h3><p>${r.date ? date(r.date) : "Date unknown"} ${r.y ? " · FY " + fy(r.y) : ""}</p>
 ${a?.form === "Accounts" ? `<dl><dt>Reported unit</dt><dd>${esc(a.unit || "Unknown")}</dd><dt>Revenue</dt><dd>${esc(a.revenue ?? "—")} → ${exact(r.revenue)}</dd><dt>Net result</dt><dd>${esc(a.profit ?? "—")} → ${exact(r.profit)}</dd></dl><p>${period?.src === r ? (a.note === "Revised" ? "Revised accounts used in the results." : "Selected for this financial year.") : "Not used for this year’s calculations."}</p>` : r.use ? "<p>" + eventText(r) + "</p>" : ""}
 ${issues.map((q) => "<p><b>" + esc(q.title) + "</b> · " + esc(q.detail) + "</p>").join("")}
 <details><summary>View original JSON</summary><button data-copy="${r.i}">Copy JSON</button><pre>${esc(JSON.stringify(a, null, 2))}</pre></details></section>`;
        })
        .join("") +
      (rows.length > 40
        ? "<p>First 40 shown. Use Original filings to search the full list.</p>"
        : ""),
  );
}
function metricInfo(k, d) {
  if (k === 3) return sources(d.events, "Filings · FY " + fy(d.y));
  const v = [d.rev, d.p, d.margin][k],
    name = ["Revenue", "Net result", "Profit margin"][k];
  const reason = !d.src
    ? d.events.some((r) => r.raw.form === "Accounts")
      ? "The accounts conflict. No authoritative figures could be selected."
      : "No financial accounts were supplied for this year."
    : k === 2
      ? "Margin requires a positive revenue figure and a known profit or loss."
      : "The reported amount or unit could not be verified.";
  const prev = db.years[index - 1],
    base = prev && [prev.rev, prev.p, prev.margin][k];
  const comparison =
    d.suspect || d.baseWarning
      ? "Verify the reporting unit before comparing consecutive years."
      : base == null
        ? "No comparable figure for the previous year."
        : "FY " + fy(prev.y) + " · " + (k === 2 ? pct(base) : exact(base));
  show(`<small>FY ${fy(d.y)}</small><h2>${name}${v == null ? " unavailable" : ""}</h2>
 ${v == null ? "<p>" + reason + "</p>" : k === 2 ? "<h3>" + pct(v) + "</h3><p>Net result ÷ revenue × 100</p><p>" + exact(d.p) + " ÷ " + exact(d.rev) + " × 100</p>" : "<h3>" + exact(v) + "</h3><p>Reported as " + esc(d.src.raw[k ? "profit" : "revenue"]) + " " + esc(d.src.raw.unit) + ".</p>"}
 ${v != null ? "<p>" + comparison + "</p>" : ""}
 ${d.src ? "<p>Source " + source(d.src) + "</p>" : ""}
 ${d.events.length ? '<button id="otherEvents">Explore ' + d.events.length + (d.events.length === 1 ? " filing" : " filings") + " for this year →</button>" : ""}`);
  if ($("#otherEvents")) $("#otherEvents").onclick = () => sources(d.events);
}
function warningLink(d) {
  if (!d || (!d.suspect && !d.baseWarning)) return "";
  const y = d.suspect ? d.y : d.y - 1;
  return (
    '<a class="warning" href="#unit-' +
    y +
    '">Check FY ' +
    fy(y) +
    " reporting units ↗</a>"
  );
}
function summary() {
  const list = db.years.filter((y) => y.rev != null),
    first = list[0],
    last = list.at(-1);
  if (!last) return "No revenue figures are available in these filings.";
  return (
    (list.length > 1
      ? "Revenue " +
        (last.rev === first.rev
          ? "held at " + short(last.rev)
          : (last.rev > first.rev ? "grew" : "fell") +
            " from " +
            short(first.rev) +
            " to " +
            short(last.rev)) +
        " across " +
        list.length +
        " reported years. "
      : "Revenue was " + short(last.rev) + ". ") +
    (last.p == null
      ? ""
      : "In FY " +
        fy(last.y) +
        ", the company " +
        (last.p === 0
          ? "reached break-even."
          : "reported a " +
            (last.p < 0 ? "loss" : "net profit") +
            " of " +
            short(Math.abs(last.p)) +
            "."))
  );
}
function highlights() {
  const years = db.years;
  if (!years.length) return "";
  const points = [];
  const add = (d, title, body) => {
    if (d) points.push({ d, title, body });
  };
  const first = years[0],
    start = first.events.find((r) => r.raw.form === "Incorporation");
  add(
    first,
    start ? "Incorporation" : "First recorded year",
    start ? eventText(start) : headline(first, 0),
  );
  const profit = years.find((d) => d.p > 0);
  if (profit)
    add(
      profit,
      "First recorded profit",
      short(profit.p) +
        " in profit" +
        (profit.rev == null
          ? "."
          : " on " + short(profit.rev) + " in revenue."),
    );
  const loss = years.find((d, i) => d.p < 0 && years[i - 1]?.p > 0);
  if (loss)
    add(
      loss,
      "A return to losses",
      "A loss of " + short(-loss.p) + " followed the previous year’s profit.",
    );
  const gap = years.find((d) => d.suspect) || years.find((d) => !d.src);
  if (gap)
    add(
      gap,
      gap.suspect ? "A unit worth checking" : "A gap in the accounts",
      gap.suspect
        ? "Revenue was reported as " +
            short(gap.rev) +
            ". Verify the unit before comparing years."
        : "No usable accounts for this period. Comparisons stop here.",
    );
  const end = years.at(-1);
  if (!points.some((v) => v.d === end))
    add(
      end,
      "Latest period",
      end.src
        ? "Revenue " + short(end.rev) + " · Net result " + short(end.p)
        : "Financial results unavailable.",
    );
  return `<section id="brief"><div class="top"><h2>The story in 60 seconds</h2><a href="#journey">All milestones →</a></div><div class="chapters">${points
    .sort((a, b) => a.d.y - b.d.y)
    .map(
      ({ d, title, body }) =>
        `<button data-chapter="${years.indexOf(d)}"><small>FY ${fy(d.y)}</small><b>${title}</b><span>${body}</span></button>`,
    )
    .join("")}</div></section>`;
}
function quality() {
  const reviews = db.issues.filter((q) => q.level === "Review"),
    resolved = db.issues.filter((q) => q.level !== "Review");
  const output = (q) => {
    const suspect = q.refs.find((r) =>
      db.years.some((d) => d.suspect && d.src === r),
    );
    const id =
      suspect && q.title.includes("Check the unit")
        ? "unit-" + suspect.y
        : "issue-" + db.issues.indexOf(q);
    return `<details id="${id}"><summary><span class="${q.level}">${q.level === "Review" ? "Needs review" : "Resolved"}</span>${esc(q.title)}</summary><p>${esc(q.detail)}</p>${q.refs.slice(0, 40).map(source).join(" ")}${q.refs.length > 40 ? " · First 40 references shown" : ""}</details>`;
  };
  return `<small>DATA QUALITY</small><h2>Behind the numbers</h2><p>${reviews.length} need review · ${resolved.length} automatically resolved · ${db.rows.length} source rows</p>${[...reviews, ...resolved].map(output).join("") || "<p>No issues detected by these checks.</p>"}`;
}
function layout(inc) {
  const a = db.years,
    first = a[0],
    last = a.at(-1),
    warning = a.find((d) => d.suspect);
  return `<section class="hero"><div class="wrap intro"><div><small><i></i> COMPANY STORY ${first ? " &nbsp; / &nbsp; " + first.y + "–" + (last.y + 1) : ""}</small>
 <h1>${esc(db.company)}</h1><div class="meta">${inc ? "Incorporated " + date(inc.date) + " &nbsp; · &nbsp; " : ""}${db.valid.length} unique filings</div>
 <p>${summary()}</p>
 <div class="actions"><a class="primary" href="#brief">Explore story <b>↓</b></a><a href="#financials">${icon(0)} View financials</a></div></div>
 <div id="scene"></div></div></section>
 <div class="wrap body"><div id="cards"></div><div id="selection" role="status"></div><div class="notice">${warningLink(warning)}</div>
 ${highlights()}
 <div class="split"><section class="panel" id="financials"><div class="top"><h2>Financial performance</h2><div class="switch"><button id="chartBtn">Chart</button><button id="tableBtn">Table</button></div></div>
 <div class="top"><select id="metric" aria-label="Measure"><option value="both">Revenue & profit</option><option value="rev">Revenue</option><option value="p">Net profit</option><option value="margin">Profit margin</option><option value="growth">Revenue growth</option></select>
 <div><select id="unit" aria-label="Currency unit"><option>Auto</option><option>Cr</option><option>L</option><option>₹</option></select> <button id="csv">↓ CSV</button></div></div>
 <div id="plot"></div><div id="detail" aria-live="polite"></div></section>
 <section class="panel" id="journey"><div class="top"><h2>Company journey</h2><button id="latest">Latest year ↑</button></div><div id="timeline"></div></section></div>
 <section class="panel" id="quality">${quality()}</section>`;
}

const source = (r) =>
  '<button class="ref" data-row="' +
  r.i +
  '">' +
  esc(r.raw?.id || "Row " + (r.i + 1)) +
  " ↗</button>";
function render(input) {
  db = analyze(input);
  index = db.years.length - 1;
  page = 0;
  const inc = db.valid.find((r) => r.raw.form === "Incorporation");
  $("#content").innerHTML =
    layout(inc) +
    ` <section class="panel" id="filings"><div class="top"><h2>Original filings</h2><button id="export">↓ Export CSV</button></div>
 <div class="filters"><input type="search" id="query" placeholder="Search all records" aria-label="Search records"><select id="form" aria-label="Form"><option value="">All forms</option>${[...new Set(db.rows.map((r) => r.raw?.form).filter((x) => typeof x === "string"))].map((x) => "<option>" + esc(x) + "</option>").join("")}</select>
 <select id="year" aria-label="Year"><option value="">All years</option>${db.years.map((d) => '<option value="' + d.y + '">' + fy(d.y) + "</option>").join("")}</select>
 <select id="status" aria-label="Status"><option value="">All statuses</option><option>Clear</option><option>Review</option><option>Resolved</option></select><select id="order" aria-label="Order"><option>Newest</option><option>Oldest</option></select><button id="clear">Reset</button></div><div id="results"></div></section>
 <footer>FileSure · ${input === sample ? 'Fictional company and figures · <a href="filings.json" download>Original JSON ↗</a>' : "Local file"} · <button id="method">Methodology</button></footer></div>`;
  $("#metric").value = metric;
  $("#unit").value = unit;
  $("#metric").onchange = (e) => {
    metric = e.target.value;
    plot();
  };
  $("#unit").onchange = (e) => {
    unit = e.target.value;
    plot();
  };
  $("#chartBtn").onclick = () => {
    table = false;
    plot();
  };
  $("#tableBtn").onclick = () => {
    table = true;
    plot();
  };
  $("#latest").onclick = () => goYear(db.years.length - 1);
  $("#csv").onclick = () =>
    csv([
      [
        "FY",
        "Revenue INR",
        "Profit INR",
        "Margin %",
        "Growth %",
        "Source",
        "Unit check or affected comparison",
      ],
      ...db.years.map((d) => [
        fy(d.y),
        d.rev,
        d.p,
        d.margin,
        d.growth,
        d.src?.raw.id,
        !!(d.suspect || d.baseWarning),
      ]),
    ]);
  $("#export").onclick = () =>
    csv([
      ["Row", "Status", "Original JSON"],
      ...filtered.map((r) => [r.i + 1, r.status, JSON.stringify(r.raw)]),
    ]);
  $(".filters").oninput = () => {
    page = 0;
    records();
  };
  $("#clear").onclick = () => {
    document
      .querySelectorAll(".filters select")
      .forEach((s) => (s.selectedIndex = 0));
    $("#query").value = "";
    page = 0;
    records();
  };
  $("#method").onclick = () =>
    show(
      "<h2>How to read these figures</h2><p>FY runs April to March. Accounts and returns use the stated period. Other events use filing dates. Unique filings include superseded accounts. Open a filing ID for exact source values.</p><p>L = lakh, Cr = crore. Margin is profit divided by positive revenue. Growth compares consecutive years with a positive base. The unit check flags a fall of at least 90% followed by a rebound above ten times that value. Missing results stay blank. Fractional paise round away from zero at the halfway point. Future dates use UTC. Intervals over two years and repeated director changes are prompts for review.</p>",
    );
  updateMode();
  select(index);
  records();
}
function records() {
  filtered = db.rows
    .filter(
      (r) =>
        (!$("#year").value || r.y == $("#year").value) &&
        (!$("#status").value || r.status === $("#status").value) &&
        (!$("#form").value || r.raw?.form === $("#form").value) &&
        JSON.stringify(r.raw)
          .toLowerCase()
          .includes($("#query").value.toLowerCase()),
    )
    .sort(
      (a, b) =>
        (a.date || "").localeCompare(b.date || "") *
        ($("#order").selectedIndex ? 1 : -1),
    );
  $("#results").innerHTML = filtered.length
    ? filtered
        .slice(page * 10, page * 10 + 10)
        .map(
          (r) =>
            `<div class="row">${source(r)}<strong>${esc(r.raw?.form)}</strong><span>${r.date || "Unknown date"}</span><span class="${r.status}">${r.status}</span></div>`,
        )
        .join("") +
      `<div class="top"><button id="prev" ${page ? "" : "disabled"}>← Previous</button>${page + 1} / ${Math.ceil(filtered.length / 10)}<button id="next" ${(page + 1) * 10 >= filtered.length ? "disabled" : ""}>Next →</button></div>`
    : "No matching filings.";
  if (filtered.length) {
    $("#prev").onclick = () => {
      page--;
      records();
    };
    $("#next").onclick = () => {
      page++;
      records();
    };
  }
}
function csv(rows) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(
      [
        "\uFEFF" +
          rows
            .map((r) =>
              r
                .map(
                  (v) =>
                    '"' +
                    (typeof v === "string" && /^[=+@-]/.test(v) ? "'" : "") +
                    String(v ?? "").replaceAll('"', '""') +
                    '"',
                )
                .join(","),
            )
            .join("\r\n"),
      ],
      { type: "text/csv" },
    ),
  );
  a.download = "company-story.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function scene(angle = 0.33) {
  const years = db.years,
    start = Math.max(0, Math.min(index - 4, years.length - 9)),
    slice = years.slice(start, start + 9);
  // Share one linear scale across the visible positive and negative columns.
  const high = Math.max(0, ...slice.map((d) => d.rev)),
    low = Math.min(0, ...slice.map((d) => d.rev));
  const pixels = 202 / (high - low || 1),
    origin = 293 + low * pixels;

  const project = (x, y, z) => [
    293 + x * Math.cos(angle) + z * Math.sin(angle),
    origin - y - (x * Math.sin(angle) - z * Math.cos(angle)) * 0.47,
  ];
  const poly = (points, fill, attr = "") =>
    '<polygon points="' +
    points.map((p) => project(...p).join(",")).join(" ") +
    '" fill="' +
    fill +
    '" ' +
    attr +
    "/>";
  let html =
    '<svg viewBox="0 0 590 390" role="group" aria-label="Revenue by financial year"><defs>';
  for (const [id, a, b] of [
    ["face", "#8eacff", "#345ce5"],
    ["side", "#496beb", "#183898"],
    ["top", "#f2f8ff", "#96b5ff"],
    ["floor", "#ffffff", "#bbcffa"],
  ]) {
    html +=
      '<linearGradient id="' +
      id +
      '" x2="0.3" y2="1"><stop stop-color="' +
      a +
      '"/><stop offset="1" stop-color="' +
      b +
      '"/></linearGradient>';
  }
  html += '</defs><g class="grid" pointer-events="none">';
  for (let j = -10; j <= 10; j++)
    for (const axis of [0, 1]) {
      const p = (t) => (axis ? project(j * 56, -2, t) : project(t, -2, j * 56));
      html +=
        '<polyline points="' +
        p(-650) +
        " " +
        p(650) +
        '" stroke="#5780d5" opacity=".16"/>';
    }
  html += "</g>";
  const cube = (x, w, b, h, base = false) => {
    const l = x - w,
      r = x + w,
      t = b + h;
    return (
      poly(
        [
          [l, b, -w],
          [l, b, w],
          [l, t, w],
          [l, t, -w],
        ],
        base ? "#b5c9f7" : "url(#side)",
      ) +
      poly(
        [
          [l, b, w],
          [r, b, w],
          [r, t, w],
          [l, t, w],
        ],
        base ? "#d5e2ff" : "url(#face)",
      ) +
      poly(
        [
          [l, t, -w],
          [r, t, -w],
          [r, t, w],
          [l, t, w],
        ],
        base ? "url(#floor)" : "url(#top)",
        'stroke="#fff" stroke-width=".9"',
      )
    );
  };
  function facets(x, h) {
    let paths = "";
    for (let offset = -18; offset < 22; offset += 5)
      paths +=
        "M" + project(x + offset, 0, 22) + "L" + project(x + offset, h, 22);
    for (let z = 9; z < Math.abs(h); z += 10)
      paths +=
        "M" +
        project(x - 22, Math.sign(h) * z, -22) +
        "L" +
        project(x - 22, Math.sign(h) * z, 22) +
        "L" +
        project(x + 22, Math.sign(h) * z, 22);
    return (
      '<path stroke="white" stroke-opacity=".35" stroke-width=".85" fill="none" d="' +
      paths +
      '"/>'
    );
  }
  slice.forEach((d, j) => {
    const x = (j - (slice.length - 1) / 2) * 56,
      h = d.rev * pixels,
      i = start + j;
    const [cx, cy] = project(x, Math.max(h, 0) + 7, 0);
    const tip =
      "FY " +
      fy(d.y) +
      " · Revenue " +
      money(d.rev) +
      " · Profit " +
      money(d.p);
    html += `<g class="tower" aria-pressed="${index === i}" data-index="${i}" role="button" tabindex="0" aria-label="${tip}">${cube(x, 26, -7, 7, true)}
 ${d.rev == null || d.rev === 0 ? '<text aria-hidden="true" x="' + cx + '" y="' + cy + '" text-anchor="middle" font-size="19" font-weight="700" fill="#5534cd">' + (d.rev === 0 ? "0" : "–") + "</text>" : cube(x, 22, 0, h) + facets(x, h)}
 <text aria-hidden="true" x="${cx}" y="${project(x, Math.min(h, 0), 0)[1] + 46}" font-weight="${index === i ? 750 : 500}" fill="currentColor" font-size="14" text-anchor="middle">${fy(d.y).slice(2)}</text>
 <rect x="${cx - 24}" y="${cy - 9}" width="48" height="${Math.abs(h) + 34}" fill="transparent"/></g>`;
  });
  const d = years[index],
    j = index - start,
    [px, py] = project(
      (j - (slice.length - 1) / 2) * 56,
      Math.max(0, d.rev * pixels) + 8,
      0,
    ),
    left = Math.max(3, Math.min(414, px - 148)),
    top = Math.max(2, py - 81);
  html += `<g pointer-events="none"><path d="M${px} ${py}V${top + 28}" fill="none" stroke="#6848ed" stroke-dasharray="3 3"/><circle cx="${px}" cy="${py}" r="5" fill="#6942ec" stroke="white" stroke-width="2"/>
 <rect x="${left}" y="${top}" width="172" height="59" rx="12" fill="#112249"/><text x="${left + 14}" y="${top + 21}" fill="#d4caff" font-size="12">FY ${fy(d.y)} · Revenue</text><text x="${left + 14}" y="${top + 45}" fill="white" font-size="19" font-weight="650">${short(d.rev)}</text></g></svg>`;
  $("#scene").innerHTML =
    html +
    '<div class="scene-controls"><span>Select a year to explore revenue</span><div class="scrub"><button aria-label="Previous year" data-index="' +
    (index - 1) +
    '" ' +
    (!index ? "disabled" : "") +
    ">‹</button> FY " +
    fy(d.y) +
    ' <button aria-label="Next year" data-index="' +
    (index + 1) +
    '" ' +
    (index === years.length - 1 ? "disabled" : "") +
    ">›</button></div></div>";
}
let frame;
document.addEventListener("pointermove", (e) => {
  if (
    e.pointerType !== "mouse" ||
    !e.target.closest("#scene svg") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    $("#scene :focus")
  )
    return;
  if (e.buttons || e.target.closest(".tower") || !db.years.length) return;
  const r = $("#scene").getBoundingClientRect();
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() =>
    scene(0.26 + (0.14 * (e.clientX - r.left)) / r.width),
  );
});
function eventText(r) {
  const a = r.raw;
  switch (a.form) {
    case "Incorporation":
      return (
        "Incorporated with " +
        money(a.capital_inr) +
        " capital. Directors: " +
        esc(a.directors)
      );
    case "Share allotment":
      return (
        "Raised " +
        money(a.raised_inr) +
        " through " +
        esc(a.shares) +
        " shares"
      );
    case "Loan registered":
    case "Loan repaid":
      return a.form + " · " + esc(a.lender) + " · " + money(a.amount_inr);
    case "Director joined":
    case "Director left":
      return (
        esc(a.name) +
        (a.form.endsWith("left") ? " left" : " joined") +
        " the board"
      );
    case "Annual return":
      return "Annual return · " + esc(a.shareholders) + " shareholders";
    case "Accounts":
      return (
        (a.note === "Revised" ? "Revised accounts" : "Accounts") +
        " · " +
        money(r.revenue) +
        " revenue, " +
        money(r.profit) +
        " result"
      );
    default:
      return esc(a.form);
  }
}
function headline(d, i) {
  const prev = db.years[i - 1]?.p;
  if (d.events.some((r) => r.raw.form === "Incorporation"))
    return "Company incorporated";
  if (d.suspect) return "Sharp decline needs a unit check";
  if (d.baseWarning) return "Revenue rebounds from a low base";
  if (d.events.some((r) => r.raw.form.startsWith("Director")))
    return "Board membership changes";
  if (!d.src) return "No usable accounts";
  if (d.p > 0 && prev < 0) return "From loss to profit";
  if (d.p < 0 && prev > 0) return "From profit to loss";
  if (d.p === 0) return "Break-even";
  if (d.growth === 0) return "Revenue unchanged";
  if (d.growth != null && Math.abs(d.growth) < 0.005)
    return "Revenue changed by less than 0.01%";
  if (d.events.some((r) => r.raw.form === "Share allotment"))
    return "New shares issued";
  if (d.src.raw.note === "Revised") return "Accounts revised";
  return d.growth == null
    ? "Annual results"
    : "Revenue " + (d.growth < 0 ? "fell " : "rose ") + pct(Math.abs(d.growth));
}
function transitionText(a, j) {
  const prev = db.years[j - 1]?.p;
  if (prev == null || a.p == null || prev * a.p >= 0) return "";
  return (
    "<p>Net result " +
    (a.p > prev ? "improved" : "declined") +
    " by " +
    money(Math.abs(a.p - prev)) +
    " from the prior year.</p>"
  );
}
function select(i) {
  cancelAnimationFrame(frame);

  index = i;
  const d = db.years[i];
  if (!d) {
    $(".actions").hidden = true;
    $("#latest").disabled = true;
    $("#detail").innerHTML = "";
    $("#detail").hidden = true;
    for (const id of ["cards", "scene", "plot", "timeline"])
      $("#" + id).textContent = "No usable financial years.";
    return;
  }
  scene();
  $("#selection").textContent = "Showing FY " + fy(d.y);
  plot();
  $("#cards").innerHTML = [
    "Revenue",
    d.p < 0 ? "Net loss" : "Net profit",
    "Profit margin",
    "Year’s filings",
  ]
    .map((title, k) => {
      const vals = db.years.map(
          (a) => [a.rev, a.p, a.margin, a.events.length][k],
        ),
        max = Math.max(...vals, 1),
        min = Math.min(...vals, 0);
      const points = vals.map((v, j) =>
        v == null
          ? null
          : [
              3 + (j * 88) / Math.max(1, vals.length - 1),
              34 - (29 * (v - min)) / (max - min),
            ],
      );
      const path = points
        .map((p, j) => (p ? (points[j - 1] ? "L" : "M") + p : ""))
        .join("");
      return `<button class="card c${k}" data-card="${i}" data-kind="${k}"><span><em>${icon(k)}</em>${title}</span><strong>${[short(d.rev), short(d.p), pct(d.margin), d.events.length][k]}</strong><span class="period">FY ${fy(d.y)} ↗</span><svg class="spark" viewBox="0 0 96 38"><path d="${path}" stroke="currentColor" stroke-width="2.2" fill="none"/>${points[i] ? '<circle cx="' + points[i][0] + '" cy="' + points[i][1] + '" r="3" fill="currentColor"/>' : ""}</svg></button>`;
    })
    .join("");
  $("#timeline").innerHTML = db.years
    .map(
      (
        a,
        j,
      ) => `<div class="entry ${i === j ? "selected" : ""}"><button aria-expanded="${i === j}" data-index="${j}">FY ${fy(a.y)} <b>${headline(a, j)}</b></button>
 ${
   i === j
     ? "<p>" +
       (a.src
         ? "Revenue " +
           money(a.rev) +
           " · " +
           (a.p < 0 ? "Loss " : "Profit ") +
           money(a.p == null ? null : Math.abs(a.p))
         : "Accounts unavailable.") +
       "</p>" +
       transitionText(a, j) +
       a.events
         .slice(0, 20)
         .map(
           (r) =>
             '<div class="event">' +
             date(r.date) +
             " · " +
             (r === a.src
               ? r.raw.note === "Revised"
                 ? "Revised accounts filed"
                 : "Accounts filed"
               : eventText(r)) +
             " " +
             source(r) +
             "</div>",
         )
         .join("") +
       (a.events.length > 20
         ? '<a href="#filings">First 20 shown · Search all filings ↓</a>'
         : "")
     : ""
 }</div>`,
    )
    .reverse()
    .join("");
}
function plot() {
  const a = db.years,
    d = a[index];
  if (!d) return;
  $("#chartBtn").ariaPressed = String(!table);
  $("#tableBtn").ariaPressed = String(table);
  const fmt = (v, k) =>
    ["growth", "margin"].includes(k) ? pct(v) : money(v, unit);
  const keys = metric === "both" ? ["rev", "p"] : [metric],
    names = {
      rev: "Revenue",
      p: "Net profit",
      growth: "Growth",
      margin: "Margin",
    };
  $("#metric").hidden = table;
  if (table)
    $("#plot").innerHTML =
      '<div class="scroll"><table><tr><th>FY</th><th>Revenue</th><th>Profit</th><th>Margin</th><th>Growth</th><th>Source</th></tr>' +
      a
        .map(
          (r, i) =>
            '<tr class="' +
            (index === i ? "active" : "") +
            '"><td><button data-index="' +
            i +
            '">' +
            fy(r.y) +
            (r.suspect || r.baseWarning ? " ⚠" : "") +
            "</button></td>" +
            ["rev", "p", "margin", "growth"]
              .map((k) => "<td>" + fmt(r[k], k) + "</td>")
              .join("") +
            "<td>" +
            (r.src ? source(r.src) : "—") +
            "</td></tr>",
        )
        .join("") +
      "</table></div>";
  else $("#plot").innerHTML = drawCharts(a, keys, names, fmt);
  const area = $("#plot .scroll");
  area.scrollLeft =
    (area.scrollWidth * index) / a.length - area.clientWidth / 2;
  $("#detail").innerHTML =
    "<b>FY " +
    fy(d.y) +
    "</b> · " +
    keys.map((k) => names[k] + " " + fmt(d[k], k)).join(" · ") +
    " " +
    (d.src ? source(d.src) : "No accounts") +
    (warningLink(d)
      ? "<p>" + warningLink(d) + "</p>"
      : d.growth != null
        ? "<p>Revenue " +
          (d.growth === 0
            ? "was unchanged"
            : d.growth > 0
              ? "increased by " + pct(d.growth)
              : "decreased by " + pct(-d.growth)) +
          " compared with FY " +
          fy(d.y - 1) +
          ".</p>"
        : "");
}
$("#story").onclick = () => setMode(false);
$("#analyst").onclick = () => setMode(true);
$("#theme").onclick = (e) =>
  (e.target.textContent = document.body.classList.toggle("dark") ? "☀" : "☾");
$("#close").onclick = () => $("dialog").close();
document.addEventListener("keydown", (e) => {
  if (e.target.matches("g[data-index]") && ["Enter", " "].includes(e.key)) {
    e.preventDefault();
    const selector = e.target.classList.contains("tower") ? ".tower" : ".point";
    const year = +e.target.dataset.index;
    select(year);
    $(selector + '[data-index="' + year + '"]')?.focus({ preventScroll: true });
  }
});
document.addEventListener("click", (e) => {
  const b = e.target.closest(
    "[data-index], [data-row], [data-copy], [data-card]",
  );
  if (!b) return;
  const { index: i, row, copy, card } = b.dataset;
  if (i != null) {
    cancelAnimationFrame(frame);
    const target = b.matches(".scrub button")
      ? '.scrub [aria-label="' + b.getAttribute("aria-label") + '"]'
      : b.matches(".entry button")
        ? '.entry button[data-index="' + i + '"]'
        : b.matches("td button")
          ? 'td button[data-index="' + i + '"]'
          : null;
    select(+i);
    if (b.matches(".entry button"))
      $(".selected").scrollIntoView({ block: "nearest" });
    if (target && e.detail === 0) $(target)?.focus({ preventScroll: true });
  }
  if (row != null) {
    if (!b.closest("dialog")) b.focus({ preventScroll: true });
    sources([db.rows[row]]);
  }
  if (card != null) {
    b.focus({ preventScroll: true });
    metricInfo(+b.dataset.kind, db.years[card]);
  }
  if (copy != null && !navigator.clipboard) {
    b.textContent = "Select text below";
    return;
  }
  if (copy != null)
    navigator.clipboard
      .writeText(JSON.stringify(db.rows[copy].raw, null, 2))
      .then(() => (b.textContent = "Copied"))
      .catch(() => (b.textContent = "Select text below"));
});
$("#file").onchange = async (e) => {
  try {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 5e6) throw Error("Choose a file under 5 MB.");
    const data = JSON.parse(await f.text());
    render(data);
    $("#announce").textContent =
      "Loaded " + db.company + " · " + db.rows.length + " rows";
    $("#error").textContent = "";
  } catch (err) {
    $("#error").textContent =
      "Could not load file. " +
      (err instanceof SyntaxError
        ? "The JSON format is invalid. Check brackets, commas and quotation marks."
        : err.message) +
      " The previous data is still displayed.";
  }
  e.target.value = "";
};
$("#reset").onclick = () => {
  $("#error").textContent = "";
  render(sample);
  $("#announce").textContent = "Original filings restored.";
};
function drawCharts(a, keys, names, fmt) {
  const width = Math.max(620, a.length * 72),
    height = keys.length * 174 + 38;
  const X = (i) =>
    a.length === 1 ? width / 2 : 106 + (i * (width - 142)) / (a.length - 1);
  let svg =
    '<div class="mobile-key">' +
    keys.map((k) => names[k]).join(" and ") +
    " · Swipe to explore years</div>" +
    '<div class="scroll" tabindex="0" aria-label="Financial trends"><svg style="min-width:' +
    width +
    'px" viewBox="0 0 ' +
    width +
    " " +
    height +
    '" aria-label="Select a financial year. Each series has its own scale.">';
  keys.forEach((k, row) => {
    const values = a.map((d) => d[k]).filter((v) => v != null);
    const low = Math.min(0, ...values),
      high = Math.max(0, ...values),
      span = high - low || 1;
    const y = (v) => row * 174 + 145 - ((v - low) / span) * 103;
    const tone = k === "rev" || k === "growth" ? "var(--blue)" : "var(--green)";
    svg += `<text x="8" y="${row * 174 + 20}" style="fill:${tone};font-size:15px;font-weight:650">${names[k]}</text>`;
    const labels = [...new Set([low, 0, high])].filter(
      (v) => v === 0 || Math.abs(y(0) - y(v)) > 15,
    );
    if (low === 0 && high > 0) labels.splice(1, 0, high / 2);
    labels.forEach((v) => {
      const label = fmt(v, k);
      svg += `<path stroke="currentColor" opacity="${v === 0 ? 0.52 : 0.18}" d="M94 ${y(v)}H${width - 9}"/><text ${label.length > 12 ? 'textLength="84" lengthAdjust="spacingAndGlyphs"' : ""} x="87" text-anchor="end" y="${y(v) + 4}">${label}</text>`;
    });
    let path = "",
      dots = "";
    a.forEach((d, i) => {
      if (d[k] == null) return;
      path += (a[i - 1]?.[k] == null ? "M" : "L") + X(i) + " " + y(d[k]);
      dots += `<circle cx="${X(i)}" cy="${y(d[k])}" r="${index === i ? 6 : 4}" fill="${tone}" stroke="var(--paper)" stroke-width="1.6"/>`;
    });
    svg += `<path d="${path}" stroke="${tone}" fill="none" stroke-linejoin="round" stroke-width="2.8"/>${dots}`;
  });
  svg +=
    '<path d="M' +
    X(index) +
    " 28V" +
    (height - 38) +
    '" stroke="currentColor" stroke-dasharray="4 4"/>';
  a.forEach((d, i) => {
    const tip =
      "FY " +
      fy(d.y) +
      " · " +
      keys.map((k) => names[k] + " " + fmt(d[k], k)).join(" · ") +
      (d.suspect
        ? " · Verify unit"
        : d.src?.raw.note === "Revised"
          ? " · Revised"
          : "");
    svg += `<g class="point" data-index="${i}" tabindex="0" role="button" aria-pressed="${index === i}" aria-label="${tip}"><text aria-hidden="true" x="${X(i)}" y="${height - 12}" text-anchor="middle">${fy(d.y).slice(2)}${d.suspect ? " ⚠" : d.src?.raw.note === "Revised" ? " *" : ""}</text><rect x="${X(i) - 29}" width="58" height="${height}" fill="transparent"/></g>`;
  });
  return (
    svg +
    '</svg></div><p class="key">Financial year · Gaps indicate unavailable figures' +
    (a.some((d) => d.src?.raw.note === "Revised") ? " · * Revised" : "") +
    (a.some((d) => d.suspect) ? " · ⚠ Verify unit" : "") +
    "</p>"
  );
}
function goYear(i) {
  select(i);
  const target = $(".selected");
  if (target) {
    target.scrollIntoView({ block: "center" });
    target.querySelector("button").focus({ preventScroll: true });
  }
}
function updateMode() {
  document.body.classList.toggle("analysis", mode);
  $("#upload").hidden = !mode;
  $("#story").ariaPressed = String(!mode);
  $("#analyst").ariaPressed = String(mode);
  $("#unit").value = unit;
  const main = $(".body"),
    split = $(".split"),
    journey = $("#journey");
  if (mode) {
    main.insertBefore(journey, $("footer"));
  } else split.append(journey);
  nav();
}
function setMode(value) {
  mode = value;
  table = value;
  unit = value ? "₹" : "Auto";
  updateMode();
  plot();
  if (window.scrollY > 100) window.scrollTo(0, 0);
  $("#announce").textContent = value
    ? "Analyst. Exact figures, source records and local import."
    : "Story. Highlights and company journey.";
}
function nav() {
  const links = [...document.querySelectorAll("#links a")];
  const anchor = $("header").offsetHeight + 85;
  const active =
    links
      .map((a) => ({ a, y: $(a.hash)?.getBoundingClientRect().top }))
      .filter((o) => o.y <= anchor)
      .sort((a, b) => b.y - a.y)[0]?.a || links[0];
  links.forEach((a) => {
    a.classList.toggle("current", a === active);
    if (a === active) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
function reveal(hash) {
  if (!/^#(?:issue|unit)-\d+$/.test(hash)) return;
  const el = $(hash);
  if (el) {
    el.open = true;
    el.scrollIntoView({ block: "center" });
    el.querySelector("summary").focus({ preventScroll: true });
  }
}
function menu(open) {
  $("#menu").ariaExpanded = String(open);
  $("header").classList.toggle("open", open);
}
$("#menu").onclick = () => menu($("#menu").ariaExpanded !== "true");
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) menu(false);
  const a = e.target.closest("a");
  if (a?.hash) requestAnimationFrame(() => reveal(a.hash));
  const c = e.target.closest("[data-chapter]");
  if (c) goYear(+c.dataset.chapter);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("header").classList.contains("open")) {
    menu(false);
    $("#menu").focus();
  }
});
let scrolling = false;
addEventListener(
  "scroll",
  () => {
    if (!scrolling)
      requestAnimationFrame(() => {
        nav();
        scrolling = false;
      });
    scrolling = true;
  },
  { passive: true },
);
addEventListener("resize", nav);
window.onhashchange = () => reveal(location.hash);
render(sample);
reveal(location.hash);
// Keep descriptions available on keyboard focus as well as pointer hover.
const hint = document.createElement("div");
hint.id = "chartTip";
hint.setAttribute("aria-hidden", "true");
hint.hidden = true;
document.body.append(hint);
function hideHint() {
  hint.hidden = true;
}
function describeMark(e) {
  const mark = e.target.closest?.("g[data-index]");
  if (!mark || e.pointerType === "touch") {
    hideHint();
    return;
  }
  hint.textContent = mark.getAttribute("aria-label");
  hint.hidden = false;
  const box = mark.getBoundingClientRect();
  const x = e.clientX ?? box.left + box.width / 2,
    y = e.clientY ?? box.top;
  hint.style.left =
    Math.max(
      8,
      Math.min(innerWidth - hint.offsetWidth - 8, x - hint.offsetWidth / 2),
    ) + "px";
  hint.style.top =
    (y > hint.offsetHeight + 24 ? y - hint.offsetHeight - 14 : y + 18) + "px";
}
document.addEventListener("pointerover", describeMark);
document.addEventListener("focusin", describeMark);
for (const type of ["pointerout", "focusout", "click", "scroll"])
  document.addEventListener(type, hideHint, true);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") hideHint();
});
