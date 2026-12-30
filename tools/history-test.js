/* Checks the discoveries-by-year panel. Usage: PORT=8000 node tools/history-test.js */
const { chromium, devices } = require("playwright");
const ROOT = "http://localhost:" + (process.env.PORT || 8000) + "/";
const fail = [], ok = (c, m) => { if (!c) fail.push(m); };
const VI = /[ăđơưảãạằẳẵắặầẩẫấậẻẽẹềểễếệỉĩịỏõọồổỗốộờởỡớợủũụừửữứựỳỷỹỵ]/i;

const seen = (l) => { const d = new Date(); if (!localStorage.getItem("hoahoc.v1")) localStorage.setItem("hoahoc.v1", JSON.stringify({ settings: { lang: l, introDay: d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate() } })); };

async function open(br, opt, lang) {
  const ctx = await br.newContext({ serviceWorkers: "block", ...opt });
  await ctx.addInitScript(seen, lang);
  const page = await ctx.newPage();
  page.on("pageerror", (e) => fail.push(lang + ": " + e.message));
  page.on("console", (m) => { if (m.type() === "error") fail.push(lang + ": " + m.text()); });
  await page.goto(ROOT + "index.html#/");
  await page.waitForSelector(".hy-card", { state: "attached" });
  await page.evaluate(() => document.querySelector(".hy").view(true));
  await page.waitForSelector(".hy-card");
  return { ctx, page };
}
const title = (page) => page.locator(".hy-head h3").innerText();
const settle = (page, want) => page.waitForFunction((w) => document.querySelector(".hy-head h3")?.textContent.includes(w), want, { timeout: 5000 }).then(() => true, () => false);

