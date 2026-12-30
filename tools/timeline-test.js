/* Checks the home page timeline. Usage: PORT=8000 node tools/timeline-test.js */
const { chromium, devices } = require("playwright");
const URL = "http://localhost:" + (process.env.PORT || 8000) + "/index.html#/";
const fail = [], ok = (c, m) => { if (!c) fail.push(m); };
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;

const seen = (l) => { const d = new Date(); if (!localStorage.getItem("hoahoc.v1")) localStorage.setItem("hoahoc.v1", JSON.stringify({ settings: { lang: l, introDay: d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate() } })); };

async function open(br, opt, lang) {
  const ctx = await br.newContext({ serviceWorkers: "block", ...opt });
  await ctx.addInitScript(seen, lang);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => fail.push(lang + ": " + e.message));
  page.on("console", (m) => { if (m.type() === "error") fail.push(lang + ": " + m.text()); });
  await page.goto(URL);
  await page.waitForSelector(".tl-card.on");
  return { ctx, page };
}
const at = (page) => page.evaluate(() => [...document.querySelectorAll(".tl-dot")].findIndex((d) => d.classList.contains("on")));

async function data(br) {
  for (const lang of ["vi", "en"]) {
    const { ctx, page } = await open(br, { viewport: { width: 1366, height: 800 } }, lang);
    const r = await page.evaluate(async () => {
      const TL = Chem.Timeline, el = document.querySelector(".tl"), bad = [], en = Chem.isEN();
      if (TL.list.length !== 20 || Object.keys(TL.eras).length !== 5) bad.push("expected 20 milestones in 5 eras");
      TL.list.forEach((m, i) => {
        if (!TL.scenes[m.id]) bad.push(m.id + ": no scene");
        m.go.forEach((g, n) => { if (!Chem.LESSONS[g]) bad.push(m.id + ": no lesson " + g); if (n && !Chem.EN.lessons[g]) bad.push(m.id + ": lesson not in English " + g); });
        if (!/^https:/.test(m.src[1])) bad.push(m.id + ": source");
        el.go(i, true);
        const s = document.querySelector(".tl-stage").innerHTML;
        if (/NaN|undefined/.test(s)) bad.push(m.id + ": broken drawing");
        if (document.querySelectorAll(".tl .tl-scene").length !== 1) bad.push(m.id + ": leftover scene");
        const c = document.querySelector(".tl-card.on"), href = c.querySelector(".tl-go").getAttribute("href");
        if (href !== "#/lesson/" + m.go[en ? 1 : 0]) bad.push(m.id + ": link " + href);
      });
      return { bad, text: el.innerText + [...el.querySelectorAll(".tl-card")].map((c) => c.textContent).join(" ") };
    });
    r.bad.forEach((b) => fail.push(lang + " " + b));
    ok(lang === "vi" || !VI.test(r.text), "en: Vietnamese text left: " + (r.text.match(new RegExp(".{0,20}" + VI.source + ".{0,20}", "i")) || [""])[0]);
    ok(!/undefined|NaN/.test(r.text), lang + ": undefined text");
    await ctx.close();
  }
}

async function controls(br) {
  const { ctx, page } = await open(br, { viewport: { width: 1440, height: 860 } }, "en");
  ok(await at(page) === 0, "starts at the first milestone");
  await page.waitForTimeout(3500);
  ok(await at(page) === 0, "must not play by itself");
  await page.keyboard.press("ArrowRight"); ok(await at(page) === 1, "right arrow key");
  await page.waitForFunction(() => document.querySelectorAll(".tl .tl-scene").length === 1, null, { timeout: 4000 }).catch(() => fail.push("old scene removed after the move"));
  await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft"); ok(await at(page) === 0, "left arrow key stops at the start");
  await page.locator(".tl-arrow").nth(1).click(); ok(await at(page) === 1, "next button");
  await page.locator(".tl-arrow").nth(0).click(); ok(await at(page) === 0, "previous button");
  for (const i of [19, 6, 12]) { await page.locator(".tl-dot").nth(i).click(); ok(await at(page) === i, "dot " + i); }
  await page.waitForTimeout(1200);
  ok(await page.evaluate(() => { const d = document.querySelector(".tl-dot.on").getBoundingClientRect(), t = document.querySelector(".tl-track").getBoundingClientRect(); return d.left >= t.left && d.right <= t.right; }), "strip follows the chosen dot");
  await page.locator(".search input").focus(); await page.keyboard.press("ArrowRight"); ok(await at(page) === 12, "arrow keys in the search box must not move the timeline");
  await page.locator(".tl-card.on .tl-go").click(); await page.waitForSelector("article.lesson");
  ok(!(await page.evaluate(() => document.getElementById("main").classList.contains("home"))), "wide layout leaves with the home page");
  await page.keyboard.press("ArrowRight"); await page.goBack(); await page.waitForSelector(".tl-card.on");
  ok(await at(page) === 12, "keeps the milestone after a lesson");
  await ctx.close();

  const m = await open(br, devices["iPhone 13"], "vi"), box = await m.page.locator(".tl-view").boundingBox(), cdp = await m.ctx.newCDPSession(m.page);
  const swipe = async (dx, dy) => {
    const x = box.x + box.width / 2 - dx / 2, y = box.y + box.height / 2;
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + dx, y: y + dy }] });
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await m.page.waitForTimeout(150);
  };
  await swipe(-140, 6); ok(await at(m.page) === 1, "swipe left");
  await swipe(140, 6); ok(await at(m.page) === 0, "swipe right");
  await swipe(-20, 3); ok(await at(m.page) === 0, "small touch must not move");
  await m.page.waitForTimeout(600);
  await m.page.locator(".tl-dot").nth(2).tap(); await m.page.waitForTimeout(400); ok(await at(m.page) === 2, "tap a dot");
  await m.ctx.close();
}

