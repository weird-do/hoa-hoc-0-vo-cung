/* Checks the globe of discoveries. Usage: PORT=8000 node tools/globe-test.js */
const { chromium, devices } = require("playwright");
const ROOT = "http://localhost:" + (process.env.PORT || 8000) + "/";
const fail = [], ok = (c, m) => { if (!c) fail.push(m); };
const VI = /[ăđơưảãạằẳẵắặầẩẫấậẻẽẹềểễếệỉĩịỏõọồổỗốộờởỡớợủũụừửữứựỳỷỹỵ]/i;

const seen = (l) => { const d = new Date(); if (!localStorage.getItem("hoahoc.v1")) localStorage.setItem("hoahoc.v1", JSON.stringify({ settings: { lang: l, introDay: d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate() } })); };

async function open(br, opt, lang, workers) {
  const ctx = await br.newContext({ serviceWorkers: workers ? "allow" : "block", ...opt });
  await ctx.addInitScript(seen, lang);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => fail.push(lang + ": " + e.message));
  page.on("console", (m) => { if (m.type() === "error" && !workers) fail.push(lang + ": " + m.text()); });
  await page.goto(ROOT + "index.html#/");
  await ready(page);
  return { ctx, page };
}
async function ready(page) {
  await page.waitForFunction(() => document.querySelector(".hy")?.atlas.state().year != null);
  await page.evaluate(() => document.querySelector(".gb").scrollIntoView({ block: "center" }));
  await page.waitForFunction(() => document.querySelector(".gb").globe, null, { timeout: 15000 });
  await rest(page);
}
const rest = async (page) => { await page.waitForTimeout(450); await page.waitForFunction(() => !document.querySelector(".gb").globe.busy(), null, { timeout: 9000 }).catch(() => fail.push("the globe never stops")); };
const state = (page) => page.evaluate(() => { const s = document.querySelector(".hy").atlas.state(), g = document.querySelector(".gb").globe; return { year: s.year, spot: s.spot && s.spot.key, label: s.spot && s.spot.label, n: s.spot && s.spot.n, lost: s.lost.length, spots: s.spots.map((p) => [p.key, p.n]), cam: { ...g.cam }, title: document.querySelector(".gb-text h4").textContent }; });
const pick = async (page, y) => { await page.evaluate((v) => document.querySelector(".hy").pick(v), y); await page.waitForFunction((v) => document.querySelector(".hy").atlas.state().year === v, y); await rest(page); };

