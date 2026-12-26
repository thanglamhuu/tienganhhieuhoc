// Kiểm tra một thư mục bài học DB2 trước khi upload.
// Cách chạy: node validate.cjs <thư mục bài>   (thư mục có manifest.json)
// - Đọc từng file bài tập theo đúng logic parse của thẻ import trong app.
// - Rút ra đáp án theo thứ tự câu và so với manifest.answerKey (chép từ trang đáp án PDF).
// - Kiểm tra CSV từ vựng có cột english, vietnamese.
const fs = require("fs"), path = require("path");
const Papa = require(path.join(__dirname, "..", "..", "..", "node_modules", "papaparse"));
let errors = 0, warns = 0;
const err = (m) => { errors++; console.log("  LỖI  " + m); };
const warn = (m) => { warns++; console.log("  CẢNH BÁO  " + m); };
const norm = (s) => String(s ?? "").toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?;:"“”()]/g, "").replace(/√|✔/g, "✓").replace(/\s+/g, " ").trim();
const TICK = ["✓", "tick", "correct"];

function answersOf(type, o, file) {
  const out = []; // mỗi phần tử: {label, main, accepted[]}
  const push = (label, main, accepted) => out.push({ label, main: String(main ?? ""), accepted: (accepted || [main]).map(String) });
  switch (type) {
    case "imported": {
      const txt = fs.readFileSync(file, "utf8");
      const r = Papa.parse(txt, { header: true, skipEmptyLines: true });
      if (r.errors.length) err("CSV lỗi: " + JSON.stringify(r.errors.slice(0, 2)));
      const cols = r.meta.fields || [];
      ["question", "correct", "choiceA", "choiceB", "explanation"].forEach((c) => { if (!cols.includes(c)) err("CSV thiếu cột " + c); });
      if (txt.charCodeAt(0) === 0xfeff) err("CSV có BOM, cần UTF-8 không BOM");
      r.data.forEach((row, i) => {
        const ch = ["choiceA", "choiceB", "choiceC", "choiceD"].map((k) => row[k]?.trim()).filter(Boolean);
        const c = (row.correct || "").trim();
        const idx = ch.indexOf(c);
        if (idx < 0) err(`CSV dòng ${i + 1}: 'correct' không trùng nguyên văn lựa chọn nào`);
        if (new Set(ch).size !== ch.length) err(`CSV dòng ${i + 1}: lựa chọn bị trùng`);
        if (!row.explanation?.trim()) warn(`CSV dòng ${i + 1}: thiếu explanation`);
        push(String(i + 1), "ABCD"[idx] ?? "?", ["ABCD"[idx] ?? "?", c]);
      });
      break;
    }
    case "inline_choice":
      if (!o.title || !Array.isArray(o.questions)) err("thiếu title/questions");
      o.questions.forEach((q, i) => {
        const groups = (q.segments || []).filter((s) => s.type === "choice");
        if (!groups.length) err(`câu ${i + 1}: không có choice`);
        const parts = groups.map((g) => { const c = g.options.filter((x) => x.isCorrect).map((x) => x.text); if (!c.length) err(`câu ${i + 1}: nhóm ${g.choiceGroupId} không có đáp án đúng`); return c.join("/"); });
        if (!q.explanation) warn(`câu ${i + 1}: thiếu explanation`);
        push(String(i + 1), parts.join(" + "), [parts.join(" + "), ...parts.flatMap((p) => p.split("/"))]);
      });
      break;
    case "grammar_tense_choice":
      if (!Array.isArray(o.paragraphSegments)) err("thiếu paragraphSegments");
      o.paragraphSegments.filter((s) => s.type === "choice").forEach((g, i) => {
        const c = g.options.filter((x) => x.isCorrect).map((x) => x.text);
        if (!c.length) err(`chỗ chọn ${i + 1}: không có đáp án đúng`);
        push(String(i + 1), c.join("/"), c);
      });
      break;
    case "verb_form_gap_fill":
    case "rewrite_correction":
    case "phrasal_verb_transformation":
      if (!o.title && type !== "phrasal_verb_transformation") err("thiếu title");
      o.questions.forEach((q, i) => {
        const acc = [q.answer, ...(q.acceptedAnswers || [])].filter(Boolean).map(String);
        if (!acc.length) err(`câu ${i + 1}: không có acceptedAnswers`);
        if (type !== "phrasal_verb_transformation" && acc.some((a) => a.includes(","))) err(`câu ${i + 1}: đáp án có dấu phẩy — thẻ này tách đáp án theo dấu phẩy, sẽ chấm sai`);
        if (!q.explanation) warn(`câu ${i + 1}: thiếu explanation`);
        const isTick = acc.some((a) => TICK.includes(norm(a)));
        push(String(q.number ?? i + 1), isTick ? "✓" : acc[0], isTick ? ["✓", ...acc] : acc);
      });
      break;
    case "key_word_transformation":
      o.questions.forEach((q, i) => {
        if (!q.answer) err(`câu ${q.number ?? i + 1}: thiếu answer`);
        if (String(q.answer || "").includes(",")) err(`câu ${q.number ?? i + 1}: answer có dấu phẩy — app chép answer vào acceptedAnswers rồi tách theo dấu phẩy (mẩu câu bị chấm đúng); bỏ dấu phẩy trong answer`);
        (q.acceptedAnswers || []).forEach((a) => { if (String(a).includes(",")) err(`câu ${q.number ?? i + 1}: acceptedAnswers có dấu phẩy (app tách theo dấu phẩy) — bỏ dấu phẩy đi`); });
        if (!q.secondSentenceTemplate) err(`câu ${q.number ?? i + 1}: thiếu secondSentenceTemplate`);
        if (!q.explanation) warn(`câu ${q.number ?? i + 1}: thiếu explanation`);
        push(String(q.number ?? i + 1), q.answer, [q.answer, ...(q.acceptedAnswers || [])]);
      });
      break;
    case "one_word_gap_fill":
      if (!Array.isArray(o.paragraphSegments)) err("thiếu paragraphSegments");
      o.paragraphSegments.filter((s) => s.type === "gap").forEach((g, i) => {
        if (!g.answer) err(`gap ${i + 1}: thiếu answer`);
        if (!g.explanation) warn(`gap ${i + 1}: thiếu explanation`);
        push(String(i + 1), g.answer, [g.answer, ...(g.acceptedAnswers || [])]);
      });
      break;
    case "word_bank_gap_fill":
      if (!o.title) err("thiếu title");
      o.questions.forEach((q, i) => {
        const n = (q.sentence.match(/\[gap\]/g) || []).length;
        if (n !== (q.gaps || []).length) err(`câu ${i + 1}: số [gap] (${n}) khác số gaps (${(q.gaps || []).length})`);
        (q.gaps || []).forEach((g, j) => {
          if (!g.acceptedAnswers?.length) err(`câu ${i + 1} gap ${j + 1}: thiếu acceptedAnswers`);
          if (g.acceptedAnswers?.some((a) => String(a).includes(","))) err(`câu ${i + 1}: đáp án có dấu phẩy`);
          push(`${i + 1}${q.gaps.length > 1 ? "." + (j + 1) : ""}`, g.acceptedAnswers?.[0], g.acceptedAnswers);
        });
      });
      break;
    case "sentence_matching":
      if (!Array.isArray(o.leftItems) || !Array.isArray(o.rightItems)) err("thiếu leftItems/rightItems");
      o.leftItems.forEach((l, i) => {
        const r = o.rightItems.find((x) => String(x.matchId).trim() === String(l.id).trim());
        if (!r) err(`vế ${l.id}: không có vế phải ghép`);
        push(String(i + 1), r?.id, [r?.id]);
      });
      break;
    case "extra_word_find":
      o.questions.forEach((q, i) => {
        const ex = (q.tokens || []).filter((t) => t.isExtra);
        const ans = String(q.answer || "").trim();
        if (TICK.includes(norm(ans)) || !ans) { if (ex.length) err(`dòng ${i + 1}: answer ✓ nhưng có token isExtra`); push(String(q.number ?? i + 1), "✓", ["✓"]); }
        else { if (ex.length > 1 && ex.every((x) => norm(x.text) === norm(ans))) warn(`dòng ${i + 1}: '${ans}' xuất hiện ${ex.length} lần — app chấm đúng mọi token trùng chữ, khi hiện đáp án tô token đầu tiên`); else if (ex.length !== 1) err(`dòng ${i + 1}: cần đúng 1 token isExtra, đang có ${ex.length}`); else if (norm(ex[0].text) !== norm(ans)) err(`dòng ${i + 1}: token isExtra '${ex[0].text}' khác answer '${ans}'`); push(String(q.number ?? i + 1), ans, [ans]); }
      });
      break;
    case "word_formation_capitals":
      o.questions.forEach((q, i) => (q.gaps || []).forEach((g) => {
        if (!g.baseWord || !g.answer) err(`dòng ${i + 1}: thiếu baseWord/answer`);
        if (!g.gapId) err(`dòng ${i + 1}: gapId phải là số thứ tự chỗ trống (hiển thị làm nhãn)`);
        push(String(g.gapId), g.answer, [g.answer]);
      }));
      break;
    default:
      err("type không hỗ trợ: " + type);
  }
  return out;
}

