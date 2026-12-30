/* Checks the opening animation. Usage: PORT=8000 node tools/intro-test.js */
const { chromium, devices } = require("playwright");
const ROOT = "http://localhost:" + (process.env.PORT || 8000) + "/index.html";
const fail = [], ok = (c, m) => { if (!c) fail.push(m); };
const VI = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
const PC = { viewport: { width: 1280, height: 720 } };

async function open(br, opt, set, hash, before) {
  const ctx = await br.newContext({ serviceWorkers: "block", ...opt }), name = JSON.stringify(set || {}) + (hash || "");
  await ctx.addInitScript((s) => { if (!localStorage.getItem("hoahoc.v1")) localStorage.setItem("hoahoc.v1", JSON.stringify({ settings: s })); }, set || {});
  if (before) await ctx.addInitScript(before);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => fail.push(name + ": " + e.message));
  page.on("console", (m) => { if (m.type() === "error" || /GL_INVALID|intro /.test(m.text())) fail.push(name + ": " + m.text()); });
  await page.goto(ROOT + (hash || "")); await page.waitForFunction(() => window.Chem && Chem.app && Chem.intro);
  return { ctx, page };
}
const on = (page) => page.waitForSelector(".intro.on", { timeout: 15000 }).then(() => true, () => false);
const gone = (page, ms) => page.waitForFunction(() => !document.querySelector(".intro"), null, { timeout: ms }).then(() => true, () => false);
const clean = (page) => page.evaluate(() => !document.documentElement.className.includes("intro") && !document.querySelector("[inert]") && !Chem.intro.on() && !Chem.Timeline.hold && document.querySelector("meta[name=theme-color]").content !== "#000000");
const quiet = async (page) => { await page.waitForTimeout(1500); return page.evaluate(() => !document.querySelector(".intro") && !document.documentElement.className.includes("intro")); };
const today = () => { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };

async function whole(br) {
  const { ctx, page } = await open(br, PC, {}, "#/");
  ok(await on(page), "plays on the first visit");
  const r = await page.evaluate(() => new Promise((done) => {
    const t0 = performance.now(), nums = [], says = []; let cover = true, inert = true;
    (function step() {
      const el = document.querySelector(".intro"); if (!el) return done({ ms: performance.now() - t0, nums, says, cover, inert });
      if (!el.classList.contains("leaving")) {
        const b = el.getBoundingClientRect(); if (b.width < innerWidth || b.height < innerHeight || !el.contains(document.elementFromPoint(innerWidth / 2, innerHeight / 2))) cover = false;
        if (!document.getElementById("main").inert || !document.getElementById("tabs").inert) inert = false;
      }
      const n = el.classList.contains("counting") ? parseFloat(el.querySelector("b").textContent.replace(",", ".")) : 13.8, s = el.querySelector("p").textContent;
      if (n !== nums[nums.length - 1]) nums.push(n); if (s && s !== says[says.length - 1]) says.push(s); requestAnimationFrame(step);
    })();
  }));
  ok(r.ms > 28500 && r.ms <= 30000, "length " + Math.round(r.ms) + " ms"); ok(r.cover, "covers the page"); ok(r.inert, "page behind is inert");
  ok(r.nums[0] === 13.8 && r.nums[r.nums.length - 1] === 4.54 && r.nums.every((n, i) => !i || n < r.nums[i - 1]), "year counter " + r.nums[0] + " to " + r.nums[r.nums.length - 1]);
  const order = [/vũ trụ nóng/, /Big Bang/, /nguyên tử/, /ngôi sao đầu tiên/, /carbon/, /Bụi/, /vòng xoáy khổng lồ/, /Mặt Trời/, /Trái Đất/, /hoá học/];
  ok(r.says.length === order.length && order.every((x, i) => x.test(r.says[i])), "captions " + r.says.join(" | "));
  ok(await page.evaluate(() => scrollY) === 0, "stays at the top after the whole animation");
  ok(await clean(page), "nothing left behind"); ok(await page.locator(".tl-card.on h2").textContent() === "Trái Đất hình thành", "lands on the first milestone");
  ok(await page.evaluate((d) => JSON.parse(localStorage.getItem("hoahoc.v1")).settings.introDay === d, today()), "remembers the day");
  await page.reload(); ok(await quiet(page), "second visit on the same day");
  await page.evaluate(() => Chem.store.setting("introDay", "2020-1-1")); await page.reload(); ok(await on(page), "plays again on another day");
  await ctx.close();
}

async function leave(br) {
  for (const how of ["click", "Escape", "keyboard"]) {
    const { ctx, page } = await open(br, devices["iPhone 13"], {}, "");
    ok(await on(page), how + ": plays"); const b = await page.locator(".intro-skip").boundingBox();
    ok(b.height >= 44 && b.x >= 0 && b.x + b.width <= 390 && b.y >= 0, how + ": skip button box");
    if (how === "click") await page.locator(".intro-skip").tap(); else if (how === "Escape") await page.keyboard.press("Escape"); else { await page.keyboard.press("Tab"); await page.keyboard.press("Enter"); }
    ok(await gone(page, 2500), how + ": leaves at once"); ok(await clean(page), how + ": nothing left behind");
    for (const wait of [0, 2500]) { await page.waitForTimeout(wait); const y = await page.evaluate(() => document.querySelector(".home-col").getBoundingClientRect().top - document.getElementById("hdr").getBoundingClientRect().bottom); ok(Math.abs(y - 8) < 4, how + ": lessons at the top, off by " + y); }
    ok(await page.locator(".home-col a.chap").first().isVisible(), how + ": lessons shown"); await page.mouse.wheel(0, -400).catch(() => {}); await page.evaluate(() => { window.dispatchEvent(new Event("touchstart")); window.scrollTo(0, 0); }); await page.waitForTimeout(300); ok(await page.evaluate(() => scrollY) < 5, how + ": scrolling is free afterwards");
    await page.locator(".tl-arrow").nth(1).tap(); await page.waitForTimeout(100); ok(await page.evaluate(() => document.querySelectorAll(".tl-dot")[1].classList.contains("on")), how + ": page works after");
    await ctx.close();
  }
}

