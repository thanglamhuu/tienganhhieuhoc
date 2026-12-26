// Đọc dữ liệu bài học đã lưu trên Firestore (REST, quyền đọc công khai) và đối chiếu với đáp án PDF trong manifest.
// Cách chạy: node verify_remote.cjs <thư mục bài>   (lessonId lấy từ lessons.json)
const fs = require("fs"), path = require("path");
const V = require("./validate.cjs");
const BASE = "https://firestore.googleapis.com/v1/projects/tudiendich-db1fb/databases/(default)/documents/courses/KH260630_DB2/lessons";
const val = (x) => x == null ? null : "stringValue" in x ? x.stringValue : "integerValue" in x ? +x.integerValue : "doubleValue" in x ? x.doubleValue
  : "booleanValue" in x ? x.booleanValue : "nullValue" in x ? null : "arrayValue" in x ? (x.arrayValue.values || []).map(val)
  : "mapValue" in x ? Object.fromEntries(Object.entries(x.mapValue.fields || {}).map(([k, y]) => [k, val(y)])) : "timestampValue" in x ? x.timestampValue : x;
async function list(p) {
  let out = [], tok = "";
  do {
    const r = await fetch(`${BASE}/${p}?pageSize=300${tok ? "&pageToken=" + tok : ""}`).then((r) => r.json());
    if (r.error) throw new Error(JSON.stringify(r.error));
    out.push(...(r.documents || []).map((d) => ({ _id: d.name.split("/").pop(), ...Object.fromEntries(Object.entries(d.fields || {}).map(([k, y]) => [k, val(y)])) })));
    tok = r.nextPageToken;
  } while (tok);
  return out;
}

(async () => {
  const dir = path.resolve(process.argv[2]);
  const man = JSON.parse(fs.readFileSync(path.join(dir, "manifest.json"), "utf8"));
  const id = JSON.parse(fs.readFileSync(path.join(__dirname, "lessons.json"), "utf8"))[path.basename(dir)];
  console.log(`== ${man.lesson.title} — ${id}`);
  const lesson = await fetch(`${BASE}/${id}`).then((r) => r.json());
  const lf = Object.fromEntries(Object.entries(lesson.fields || {}).map(([k, y]) => [k, val(y)]));
  if (lf.title !== man.lesson.title) V.compare([{ label: "title", main: lf.title, accepted: [lf.title] }], [man.lesson.title], "Tên bài");
  if (man.theory) {
    const want = fs.readFileSync(path.join(dir, man.theory), "utf8").trim();
    const got = String(lf.readingContent || "").trim();
    console.log(`  lý thuyết: ${got.length} ký tự (file ${want.length})` + (got.replace(/\r/g, "") === want.replace(/\r/g, "") ? " — khớp" : " — KHÔNG KHỚP"));
    if (got.replace(/\r/g, "") !== want.replace(/\r/g, "")) V.compare([{ label: "", main: "x", accepted: ["x"] }], ["lý thuyết khớp file"], "Lý thuyết");
  }
  if ((man.vocab || []).length) {
    const secs = await list(`${id}/vocabSections`), words = await list(`${id}/words`);
    const Papa = require(path.join(__dirname, "..", "..", "..", "node_modules", "papaparse"));
    const secTitle = (sid) => sid === "default" ? (lf.vocabularyTitle || "Từ vựng") : (secs.find((s) => s._id === sid)?.title);
    for (const v of man.vocab) {
      const rows = Papa.parse(fs.readFileSync(path.join(dir, v.file), "utf8"), { header: true, skipEmptyLines: true }).data;
      const got = words.filter((w) => secTitle(w.sectionId) === v.section);
      const miss = rows.filter((r) => !got.some((w) => w.english === r.english.trim() && w.vietnamese === r.vietnamese.trim()));
      console.log(`  từ vựng "${v.section}": web ${got.length} / file ${rows.length}` + (miss.length ? ` — thiếu: ${miss.slice(0, 5).map((r) => r.english).join("; ")}` : " — khớp"));
      if (miss.length || got.length !== rows.length) V.compare([{ label: "", main: String(got.length), accepted: [String(got.length)] }], [String(rows.length)], "Từ vựng " + v.section);
    }
  }
  const qs = (await list(`${id}/quizSections`)).sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
  const auto = qs.filter((q) => ["auto_en_vi", "auto_vi_en", "scrambled_sentences"].includes(q.type));
  if (auto.length) console.log(`  bài tự động: ${auto.map((q) => q.title).join(" | ")}`);
  for (const ex of man.exercises) {
    const local = path.join(dir, ex.file);
    const lo = ex.card === "imported" ? null : JSON.parse(fs.readFileSync(local, "utf8"));
    const title = ex.title || lo?.title;
    const docs = qs.filter((q) => q.title === title);
    console.log(`- ${ex.letter} ${title?.slice(0, 70)}`);
    if (docs.length !== 1) { V.compare([{ label: "", main: String(docs.length), accepted: [String(docs.length)] }], ["1"], `${ex.letter} số đề trùng tên trên web`); continue; }
    const d = docs[0];
    const type = d.type === "sentence_match" ? "sentence_matching" : d.type;
    if (type !== ex.card) V.compare([{ label: "", main: type, accepted: [type] }], [ex.card], ex.letter + " type");
    let list2;
    if (type === "imported") {
      list2 = d.questions.map((q, i) => ({ label: String(i + 1), main: "ABCD"[q.correctAnswerIndex], accepted: ["ABCD"[q.correctAnswerIndex]] }));
      const noEx = d.questions.filter((q) => !q.explanation).length; if (noEx) console.log(`  CẢNH BÁO ${noEx} câu thiếu explanation`);
    } else if (type === "sentence_matching") {
      list2 = d.questions.map((q, i) => { const r = lo.rightItems.find((x) => x.text.trim() === String(q.right).trim()); return { label: String(i + 1), main: r?.id ?? "?", accepted: [r?.id ?? "?"] }; });
    } else {
      list2 = V.answersOf(type, d, null);
    }
    console.log(`  web ${list2.length} câu: ${list2.map((a) => a.main).join(" | ").slice(0, 250)}`);
    V.compare(list2, man.answerKey[ex.letter], ex.letter);
  }
  const extra = qs.filter((q) => !auto.includes(q) && !man.exercises.some((ex) => (ex.title || JSON.parse(fs.readFileSync(path.join(dir, ex.file), "utf8")).title) === q.title));
  if (extra.length) console.log(`  CẢNH BÁO đề lạ trên web: ${extra.map((q) => q.title).join(" | ")}`);
  const { errors, warns } = V.stats();
  console.log(errors ? `KẾT QUẢ WEB: ${errors} lỗi, ${warns} cảnh báo` : `KẾT QUẢ WEB: OK (${warns} cảnh báo)`);
  process.exit(errors ? 1 : 0);
})();
