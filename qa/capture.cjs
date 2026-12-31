require("fs").mkdirSync("runs/" + (process.argv[2] || "after"), {
  recursive: true,
});
const { chromium } = require("playwright");
const stage = process.argv[2],
  path = require("path");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({
      viewport: { width: 1440, height: 960 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(3500);
    await p.goto(
      require("url").pathToFileURL(
        path.resolve(
          stage === "before" ? "qa/previous/index.html" : "docs/index.html",
        ),
      ).href,
    );
    const snap = async (n, s = "body") => {
      await p.evaluate(async (s) => {
        await document.fonts.ready;
        document.querySelector(s).scrollIntoView({ block: "start" });
      }, s);
      await p.waitForTimeout(180);
      await p.screenshot({ path: "runs/" + stage + "/" + n + ".png" });
    };
    await snap("overview");
    await snap("charts", "#financials");
    await snap("timeline", "#journey");
    await snap("quality", "#quality");
    await p.click("#latest");
    await p.locator(".c0").click();
    if (stage === "after") await p.click("dialog .ref");
    await snap("source");
    await p.keyboard.press("Escape");
    await p.locator(".tower rect").nth(4).click();
    await p.click(".c0");
    await snap("missing");
    await p.keyboard.press("Escape");
    await p.click("#latest");
    await p.click("#theme");
    await snap("dark");
    await p.click("#theme");
    await p.setViewportSize({ width: 390, height: 844 });
    await snap("phone");
    await p.setViewportSize({ width: 1440, height: 960 });
    await p.click("#analyst");
    await snap("analyst");
    for (const [f, n] of [
      ["01-empty-filings", "empty"],
      ["03-invalid-json", "error"],
    ]) {
      await p.setInputFiles("#file", "qa/fixtures/" + f + ".json");
      await p.waitForFunction(() => !document.querySelector("#file").value);
      await snap(n);
      await p.click("#reset");
    }
  } finally {
    await b.close();
  }
})();