async function silent(br) {
  const cases = [[PC, {}, "#/lesson/chat-1", null, "deep link"], [{ ...PC, reducedMotion: "reduce" }, {}, "#/", null, "reduced motion"], [PC, { introDay: today() }, "#/", null, "seen today"],
    [PC, {}, "#/", () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k) { return k === "webgl2" ? null : g.apply(this, arguments); }; }, "no WebGL 2"]];
  await Promise.all(cases.map(async (c) => { const { ctx, page } = await open(br, c[0], c[1], c[2], c[3]); ok(await quiet(page), c[4] + ": no intro"); ok(await clean(page), c[4] + ": page free"); await ctx.close(); }));
}

async function replay(br) {
  const { ctx, page } = await open(br, PC, { introDay: today() }, "#/lesson/chat-1");
  await page.goto(ROOT + "#/"); await page.waitForSelector(".tl-card.on");
  await page.locator("#right").click(); await page.locator(".sheet button", { hasText: "Big Bang" }).click();
  ok(await on(page), "replay from settings"); await page.waitForTimeout(500); ok(await page.locator(".sheet-back").count() === 0, "settings sheet closed");
  await page.setViewportSize({ width: 700, height: 900 }); await page.waitForTimeout(300);
  ok(await page.evaluate(() => { const c = document.querySelector(".intro canvas"); return Math.abs(c.width / c.height - 700 / 900) < .02; }), "follows the window size");
  await page.evaluate(() => document.querySelector(".intro canvas").getContext("webgl2").getExtension("WEBGL_lose_context").loseContext());
  ok(await gone(page, 2000), "ends when the graphics context is lost"); ok(await clean(page), "page free after a lost context");
  await ctx.close();
}

async function hidden(br) {
  const { ctx, page } = await open(br, PC, {}, "#/", () => { window.__hid = true; Object.defineProperty(document, "hidden", { get: () => window.__hid }); });
  await page.waitForTimeout(1500); ok(await page.evaluate(() => !document.querySelector(".intro.on")), "waits in a background tab");
  await page.evaluate(() => { window.__hid = false; }); ok(await on(page), "starts when the tab is shown"); await ctx.close();
  const b = await open(br, PC, {}, "#/", () => { Object.defineProperty(document, "hidden", { get: () => true }); });
  await b.page.waitForSelector(".intro", { state: "attached" }); await b.page.keyboard.press("Escape"); ok(await gone(b.page, 500), "Escape before the start"); ok(await clean(b.page), "page free after an early Escape"); await b.ctx.close();
}

async function picture(br) {
  const { ctx, page } = await open(br, PC, { lang: "en", introDay: today() }, "#/");
  const r = await page.evaluate(() => {
    const p = Chem.intro.play({ replay: true, paused: true }), c = p.el.querySelector("canvas"), k = document.createElement("canvas"), x = k.getContext("2d", { willReadFrequently: true }), out = []; k.width = 64; k.height = 36;
    [0, 2.12, 2.7, 4.5, 6.6, 8.7, 12, 14.6, 16.6, 19, 21.8, 23.6, 26, 28.4].forEach((t) => {
      p.at(t); x.drawImage(c, 0, 0, 64, 36); const d = x.getImageData(0, 0, 64, 36).data; let s = 0, q = 0, m = 0;
      for (let i = 0; i < d.length; i += 4) { const l = (d[i] + d[i + 1] + d[i + 2]) / 3; s += l; q += l * l; m = Math.max(m, l); }
      const n = d.length / 4; out.push([t, Math.round(s / n), Math.round(Math.sqrt(q / n - s * s / n / n)), Math.round(m), p.el.querySelector("b").textContent, p.el.querySelector("p").textContent, [...p.el.querySelectorAll(".intro-tags span")].map((e) => e.textContent).join(" ")]);
    });
    const text = p.el.textContent, err = c.getContext("webgl2").getError(); p.skip(); return { out, text, err };
  });
  ok(r.err === 0, "graphics error " + r.err); ok(r.out[0][1] < 6, "dark before the bang"); ok(r.out[1][1] > 180, "flash");
  r.out.slice(2).forEach((o) => ok(o[1] > 12 && o[1] < 170 && o[2] > 14 && o[3] > 90, "picture at " + o.slice(0, 4)));
  ok(!VI.test(r.text + r.out.map((o) => o[5]).join()) && /billion years ago/.test(r.text) && r.out[13][4] === "4.54", "English text"); ok(r.out[5][6] === "Hydrogen (H) Helium (He)" || r.out[5][6] === "Helium (He) Hydrogen (H)", "atom labels " + r.out[5][6]); ok(r.out[8][6] === "C O Fe Si N", "element labels " + r.out[8][6]); await ctx.close();
}

(async () => {
  const br = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  await whole(br); await leave(br); await silent(br); await replay(br); await hidden(br); await picture(br); await br.close();
  if (fail.length) { console.log(fail.join("\n")); console.log(fail.length + " failed"); process.exit(1); }
  console.log("Opening animation: all checks passed");
})();
