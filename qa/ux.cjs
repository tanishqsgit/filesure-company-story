const fs = require("fs"),
  path = require("path"),
  url = require("url");
process.chdir(__dirname);
const stage = process.argv[2] || "local",
  engine = process.argv[3] || "chromium";
const pw = require(
  engine === "firefox" ? "playwright-firefox-legacy" : "playwright",
);
const home =
  stage === "live"
    ? "https://tanishqsgit.github.io/filesure-company-story/"
    : url.pathToFileURL(
        path.resolve(
          stage === "before" ? "previous/index.html" : "../docs/index.html",
        ),
      ).href;
const folder = "../runs/" + stage + "-" + engine;
fs.mkdirSync(folder, { recursive: true });
const report = { stage, engine, errors: [], tests: [], flows: {}, widths: {} };
const save = () =>
  fs.writeFileSync(folder + "/results.json", JSON.stringify(report, null, 2));
const audit = require("./audit.json"),
  cases = require("./expected.json");
const parse = (s) =>
  s === "—" || s === ""
    ? null
    : Number(s.replace(/[₹,%]/g, "").replace("−", "-"));
(async () => {
  const b = await pw[engine].launch(
    engine === "chromium"
      ? { channel: "chrome" }
      : engine === "firefox"
        ? {
            firefoxUserPrefs: {
              "gfx.webrender.software": true,
              "browser.shell.checkDefaultBrowser": false,
            },
          }
        : {},
  );
  try {
    report.version = b.version();
    const p = await b.newPage({
      viewport: { width: 1280, height: 900 },
      acceptDownloads: true,
      hasTouch: true,
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(4500);
    p.on("pageerror", (e) => report.errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") report.errors.push(m.text().slice(0, 180));
    });
    const click = (s) => p.locator(s).first().click(),
      txt = (s) => p.locator(s).first().innerText(),
      shot = async (name) =>
        p.screenshot({ path: folder + "/" + name + ".png" });
    async function download(id) {
      const [dl] = await Promise.all([p.waitForEvent("download"), click(id)]);
      return fs
        .readFileSync(await dl.path(), "utf8")
        .trim()
        .split(/\r?\n/)
        .slice(1);
    }
    const table = async () =>
      p
        .locator("table tr")
        .evaluateAll((rows) =>
          rows.slice(1).map((r) => Array.from(r.cells, (c) => c.innerText)),
        );
    const upload = async (c) => {
      await p.setInputFiles("#file", path.resolve(c.path));
      await p.waitForFunction(() => !document.querySelector("#file").value);
    };
    await p.goto(home, { timeout: 30000 });
    report.loadMs = await p.evaluate(
      () => performance.getEntriesByType("navigation")[0].loadEventEnd,
    );
    const name = await txt("h1");
    await click("#analyst");
    await p.selectOption("#unit", "₹");
    report.original = await table();
    report.audit = report.original.map(
      (r, i) =>
        JSON.stringify(r.slice(1, 5).map(parse)) ===
          JSON.stringify(audit[i].expected) &&
        r[5].includes(audit[i].id || "—"),
    );
    for (const c of cases) {
      const start = Date.now(),
        id = c.path.slice(9, 11),
        fail = [],
        obs = { id, fail };
      report.tests.push(obs);
      const check = (v, msg) => {
        if (!v) fail.push(msg);
      };
      const prior = report.errors.length;
      try {
        await upload(c);
        obs.ms = Date.now() - start;
        const error = await txt("#error"),
          title = await txt("h1");
        obs.error = error;
        check(!!error === !!c.reject, "accept/reject");
        if (c.reject) check(title === name, "preserve previous");
        else {
          check(title === (c.companyText || "QA Packaging"), "name");
          const rows = await table(),
            nums = rows.map((r) => r.slice(1, 5).map(parse));
          obs.numbers = nums;
          const v = await p.evaluate(() => ({
            quality: document
              .querySelector("#quality")
              .textContent.slice(0, 1600),
            meta: document.querySelector(".meta").innerText,
            story:
              document.querySelector(".intro p").innerText +
              " " +
              document.querySelector("#timeline").innerText.slice(0, 500),
            cards: Array.from(
              document.querySelectorAll(".card strong"),
              (s) => s.innerText,
            ),
            towers: document.querySelectorAll(".tower").length,
            overflow: document.body.scrollWidth > innerWidth,
            invalid: /NaN|Infinity|undefined/.test(document.body.innerText),
          }));
          Object.assign(obs, v);
          check(!v.invalid && !v.overflow, "layout/invalid text");
          check(v.towers === Math.min(9, rows.length), "3D years");
          check(v.cards.length === (rows.length ? 4 : 0), "card count");
          if (c.count)
            check(v.meta.endsWith(c.count + " unique filings"), "count");
          if (c.values)
            check(
              JSON.stringify(nums.map((r) => r.slice(0, 2))) ===
                JSON.stringify(c.values),
              "amounts",
            );
          if (rows.length) {
            const last = nums.at(-1);
            check(
              last[2] == null
                ? v.cards[2] === "—"
                : parse(v.cards[2]) === last[2],
              "card margin",
            );
            check(
              v.story.includes(rows.at(-1)[0].split(" ")[0]) ||
                (await p.locator(".selected").count()) === 1,
              "timeline",
            );
          }
          if (id === "31")
            check(
              JSON.stringify(nums) ===
                JSON.stringify(audit.map((a) => a.expected)),
              "reversed order",
            );
          if (c.warn)
            check(
              v.quality.toLowerCase().includes(c.warn.toLowerCase()),
              "warning",
            );
          if (c.need)
            check(
              v.story.toLowerCase().includes(c.need.toLowerCase()),
              "narrative",
            );
          if (c.avoid) check(!v.story.includes(c.avoid), "unchanged narrative");
          for (let i = 0; i < nums.length; i++) {
            const [r, t, m, g] = nums[i],
              prev = nums[i - 1]?.[0];
            check(
              r > 0 && t != null
                ? Math.abs((100 * t) / r - m) < 0.0051
                : m === null,
              "margin",
            );
            check(
              prev > 0 && r != null
                ? Math.abs(((r - prev) * 100) / prev - g) < 0.0051
                : g === null,
              "growth",
            );
          }
          const lines = await download("#csv");
          check(
            lines.length === rows.length &&
              lines.every(
                (l, i) =>
                  JSON.stringify(l.split('","').slice(1, 3).map(parse)) ===
                  JSON.stringify(nums[i].slice(0, 2)),
              ),
            "export",
          );
          await click("#chartBtn");
          check(
            (await p.locator(".point").count()) === rows.length,
            "chart points",
          );
          await click("#tableBtn");
          if (rows.length) {
            const geometry = await p.locator(".tower").evaluateAll((ts) =>
              ts.map((t) => {
                const polys = t.querySelectorAll("polygon");
                return {
                  height:
                    polys.length === 6
                      ? polys[4].points[1].y - polys[4].points[2].y
                      : 0,
                  label: t.getAttribute("aria-label"),
                };
              }),
            );
            const subset = nums.slice(-9);
            const scales = geometry
              .map((g, j) => (subset[j][0] ? g.height / subset[j][0] : null))
              .filter((x) => x != null);
            check(
              scales.every(
                (x) =>
                  x > 0 &&
                  Math.abs(x - scales[0]) <
                    Math.max(0.00000001, scales[0] * 0.004),
              ),
              "column scale",
            );
          }
          if (id === "11")
            check(
              await p.evaluate(() =>
                [...document.querySelectorAll(".tower polygon")].every(
                  (poly) => poly.getBBox().y + poly.getBBox().height <= 390,
                ),
              ),
              "3D clipping",
            );
          if (id === "09")
            check((await p.locator(".tower text").count()) > 0, "zero label");
          if (id === "34")
            check((await p.locator(".tower text").count()) > 0, "gap marker");
          if (
            fail.length ||
            [
              "17",
              "38",
              "23",
              "11",
              "36",
              "39",
              "21",
              "09",
              "40",
              "45",
              "22",
              "20",
              "18",
            ].includes(id)
          ) {
            await p.evaluate(
              (sel) => document.querySelector(sel).scrollIntoView(),
              ["36", "38", "39"].includes(id) ? "#quality" : ".hero",
            );
            await shot(id);
          }
        }
      } catch (e) {
        fail.push(e.message.slice(0, 150));
      }
      await click("#reset");
      check(
        (await txt("h1")) === name && (await p.locator(".tower").count()) === 9,
        "restore",
      );
      check(prior === report.errors.length, "browser error");
      save();
    }
    const flow = async (n, fn) => {
      try {
        report.flows[n] = !!(await fn());
      } catch (e) {
        report.flows[n] = e.message.slice(0, 140);
      }
      save();
    };
    await flow("invalid then valid", async () => {
      await upload(cases[2]);
      await upload(cases[42]);
      return (await txt("h1")) === "Single" && !(await txt("#error"));
    });
    await click("#reset");
    await click("#story");
    await flow("3D order and gap", async () => {
      const towers = await p
        .locator(".tower")
        .evaluateAll((ts) => ts.map((t) => t.getAttribute("aria-label")));
      return (
        towers.length === 9 &&
        towers[4].includes("Revenue —") &&
        towers[8].includes("₹11.246 Cr")
      );
    });
    await flow("tap", async () => {
      await p.locator(".tower rect").nth(2).tap();
      return (await txt(".selected")).includes("2018");
    });
    await flow("arrows", async () => {
      await click('[aria-label="Next year"]');
      let ok = (await txt(".selected")).includes("2019");
      await click('[aria-label="Previous year"]');
      return ok && (await txt(".selected")).includes("2018");
    });
    await flow("keyboard focus", async () => {
      const t = p.locator(".tower").nth(3);
      await t.focus();
      await p.keyboard.press("Enter");
      return (
        (await t.evaluate((n) => n === document.activeElement)) &&
        (await txt(".selected")).includes("2019")
      );
    });
    await flow("chart", async () => {
      await p.locator(".point rect").nth(1).click();
      return (await txt(".selected")).includes("2017");
    });
    await flow("measures", async () => {
      for (const m of ["margin", "growth", "rev", "p", "both"]) {
        await p.selectOption("#metric", m);
        if ((await p.locator(".point").count()) !== 9) return false;
      }
      return true;
    });
    await flow("units", async () => {
      await click("#tableBtn");
      for (const u of ["Cr", "L", "₹"]) {
        await p.selectOption("#unit", u);
        if (!(await table()).at(-1)[1].includes(u)) return false;
      }
      return true;
    });
    await flow("modal", async () => {
      await click(".card");
      await p.keyboard.press("Escape");
      return !(await p.isVisible("dialog"));
    });
    await flow("filters", async () => {
      await p.fill("#query", "S1081");
      await p.selectOption("#year", "2018");
      await p.selectOption("#form", "Accounts");
      await p.selectOption("#status", "Resolved");
      return (
        (await p.locator(".row").count()) === 2 &&
        (await download("#export")).length === 2
      );
    });
    await click("#clear");
    await flow("warning opens matching review first", async () => {
      await click(".notice .warning");
      await p.waitForSelector("#unit-2023[open]");
      await p.waitForFunction(
        () =>
          document.activeElement ===
          document.querySelector("#unit-2023 summary"),
      );
      await p.evaluate(
        () =>
          new Promise((done) =>
            requestAnimationFrame(() => requestAnimationFrame(() => done())),
          ),
      );
      return (
        (await txt("#quality details:first-of-type summary")).includes(
          "Needs review",
        ) && (await p.evaluate(() => location.hash === "#unit-2023"))
      );
    });
    await flow("scroll highlights journey then quality", async () => {
      for (const s of ["#journey", "#quality"]) {
        await p.locator(s).evaluate((x) => x.scrollIntoView());
        await p.waitForFunction(
          (h) => document.querySelector("#links .current")?.hash === h,
          s,
        );
      }
      return true;
    });
    await flow("missing accounts and focus return", async () => {
      await p.locator(".tower rect").nth(4).tap();
      await click(".c0");
      const t = await txt("dialog");
      await p.keyboard.press("Escape");
      return (
        t.includes("Revenue unavailable") &&
        !t.includes("Director") &&
        (await p.evaluate(() => document.activeElement.matches(".c0")))
      );
    });
    await flow("mode preserves selected period", async () => {
      await click("#analyst");
      const ok =
        (await p.isVisible("#upload")) &&
        (await p.isVisible("table")) &&
        (await txt("tr.active")).includes("2020");
      await click("#story");
      return (
        ok &&
        !(await p.isVisible("#upload")) &&
        (await p.isVisible("#brief")) &&
        (await txt(".selected")).includes("2020")
      );
    });
    await flow("specific margin and account drilldown", async () => {
      await click("#latest");
      await click(".c2");
      const valid =
        (await txt("dialog")).includes("9.10%") &&
        (await txt("dialog")).includes("÷");
      await click("dialog .ref");
      const hidden =
        !(await p.isVisible("dialog pre")) &&
        (await txt("dialog")).includes("S1266");
      await click("dialog summary");
      const seen = await p.isVisible("dialog pre");
      await p.keyboard.press("Escape");
      return valid && hidden && seen;
    });
    await flow("milestone year sync", async () => {
      await click('[data-chapter="1"]');
      return (
        (await txt(".selected")).includes("2017") &&
        (await txt(".card")).includes("2017") &&
        (await p
          .locator(".point[aria-pressed=true]")
          .getAttribute("data-index")) === "1"
      );
    });
    await flow("compact menu and touch", async () => {
      await p.setViewportSize({ width: 360, height: 820 });
      await p.locator("#menu").tap();
      const fits = await p.evaluate(() =>
        [...document.querySelectorAll("#links a")].every(
          (n) =>
            n.offsetHeight >= 44 &&
            n.getBoundingClientRect().right <= innerWidth,
        ),
      );
      await p.locator('#links a[href="#quality"]').tap();
      await p.waitForFunction(
        () => document.querySelector("#links .current")?.hash === "#quality",
      );
      return fits && !(await p.isVisible("#links"));
    });
    await p.setViewportSize({ width: 1280, height: 900 });
    await p.evaluate(() => scrollTo(0, 0));

    await click("#theme");
    await click("#chartBtn");
    for (const width of [
      320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920,
    ]) {
      await p.setViewportSize({ width, height: 900 });
      await p.evaluate(() => scrollTo(0, 0));
      report.widths[width] = await p.evaluate(() => ({
        overflow: document.body.scrollWidth - innerWidth,
        dark: document.body.classList.contains("dark"),
        navHidden:
          document.querySelector("#links").scrollWidth -
          document.querySelector("#links").clientWidth,
      }));
      if ([320, 1440].includes(width)) await shot("dark" + width);
    }
    await click("#theme");
    await p.reload();
    report.flows.refresh = (await txt("h1")) === name;
    save();
    if (
      report.tests.length !== 45 ||
      report.tests.some((t) => t.fail.length) ||
      report.errors.length ||
      report.audit.length !== 9 ||
      !report.audit.every(Boolean) ||
      Object.values(report.flows).some((v) => v !== true) ||
      Object.values(report.widths).some((v) => v.overflow || v.navHidden)
    )
      process.exitCode = 1;
    console.log(
      folder,
      report.tests.filter((t) => t.fail.length).map((t) => [t.id, t.fail]),
      report.flows,
      report.errors.slice(0, 3),
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
