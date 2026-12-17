(async () => {
  let b = await require("playwright").chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ["--no-sandbox"],
  });
  let p = await b.newPage();
  p.on("pageerror", console.error);
  await p.goto("http://localhost:" + (process.argv[2] || 3000));
  await p.waitForTimeout(600);
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [768, 1024],
    [1280, 800],
    [320, 760],
    [375, 800],
    [430, 900],
    [1024, 768],
    [1920, 1080],
  ]) {
    await p.setViewportSize({ width, height });
    for (const t of ["light", "dark"]) {
      await p.waitForTimeout(320);
      if (await p.evaluate(() => document.body.scrollWidth > innerWidth))
        console.log("overflow", width);
      if ([1440, 390, 768, 1280].includes(width))
        await p.screenshot({ path: "screenshots/" + width + t + ".png" });
      await p
        .getByLabel(t === "light" ? "Dark mode" : "Light mode")
        .click({ timeout: 2000 });
    }
  }
  await p.setViewportSize({ width: 1280, height: 800 });
  for (const route of ["work", "about", "work/bookit", "work/urbanfix"]) {
    await p.goto("http://localhost:" + (process.argv[2] || 3000) + "/" + route);
    await p.waitForTimeout(600);
    await p.screenshot({
      path: "screenshots/" + route.replace("/", "-") + ".png",
      fullPage: true,
    });
  }
  await p.setViewportSize({ width: 390, height: 844 });
  await p.getByText("Buy me a coffee").click();
  await p.locator(".qr svg").waitFor();
  await p.waitForTimeout(300);
  await p.screenshot({ path: "screenshots/upi.png" });
  await b.close();
})();
