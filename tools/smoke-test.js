/* Kiểm thử khói (smoke test) toàn bộ app trên khung hình iPhone.
 * Chạy:  python3 -m http.server 8765 &  node tools/smoke-test.js [http://localhost:8765] [thư-mục-ảnh]
 * Kiểm tra: mọi màn hình, mọi bài học (widget gắn được, không lỗi), mọi quiz (làm hết câu), mọi công cụ lab,
 * kiểm tra dữ liệu quiz hợp lệ, service worker cài được và app chạy offline. */
const { chromium, devices } = require("playwright");
const BASE = process.argv[2] || "http://localhost:8765";
const SHOTS = process.argv[3] || null;
const LANG = process.env.LANG_TEST === "en" ? "en" : "vi"; // LANG_TEST=en để kiểm thử bản tiếng Anh
// SHARD=i/n: chỉ làm các bài thứ i, i+n, i+2n…; phần chung (chương, Lab, offline) chỉ chạy ở SHARD 0. Chạy n tiến trình song song để phủ hết.
const [SH_I, SH_N] = (process.env.SHARD || "0/1").split("/").map(Number);
const VI_CHARS = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices["iPhone 13"] });
  await ctx.addInitScript((lang) => {
    try {
      const s = JSON.parse(localStorage.getItem("hoahoc.v1") || "{}");
      s.settings = s.settings || { theme: "auto" };
      s.settings.lang = lang;
      const d = new Date(); s.settings.introDay = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
      localStorage.setItem("hoahoc.v1", JSON.stringify(s));
    } catch (e) {}
  }, LANG);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
  let where = "";
  const fail = [];
  function check(cond, msg) { if (!cond) fail.push(where + ": " + msg); }

  await page.goto(BASE + "/index.html#/");
  await page.waitForSelector(".tl-card.on");
  const info = await page.evaluate(() => ({
    lessons: Chem.ORDER.slice(), chapters: Chem.CHAPTERS.map((c) => c.id),
    tools: [...document.querySelectorAll("#tabs a")].length
  }));
  console.log("Ngôn ngữ:", LANG, "· Chương:", info.chapters.length, "· Bài:", info.lessons.length);
  const viLeaks = [];

  // Kiểm tra dữ liệu quiz
  const bad = await page.evaluate(() => {
    const out = [];
    Chem.ORDER.forEach((id) => {
      const l = Chem.LESSONS[id];
      if (!l.quiz || l.quiz.length < 3) out.push(id + ": ít hơn 3 câu quiz");
      if (!Chem.LEVELS[l.level]) out.push(id + ": level lạ " + l.level);
      (l.quiz || []).forEach((q, i) => {
        const t = Chem.qType(q);
        if (!q.q) out.push(id + "#" + i + ": thiếu câu hỏi");
        if (!q.e) out.push(id + "#" + i + ": thiếu giải thích");
        if (t === "mc" && (!Array.isArray(q.o) || typeof q.a !== "number" || q.a < 0 || q.a >= q.o.length)) out.push(id + "#" + i + ": đáp án trắc nghiệm sai chỉ số");
        if (t === "mc" && new Set(q.o).size !== q.o.length) out.push(id + "#" + i + ": phương án trùng");
        if (t === "num" && typeof q.num !== "number") out.push(id + "#" + i + ": num không phải số");
      });
      const m = l.body.match(/data-w="([a-z0-9]+)"/g) || [];
      m.forEach((s) => { const n = s.slice(8, -1); if (!Chem.W[n]) out.push(id + ": widget không tồn tại " + n); });
    });
    return out;
  });
  bad.forEach((b) => fail.push("data: " + b));

  async function visit(hash, wait) {
    where = hash;
    await page.evaluate((h) => { location.hash = h; }, hash);
    await page.waitForTimeout(wait || 250);
    const werr = await page.$$eval(".werr", (els) => els.map((e) => e.textContent));
    werr.forEach((t) => fail.push(hash + ": " + t));
  }

  // Mọi chương & bài học
  if (SH_I === 0) for (const ch of info.chapters) await visit("#/chapter/" + ch, 80);
  let done = 0;
  for (const id of info.lessons.filter((_, i) => i % SH_N === SH_I)) {
    done++;
    await visit("#/lesson/" + id, 350);
    const n = await page.$$eval("[data-w]", (els) => els.length);
    const h1 = await page.$eval(".lesson h1", (e) => e.textContent).catch(() => "");
    check(h1.length > 0, "không có tiêu đề");
    if (LANG === "en") {
      const enTitle = await page.evaluate((id) => (Chem.EN.lessons[id] || {}).title || "", id);
      check(enTitle && h1.indexOf(enTitle) >= 0, "tiêu đề chưa dịch: " + h1);
      const txt = await page.$eval("#main", (e) => e.innerText).catch(() => "");
      const m = txt.split(/\n/).filter((ln) => VI_CHARS.test(ln));
      if (m.length) viLeaks.push(id + ": " + m.slice(0, 2).join(" | ").slice(0, 160));
    }
    // Làm quiz: luôn chọn phương án đầu / nhập đáp án đúng cho câu số
    await visit("#/quiz/" + id, 150);
    const total = await page.evaluate((id) => Chem.LESSONS[id].quiz.length, id);
    for (let k = 0; k < total; k++) {
      const numInput = await page.$(".numin input");
      if (numInput) {
        const ans = await page.evaluate(({ id, k, lang }) => String(Chem.LESSONS[id].quiz[k].num).replace(".", lang === "en" ? "." : ","), { id, k, lang: LANG });
        await numInput.fill(ans);
      } else {
        await page.click(".opt >> nth=0");
      }
      await page.click(".quiz-foot .btn");
      await page.waitForSelector(".explain");
      if (numInput) { const ok = await page.$(".explain:not(.bad)"); check(!!ok, "câu số " + (k + 1) + " không chấp nhận đáp án chuẩn"); }
      await page.click(".quiz-foot .btn");
    }
    const res = await page.$(".res-title");
    check(!!res, "không hiện kết quả quiz");
  }
  console.log("Phần " + SH_I + "/" + SH_N + " · đã làm " + done + " bài kèm quiz");
  if (SH_I === 0) {
  // Tab chính & công cụ
  await visit("#/table", 400);
  await page.click(".pt .el >> nth=25");
  await page.waitForSelector(".sheet .el-big");
  await page.waitForTimeout(300);
  if (SHOTS) await page.screenshot({ path: SHOTS + "/sheet-fe.png" });
  await visit("#/element/26", 400);
  await visit("#/element/79", 300);
  for (const sub of ["lib", "vsepr", "orb"]) await visit("#/molecules/" + sub, 600);
  await visit("#/lab", 200);
  const tools = await page.$$eval(".tool", (els) => els.map((e) => e.getAttribute("href")));
  for (const t of tools) await visit(t, 500);

  // Kiểm tra tính toán cân bằng phương trình
  where = "balance";
  const bal = await page.evaluate(() => {
    const cases = { "Fe + O2 -> Fe3O4": "3,2,1", "KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O": "2,16,2,2,5,8", "Cu + HNO3 -> Cu(NO3)2 + NO + H2O": "3,8,3,2,4", "C3H8 + O2 -> CO2 + H2O": "1,5,3,4", "MnO4^- + Fe^2+ + H^+ -> Mn^2+ + Fe^3+ + H2O": "1,5,8,1,5,4", "CuSO4.5H2O -> CuSO4 + H2O": "1,1,5" };
    const out = [];
    for (const k in cases) { try { const r = Chem.balance(k); const got = r.left.concat(r.right).map((x) => x.c).join(","); if (got !== cases[k]) out.push(k + " → " + got); } catch (e) { out.push(k + " lỗi " + e.message); } }
    return out;
  });
  bal.forEach((b) => fail.push("balance: " + b));

  // Offline: chờ service worker, rồi tắt mạng và tải lại
  where = "offline";
  await page.goto(BASE + "/index.html#/");
  const swOk = await page.evaluate(async () => { if (!navigator.serviceWorker) return false; const r = await navigator.serviceWorker.ready; return !!r.active; });
  check(swOk, "service worker không kích hoạt");
  await page.waitForTimeout(800);
  await ctx.setOffline(true);
  await page.reload();
  await page.waitForSelector(".tl-card.on", { timeout: 5000 }).catch(() => fail.push("offline: không tải được khi mất mạng"));
  await visit("#/lesson/" + info.lessons[0], 300);
  await ctx.setOffline(false);

  if (SHOTS) {
    for (const [name, hash] of [["home", "#/"], ["lesson", "#/lesson/nguyentu-1"], ["table", "#/table"], ["mol", "#/molecules/lib"], ["vsepr", "#/molecules/vsepr"], ["lab", "#/lab"], ["equilibrium", "#/lab/equilibrium"], ["quiz", "#/quiz/chat-1"]]) {
      await visit(hash, 900);
      await page.screenshot({ path: SHOTS + "/" + name + ".png" });
    }
  }

  }
  await browser.close();
  if (LANG === "en") {
    console.log("Bài còn chữ tiếng Việt trong bản EN:", viLeaks.length);
    viLeaks.slice(0, 40).forEach((e) => console.log("  ", e));
  }
  const uniqErr = [...new Set(errors)];
  console.log("Lỗi JS:", uniqErr.length);
  uniqErr.slice(0, 30).forEach((e) => console.log("  ", e));
  console.log("Kiểm tra thất bại:", fail.length);
  fail.slice(0, 60).forEach((e) => console.log("  ", e));
  process.exit(uniqErr.length || fail.length ? 1 : 0);
})();