async function layout(br) {
  const sizes = [[320, 568], [375, 667], [390, 844], [430, 932], [768, 1024], [844, 390], [1024, 768], [1280, 720], [1366, 657], [1920, 950], [2560, 1300]];
  await Promise.all(["vi", "en"].map(async (lang) => {
    const { ctx, page } = await open(br, { viewport: { width: 390, height: 844 } }, lang);
    for (const [w, h] of sizes) {
      await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(250);
      const r = await page.evaluate(() => {
        const q = (s) => document.querySelector(s).getBoundingClientRect(), f = q(".tl"), v = q(".tl-view"), e = q(".tl-era"), out = [];
        const wide = innerWidth >= 820;
        if (document.documentElement.scrollWidth > innerWidth) out.push("page scrolls sideways");
        if (f.left < 8 || innerWidth - f.right < 8) out.push("touches the edge");
        if (f.left > innerWidth * .04 || innerWidth - f.right > innerWidth * .04) out.push("not wide enough");
        Chem.Timeline.list.forEach((m, i) => {
          document.querySelector(".tl").go(i, true);
          const c = q(".tl-card.on"), d = q(".tl-dot.on"), t = q(".tl-track"), b = document.querySelector(".tl-card.on");
          if (c.left < f.left - 1 || c.right > f.right + 1 || c.bottom > f.bottom + 1) out.push(m.id + ": card outside the frame");
          if (wide && (c.top < v.top + 4 || c.bottom > v.bottom + 1)) out.push(m.id + ": card outside the scene");
          if (wide && c.right > e.left && c.top < e.bottom) out.push(m.id + ": card under the era label");
          if (d.left < t.left - 1 || d.right > t.right + 1) out.push(m.id + ": dot out of view");
          if (b.scrollWidth > b.clientWidth + 1) out.push(m.id + ": card text too wide");
        });
        [...document.querySelectorAll(".tl-dot, .tl-arrow, .tl-go")].filter((b) => !b.closest("[hidden]")).forEach((b) => { const s = b.getBoundingClientRect(); if (s.width < 43.5 || s.height < 43.5) out.push("small target " + b.textContent + " " + s.width + "x" + s.height); });
        return [...new Set(out)];
      });
      r.forEach((x) => fail.push(lang + " " + w + "x" + h + ": " + x));
    }
    await ctx.close();
  }));
}

async function shortWindow(br) {
  await Promise.all(["vi", "en"].map(async (lang) => {
    const { ctx, page } = await open(br, { viewport: { width: 1370, height: 571 }, reducedMotion: "reduce" }, lang);
    for (const [w, h] of [[1370, 571], [1279, 533], [1100, 600], [960, 500], [1535, 640], [1919, 800], [2560, 1300]]) {
      await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(150);
      const r = await page.evaluate(() => {
        const el = document.querySelector(".tl"), top = document.querySelector(".tl-view").getBoundingClientRect().top, bad = [];
        const years = Math.max(...[...document.querySelectorAll(".tl-dot small")].map((e) => e.getBoundingClientRect().bottom)), nav = document.getElementById("tabs").getBoundingClientRect().top;
        if (years > nav - 6) bad.push("years are under the tab bar by " + Math.round(years - nav) + "px");
        for (let i = 0; i < 20; i++) { el.go(i, true); if (document.querySelector(".tl-card.on").getBoundingClientRect().top < top + 6) bad.push("card " + i + " is cut off"); }
        return bad;
      });
      r.forEach((x) => fail.push(lang + " " + w + "x" + h + ": " + x));
    }
    await ctx.close();
  }));
}

async function calm(br) {
  const { ctx, page } = await open(br, { viewport: { width: 1200, height: 800 }, reducedMotion: "reduce" }, "vi");
  await page.locator(".tl-dot").nth(4).click(); await page.waitForTimeout(200);
  const shot = () => page.evaluate(() => document.querySelector(".tl-stage").innerHTML + document.getAnimations().length);
  const a = await shot(); await page.waitForTimeout(900);
  ok(a === await shot(), "reduced motion: the scene must stay still");
  ok(await page.evaluate(() => document.getAnimations().length === 0), "reduced motion: no CSS animation");
  ok(await page.locator(".tl .tl-scene").count() === 1, "reduced motion: one scene");
  await ctx.close();
}

(async () => {
  const br = await chromium.launch();
  await Promise.all([data(br), controls(br), layout(br), shortWindow(br), calm(br)]);
  await br.close();
  if (fail.length) { console.log("FAILED\n- " + fail.join("\n- ")); process.exit(1); }
  console.log("Timeline: all checks passed");
})();