async function years(br, lang) {
  const { ctx, page } = await open(br, { viewport: { width: 1366, height: 800 }, reducedMotion: "reduce" }, lang);
  const r = await page.evaluate(async () => {
    const el = document.querySelector(".hy"), at = el.atlas, items = await Chem.Timeline.history.all(), index = await Chem.Timeline.history.index(), bad = [], text = [], tick = () => new Promise((f) => setTimeout(f, 0));
    let numbered = 0, shown = 0;
    for (const [y] of index.years) {
      el.pick(y); await tick(); await tick();
      const s = at.state(), mine = items.filter((it) => it.y === y), held = new Set(), title = document.querySelector(".gb-text h4").textContent;
      if (s.year !== y) { bad.push(y + ": not shown"); continue; }
      s.spots.forEach((p) => p.list.forEach((e) => held.add(e[0]))); s.lost.forEach((e) => held.add(e[0]));
      if (held.size !== mine.length) bad.push(y + ": " + held.size + " of " + mine.length + " entries on the globe");
      const n = s.spots.filter((p) => p.n), first = (it, i) => Math.min(...(it.h || []).filter((h) => h.length < 3 || h.indexOf(i, 2) >= 0).map((h) => h[0]), 9999);
      if (n.length) numbered++;
      if (n.length === 1 || (n.length && n[0].n !== 1)) bad.push(y + ": numbering");
      n.forEach((p, i) => {
        const day = Math.min(...p.list.filter((e) => e[1]).map((e) => first(e[0], e[2])));
        if (day === 9999 || day !== p.day) bad.push(y + ": " + p.key + " is numbered without a date");
        if (i && (p.n < n[i - 1].n || p.n > n[i - 1].n + 1 || p.day < n[i - 1].day)) bad.push(y + ": order of " + p.key);
      });
      s.spots.forEach((p) => { if (!(Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180)) bad.push(y + ": position of " + p.key); if (!p.label) bad.push(y + ": label of " + p.key); });
      if (document.querySelectorAll(".gb-chip").length !== s.spots.length + (s.lost.length ? 1 : 0)) bad.push(y + ": chips");
      if (!title || !document.querySelector(".gb-head h3").textContent || !document.querySelector(".gb-day").textContent || !document.querySelector(".gb-pic").firstElementChild || !document.querySelector(".gb-text .hy-links a[href^=http]")) bad.push(y + ": panel is incomplete");
      for (const p of s.spots.slice(0, 14).concat(s.lost.length ? ["lost"] : [])) { at.choose(p, 0); shown++; text.push(document.querySelector(".gb-panel").innerText); }
      text.push(document.querySelector(".gb-card").innerText);
    }
    text.push(document.querySelector(".gb-drop").textContent);
    return { bad, numbered, shown, text: text.join("\n"), proper: Object.values(index.cities).map((c) => c[1]).concat(items.map((it) => [].concat(it.n || "").pop()), items.flatMap((it) => it.w.map((w) => [].concat(w[0]).pop())), items.flatMap((it) => it.s.map((s) => [].concat(s[0]).pop())), items.map((it) => it.e || ""), items.map((it) => it.x || "")).filter(Boolean) };
  });
  r.bad.slice(0, 20).forEach((b) => fail.push(lang + " " + b));
  ok(r.numbered >= 15, lang + ": only " + r.numbered + " years have numbered places");
  ok(!/undefined|\bNaN\b|\[object/.test(r.text), lang + ": broken text " + (r.text.match(/.{0,40}(undefined|\bNaN\b|\[object).{0,20}/) || [""])[0]);
  const names = [...new Set(r.proper.filter((p) => VI.test(p)))].sort((a, b) => b.length - a.length), left = lang === "en" && names.reduce((s, p) => s.split(p).join(""), r.text).match(new RegExp(".{0,30}" + VI.source + ".{0,20}", "i"));
  ok(!left, "en: Vietnamese text left: " + (left || [""])[0]);
  await ctx.close();
}

async function pictures(br) {
  const { ctx, page } = await open(br, { viewport: { width: 1366, height: 800 } }, "vi");
  const r = await page.evaluate(async () => {
    const d = await (await fetch("js/data/globe-pics.json")).json(), items = await Chem.Timeline.history.all(), bad = [], names = new Set(items.flatMap((it) => it.w.map((w) => [].concat(w[0]).pop())));
    const sw = await (await fetch("sw.js")).text(), list = JSON.parse(/var GLOBE = (\[.*?\]);/.exec(sw)[1]), all = Object.entries(d.el).concat(Object.entries(d.who));
    const files = new Set(all.map((e) => e[1][0])); if (list.length !== files.size) bad.push("sw.js lists " + list.length + " of " + files.size);
    await Promise.all(all.map(async ([k, p]) => {
      const im = new Image(); im.src = "img/g/" + p[0]; await im.decode().catch(() => bad.push(k + ": picture missing"));
      if (im.naturalWidth !== p[1] || im.naturalHeight !== p[2]) bad.push(k + ": size");
      if (!list.includes(p[0].replace(".webp", ""))) bad.push(k + ": not kept for offline use");
      if (!p[3] || !/^(public domain|no restrictions|cc0|cc by(-sa)? \d)/i.test(p[5]) || (/^cc by/i.test(p[5]) && (!p[4] || !p[6]))) bad.push(k + ": credit " + JSON.stringify(p));
    }));
    Object.keys(d.who).forEach((n) => { if (!names.has(n)) bad.push(n + ": not in the data"); });
    return { bad, el: Object.keys(d.el).length, who: Object.keys(d.who).length };
  });
  r.bad.slice(0, 20).forEach((b) => fail.push(b));
  ok(r.el >= 20, "only " + r.el + " elements and " + r.who + " people have a picture");
  await pick(page, 1898); await page.locator(".gb-more button", { hasText: "Neon" }).click();
  ok(await page.locator(".gb-pic img").evaluate((i) => i.src.includes("element-10") && i.complete && i.naturalWidth > 200), "neon shows its photo");
  ok(await page.locator(".gb-pic img").evaluate((i) => { const b = i.parentElement; return i.clientHeight <= b.clientHeight && i.clientWidth <= b.clientWidth && getComputedStyle(i).objectFit === "contain"; }), "neon: the glowing letters are shown whole");
  ok(!r.who || await page.locator(".gb-faces img").count() >= 1, "the finders have a portrait");
  ok(/commons\.wikimedia\.org/.test(await page.locator(".gb-text .hy-links").innerHTML()), "photo credit is linked");
  await ctx.close();
}

async function controls(br) {
  const { ctx, page } = await open(br, { viewport: { width: 1440, height: 860 } }, "vi");
  let s = await state(page);
  ok(s.year === 1898 && s.spot === "GB:London" && s.n === 1, "opens at 1898 in London: " + JSON.stringify(s.spot));
  ok(Math.abs(s.cam.lon) < 1.5 && s.cam.z === 1, "starts with the whole Earth, London in front: " + JSON.stringify(s.cam));
  ok(s.spots[1][0] === "FR:Paris" && s.spots[1][1] === 2, "Paris is number 2 in 1898");
  await page.locator(".gb-now .tl-arrow").nth(1).click(); await rest(page); ok((await state(page)).year === 1899, "next milestone");
  await page.locator(".gb-now .tl-arrow").nth(0).click(); await rest(page); s = await state(page);
  ok(s.year === 1898 && Math.abs(s.cam.lat - 51.5) < 1 && Math.abs(s.cam.lon) < 1.5 && s.cam.z > 3, "previous milestone, zoomed on London: " + JSON.stringify(s.cam));
  await page.locator(".gb-chip", { hasText: "Paris" }).click(); await page.waitForTimeout(120); ok(await page.evaluate(() => document.querySelector(".gb").globe.busy()), "the globe turns, it does not jump"); await rest(page);
  s = await state(page); ok(s.spot === "FR:Paris" && Math.abs(s.cam.lat - 48.9) < 1 && /2/.test(await page.locator(".gb-no").innerText()), "chip goes to Paris");
  ok(/Marie Curie/.test(await page.locator(".gb-panel").innerText()), "Paris 1898 names Marie Curie");
  await page.locator(".gb-hop button").nth(0).click(); await rest(page); ok((await state(page)).spot === "GB:London", "previous place");
  await page.locator(".gb-more button", { hasText: "Xenon" }).click(); ok((await state(page)).title.startsWith("Xenon") && await page.locator('.gb-more button[aria-pressed="true"]').innerText() === "Xenon", "another entry at the same place");
  const mark = await page.evaluate(() => { const g = document.querySelector(".gb").globe, m = g.marks().find((x) => x.s.key === "FR:Paris"), r = g.view.getBoundingClientRect(); return [r.left + m.x, r.top + m.y]; });
  await page.mouse.click(...mark); await rest(page); ok((await state(page)).spot === "FR:Paris", "tapping a dot chooses it");
  const a = (await state(page)).cam; await page.mouse.move(640, 500); await page.mouse.down(); await page.mouse.move(760, 470, { steps: 6 }); await page.waitForTimeout(120); await page.mouse.up(); await rest(page);
  let b = (await state(page)).cam; ok(b.lon < a.lon - 2 && b.lat < a.lat - .5, "dragging turns the globe: " + JSON.stringify([a, b]));
  ok((await state(page)).spot === "FR:Paris", "dragging keeps the chosen place");
  await page.locator(".gb-tools button").nth(2).click(); await rest(page); ok(Math.abs((await state(page)).cam.z - 1) < .01, "whole Earth button");
  await page.locator(".gb-tools button").nth(0).click(); await rest(page); b = (await state(page)).cam; ok(b.z > 1.5, "zoom in button");
  await page.locator(".gb-tools button").nth(1).click(); await rest(page); ok((await state(page)).cam.z < b.z, "zoom out button");
  const z = (await state(page)).cam.z; await page.mouse.move(640, 400); await page.mouse.wheel(0, 40); await page.waitForTimeout(250); ok((await state(page)).cam.z === z && await page.locator(".gb-toast.on").count() === 1, "a plain wheel scrolls the page and shows a hint");
  await page.evaluate(() => document.querySelector(".gb-view").dispatchEvent(new WheelEvent("wheel", { deltaY: -60, ctrlKey: true, cancelable: true, bubbles: true }))); ok((await state(page)).cam.z > z, "Ctrl and wheel zoom");
  await page.locator(".gb-view").focus(); const k = (await state(page)).cam.lon; await page.keyboard.press("ArrowRight"); await rest(page); ok((await state(page)).cam.lon !== k, "arrow keys turn the globe");

  ok(await page.locator(".gb-list:not(.hits) .gb-row").count() === 350, "every milestone is in the list");
  ok(await page.evaluate(() => { const r = document.querySelector(".gb-row.on").getBoundingClientRect(), b = document.querySelector(".gb-list").getBoundingClientRect(); return r.top >= b.top && r.bottom <= b.bottom; }), "the chosen milestone is in view in the list");
  await page.locator('.gb-row[data-y="1896"]').first().click(); await rest(page); ok((await state(page)).year === 1896 && /Phóng xạ/.test((await state(page)).title), "a milestone opens its best-known entry: " + (await state(page)).title);
  await page.locator(".gb-row.on").focus(); await page.keyboard.press("ArrowDown"); await page.keyboard.press("Enter"); await rest(page); ok((await state(page)).year === 1897, "the list works from the keyboard");
  await page.locator(".gb-tabs button").nth(1).click(); ok(await page.locator(".gb-list:not(.hits) .gb-row:visible").count() === +(await page.locator(".gb-tabs b").nth(1).innerText()), "only years with new elements"); await page.locator(".gb-tabs button").nth(0).click();
  const box = page.locator("#gb-q"), hit = async (q) => { await box.fill(q); await page.waitForFunction((v) => document.querySelector(".gb-list.hits h3")?.textContent.includes(v), q, { timeout: 6000 }); };
  await box.fill("1774"); await page.waitForFunction(() => document.querySelector(".hy").atlas.state().year === 1774); ok(true, "typing a year");
  await hit("gallium"); await page.locator(".hits .gb-row", { hasText: "Gallium (gali)" }).first().click(); await rest(page); s = await state(page);
  ok(s.year === 1875 && s.spot === "FR:Cognac" && s.title.startsWith("Gallium"), "a search result opens its year, place and entry: " + JSON.stringify([s.year, s.spot, s.title]));
  ok(await box.inputValue() === "" && await page.locator(".hits").isHidden(), "the search box is cleared");
  await hit("Tranquillityite"); await page.locator(".hits .gb-row").first().click(); await rest(page); s = await state(page); ok(s.spot === null && /Mặt Trăng/.test(await page.locator(".gb-head").innerText()), "a Moon mineral is not put on the Earth");
  await hit("zzzz"); ok(await page.locator(".hits .gb-row").count() === 0 && /Chưa thấy/.test(await page.locator(".hits").innerText()), "no result is explained");
  await box.fill(""); await page.waitForTimeout(400); ok(await page.locator(".gb-list:not(.hits)").isVisible(), "the milestones come back");
  await pick(page, 1967); const soft = await page.evaluate(() => { const at = document.querySelector(".hy").atlas, s = at.state(), p = s.spots.find((x) => x.list.some((e) => !e[1])); if (!p) return null; at.choose(p, p.list.findIndex((e) => !e[1])); return [p.n, document.querySelector(".gb-head").innerText]; });
  ok(soft && !soft[0] && /Chưa rõ nơi/.test(soft[1]), "a place known only from the finder says so: " + soft);
  await pick(page, 1894); ok(/chưa rõ ngày|13 tháng 8|tháng/.test(await page.locator(".gb-day").innerText()), "the panel gives the day or says it is not known");
  await pick(page, 2004); await page.evaluate(() => { const at = document.querySelector(".hy").atlas, s = at.state(), p = s.spots.find((x) => x.list.some((e) => e[0].m)); at.choose(p, p.list.findIndex((e) => e[0].m)); });
  ok(await page.locator(".gb-pic.scene svg").count() > 0, "an entry with a painted scene shows it"); await page.locator(".gb-panel .hy-scene").click(); await page.waitForTimeout(500);
  ok(await page.evaluate(() => [...document.querySelectorAll(".tl-dot")].findIndex((d) => d.classList.contains("on"))) === 19, "scene button opens the scene");
  await page.locator(".tl-dot").nth(14).click(); await page.waitForTimeout(400); ok((await state(page)).year === 1869, "a milestone of the painted timeline moves the globe");
  await page.locator(".gb-flip").click(); ok(await page.locator(".hy-card").first().isVisible() && !await page.locator(".gb").isVisible() && await page.locator(".hy-head h3").innerText() === "Năm 1869", "the list view shows the same year");
  await page.locator(".hy-strip .tl-arrow").nth(1).click(); await page.waitForTimeout(300); const y = +(await page.locator(".hy-head h3").innerText()).match(/\d+/)[0];
  await page.locator(".hy-flip").click(); await rest(page); ok(await page.locator(".gb").isVisible() && (await state(page)).year === y, "back on the globe with the year chosen in the list");
  await pick(page, 1898); await page.locator(".gb-panel .hy-page").first().click(); await page.waitForTimeout(400); ok(/#\/element\/36$/.test(page.url()), "element link: " + page.url());
  await page.evaluate(() => { location.hash = "#/"; }); await ready(page); ok((await state(page)).year === 1898, "remembers the year");
  await ctx.close();
}

async function layout(br) {
  await Promise.all([[1920, 1080], [1600, 900], [1366, 640], [1100, 700], [820, 1180], [844, 390], [390, 844], [320, 568]].map(async ([width, height]) => {
    for (const lang of ["vi", "en"]) {
      const small = Math.min(width, height) < 500, { ctx, page } = await open(br, { ...(small ? devices["iPhone 13"] : {}), viewport: { width, height }, reducedMotion: "reduce" }, lang);
      for (const y of [1898, -9000, 2010, 1803, 1787]) {
        await pick(page, y);
        const r = await page.evaluate(() => {
          const out = [], gb = document.querySelector(".gb"), b = gb.getBoundingClientRect(), g = gb.globe, box = (q) => { const e = document.querySelector(q); return e.getBoundingClientRect(); }, hits = (p, q) => p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1;
          if (document.documentElement.scrollWidth > innerWidth) out.push("page scrolls sideways");
          const side = [b.left, innerWidth - b.right]; if (Math.abs(side[0] - side[1]) > 1.5 || side[0] < 8) out.push("margins " + side);
          const left = box(gb.classList.contains("wide") ? ".gb-left" : ".gb-card"), panel = box(".gb-panel"), dock = box(".gb-dock"), tools = box(".gb-tools"), view = box(".gb-view");
          [["card", left, "panel", panel], ["card", left, "tools", tools], ["panel", panel, "tools", tools], ["dock", dock, "tools", tools], ["dock", dock, "card", left], ["dock", dock, "panel", panel]].forEach((p) => { if (hits(p[1], p[3])) out.push(p[0] + " covers " + p[2]); });
          const s = document.querySelector(".hy").atlas.state(), m = g.marks().find((x) => x.s === s.spot);
          if (s.spot && !m) out.push("chosen place is not visible");
          if (m) { const x = view.left + m.x, yy = view.top + m.y, p = { left: x - 12, right: x + 12, top: yy - 12, bottom: yy + 12 }; [["card", left], ["panel", panel], ["dock", dock], ["tools", tools]].forEach((q) => { if (hits(p, q[1])) out.push("the dot is under the " + q[0]); }); if (x < view.left + 12 || x > view.right - 12 || yy < view.top + 12 || yy > view.bottom - 12) out.push("the dot is outside"); }
          gb.querySelectorAll(".gb-card *, .gb-panel *, .gb-drop *").forEach((n) => { const c = n.getBoundingClientRect(); if (c.width && n.offsetParent && !n.closest("svg, .tl-scene") && (c.left < b.left - .5 || c.right > b.right + .5)) out.push("sticks out: " + n.className); });
          [".gb-card", ".gb-now", ".gb-tabs"].forEach((q) => { const e = document.querySelector(q); if (e.scrollWidth > e.clientWidth + 1) out.push(q + " is too narrow"); });
          gb.querySelectorAll("button, input").forEach((n) => { const c = n.getBoundingClientRect(); if (c.width && (c.height < 39 || c.width < 39)) out.push("small button: " + (n.textContent || n.className) + " " + c.width + "×" + c.height); });
          return [...new Set(out)].slice(0, 4);
        });
        r.forEach((x) => fail.push([lang, width + "×" + height, y, x].join(" ")));
      }
      if (await page.locator(".gb:not(.wide)").count()) {
        await page.locator(".gb-big").click(); await page.waitForTimeout(150);
        const r = await page.evaluate(() => { const d = document.querySelector(".gb-drop").getBoundingClientRect(), s = document.querySelector(".gb-stage").getBoundingClientRect(), l = document.querySelector(".gb-list").getBoundingClientRect(), on = document.querySelector(".gb-row.on").getBoundingClientRect(); return { in: d.bottom <= s.bottom + 1 && d.right <= s.right, rows: l.height / 44, on: on.top >= l.top - 1 && on.bottom <= l.bottom + 1 }; });
        ok(r.in && r.rows > 1.4 && r.on, [lang, width + "×" + height, "milestone menu", JSON.stringify(r)].join(" "));
        await page.locator(".gb-row.on ~ .gb-row").first().click(); await page.waitForTimeout(200);
        ok(!await page.locator(".gb-drop").isVisible() && (await state(page)).year > 1787, [lang, width, "choosing closes the menu"].join(" "));
      }
      await ctx.close();
    }
  }));
}

async function motion(br) {
  const { ctx, page } = await open(br, { viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" }, "vi");
  const frames = (ms) => page.evaluate((t) => new Promise((f) => { let n = 0; const real = CanvasRenderingContext2D.prototype.clearRect; CanvasRenderingContext2D.prototype.clearRect = function () { if (this.canvas.className.includes("gb-view")) n++; return real.apply(this, arguments); }; setTimeout(() => { CanvasRenderingContext2D.prototype.clearRect = real; f(n); }, t); }), ms);
  await page.waitForTimeout(400); ok(await frames(700) <= 1, "with reduced motion the globe stands still");
  await page.evaluate(() => document.querySelector(".hy").pick(1868)); await page.waitForTimeout(200); ok(!await page.evaluate(() => document.querySelector(".gb").globe.busy()), "with reduced motion it goes to the place at once");
  await ctx.close();
  const b = await open(br, { viewport: { width: 1280, height: 800 } }, "vi");
  await b.page.evaluate(() => scrollTo(0, document.body.scrollHeight)); await b.page.waitForTimeout(600);
  const off = await b.page.evaluate(() => new Promise((f) => { let n = 0; const real = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function () { n++; return real.apply(this, arguments); }; setTimeout(() => f(n), 700); }));
  ok(off === 0, "nothing is drawn while the globe is off screen: " + off);
  await b.ctx.close();
}

async function offline(br) {
  const { ctx, page } = await open(br, devices["iPhone 13"], "vi", true);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(async () => { const c = await caches.open("hoahoc-photo-v1"); return (await c.keys()).filter((r) => r.url.includes("/img/g/")).length >= JSON.parse(/var GLOBE = (\[.*?\]);/.exec(await (await fetch("sw.js")).text())[1]).length; }, null, { timeout: 20000 }).catch(() => fail.push("offline: pictures are not all kept"));
  await ctx.setOffline(true); await page.reload(); await ready(page);
  for (const y of [1669, 2010, 1898]) { await pick(page, y); ok((await state(page)).year === y, "offline: year " + y); }
  await page.locator(".gb-more button", { hasText: "Neon" }).click(); await page.waitForTimeout(300);
  ok(await page.locator(".gb-pic img").evaluate((i) => i.complete && i.naturalWidth > 100).catch(() => false), "offline: photo");
  await ctx.close();
}

async function broken(br) {
  const ctx = await br.newContext({ serviceWorkers: "block" }); await ctx.addInitScript(seen, "vi"); const page = await ctx.newPage();
  await page.route("**/globe.json", (r) => r.abort()); await page.goto(ROOT + "index.html#/");
  await page.waitForFunction(() => document.querySelector(".hy")?.atlas.state().year != null); await page.evaluate(() => document.querySelector(".hy").scrollIntoView());
  ok(await page.locator(".hy-card").first().waitFor({ timeout: 5000 }).then(() => true, () => false), "without the map data the list is shown");
  await ctx.close();
}

(async () => {
  const br = await chromium.launch(), only = process.argv[2], jobs = { years: () => Promise.all(["vi", "en"].map((l) => years(br, l))), pictures: () => pictures(br), controls: () => controls(br), layout: () => layout(br), motion: () => motion(br), offline: () => offline(br), broken: () => broken(br) };
  if (only) await jobs[only]();
  else { await Promise.all([jobs.years(), jobs.pictures()]); await jobs.controls(); await jobs.layout(); await jobs.motion(); await jobs.offline(); await jobs.broken(); }
  await br.close();
  console.log(fail.length ? "FAILED\n- " + [...new Set(fail)].join("\n- ") : "globe-test: all passed");
  process.exit(fail.length ? 1 : 0);
})();
