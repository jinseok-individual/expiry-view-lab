// 손 정답 3줄을 그대로 확인합니다. 실행: node tests/check.js
var R = require("../docs/process.js"), fs = require("fs"), assert = require("assert");
var six = R.parseCsv(fs.readFileSync(__dirname + "/../docs/data/items.csv", "utf8"));
var bad = R.parseCsv(fs.readFileSync(__dirname + "/../docs/data/items-bad.csv", "utf8"));
var line = function (r) { return r.shown.map(function (x) { return x.exp.slice(5) + " " + x.name + (x.overdue ? "(기한 지남)" : ""); }).join(" → "); };

var a = R.process(six, "2026-12-10");
assert.strictEqual(line(a), "12-07 간장(기한 지남) → 12-12 당근 → 12-12 오이 → 12-15 두부");           // 손 정답 1
var b = R.process(bad, "2026-12-10");
assert.strictEqual(line(b), "12-11 요거트");                                                             // 손 정답 2
assert.strictEqual(b.excluded.length, 3);
assert.deepStrictEqual(b.excluded.map(function (e) { return e.reasons.join(" · "); }),
  ["이름이 비어 있음", "유통기한이 비어 있음", "유통기한 형식이 틀림"]);
var c = R.process(six, "2026-12-20");
assert.strictEqual(c.state, "empty"); assert.strictEqual(c.excluded.length, 0);                          // 손 정답 3
assert.strictEqual(R.process(six, "").state, "no-base");                                                 // 기준일 비움
var both = R.process([{ 이름: "", 유통기한: "" }], "2026-12-10");                                        // 둘 다 빈 줄
assert.deepStrictEqual(both.excluded[0].reasons, ["이름이 비어 있음", "유통기한이 비어 있음"]);
assert.strictEqual(R.process([{이름:"두부",유통기한:"2026-12-12"},{이름:"두부",유통기한:"2026-12-12"}], "2026-12-10").shown.length, 2); // 같은 줄 둘 다
console.log("손 정답 3줄 + 추가 규칙 모두 통과");

