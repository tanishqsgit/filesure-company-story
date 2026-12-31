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
  $("dialog").showModal();
}
function sources(rows) {
  show(
    "<h2>Source filings</h2>" +
      rows
        .map(
          (r) =>
            "<h3>Row " +
            (r.i + 1) +
            " · " +
            esc(r.raw?.id) +
            '</h3><button data-copy="' +
            r.i +
            '">Copy JSON</button><pre>' +
            esc(JSON.stringify(r.raw, null, 2)) +
            "</pre>",
        )
        .join(""),
  );
}
const source = (r) =>
  '<button class="ref" data-row="' +
  r.i +
  '">' +
  esc(r.raw?.id || "Row " + (r.i + 1)) +
  " ↗</button>";
function summary() {
  const warning = db.years.find((d) => d.suspect);
  const a = db.years.filter((d) => d.rev != null),
    first = a[0],
    last = a.at(-1),
    positive = db.years.find((d) => d.p > 0);
  return (
    (a.length > 1
      ? "Revenue " +
        (last.rev > first.rev
          ? "grew"
          : last.rev < first.rev
            ? "fell"
            : "moved") +
        " from " +
        money(first.rev) +
        " in FY " +
        fy(first.y) +
        " to " +
        money(last.rev) +
        " in FY " +
        fy(last.y) +
        ". "
      : "") +
    (positive
      ? "The first recorded profit came in FY " + fy(positive.y) + ". "
      : "") +
    (last?.p === 0
      ? "FY " + fy(last.y) + " closed at break-even."
      : last?.p != null
        ? "FY " +
          fy(last.y) +
          " closed with a " +
          (last.p < 0 ? "loss" : "net profit") +
          " of " +
          money(Math.abs(last.p)) +
          "."
        : "") +
    (warning
      ? ' <a href="#quality">Check FY ' + fy(warning.y) + " units ↗</a>"
      : "")
  );
}
function render(input) {
  db = analyze(input);
  index = db.years.length - 1;
  page = 0;
  const inc = db.valid.find((r) => r.raw.form === "Incorporation");
  $("#content").innerHTML =
    `<section class="hero"><div class="wrap intro"><div><small><i></i> COMPANY STORY</small>
 <h1>${esc(db.company)}</h1><div class="meta">${inc ? "Incorporated " + date(inc.date) + " &nbsp; · &nbsp; " : ""}${db.valid.length} unique filings</div>
 <p>${summary() || "No comparable financial results available."}</p>
 <div class="actions"><a class="primary" href="#journey">Explore journey <b>↓</b></a><a href="#financials">${icon(0)} Financials</a></div></div><div id="scene"></div></div></section>
 <div class="wrap body"><div id="cards"></div>
 <div class="split"><section class="panel" id="financials"><div class="top"><h2>Financial performance</h2><div class="switch"><button id="chartBtn">Chart</button><button id="tableBtn">Table</button></div></div>
 <div class="top"><select id="metric" aria-label="Measure"><option value="both">Revenue & profit</option><option value="rev">Revenue</option><option value="p">Net profit</option><option value="margin">Profit margin</option><option value="growth">Revenue growth</option></select>
 <div><select id="unit" aria-label="Currency unit"><option>Auto</option><option>Cr</option><option>L</option><option>₹</option></select> <button id="csv">↓ CSV</button></div></div>
 <div id="plot"></div><div id="detail"></div></section>
 <section class="panel" id="journey"><div class="top"><h2>Company journey</h2><button id="latest">Latest ↑</button></div><div id="timeline"></div></section></div>
 <section class="panel" id="quality"><small>DATA QUALITY</small><h2>Behind the numbers</h2>
 <p>${db.rows.length} rows received · ${db.valid.length} unique usable filings · ${db.issues.filter((q) => q.level === "Review").length} items to review</p>
 ${
   db.issues
     .slice()
     .sort((a, b) => a.level.localeCompare(b.level))
     .map(
       (q) =>
         `<details><summary><span class="${q.level}">${q.level}</span> ${esc(q.title)}</summary><p>${esc(q.detail)}</p>${q.refs.map(source).join(" ")}</details>`,
     )
     .join("") || "No issues detected by these checks."
 }</section>
 <section class="panel" id="filings"><div class="top"><h2>Original filings</h2><button id="export">↓ Export CSV</button></div>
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
  $("#latest").onclick = () => select(db.years.length - 1);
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
    '<svg viewBox="0 0 590 390" aria-label="Revenue by financial year"><defs>';
  for (const [id, a, b] of [
    ["face", "#9274ff", "#5634e7"],
    ["side", "#6844ef", "#3519ae"],
    ["top", "#e4ddff", "#a48aff"],
    ["floor", "#ffffff", "#ddd6ff"],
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
  html += '</defs><g class="grid">';
  for (let j = -10; j <= 10; j++)
    for (const axis of [0, 1]) {
      const p = (t) => (axis ? project(j * 56, -2, t) : project(t, -2, j * 56));
      html +=
        '<polyline points="' +
        p(-650) +
        " " +
        p(650) +
        '" stroke="#9577ee" opacity=".16"/>';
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
        base ? "#c6baff" : "url(#side)",
      ) +
      poly(
        [
          [l, b, w],
          [r, b, w],
          [r, t, w],
          [l, t, w],
        ],
        base ? "#e3dbff" : "url(#face)",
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
    html += `<g class="tower" data-index="${i}" role="button" tabindex="0" aria-label="${tip}"><title>${tip}</title>${cube(x, 26, -7, 7, true)}
 ${d.rev == null || d.rev === 0 ? '<text x="' + cx + '" y="' + cy + '" text-anchor="middle" font-size="19" font-weight="700" fill="#5534cd">' + (d.rev === 0 ? "0" : "–") + "</text>" : cube(x, 22, 0, h)}
 <rect x="${cx - 24}" y="${cy - 9}" width="48" height="${Math.abs(h) + 34}" fill="transparent"/></g>`;
  });
  const d = years[index],
    j = index - start,
    [px, py] = project(
      (j - (slice.length - 1) / 2) * 56,
      Math.max(0, d.rev * pixels) + 8,
      0,
    ),
    left = Math.max(3, Math.min(437, px - 124)),
    top = Math.max(2, py - 81);
  html += `<g pointer-events="none"><path d="M${px} ${py}V${top + 28}" fill="none" stroke="#6848ed" stroke-dasharray="3 3"/><circle cx="${px}" cy="${py}" r="5" fill="#6942ec" stroke="white" stroke-width="2"/>
 <rect x="${left}" y="${top}" width="150" height="59" rx="12" fill="#201944"/><text x="${left + 14}" y="${top + 21}" fill="#d4caff" font-size="12">FY ${fy(d.y)} · Revenue</text><text x="${left + 14}" y="${top + 45}" fill="white" font-size="19" font-weight="650">${money(d.rev)}</text></g></svg>`;
  $("#scene").innerHTML =
    html +
    '<div class="scrub"><button aria-label="Previous year" data-index="' +
    (index - 1) +
    '" ' +
    (!index ? "disabled" : "") +
    ">‹</button> FY " +
    fy(d.y) +
    ' <button aria-label="Next year" data-index="' +
    (index + 1) +
    '" ' +
    (index === years.length - 1 ? "disabled" : "") +
    ">›</button></div>";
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
    $("#detail").innerHTML = "";
    for (const id of ["cards", "scene", "plot", "timeline"])
      $("#" + id).textContent = "No usable financial years.";
    return;
  }
  scene();
  plot();
  $("#cards").innerHTML = ["Revenue", "Net profit", "Profit margin", "Filings"]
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
      return `<button class="card c${k}" data-card="${i}"><span><em>${icon(k)}</em>${title}</span><strong>${[money(d.rev), money(d.p), pct(d.margin), d.events.length][k]}</strong><label>FY ${fy(d.y)}</label><svg class="spark" viewBox="0 0 96 38"><path d="${path}" stroke="currentColor" stroke-width="2.2" fill="none"/>${points[i] ? '<circle cx="' + points[i][0] + '" cy="' + points[i][1] + '" r="3" fill="currentColor"/>' : ""}</svg></button>`;
    })
    .join("");
  $("#timeline").innerHTML = db.years
    .map(
      (
        a,
        j,
      ) => `<div class="entry ${i === j ? "selected" : ""}"><button data-index="${j}">FY ${fy(a.y)} <b>${headline(a, j)}</b></button>
 ${i === j ? "<p>" + (a.src ? "Revenue " + money(a.rev) + " · " + (a.p < 0 ? "Loss " : "Profit ") + money(a.p == null ? null : Math.abs(a.p)) : "Accounts unavailable.") + "</p>" + transitionText(a, j) + a.events.map((r) => '<div class="event">' + date(r.date) + " · " + eventText(r) + " " + source(r) + "</div>").join("") : ""}</div>`,
    )
    .reverse()
    .join("");
  const t = $("#timeline");
  t.scrollTop = $(".selected").offsetTop;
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
  const colors = {
    rev: "#7352f6",
    p: "#069d81",
    growth: "#357ee8",
    margin: "#069d81",
  };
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
  else {
    const vals = a
        .flatMap((r) => keys.map((k) => r[k]))
        .filter((v) => v != null),
      max = Math.max(1, ...vals),
      min = Math.min(0, ...vals);
    const step = 10 ** Math.floor(Math.log10(max / 4)),
      upper = Math.ceil(max / 4 / step) * step * 4;
    const W = Math.max(540, a.length * 58),
      x = (i) => 92 + (i * (W - 119)) / Math.max(1, a.length - 1),
      y = (v) => 16 + (193 * (upper - v)) / (upper - min);
    let s =
      '<div class="legend">' +
      keys
        .map(
          (k) =>
            '<span style="--dot:' + colors[k] + '">' + names[k] + "</span>",
        )
        .join("") +
      '</div><div class="scroll"><svg style="min-width:' +
      W +
      'px" viewBox="0 0 ' +
      W +
      ' 250">';
    for (let j = 0; j <= 4; j++) {
      const v = (upper * j) / 4;
      s +=
        '<path stroke="currentColor" opacity=".15" d="M87 ' +
        y(v) +
        "H" +
        W +
        '"/><text x="80" y="' +
        (y(v) + 4) +
        '" text-anchor="end">' +
        fmt(v, keys[0]) +
        "</text>";
    }
    s +=
      '<path d="M' +
      x(index) +
      ' 10V215" stroke="#9587e9" stroke-dasharray="4 4"/>';
    for (const k of keys) {
      let path = "";
      a.forEach((r, i) => {
        if (r[k] != null)
          path += (a[i - 1]?.[k] != null ? "L" : "M") + x(i) + " " + y(r[k]);
      });
      s +=
        '<path d="' +
        path +
        '" stroke="' +
        colors[k] +
        '" stroke-width="3" fill="none"/>';
      a.forEach((r, i) => {
        if (r[k] != null)
          s +=
            '<circle cx="' +
            x(i) +
            '" cy="' +
            y(r[k]) +
            '" r="' +
            (i === index ? 6 : 4) +
            '" fill="' +
            colors[k] +
            '" stroke="white" stroke-width="1.5"/>';
      });
    }
    a.forEach(
      (r, i) =>
        (s +=
          '<g class="point" tabindex="0" role="button" data-index="' +
          i +
          '"><title>FY ' +
          fy(r.y) +
          " · " +
          keys.map((k) => names[k] + " " + fmt(r[k], k)).join(" · ") +
          '</title><text text-anchor="middle" x="' +
          x(i) +
          '" y="237">' +
          fy(r.y).slice(2) +
          '</text><rect x="' +
          (x(i) - 24) +
          '" width="48" height="242" fill="transparent"/></g>'),
    );
    $("#plot").innerHTML = s + "</svg></div>";
  }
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
    (d.suspect || d.baseWarning
      ? '<p><a href="#quality">⚠ Check the reporting unit before comparing these years.</a></p>'
      : "");
}
function setMode(value) {
  mode = value;
  table = value;
  $("#upload").hidden = !value;
  $("#story").ariaPressed = String(!value);
  $("#analyst").ariaPressed = String(value);
  plot();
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
    if (target && e.detail === 0) $(target)?.focus({ preventScroll: true });
  }
  if (row != null) sources([db.rows[row]]);
  if (card != null) sources(db.years[card].events);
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
    $("#error").textContent = "";
  } catch (err) {
    $("#error").textContent = "Could not load file. " + err.message;
  }
  e.target.value = "";
};
$("#reset").onclick = () => {
  $("#error").textContent = "";
  render(sample);
};
function nav() {
  document
    .querySelectorAll("#links a")
    .forEach((a) =>
      a.classList.toggle("current", a.hash === (location.hash || "#overview")),
    );
}
window.onhashchange = nav;
nav();
render(sample);