async function data(br) {
  for (const lang of ["vi", "en"]) {
    const { ctx, page } = await open(br, { viewport: { width: 1366, height: 800 } }, lang);
    const r = await page.evaluate(async () => {
      const TL = Chem.Timeline, el = document.querySelector(".hy"), bad = [], text = [], items = await TL.history.all(), index = await TL.history.index();
      const seen = {}, count = {}, types = {}, twice = {};
      items.forEach((it) => {
        const id = it.y + " " + it.k + " " + (it.z || it.n), kind = "adinrex".includes(it.k) ? "e" : it.k, t = types[it.y] = types[it.y] || {};
        t[kind] = (t[kind] || 0) + 1;
        if (twice[id]) bad.push(id + ": twice"); twice[id] = 1;
        if (!it.z && (!it.n[0] || !it.n[1])) bad.push(id + ": name");
        if (!TL.history.kinds[it.k]) bad.push(id + ": kind");
        if (it.k === "d" || it.k === "a") it.z.forEach((z) => { seen[z] = (seen[z] || 0) + 1; });
        if (!it.s.length || it.s.some((s) => !s[0] || !/^https:\/\//.test(s[1]))) bad.push(id + ": source");
        if (!it.t[0] || !it.t[1] || it.t[0] === it.t[1]) bad.push(id + ": text");
        it.w.forEach((w) => { if (!w[0] || !w[0].length || (w[1] && !index.countries[w[1]])) bad.push(id + ": person"); });
        it.p.forEach((p) => { if (!index.cities[p[0]] && !index.countries[p[0]]) bad.push(id + ": place"); });
        const c = count[it.y] = count[it.y] || [0, 0]; if (it.k === "d" || it.k === "a") c[0] += it.z.length; else c[1]++;
      });
      for (let z = 1; z <= 118; z++) if (seen[z] !== 1) bad.push("element " + z + " counted " + seen[z] + " times");
      if (items.length !== index.items) bad.push("index says " + index.items + ", files hold " + items.length);
      if (index.years.length !== Object.keys(count).length) bad.push("a year has no entry");
      TL.list.forEach((m) => { if (m.id !== "earth" && index.scenes[m.id] == null) bad.push("milestone without a year: " + m.id); if (m.year && index.scenes[m.id] !== m.year) bad.push("milestone year differs: " + m.id); });
      for (const y of index.years) {
        if (y[1] !== count[y[0]][0] || y[2] !== count[y[0]][1]) bad.push(y[0] + ": wrong count");
        if (JSON.stringify(Object.entries(y[5]).sort()) !== JSON.stringify(Object.entries(types[y[0]]).sort())) bad.push(y[0] + ": wrong count by type");
        el.pick(y[0]); await new Promise((f) => setTimeout(f, 0)); await new Promise((f) => setTimeout(f, 0));
        const more = el.querySelector(".hy-more"); while (!more.hidden) more.click();
        const n = el.querySelectorAll(".hy-card").length; if (n !== items.filter((it) => it.y === y[0]).length) bad.push(y[0] + ": shows " + n + " cards");
        const head = el.querySelector(".hy-head p").textContent, nums = head.match(/\d+/g).map(Number);
        if (nums[0] !== n || nums.slice(1).reduce((a, b) => a + b, 0) !== n) bad.push(y[0] + ": heading says " + head);
        text.push(el.querySelector(".hy-main").innerText);
      }
      text.push(el.querySelector(".hy-top").innerText, el.querySelector(".hy-side").textContent, el.querySelector(".hy-rail").innerText);
      const chem = items.filter((it) => it.u && it.k !== "o"), linked = chem.filter((it) => it.c);
      const known = new Set((await (await fetch("js/data/compounds/index.json")).json()).items.map((c) => c[3]));
      if (chem.length < 2000 || linked.length < 500) bad.push("only " + chem.length + " entries from articles, " + linked.length + " with a compound page");
      linked.forEach((it) => { if (!known.has(it.c)) bad.push(it.n[1] + ": no compound " + it.c); });
      const ore = items.filter((it) => it.k === "o");
      const named = ore.filter((it) => it.w.length), placed = ore.filter((it) => it.p.length);
      if (ore.length < 6200 || named.length < 5250 || placed.length < 6100) bad.push(ore.length + " minerals, " + named.length + " with a person, " + placed.length + " with a country");
      ore.forEach((it) => {
        if (it.j && !/^https:\/\/(cnmnc|ejm|mineralogy|www)/.test(index.news[it.j])) bad.push(it.n + ": newsletter " + it.j);
        if (it.o && !/^10\.\d{4,}\//.test(it.o)) bad.push(it.n + ": DOI " + it.o);
        if (it.w.some((w) => /[\ufffd|;]|\bet al\b|\d/.test([].concat(w[0]).pop()))) bad.push(it.n + ": person " + JSON.stringify(it.w));
        if (/[\ufffd\uf000-\uf8ff]/.test(it.f || "")) bad.push(it.n + ": formula " + it.f);
      });
      ore.forEach((it) => { if (it.i && Math.abs(+it.i.slice(0, 4) - it.y) > 0) bad.push(it.y + " " + it.n + ": year differs from " + it.i); if (it.y > new Date().getFullYear() || it.y < 1500) bad.push(it.n + ": year " + it.y); });
      const iso = items.filter((it) => it.v), pairs = new Set(iso.map((it) => it.v.join("-")));
      if (iso.length < 3300 || pairs.size !== iso.length) bad.push(iso.length + " isotopes, " + pairs.size + " different");
      iso.forEach((it) => {
        const [z, a] = it.v;
        if (it.n[1] !== Chem.ELEMENTS[z - 1].name.replace(/^./, (c) => c.toUpperCase()) + "-" + a || !it.t[1].includes(z + " proton") || !it.t[1].includes(a - z + " neutron")) bad.push(it.n[1] + ": wrong text " + it.t[1]);
        if (it.y < 1896 || it.y > new Date().getFullYear() || !it.w.length || !it.p.length) { if (it.n[1] !== "Arsenic-80") bad.push(it.n[1] + ": year, person or place"); }
      });
      return { bad, text: text.join("\n"), proper: Object.values(index.cities).map((c) => c[1]).concat(ore.map((it) => it.e || "").filter(Boolean), ore.map((it) => it.x || "").filter(Boolean), ore.map((it) => [].concat(it.n).pop()), items.flatMap((it) => it.w.map((w) => [].concat(w[0]).pop()))) };
    });
    r.bad.forEach((b) => fail.push(lang + " " + b));
    ok(!/undefined|\bNaN\b|\[object/.test(r.text), lang + ": broken text");
    const left = r.proper.filter((p) => VI.test(p)).reduce((s, p) => s.split(p).join(""), r.text).match(new RegExp(".{0,30}" + VI.source + ".{0,20}", "i"));
    ok(lang === "vi" || !left, "en: Vietnamese text left: " + (left || [""])[0]);
    await ctx.close();
  }
}

async function controls(br) {
  const { ctx, page } = await open(br, { viewport: { width: 1440, height: 860 } }, "vi");
  const box = page.locator("#hy-q");
  ok(await title(page) === "Năm 1898", "starts at 1898");
  ok(await page.locator(".hy-card.new").count() === 5 && await page.locator(".hy-card").count() > 5, "1898 has five elements and more");
  const gap = await page.evaluate(async () => { const have = (await Chem.Timeline.history.index()).years.map((y) => y[0]); let y = 1790; while (have.includes(y)) y++; return [y, Math.max(...have.filter((h) => h < y))]; });
  await page.locator(".hy-strip .tl-arrow").nth(1).click(); ok(await settle(page, "1899"), "next year button");
  await page.locator(".hy-strip .tl-arrow").nth(0).click(); ok(await settle(page, "1898"), "previous year button");
  await page.locator(".hy-y.on").focus(); await page.keyboard.press("ArrowRight"); ok(await settle(page, "1899"), "arrow key on the ruler");
  ok(await page.evaluate(() => [...document.querySelectorAll(".tl-dot")].findIndex((d) => d.classList.contains("on"))) === 0, "ruler keys must not move the scenes");
  await box.fill("1774"); ok(await settle(page, "1774"), "typing a year jumps to it");
  ok(/Priestley/.test(await page.locator(".hy-cards").innerText()), "1774 lists Priestley");
  await box.fill("1200 TCN"); ok(await settle(page, "1200 TCN"), "typing a BC year");
  await box.fill("1950"); ok(await settle(page, "1950"), "1950");
  await box.fill("1999"); await settle(page, "1999"); await box.fill(String(gap[0])); ok(await settle(page, String(gap[0])), "empty year is explained");
  ok(await page.locator(".hy-card").count() === 0 && await page.locator(".hy-head .hy-clear").count() === 2, "empty year offers the two nearest years");
  await page.locator(".hy-head .hy-clear").first().click(); ok(await settle(page, String(gap[1])), "nearest year button");
  for (const [q, want] of [["curie", "Radium"], ["tho nhi ky", "Thổ Nhĩ Kỳ"], ["Nhật Bản", "Morita"], ["Og", "Oganesson"], ["photpho", "Phosphorus"], ["liên xô", "Dubna"], ["klaproth", "Uranium"], ["Berkeley", "Berkelium"], ["vitamin", "Vitamin C"], ["haber", "Ammonia"], ["philippines", "Erythromycin"], ["phản ứng", "Diels"], ["Bohr", "Mô hình"], ["Moissanite", "Henri Moissan"], ["1998-070", "Cleusonite"], ["Tsumeb", "Namibia"], ["Cadmium tự nhiên", "Cadmium tự nhiên"], ["Lidocaine", "Nils Löfgren"], ["Albert Hofmann", "Psilocin"], ["thuốc trầm cảm", "Moclobemide"], ["barium-114", "Chu kì bán rã: 460 ms"], ["Pb-208", "Đồng vị này bền"], ["chì-208", "Lead-208"], ["Hotchkis", "Zirconium-104"], ["GSI", "Darmstadt"], ["đồng vị Aston", "Neon-22"], ["Cinnamaldehyde", "Péligot"], ["Hammett", "Phương trình Hammett"], ["Lund", "PIXE"], ["Venice", "Plictho"], ["Mu-metal", "Willoughby"], ["Karl Fischer", "Chuẩn độ"], ["TILLING", "Luca Comai"]]) {
    await box.fill(q); await settle(page, q); await page.waitForTimeout(100);
    while (await page.locator(".hy-more").isVisible()) await page.locator(".hy-more").click();
    ok((await page.locator(".hy-cards").innerText()).includes(want), "search " + q + " finds " + want);
  }
  for (const q of ["đồng vị", "dong vi", "isotopes"]) { await box.fill(q); await settle(page, q); await page.waitForTimeout(100); ok((await page.locator(".hy-card .hy-kind").allInnerTexts()).every((k) => k === "Đồng vị") && await page.locator(".hy-card").count() > 0, "typing " + q + " lists that type"); }
  const ore = async (q) => { await box.fill(q); await settle(page, q); await page.waitForTimeout(100); return page.locator(".hy-card").first(); };
  let c = await ore("Zhengminghuaite"), text = await c.innerText();
  ok(/Mô tả bởi/.test(text) && /và 3 người khác/.test(text) && !/Zhanlin Ge/.test(text) && /Bài báo gốc/.test(text), "a long author list is folded: " + text);
  await c.locator(".hy-rest").click(); text = await c.innerText(); ok(/Zhanlin Ge/.test(text) && !/người khác/.test(text), "all authors can be shown: " + text);
  ok(/Tác giả đầu\s+Keller|Tác giả đầu\s+Paul Keller/.test(await (await ore("Queitite")).innerText()), "an entry with only a first author says so");
  ok(/Bản tin IMA số 50/.test(await (await ore("Navrotskyite")).innerText()), "newsletter source");
  ok(/Mặt Trăng/.test(await (await ore("Tranquillityite")).locator("dl").innerText()), "a Moon mineral names the Moon");
  ok(/thiên thạch/.test(await (await ore("Seifertite")).innerText()), "a meteorite mineral says so");
  await box.fill("Chiozza"); await settle(page, "Chiozza"); await page.waitForTimeout(100); ok(await page.locator(".hy-card").count() === 0, "Chiozza is not credited with the 1834 isolation");
  await box.fill("zzzz"); await page.waitForTimeout(450); ok(await page.locator(".hy-card").count() === 0 && (await page.locator(".hy-head").innerText()).includes("Chưa thấy"), "empty search says so");
  await box.fill(""); ok(await settle(page, String(gap[1])), "clearing the box returns to the year");
  const all = await page.locator(".hy-chip").count(), short = await page.locator(".hy-chip:visible").count(), extra = await page.locator(".hy-chip.on:nth-child(n + 25)").count();
  ok(short === 24 + extra && all > 100, "countries are folded: " + short + " of " + all);
  await page.locator(".hy-all").click(); ok(await page.locator(".hy-chip:visible").count() === all && await page.locator(".hy-all").count() === 0, "all countries can be shown");
  const chip = page.locator('.hy-chip[data-c="FR"]'), n = +(await chip.locator("b").innerText());
  await chip.click(); ok(await settle(page, "Pháp"), "country button");
  while (await page.locator(".hy-more").isVisible()) await page.locator(".hy-more").click();
  ok(await page.locator(".hy-card").count() === n, "country button count matches its list");
  ok(await chip.getAttribute("aria-pressed") === "true" && await page.locator('.hy-chip[aria-pressed="true"]').count() === 1, "only the chosen country is pressed");
  const first = await page.locator(".hy-jump").first().innerText();
  await page.locator(".hy-jump").first().click(); ok(await settle(page, first), "year link on a result");
  await filter(page, box);
  const m = await page.locator(".hy-map").boundingBox(); await page.mouse.click(m.x + m.width / 2, m.y + m.height / 2); await page.waitForTimeout(500);
  ok(await page.locator('.hy-chip[aria-pressed="true"]').count() === 1, "tapping a dot on the map filters by country");
  await box.fill("1967"); await settle(page, "1967");
  ok(await page.locator('.hy-chip.on[data-c="DE"]').count() === 1, "a country known only from the person or company is lit");
  await box.fill("");
  await page.waitForTimeout(400); await page.locator(".tl-dot").nth(14).click(); ok(await settle(page, "1869"), "choosing a milestone selects its year");
  await box.fill("2004"); await settle(page, "2004"); await page.locator(".hy-list .hy-scene").first().click(); await page.waitForTimeout(300);
  ok(await page.evaluate(() => [...document.querySelectorAll(".tl-dot")].findIndex((d) => d.classList.contains("on"))) === 19, "scene button opens the scene");
  await page.locator(".tl-card.on .tl-year").click(); ok(await settle(page, "2004"), "year button on a milestone");
  await box.fill("Caffeine"); await settle(page, "Caffeine"); await page.locator(".hy-list .hy-page").first().click();
  ok(await page.waitForFunction(() => /#\/compound\/58-08-2$/.test(location.href) && document.body.innerText.includes("58-08-2"), null, { timeout: 5000 }).then(() => true, () => false), "substance link opens its page: " + page.url());
  await page.evaluate(() => { location.hash = "#/"; }); await page.waitForSelector(".hy-card"); await box.fill("2004"); await settle(page, "2004");
  await page.evaluate(() => { location.hash = "#/periodic"; }); await page.waitForTimeout(300); await page.evaluate(() => { location.hash = "#/"; });
  await page.waitForSelector(".hy-card"); ok(await settle(page, "2004"), "remembers the year");
  await ctx.close();
}

async function filter(page, box) {
  await box.fill("1913"); await settle(page, "1913");
  const all = await page.locator(".hy-y:visible").count();
  for (const t of await page.locator(".hy-type").evaluateAll((n) => n.map((b) => b.dataset.t).filter(Boolean))) {
    const b = page.locator('.hy-type[data-t="' + t + '"]'), n = +(await b.locator("b").innerText());
    await b.click(); await page.waitForTimeout(120);
    const got = await page.evaluate(async (t) => {
      const index = await Chem.Timeline.history.index(), kinds = Object.keys(Chem.Timeline.history.kinds).filter((k) => (t === "e" ? "adinrex".includes(k) : k === t)).map((k) => Chem.Timeline.history.kinds[k][0]);
      return { years: [...document.querySelectorAll(".hy-y")].filter((y) => !y.hidden).length, want: index.years.filter((y) => y[5][t]).length, sum: index.years.reduce((s, y) => s + (y[5][t] || 0), 0), cards: [...document.querySelectorAll(".hy-card .hy-kind")].map((k) => k.textContent), kinds };
    }, t);
    ok(got.years === got.want && got.sum === n, "type " + t + " shows " + got.years + " of " + got.want + " years, " + got.sum + " of " + n);
    ok(got.cards.length && got.cards.every((c) => got.kinds.includes(c)), "type " + t + " lists only its own kind");
    ok(await page.locator('.hy-type[aria-pressed="true"]').count() === 1, "one type pressed");
  }
  await page.locator('.hy-type[data-t="c"]').click(); await box.fill("Đức"); await settle(page, "Đức"); await page.waitForTimeout(200);
  ok((await page.locator(".hy-card .hy-kind").allInnerTexts()).every((k) => k === "Phản ứng"), "type also filters a country");
  await box.fill("1928"); await settle(page, "1928"); await page.locator(".hy-strip .tl-arrow").nth(1).click(); await page.waitForTimeout(200);
  ok((await page.locator(".hy-card .hy-kind").allInnerTexts()).every((k) => k === "Phản ứng"), "arrows stay within the type");
  await box.fill("1669"); ok(await settle(page, "1669") && await page.locator(".hy-card").count() > 0 && await page.locator('.hy-type[data-t=""]').getAttribute("aria-pressed") === "true", "a year without that type clears the filter");
  ok(await page.locator(".hy-y:visible").count() === all, "all years are back");
  await box.fill("Pháp"); await settle(page, "Pháp");
}

async function layout(br) {
  await Promise.all([[1920, 1080], [1280, 720], [820, 1180], [390, 844], [320, 568]].map(async ([width, height]) => {
    for (const lang of ["vi", "en"]) {
      const { ctx, page } = await open(br, width < 500 ? { ...devices["iPhone 13"], viewport: { width, height } } : { viewport: { width, height } }, lang);
      for (const q of ["2018", "1898", "1787", "1937", "1913", "26000 TCN", "Pháp"]) {
        await page.evaluate((v) => document.querySelector(".hy").ask(v, true), q); await page.waitForTimeout(250);
        const r = await page.evaluate(() => {
          const el = document.querySelector(".hy"), b = el.getBoundingClientRect(), out = [];
          if (document.documentElement.scrollWidth > innerWidth) out.push("page scrolls sideways");
          if (Math.abs(b.left - (innerWidth - b.right)) > 1.5 || b.left < 8) out.push("margins " + b.left + "/" + (innerWidth - b.right));
          el.querySelectorAll(".hy-card, .hy-card *, .hy-head *, .hy-find, .hy-types").forEach((n) => { const c = n.getBoundingClientRect(); if (c.width && (c.left < b.left || c.right > b.right + .5)) out.push("sticks out: " + n.className + " " + n.textContent.slice(0, 20)); });
          document.querySelectorAll(".tl-card").forEach((n) => { if (n.querySelector(".tl-src").clientWidth < 60 || !n.querySelector(".tl-year")) out.push("milestone links: " + n.innerText.slice(0, 30)); });
          el.querySelectorAll(".hy-y").forEach((n) => { if (n.scrollWidth > n.clientWidth + 1) out.push("ruler label cut: " + n.innerText); });
          return out.slice(0, 3);
        });
        r.forEach((x) => fail.push([lang, width, q, x].join(" ")));
      }
      await ctx.close();
    }
  }));
}

async function offline(br) {
  const ctx = await br.newContext(devices["iPhone 13"]); await ctx.addInitScript(seen, "vi"); const page = await ctx.newPage();
  await page.goto(ROOT + "index.html");
  await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(1500);
  await ctx.setOffline(true); await page.goto(ROOT + "index.html#/"); await page.reload();
  await page.waitForSelector(".hy-card", { timeout: 8000, state: "attached" }).catch(() => fail.push("offline: no cards"));
  for (const y of ["1669", "2010"]) { await page.evaluate((v) => document.querySelector(".hy").ask(v, true), y); ok(await settle(page, y), "offline: year " + y); }
  await page.evaluate(() => document.querySelector(".hy").ask("Seaborg")); ok(await settle(page, "Seaborg"), "offline: search");
  await ctx.close();
}

async function broken(br) {
  const ctx = await br.newContext({ serviceWorkers: "block" }); await ctx.addInitScript(seen, "vi"); const page = await ctx.newPage();
  await page.route("**/history/index.json", (r) => r.abort());
  await page.goto(ROOT + "index.html#/"); await page.waitForSelector(".hy-head .hy-clear");
  ok(await page.locator(".tl-card.on").count() === 1, "timeline still works without the data");
  await page.unroute("**/history/index.json"); await page.locator(".hy-head .hy-clear").click();
  ok(await settle(page, "1898"), "try again button");
  ok(await page.locator(".gb").isVisible() && !await page.locator(".hy-list").isVisible(), "the globe comes back after a retry");
  await ctx.close();
}

(async () => {
  const br = await chromium.launch();
  await Promise.all([data(br), controls(br), layout(br)]);
  await offline(br); await broken(br);
  await br.close();
  console.log(fail.length ? "FAILED\n- " + [...new Set(fail)].join("\n- ") : "history-test: all passed");
  process.exit(fail.length ? 1 : 0);
})();