function compare(list, key, label) {
  if (!key) { warn(`${label}: manifest.answerKey không có đáp án để đối chiếu`); return; }
  if (key.length !== list.length) err(`${label}: số câu trong file (${list.length}) khác đáp án sách (${key.length})`);
  key.forEach((k, i) => {
    const a = list[i]; if (!a) return;
    const alts = String(k).split("|").map(norm); // "a|b" = sách cho nhiều đáp án
    const acc = a.accepted.map(norm);
    const missing = alts.filter((x) => !acc.includes(x) && norm(a.main) !== x);
    if (missing.length === alts.length) err(`${label} câu ${a.label}: file = '${a.main}', sách = '${k}'`);
    else if (missing.length) warn(`${label} câu ${a.label}: sách cho thêm '${missing.join("', '")}' mà file chưa chấp nhận`);
  });
}

module.exports = { answersOf, compare, norm, stats: () => ({ errors, warns }), reset: () => { errors = 0; warns = 0; } };
if (require.main === module) {
const dir = path.resolve(process.argv[2] || ".");
const man = JSON.parse(fs.readFileSync(path.join(dir, "manifest.json"), "utf8"));
console.log(`== ${man.lesson?.title} (${dir})`);
if (!man.lesson?.title) err("manifest thiếu lesson.title");
for (const v of man.vocab || []) {
  const f = path.join(dir, v.file);
  if (!fs.existsSync(f)) { err("thiếu file từ vựng " + v.file); continue; }
  const r = Papa.parse(fs.readFileSync(f, "utf8"), { header: true, skipEmptyLines: true });
  const cols = r.meta.fields || [];
  ["english", "vietnamese", "partsOfSpeech", "ipa", "difficulty", "example", "exampleIpa", "viexample"].forEach((c) => { if (!cols.includes(c)) err(`${v.file}: thiếu cột ${c}`); });
  const bad = r.data.filter((x) => !x.english || !x.vietnamese).length;
  if (bad) err(`${v.file}: ${bad} dòng thiếu english/vietnamese`);
  console.log(`  từ vựng ${v.section}: ${r.data.length} từ`);
}
if (man.theory && !fs.existsSync(path.join(dir, man.theory))) err("thiếu file lý thuyết " + man.theory);
for (const ex of man.exercises || []) {
  const f = path.join(dir, ex.file);
  console.log(`- ${ex.letter} ${ex.file} [${ex.card}]`);
  if (!fs.existsSync(f)) { err("không có file"); continue; }
  let o = null;
  if (ex.card !== "imported") {
    try { o = JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { err("JSON không hợp lệ: " + e.message); continue; }
    const t = o.type === "sentence_match" ? "sentence_matching" : o.type;
    if (t !== ex.card) err(`type trong file '${o.type}' khác card '${ex.card}'`);
    if (!String(o.title || "").startsWith(ex.letter + ".")) warn(`title nên bắt đầu bằng '${ex.letter}.'`);
  }
  const list = answersOf(ex.card, o, f);
  console.log(`  ${list.length} câu: ${list.map((a) => a.main).join(" | ").slice(0, 300)}`);
  compare(list, man.answerKey?.[ex.letter], ex.letter);
}
console.log(errors ? `KẾT QUẢ: ${errors} lỗi, ${warns} cảnh báo` : `KẾT QUẢ: OK (${warns} cảnh báo)`);
process.exit(errors ? 1 : 0);
}
