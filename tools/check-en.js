/* Kiểm tra bản dịch tiếng Anh: node tools/check-en.js
 * – mỗi bài có đủ title/lead/body/key/quiz; số ý ghi nhớ và số câu quiz khớp bản Việt
 * – câu trắc nghiệm có cùng số phương án; widget nhúng trong bài khớp tên và tham số số học
 * – không còn chữ tiếng Việt có dấu trong bản Anh */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {}, console };
ctx.window.Chem = { W: {}, EN: { lessons: {}, chapters: {}, molecules: {}, notes: {} }, w: (n, p, c) => `<figure class="wfig"><div data-w="${n}" data-p='${JSON.stringify(p || {})}'></div>${c ? '<figcaption>' + c + '</figcaption>' : ''}</figure>` };
vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/src="(js\/(?:content\/|data\/photos|widgets\/(?:fig|photo))[^"]+)"/g)].map(m => m[1]);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const C = ctx.window.Chem; C.finalizeCurriculum();
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ]/;
const probs = []; let done = 0, nq = 0;
function widgets(b) { return [...b.matchAll(/data-w="(\w+)" data-p='([^']*)'/g)].map(m => { const p = JSON.parse(m[2]); for (const k in p) if (typeof p[k] === 'string' && VI.test(p[k])) delete p[k]; return m[1] + JSON.stringify(Object.keys(p).sort().reduce((o, k) => (typeof p[k] === 'string' ? 0 : (o[k] = p[k]), o), {})); }); }
function vi(id, where, s) { if (typeof s === 'string' && VI.test(s.replace(/data-p='[^']*'/g, ''))) probs.push(id + ' ' + where + ' contains Vietnamese: ' + s.replace(/<[^>]+>/g, '').match(new RegExp('.{0,30}' + VI.source + '.{0,30}'))[0]); }
C.ORDER.forEach(id => {
  const l = C.LESSONS[id], e = C.EN.lessons[id];
  if (!e) return;
  done++;
  ['title', 'lead', 'body'].forEach(k => { if (!e[k]) probs.push(id + ' missing ' + k); else vi(id, k, e[k]); });
  if (!e.key || e.key.length !== l.key.length) probs.push(id + ' key count ' + (e.key || []).length + ' vs ' + l.key.length);
  (e.key || []).forEach((k, i) => vi(id, 'key' + i, k));
  if (!e.quiz || e.quiz.length !== l.quiz.length) probs.push(id + ' quiz count ' + (e.quiz || []).length + ' vs ' + l.quiz.length);
  (e.quiz || []).forEach((q, i) => {
    nq++;
    const v = l.quiz[i]; if (!v) return;
    if (!q.q) probs.push(id + ' q' + i + ' missing q');
    if (!q.e) probs.push(id + ' q' + i + ' missing e');
    if (v.o && (!q.o || q.o.length !== v.o.length)) probs.push(id + ' q' + i + ' options ' + (q.o || []).length + ' vs ' + v.o.length);
    if (!v.o && q.o) probs.push(id + ' q' + i + ' has options but VI has none');
    if (v.unit && !q.unit && VI.test(v.unit)) probs.push(id + ' q' + i + ' unit needs translation');
    ['q', 'e', 'unit', 'hint'].forEach(k => vi(id, 'q' + i + '.' + k, q[k]));
    (q.o || []).forEach((o, j) => vi(id, 'q' + i + '.o' + j, o));
    ['a', 'tf', 'num', 'tol', 'abs'].forEach(k => { if (k in q) probs.push(id + ' q' + i + ' must not override answer field ' + k); });
  });
  const wv = widgets(l.body).join(' '), we = widgets(e.body).join(' ');
  if (wv !== we) probs.push(id + ' widgets differ:\n   VI ' + wv + '\n   EN ' + we);
});
console.log('translated lessons', done + '/' + C.ORDER.length, 'questions', nq);
console.log(probs.length ? 'PROBLEMS (' + probs.length + '):\n' + probs.join('\n') : 'no problems');
process.exit(probs.length ? 1 : 0);
