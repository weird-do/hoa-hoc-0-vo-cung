/* Lưu tiến độ trên máy (localStorage) – không có máy chủ, không tài khoản. */
(function () {
  var Chem = (window.Chem = window.Chem || {});
  var KEY = "hoahoc.v1";
  var state;
  function load() {
    try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
    state.lessons = state.lessons || {};
    state.settings = state.settings || { theme: "auto" };
    return state;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { } }
  load();

  Chem.store = {
    get: function () { return state; },
    lesson: function (id) { return state.lessons[id] || null; },
    /** Ghi kết quả quiz: chỉ giữ điểm cao nhất */
    recordQuiz: function (id, correct, total) {
      var r = state.lessons[id] || { best: 0, tries: 0 };
      var score = total ? correct / total : 0;
      r.tries = (r.tries || 0) + 1;
      r.last = score;
      var improved = score > (r.best || 0);
      if (improved) r.best = score;
      r.done = r.done || score >= 0.5;
      r.at = Date.now();
      state.lessons[id] = r;
      save();
      return { improved: improved, best: r.best };
    },
    markRead: function (id) {
      var r = state.lessons[id] || { best: 0, tries: 0 };
      r.read = true; state.lessons[id] = r; state.last = id; save();
    },
    setLast: function (id) { state.last = id; save(); },
    setting: function (k, v) { if (v === undefined) return state.settings[k]; state.settings[k] = v; save(); },
    reset: function () { state = { lessons: {}, settings: state.settings }; save(); }
  };
})();
