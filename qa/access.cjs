require("fs").mkdirSync("runs/" + (process.argv[2] || "after"), {
  recursive: true,
});
const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ reducedMotion: "reduce" }),
      result = {};
    await p.goto(
      require("url").pathToFileURL(require("path").resolve("docs/index.html"))
        .href,
    );
    await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    for (const state of ["story", "dark", "analyst", "dialog"]) {
      if (state === "dark") await p.click("#theme");
      if (state === "analyst") {
        await p.click("#theme");
        await p.click("#analyst");
      }
      if (state === "dialog") await p.click(".card");
      result[state] = await p.evaluate(async () => {
        const r = await axe.run({
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
          },
        });
        return {
          passed: r.passes.length,
          manual: r.incomplete.map((x) => x.id),
          issues: r.violations.map((v) => [
            v.id,
            v.nodes.slice(0, 3).map((n) => n.target + " " + n.failureSummary),
          ]),
        };
      });
    }
    require("fs").writeFileSync(
      "runs/axe.json",
      JSON.stringify(result, null, 2),
    );
    console.log(JSON.stringify(result).slice(0, 1150));
  } finally {
    await b.close();
  }
})();
