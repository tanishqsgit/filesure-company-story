import lighthouse from "lighthouse";
import puppeteer from "puppeteer-core";
import fs from "node:fs";
const url = "https://tanishqsgit.github.io/filesure-company-story/";
const browser = await puppeteer.launch({
  channel: "chrome",
  headless: true,
  args: ["--disable-gpu"],
});
try {
  const result = await lighthouse(url, {
    port: Number(new URL(browser.wsEndpoint()).port),
    logLevel: "error",
    output: "html",
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
  });
  const d = result.lhr;
  const summary = {
    url: d.finalDisplayedUrl,
    time: d.fetchTime,
    version: d.lighthouseVersion,
    device: d.configSettings.formFactor,
    scores: Object.fromEntries(
      Object.entries(d.categories).map(([key, v]) => [
        key,
        Math.round(100 * v.score),
      ]),
    ),
    diagnostics: Object.fromEntries(
      Object.entries(d.categories).map(([k, v]) => [
        k,
        v.auditRefs
          .filter(
            (x) =>
              x.weight &&
              d.audits[x.id].score != null &&
              d.audits[x.id].score < 0.9,
          )
          .map((x) => x.id),
      ]),
    ),
    error: d.runtimeError,
  };
  fs.mkdirSync("runs", { recursive: true });
  fs.writeFileSync("runs/Lighthouse.html", result.report);
  fs.writeFileSync("runs/Lighthouse.json", JSON.stringify(summary, null, 2));
  console.log(summary);
  if (summary.error || summary.scores["best-practices"] < 95)
    process.exitCode = 1;
} finally {
  await browser.close();
}
